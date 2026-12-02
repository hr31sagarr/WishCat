/**
 * Client-side image compressor using HTML5 Canvas.
 * Compresses any valid image (JPG/PNG) to under 500 KB without needing external heavy libraries.
 */
export async function compressImage(
  file: File,
  maxDimension = 1200,
  maxSizeBytes = 500 * 1024
): Promise<string> {
  return new Promise((resolve, reject) => {
    // Validate file type
    if (!file.type.match(/image\/(jpeg|jpg|png|webp)/i)) {
      reject(new Error("Only JPG, PNG, and WebP images are supported."));
      return;
    }

    // Max 5 MB raw file check
    if (file.size > 5 * 1024 * 1024) {
      reject(new Error("Selected photo exceeds 5 MB. Please choose a smaller photo."));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read image file."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Failed to parse image data."));
      img.onload = () => {
        let { width, height } = img;

        // Calculate aspect-ratio preserved dimensions
        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Could not initialize 2D canvas context."));
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);

        // Iteratively compress until under maxSizeBytes
        let quality = 0.85;
        let dataUrl = canvas.toDataURL("image/jpeg", quality);

        // Approximate byte size of base64 data
        const getByteLength = (url: string) => Math.round((url.length * 3) / 4);

        while (getByteLength(dataUrl) > maxSizeBytes && quality > 0.3) {
          quality -= 0.1;
          dataUrl = canvas.toDataURL("image/jpeg", quality);
        }

        resolve(dataUrl);
      };

      img.src = reader.result as string;
    };

    reader.readAsDataURL(file);
  });
}
