const BASE_URL = "https://images-api.nasa.gov/search";

// Build the search URL. Only images, paged.
export function buildSearchUrl({ query, center, page = 1, pageSize = 24 }) {
  const params = new URLSearchParams({
    q: query,
    media_type: "image",
    page: String(page),
    page_size: String(pageSize),
  });
  if (center) params.set("center", center);
  return `${BASE_URL}?${params}`;
}
// Turn NASA's nested response into a flat shape our components use.
export function normalizeSearch(raw) {
  if (!raw?.collection) return null;

  const { items = [], metadata } = raw.collection;

  const results = items.map((item) => {
    const info = item.data?.[0] ?? {};
    const preview =
      item.links?.find((link) => link.rel === "preview") ?? item.links?.[0];

    return {
      id: info.nasa_id,
      title: info.title,
      description: info.description ?? "",
      date: info.date_created?.slice(0, 10) ?? null,
      photographer: info.photographer ?? null,
      location: info.location ?? null,
      keywords: info.keywords ?? [],
      thumbnail: preview?.href ?? null,
    };
  });

  return { results, totalHits: metadata?.total_hits ?? results.length };
}