const maxPhotoBytes = 5 * 1024 * 1024;
const maxPhotoSide = 1024;

function matchesBytes(bytes: Uint8Array, signature: number[], offset = 0) {
  return signature.every((byte, index) => bytes[offset + index] === byte);
}

export async function normalizePhoto(file: File): Promise<Blob> {
  if (file.size > maxPhotoBytes) throw new Error("Ukuran foto maksimal 5 MB.");

  const header = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  const jpeg = matchesBytes(header, [0xff, 0xd8, 0xff]);
  const png = matchesBytes(
    header,
    [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a],
  );
  const webp =
    matchesBytes(header, [0x52, 0x49, 0x46, 0x46]) &&
    matchesBytes(header, [0x57, 0x45, 0x42, 0x50], 8);
  if (!jpeg && !png && !webp)
    throw new Error("Pilih foto JPEG, PNG, atau WebP.");

  const image = await createImageBitmap(file).catch(() => {
    throw new Error("Foto tidak dapat dibaca.");
  });
  try {
    const scale = Math.min(
      1,
      maxPhotoSide / Math.max(image.width, image.height),
    );
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.width * scale));
    canvas.height = Math.max(1, Math.round(image.height * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Perangkat tidak dapat memproses foto.");
    context.fillStyle = "#FFFFFF";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    return await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (blob) => {
          if (blob) resolve(blob);
          else reject(new Error("Foto gagal disiapkan."));
        },
        "image/jpeg",
        0.88,
      );
    });
  } finally {
    image.close();
  }
}
