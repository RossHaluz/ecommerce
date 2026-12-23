// Мають збігатися з бекендом (middlewars/lead-photos-upload.js): понад ці ліміти він відхиляє всю заявку.
export const MAX_LEAD_PHOTOS = 8;
export const MAX_LEAD_PHOTO_BYTES = 15 * 1024 * 1024;
// Інші формати (HEIC з Mac чи Samsung) бекенд мовчки відкидає, і заявка йде без фото, хоч клієнт бачив «вибрано».
export const LEAD_PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];

const fitsServer = (file: File) => LEAD_PHOTO_TYPES.includes(file.type) && file.size <= MAX_LEAD_PHOTO_BYTES;

export const keepLeadPhotos = (files: File[]) => {
  const kept = files.filter(fitsServer).slice(0, MAX_LEAD_PHOTOS);
  return { kept, skipped: files.length - kept.length };
};
