export interface CompressedImageResult {
  dataUrl: string;
  originalBytes: number;
  compressedBytes: number;
}

const MAX_DIMENSION = 1600;
const TARGET_QUALITY = 0.84;
const MAX_RAW_FILE_BYTES = 25 * 1024 * 1024; // 25 MB input guard

function estimateDataUrlBytes(dataUrl: string): number {
  const base64Part = dataUrl.split(",")[1] ?? "";
  return Math.floor((base64Part.length * 3) / 4);
}

function readAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Could not read image file"));
    reader.readAsDataURL(file);
  });
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Invalid image format"));
    img.src = src;
  });
}

/**
 * Resizes and compresses a user-selected photo in the browser to avoid
 * hitting serverless payload limits while keeping Retina display sharpness.
 */
export async function compressCardPhoto(
  file: File
): Promise<CompressedImageResult> {
  if (!file.type.startsWith("image/")) {
    throw new Error(`"${file.name}" is not a supported image file.`);
  }

  if (file.size > MAX_RAW_FILE_BYTES) {
    throw new Error(`"${file.name}" exceeds the 25 MB upload limit.`);
  }

  const rawDataUrl = await readAsDataUrl(file);

  // Preserve animated GIFs without flattening frames onto a static canvas
  if (file.type === "image/gif" && file.size <= 1.5 * 1024 * 1024) {
    return {
      dataUrl: rawDataUrl,
      originalBytes: file.size,
      compressedBytes: file.size,
    };
  }

  try {
    const img = await loadImage(rawDataUrl);
    const { naturalWidth, naturalHeight } = img;

    if (!naturalWidth || !naturalHeight) {
      return {
        dataUrl: rawDataUrl,
        originalBytes: file.size,
        compressedBytes: estimateDataUrlBytes(rawDataUrl),
      };
    }

    const scale = Math.min(
      1,
      MAX_DIMENSION / Math.max(naturalWidth, naturalHeight)
    );
    const width = Math.max(1, Math.round(naturalWidth * scale));
    const height = Math.max(1, Math.round(naturalHeight * scale));

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return {
        dataUrl: rawDataUrl,
        originalBytes: file.size,
        compressedBytes: estimateDataUrlBytes(rawDataUrl),
      };
    }

    ctx.drawImage(img, 0, 0, width, height);

    const outputMime =
      file.type === "image/png" || file.type === "image/webp"
        ? "image/webp"
        : "image/jpeg";

    const compressedDataUrl = canvas.toDataURL(outputMime, TARGET_QUALITY);
    const compressedBytes = estimateDataUrlBytes(compressedDataUrl);

    // Keep original if already smaller (e.g., tiny optimized icon/photo)
    if (compressedBytes >= file.size && scale === 1) {
      return {
        dataUrl: rawDataUrl,
        originalBytes: file.size,
        compressedBytes: file.size,
      };
    }

    return {
      dataUrl: compressedDataUrl,
      originalBytes: file.size,
      compressedBytes,
    };
  } catch {
    return {
      dataUrl: rawDataUrl,
      originalBytes: file.size,
      compressedBytes: estimateDataUrlBytes(rawDataUrl),
    };
  }
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
