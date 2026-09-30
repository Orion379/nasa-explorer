const BASE_URL = "https://api.nasa.gov/planetary/apod";
const API_KEY = import.meta.env.VITE_NASA_KEY;

// Build the request URL. Passing no date means "today".
export function buildApodUrl(date) {
  const params = new URLSearchParams({ api_key: API_KEY });
  if (date) params.set("date", date);
  return `${BASE_URL}?${params}`;
}

// Convert NASA's raw response into the shape our components use.
export function normalizeApod(raw) {
  if (!raw) return null;

  const isImage = raw.media_type === "image";
  const isVideo = raw.media_type === "video";
  const mediaUrl = isImage ? raw.hdurl || raw.url : raw.url;

  // Detect NASA serving a broken/placeholder response during the migration.
  const looksBroken =
    mediaUrl?.includes("nasa-logo") || raw.title === "NASA Science";

  return {
    title: raw.title,
    date: raw.date,
    explanation: raw.explanation,
    mediaType: raw.media_type,
    mediaUrl,
    isRenderable: (isImage || isVideo) && !looksBroken,
    credit: raw.copyright?.trim() || null,
    alt: raw.alt || raw.title,
  };
}