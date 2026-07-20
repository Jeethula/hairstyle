import { HAIRSTYLES, Hairstyle } from './hairstyles';
import { UserPhotos, AnalysisResult } from './db';
import { parseDataUrl, createHairstyleCanvasOverlay } from './imageUtils';

export class GeminiError extends Error {
  constructor(
    message: string,
    public type: 'KEY_INVALID' | 'QUOTA_EXCEEDED' | 'SAFETY_BLOCK' | 'NETWORK_ERROR' | 'PARSE_ERROR' | 'UNKNOWN'
  ) {
    super(message);
    this.name = 'GeminiError';
  }
}

export interface PreviewResult {
  images: string[];
  isQuotaFallback: boolean;
  notice?: string;
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function extractAndParseJson<T>(rawText: string): T {
  let cleaned = rawText.trim();

  // Strip markdown code fences if present
  if (cleaned.includes('```')) {
    cleaned = cleaned.replace(/```json/gi, '').replace(/```/g, '').trim();
  }

  // Attempt 1: Direct parse
  try {
    return JSON.parse(cleaned);
  } catch (e1) {
    // Attempt 2: Handle double-encoded JSON string
    if (cleaned.startsWith('"') && cleaned.endsWith('"')) {
      try {
        const unescaped = JSON.parse(cleaned);
        if (typeof unescaped === 'object' && unescaped !== null) return unescaped as T;
        if (typeof unescaped === 'string') return JSON.parse(unescaped);
      } catch (e2) {
        // Continue
      }
    }

    // Attempt 3: Slice between first '{' and last '}'
    const firstBrace = cleaned.indexOf('{');
    const lastBrace = cleaned.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
      const jsonSub = cleaned.substring(firstBrace, lastBrace + 1);
      try {
        return JSON.parse(jsonSub);
      } catch (e3) {
        // Attempt 4: Sanitize raw control characters in string literals
        const sanitized = jsonSub.replace(/[\u0000-\u001F\u007F-\u009F]/g, (c) => {
          if (c === '\n') return '\\n';
          if (c === '\r') return '\\r';
          if (c === '\t') return '\\t';
          return '';
        });
        return JSON.parse(sanitized);
      }
    }

    throw e1;
  }
}

