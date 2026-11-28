import { useState } from "react";
import useFetch from "../hooks/useFetch";
import { buildSearchUrl, normalizeSearch } from "../api/nasaLibrary";
import { useFavorites } from "../context/FavoritesContext";
import ImageGrid from "../components/ImageGrid";
import ImageViewer from "../components/ImageViewer";
import useDocumentTitle from "../hooks/useDocumentTitle";
import Skeleton from "../components/Skeleton";

// Specific queries keep results on actual space imagery.
const TOPICS = [
  { label: "Hubble galaxies", query: "hubble galaxy" },
  { label: "Webb nebulae", query: "james webb nebula" },
  { label: "Saturn", query: "saturn cassini" },
  { label: "Jupiter", query: "jupiter juno" },
  { label: "Earth from orbit", query: "earth from space station" },
  { label: "The Moon", query: "apollo moon surface" },
  { label: "Mars rovers", query: "perseverance rover" },
  { label: "The Sun", query: "solar flare sun" },
];

function dayOfYear() {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  return Math.floor((now - start) / 86400000);
}

function Discover() {
  useDocumentTitle("Discover");
  const [shuffle, setShuffle] = useState(0);
  const [selected, setSelected] = useState(null);
  const { toggleFavorite, isFavorite } = useFavorites();

  const topic = TOPICS[(dayOfYear() + shuffle) % TOPICS.length];

  const { data, loading, error, retry } = useFetch(
    buildSearchUrl({ query: topic.query, pageSize: 9 })
  );
  const search = normalizeSearch(data);
  const [featured, ...rest] = search?.results ?? [];

  const blurb =
    featured?.description.length > 280
      ? featured.description.slice(0, 280) + "…"
      : featured?.description;

  return (
    <main>
      <div className="discover-header">
        <h1>Discover</h1>
        <button onClick={() => setShuffle((s) => s + 1)}>Shuffle topic</button>
      </div>

      {loading && <Skeleton height="360px" />}

      {error && (
        <div>
          <p>Couldn't load images right now.</p>
          <button onClick={retry}>Try again</button>
        </div>
      )}

      {!loading && !error && featured && (
        <section className="featured">
          <img
            src={featured.thumbnail}
            alt={featured.title}
            onClick={() => setSelected(featured)}
          />
          <div className="featured-body">
            <p className="featured-label">Featured · {topic.label}</p>
            <h2>{featured.title}</h2>
            {blurb && <p>{blurb}</p>}
            <div className="featured-actions">
              <button onClick={() => setSelected(featured)}>View details</button>
              <button onClick={() => toggleFavorite(featured)}>
                {isFavorite(featured.id) ? "♥ Saved" : "♡ Save"}
              </button>
            </div>
          </div>
        </section>
      )}

      {!loading && !error && rest.length > 0 && (
        <>
          <h2>More from {topic.label}</h2>
          <ImageGrid items={rest} onSelect={setSelected} />
        </>
      )}

      {selected && (
  <ImageViewer
    items={search?.results ?? []}
    selected={selected}
    onChange={setSelected}
    onClose={() => setSelected(null)}
  />
)}
    </main>
  );
}

export default Discover;