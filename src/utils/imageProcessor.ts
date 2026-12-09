import { generateSafeUploadFilename } from './portfolioLogic';

export interface ProcessedImageResult {
  blob: Blob;
  base64Data: string;
  filename: string;
  mimeType: string;
  width: number;
  height: number;
  sizeBytes: number;
}

const ALLOWED_IMAGE_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
  'image/gif',
]);

const MAX_INPUT_FILE_BYTES = 20 * 1024 * 1024; // 20MB input limit before browser compression
const TARGET_MAX_BYTES = 1024 * 1024; // ~1 MB target output
const MAX_DIMENSION = 2000;

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const commaIdx = result.indexOf(',');
      resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
    };
    reader.onerror = () => reject(new Error('Failed to read image data.'));
    reader.readAsDataURL(blob);
  });
}

function loadImageElement(objectUrl: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Could not decode image file.'));
    img.src = objectUrl;
  });
}

function canvasToBlob(canvas: HTMLCanvasElement, mimeType: string, quality: number): Promise<Blob | null> {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), mimeType, quality);
  });
}

/**
 * Validates, resizes, and compresses an uploaded image to WebP (<= ~1 MB) in the browser
 * before uploading via the GitHub Contents API.
 */
export async function processImageForUpload(
  file: File,
  prefix = 'upload'
): Promise<ProcessedImageResult> {
  if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
    throw new Error('Unsupported file type. Please choose a JPG, PNG, WebP, or AVIF image.');
  }

  if (file.size > MAX_INPUT_FILE_BYTES) {
    throw new Error('Source image exceeds 20 MB limit. Please select a smaller file.');
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await loadImageElement(objectUrl);
    let targetWidth = img.naturalWidth || 1200;
    let targetHeight = img.naturalHeight || 800;

    if (targetWidth > MAX_DIMENSION || targetHeight > MAX_DIMENSION) {
      const scale = Math.min(MAX_DIMENSION / targetWidth, MAX_DIMENSION / targetHeight);
      targetWidth = Math.round(targetWidth * scale);
      targetHeight = Math.round(targetHeight * scale);
    }

    const canvas = document.createElement('canvas');
    canvas.width = targetWidth;
    canvas.height = targetHeight;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Canvas 2D context is unavailable in this browser.');
    }
    ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

    let mimeType = 'image/webp';
    let ext = 'webp';

    // Probe WebP encoding support
    let outputBlob = await canvasToBlob(canvas, 'image/webp', 0.86);
    if (!outputBlob || outputBlob.type !== 'image/webp') {
      mimeType = 'image/jpeg';
      ext = 'jpg';
      outputBlob = await canvasToBlob(canvas, 'image/jpeg', 0.86);
    }

    if (!outputBlob) {
      throw new Error('Failed to encode compressed image.');
    }

    // Iteratively lower quality or scale if larger than 1 MB
    let quality = 0.78;
    while (outputBlob.size > TARGET_MAX_BYTES && quality >= 0.42) {
      const candidate = await canvasToBlob(canvas, mimeType, quality);
      if (candidate) {
        outputBlob = candidate;
      }
      quality -= 0.12;
    }

    if (outputBlob.size > TARGET_MAX_BYTES) {
      const downscaleCanvas = document.createElement('canvas');
      downscaleCanvas.width = Math.round(targetWidth * 0.75);
      downscaleCanvas.height = Math.round(targetHeight * 0.75);
      const downCtx = downscaleCanvas.getContext('2d');
      if (downCtx) {
        downCtx.drawImage(canvas, 0, 0, downscaleCanvas.width, downscaleCanvas.height);
        const smaller = await canvasToBlob(downscaleCanvas, mimeType, 0.72);
        if (smaller) {
          outputBlob = smaller;
          targetWidth = downscaleCanvas.width;
          targetHeight = downscaleCanvas.height;
        }
      }
    }

    const base64Data = await blobToBase64(outputBlob);
    const filename = generateSafeUploadFilename(file.name, prefix, ext);

    return {
      blob: outputBlob,
      base64Data,
      filename,
      mimeType,
      width: targetWidth,
      height: targetHeight,
      sizeBytes: outputBlob.size,
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