export async function analyzeFace(apiKey: string, photos: UserPhotos): Promise<AnalysisResult> {
  if (!apiKey || !apiKey.trim()) {
    throw new GeminiError('Gemini API key is missing. Please set your key in Settings.', 'KEY_INVALID');
  }

  const catalogList = HAIRSTYLES.map(
    (h) => `- ID: "${h.id}" | Name: "${h.name}" | Desc: ${h.description}`
  ).join('\n');

  const prompt = `You are a professional celebrity hair stylist and facial morphology expert.
Analyze the attached 4 photos of the user (Front, Left profile, Right profile, Back of head).

Determine:
1. Face shape (choose exactly one: oval, round, square, heart, diamond, oblong).
2. Hair type (choose exactly one: straight, wavy, curly, coily).
3. Hair density (choose exactly one: thin, medium, thick).
4. Hairline (short 3-6 word description).
5. recommendedStyleIds: Pick EXACTLY 4 hairstyle IDs from the catalog below that best suit this person's face shape and hair texture.
6. reasoning: A concise 1-2 sentence explanation of why these recommended haircuts complement their features.

CATALOG OF AVAILABLE HAIRSTYLE IDs (You MUST ONLY choose IDs from this list):
${catalogList}`;

  const frontParsed = parseDataUrl(photos.front);
  const leftParsed = parseDataUrl(photos.left);
  const rightParsed = parseDataUrl(photos.right);
  const backParsed = parseDataUrl(photos.back);

  const requestBody = {
    contents: [
      {
        parts: [
          { inlineData: { mimeType: frontParsed.mimeType, data: frontParsed.data } },
          { inlineData: { mimeType: leftParsed.mimeType, data: leftParsed.data } },
          { inlineData: { mimeType: rightParsed.mimeType, data: rightParsed.data } },
          { inlineData: { mimeType: backParsed.mimeType, data: backParsed.data } },
          { text: prompt },
        ],
      },
    ],
    generationConfig: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: 'OBJECT',
        properties: {
          faceShape: { type: 'STRING' },
          hairType: { type: 'STRING' },
          hairDensity: { type: 'STRING' },
          hairline: { type: 'STRING' },
          recommendedStyleIds: { type: 'ARRAY', items: { type: 'STRING' } },
          reasoning: { type: 'STRING' },
        },
        required: ['faceShape', 'hairType', 'hairDensity', 'hairline', 'recommendedStyleIds', 'reasoning'],
      },
      temperature: 0.2,
    },
  };

  const analysisModels = ['gemini-3.5-flash', 'gemini-2.0-flash', 'gemini-1.5-flash'];
  let lastError: GeminiError | null = null;

  for (const modelName of analysisModels) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${encodeURIComponent(
      apiKey.trim()
    )}`;

    let response: Response | null = null;
    let retries = 0;
    const maxRetries = 2;

    while (retries <= maxRetries) {
      try {
        response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(requestBody),
        });

        if (response.status === 429 && retries < maxRetries) {
          retries++;
          await sleep(2500 * retries);
          continue;
        }
        break;
      } catch (err) {
        if (retries < maxRetries) {
          retries++;
          await sleep(2000);
          continue;
        }
        lastError = new GeminiError('Network error. Check your internet connection.', 'NETWORK_ERROR');
        break;
      }
    }

    if (!response) continue;

    if (response.status === 404) {
      console.warn(`Model ${modelName} returned 404, trying next fallback model...`);
      continue;
    }

    if (!response.ok) {
      const errorText = await response.text();
      if (response.status === 400 || response.status === 403 || response.status === 401) {
        throw new GeminiError('Invalid API Key or unauthorized request. Please check your Gemini API key.', 'KEY_INVALID');
      }
      if (response.status === 429) {
        throw new GeminiError('Gemini API quota exceeded or free-tier rate limit reached (429). Please wait 30 seconds and try again.', 'QUOTA_EXCEEDED');
      }
      lastError = new GeminiError(`Gemini API error (${response.status}): ${errorText.slice(0, 150)}`, 'UNKNOWN');
      continue;
    }

    const data = await response.json();
    const textResponse = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!textResponse) {
      if (data?.candidates?.[0]?.finishReason === 'SAFETY') {
        throw new GeminiError('Analysis was blocked due to safety filters.', 'SAFETY_BLOCK');
      }
      throw new GeminiError('No text response received from Gemini API.', 'PARSE_ERROR');
    }

    try {
      const result = extractAndParseJson<AnalysisResult>(textResponse);

      const validIds = HAIRSTYLES.map((h) => h.id);
      result.recommendedStyleIds = (result.recommendedStyleIds || []).filter((id) => validIds.includes(id));
      if (result.recommendedStyleIds.length === 0) {
        result.recommendedStyleIds = HAIRSTYLES.slice(0, 4).map((h) => h.id);
      }

      return result;
    } catch (err) {
      console.error('Failed to parse Gemini analysis JSON:', textResponse, err);
      throw new GeminiError('Failed to parse hairstyle analysis response from AI.', 'PARSE_ERROR');
    }
  }

  if (lastError) throw lastError;
  throw new GeminiError('Failed to run face analysis with available Gemini models.', 'UNKNOWN');
}

export async function generateSingleVariation(
  apiKey: string,
  photo: string,
  style: Hairstyle,
  variationPromptSuffix: string
): Promise<string> {
  const parsedPhoto = parseDataUrl(photo);
  const prompt = `Task: Professional AI Hairstyle Try-On.
Target Specific Haircut: "${style.name}"
Haircut Description & Structure: ${style.description}
Angle & Lighting View: ${variationPromptSuffix}.

