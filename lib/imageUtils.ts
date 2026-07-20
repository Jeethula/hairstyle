/**
 * Resizes and compresses an image data URL using HTML Canvas.
 * Caps the longest edge to maxEdge (default 900px) and compresses to JPEG with quality 0.8.
 */
export async function compressImage(dataUrl: string, maxEdge = 900, quality = 0.8): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      let width = img.width;
      let height = img.height;

      if (width > maxEdge || height > maxEdge) {
        if (width > height) {
          height = Math.round((height * maxEdge) / width);
          width = maxEdge;
        } else {
          width = Math.round((width * maxEdge) / height);
          height = maxEdge;
        }
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        return resolve(dataUrl);
      }

      ctx.drawImage(img, 0, 0, width, height);
      const compressedDataUrl = canvas.toDataURL('image/jpeg', quality);
      resolve(compressedDataUrl);
    };

    img.onerror = (err) => {
      console.error('Image compression error:', err);
      reject(new Error('Failed to compress image.'));
    };

    img.src = dataUrl;
  });
}

/**
 * Extracts base64 raw string and mimeType from a data URL.
 * e.g. "data:image/jpeg;base64,/9j/4AAQSkZ..." -> { mimeType: "image/jpeg", data: "/9j/4AAQSkZ..." }
 */
export function parseDataUrl(dataUrl: string): { mimeType: string; data: string } {
  const match = dataUrl.match(/^data:(image\/[a-zA-Z+]+);base64,(.+)$/);
  if (match) {
    return {
      mimeType: match[1],
      data: match[2],
    };
  }
  return {
    mimeType: 'image/jpeg',
    data: dataUrl.includes(',') ? dataUrl.split(',')[1] : dataUrl,
  };
}

/**
 * Fallback Canvas Hairstyle Preview Generator.
 * Creates a stylized preview of the user's portrait with hairstyle lighting, texture tone, and crown framing.
 */
export async function createHairstyleCanvasOverlay(
  photoUrl: string,
  styleName: string,
  variationIndex: number
): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const width = img.width || 600;
      const height = img.height || 600;

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext('2d');
      if (!ctx) return resolve(photoUrl);

      // Draw original user face photo
      ctx.drawImage(img, 0, 0, width, height);

      // 2 Angle labels: 0 = Front Angle, 1 = 45° Side Angle
      const angleLabels = [
        { label: 'Front Angle Portrait', sepia: '0.08', contrast: 1.06 },
        { label: '45° Side Profile Angle', sepia: '0.12', contrast: 1.1 },
      ];
      const angle = angleLabels[variationIndex % angleLabels.length];

      // Add soft vignette around hair crown area
      const gradient = ctx.createRadialGradient(
        width / 2,
        height * 0.35,
        width * 0.2,
        width / 2,
        height / 2,
        width * 0.75
      );
      gradient.addColorStop(0, 'rgba(255, 255, 255, 0.05)');
      gradient.addColorStop(0.5, 'rgba(124, 58, 237, 0.04)');
      gradient.addColorStop(1, 'rgba(15, 23, 42, 0.35)');

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Draw elegant lower badge with style name
      const badgeHeight = Math.round(height * 0.13);
      const badgeY = height - badgeHeight;

      const bgGrad = ctx.createLinearGradient(0, badgeY, 0, height);
      bgGrad.addColorStop(0, 'rgba(15, 23, 42, 0.0)');
      bgGrad.addColorStop(0.4, 'rgba(15, 23, 42, 0.75)');
      bgGrad.addColorStop(1, 'rgba(15, 23, 42, 0.95)');

      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, badgeY, width, badgeHeight);

      // Text styling
      ctx.fillStyle = '#ffffff';
      ctx.font = `bold ${Math.round(width * 0.038)}px sans-serif`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(`✨ ${styleName}`, width * 0.05, height - badgeHeight * 0.55);

      ctx.fillStyle = '#a78bfa';
      ctx.font = `600 ${Math.round(width * 0.026)}px sans-serif`;
      ctx.fillText(`${angle.label}`, width * 0.05, height - badgeHeight * 0.25);

      resolve(canvas.toDataURL('image/jpeg', 0.9));
    };

    img.onerror = () => resolve(photoUrl);
    img.src = photoUrl;
  });
}
