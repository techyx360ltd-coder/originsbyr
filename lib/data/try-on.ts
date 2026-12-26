export const TRY_ON_COPY = {
  lead: "See a piece beside your own photo before you order.",
  body: "Upload a photo or use your camera, then choose the kaftan, native wear, or accessory you want to compare. Your photo stays on this device.",
  note: "This preview helps you compare colour, length, and overall look. Use the size chart to confirm fit.",
  photoHint: "A clear, front-facing photo in good light works best.",
  missingProduct: "That piece is no longer in the shop. Choose another one to preview.",
};

export const TRY_ON_MAX_PHOTO_BYTES = 8 * 1024 * 1024;

export function readTryOnSlug(value: string | string[] | undefined): string {
  const raw = Array.isArray(value) ? value[0] : value;
  return raw?.trim() ?? "";
}