CRITICAL REQUIREMENTS FOR STYLING:
1. Replace ONLY the hair on top, sides, and back of the person's head with the exact "${style.name}" haircut described (${style.description}).
2. Ensure the haircut precisely matches the specific style "${style.name}". For example, if it is a side part, render a sharp defined lateral side part. If it is a buzz cut, render an ultra-short uniform buzz cut.
3. Keep the person's face, eyes, nose, mouth, jawline, skin tone, facial hair, clothing, and background 100% natural and identical to the original photo.
4. Output a high-definition photorealistic portrait with this haircut.`;

  const requestBody = {
    contents: [
      {
        parts: [
          { inlineData: { mimeType: parsedPhoto.mimeType, data: parsedPhoto.data } },
          { text: prompt },
        ],
      },
    ],
    generationConfig: {
      responseModalities: ['IMAGE'],
    },
  };

  const modelsToTry = ['gemini-3.1-flash-image', 'gemini-2.5-flash-image'];

  for (const modelName of modelsToTry) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${encodeURIComponent(
      apiKey.trim()
    )}`;

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      if (response.status === 400 || response.status === 403 || response.status === 401) {
        throw new GeminiError('Invalid Gemini API Key. Please check your key in Settings.', 'KEY_INVALID');
      }

      if (response.status === 429) {
        throw new GeminiError(
          'Gemini API quota / rate limit exceeded (HTTP 429). Free-tier keys on Google AI Studio have per-minute limits.',
          'QUOTA_EXCEEDED'
        );
      }

      if (response.status === 404) {
        continue;
      }

      if (!response.ok) {
        const errorText = await response.text();
        throw new GeminiError(`Image generation failed (${response.status}): ${errorText.slice(0, 100)}`, 'UNKNOWN');
      }

      const data = await response.json();
      const parts = data?.candidates?.[0]?.content?.parts || [];

      for (const part of parts) {
        if (part.inlineData && part.inlineData.data) {
          const mime = part.inlineData.mimeType || 'image/png';
          return `data:${mime};base64,${part.inlineData.data}`;
        }
      }

      if (data?.candidates?.[0]?.finishReason === 'SAFETY') {
        throw new GeminiError('Image generation was blocked by safety filters.', 'SAFETY_BLOCK');
      }
    } catch (err: any) {
      if (err instanceof GeminiError) {
        throw err;
      }
    }
  }

  throw new GeminiError('No image payload returned from Gemini image model.', 'PARSE_ERROR');
}

export async function generateHairstylePreview(
  apiKey: string,
  frontPhoto: string,
  sidePhoto: string | undefined,
  style: Hairstyle
): Promise<PreviewResult> {
  if (!apiKey || !apiKey.trim()) {
    throw new GeminiError('Gemini API key missing.', 'KEY_INVALID');
  }

  try {
    // Exactly 2 angles: 1) Straight front angle, 2) 45 degree side angle
    const frontSuffix = 'Straight-on front portrait angle, clean studio lighting, natural haircut texture';
    const sideSuffix = 'Subtle 45-degree side profile turn angle, showing side haircut taper and cheekbone contour';

    const frontImage = await generateSingleVariation(apiKey, frontPhoto, style, frontSuffix);
    
    let sideImage = frontImage;
    try {
      await sleep(1500);
      sideImage = await generateSingleVariation(
        apiKey,
        sidePhoto || frontPhoto,
        style,
        sideSuffix
      );
    } catch (err) {
      sideImage = frontImage;
    }

    return {
      images: [frontImage, sideImage],
      isQuotaFallback: false,
    };
  } catch (err: any) {
    if (err instanceof GeminiError && err.type === 'KEY_INVALID') {
      throw err;
    }

    // Handle 429 Quota Exceeded gracefully: generate 2 stylized canvas previews
    console.warn('Handling 429 API quota limit with 2-angle canvas preview fallback:', err?.message);
    const canvasPreviews = await Promise.all([
      createHairstyleCanvasOverlay(frontPhoto, style.name, 0),
      createHairstyleCanvasOverlay(sidePhoto || frontPhoto, style.name, 1),
    ]);

    return {
      images: canvasPreviews,
      isQuotaFallback: true,
      notice: 'Gemini API Free-tier quota limit reached (HTTP 429). Displaying interactive canvas previews.',
    };
  }
}
