const MAX_FILE_SIZE = 15 * 1024 * 1024;
const MAX_DIMENSION = 800;
const JPEG_QUALITY = 0.65;

export async function compressImage(file: File): Promise<string> {
  if (!file.type.startsWith("image/")) {
    throw new Error("Please select an image file.");
  }

  if (file.size > MAX_FILE_SIZE) {
    throw new Error("Image is too large. Maximum size is 15 MB.");
  }

  const objectUrl = URL.createObjectURL(file);

  try {
    const image = new Image();

    image.src = objectUrl;

    await image.decode();

    const scale = Math.min(
      1,
      MAX_DIMENSION / Math.max(image.width, image.height),
    );

    const canvas = document.createElement("canvas");

    canvas.width = Math.max(1, Math.round(image.width * scale));

    canvas.height = Math.max(1, Math.round(image.height * scale));

    const context = canvas.getContext("2d");

    if (!context) {
      throw new Error("Unable to process image.");
    }

    context.fillStyle = "#ffffff";

    context.fillRect(0, 0, canvas.width, canvas.height);

    context.drawImage(image, 0, 0, canvas.width, canvas.height);

    return canvas.toDataURL("image/jpeg", JPEG_QUALITY);
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
