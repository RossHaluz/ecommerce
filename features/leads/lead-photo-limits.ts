// Мають збігатися з бекендом (middlewars/lead-photos-upload.js): понад ці ліміти він відхиляє всю заявку.
export const MAX_LEAD_PHOTOS = 8;
export const MAX_LEAD_PHOTO_BYTES = 15 * 1024 * 1024;

export const keepLeadPhotos = (files: File[]) => {
  const kept = files.filter((file) => file.size <= MAX_LEAD_PHOTO_BYTES).slice(0, MAX_LEAD_PHOTOS);
  return { kept, skipped: files.length - kept.length };
};
