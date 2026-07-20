# StyleCut AI — Client-Side AI Hairstyle Recommender

StyleCut AI is a 100% client-side, Bring-Your-Own-Key (BYOK) Next.js web application that captures 4 photos from your camera, analyzes facial morphology and hair texture using Google's **Gemini 2.5 Flash** API, recommends haircuts from a curated catalog, and generates photorealistic AI previews using **Gemini 2.5 Flash Image** ("nano banana").

---

## Key Features

- **100% Client-Side BYOK**: Your Gemini API key is stored only in `localStorage` (`gemini_api_key`) and sent directly from your browser to Google AI Studio APIs (`generativelanguage.googleapis.com`). No backend server or server routes.
- **Guided 4-Angle Camera Capture**: Live webcam feed (`navigator.mediaDevices.getUserMedia`) with custom SVG face/head contour guides for Front, Left ~45°, Right ~45°, and Back views.
- **Client-Side Image Compression**: Automatic canvas resizing & compression (JPEG 0.85 quality, max ~900px) before API calls & storage.
- **Multimodal AI Analysis**: Calls `gemini-2.5-flash` with all 4 photos to detect face shape (oval, round, square, heart, diamond, oblong), hair texture, hair density, hairline, and personalized styling reasoning.
- **28 Curated Hairstyle Catalog**: Full style catalog with gender filtering (Male, Female, Unisex) and search.
- **AI Hairstyle Try-On**: Generates 4 photorealistic preview variations per hairstyle using `gemini-2.5-flash-image`.
- **IndexedDB Session Vault**: Complete session history (photos, analysis, generated previews) persisted locally using `idb`.

---

## Tech Stack

- **Framework**: Next.js 14+ (App Router, TypeScript)
- **Styling**: Tailwind CSS v4, Lucide Icons, Glassmorphism design system
- **Storage**: IndexedDB (`idb`) & LocalStorage (`gemini_api_key`)
- **AI Model**: Google Gemini API (`gemini-2.5-flash` & `gemini-2.5-flash-image`)

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run the Local Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## How to Test with a Gemini API Key

1. Get a free Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey).
2. Open StyleCut AI in your browser.
3. Click the **"Add Key"** button in the header (or follow the prompt when starting a capture session).
4. Paste your Gemini API key and click **Save API Key**.
5. Your key will be safely stored in your browser's `localStorage` and used directly for API requests.

---

## Project Structure

```
├── app/
│   ├── layout.tsx         # Root layout with Header & Inter font
│   ├── page.tsx           # Landing page with hero & 3-step workflow
│   ├── capture/page.tsx   # Guided 4-angle camera capture flow
│   ├── analyze/page.tsx   # AI analysis results & hairstyle recommendations
│   └── history/page.tsx   # IndexedDB local session history
├── components/
│   ├── Header.tsx                 # Top navigation & BYOK key status
│   ├── ApiKeyModal.tsx            # Key entry & privacy explainer modal
│   ├── CameraCapture.tsx          # Live webcam stream with SVG overlays
│   ├── CaptureWizard.tsx          # 4-step wizard & photo review grid
│   ├── AnalysisLoading.tsx        # Fun rotating AI status screen
│   ├── AnalysisSummaryCard.tsx    # Face shape & hair morphology results
│   ├── StyleCard.tsx              # Reusable hairstyle card
│   ├── StyleCatalogGrid.tsx       # Gender-filterable style catalog
│   ├── PreviewGalleryModal.tsx    # 2x2 AI preview grid & download
│   ├── HistoryList.tsx            # Saved sessions overview
│   └── HistorySessionDetail.tsx   # Detailed breakdown modal
├── lib/
│   ├── gemini.ts          # Gemini 2.5 Flash & Flash Image API client
│   ├── hairstyles.ts      # 28 curated hairstyles catalog
│   ├── db.ts              # IndexedDB database using `idb`
│   └── imageUtils.ts      # HTML Canvas image compression helper
```
