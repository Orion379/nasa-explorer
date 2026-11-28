import { useState, useEffect } from "react";
import useFetch from "../hooks/useFetch";
import useDebounce from "../hooks/useDebounce";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { buildSearchUrl, normalizeSearch } from "../api/nasaLibrary";
import ImageGrid from "../components/ImageGrid";
import ImageViewer from "../components/ImageViewer";
import EmptyState from "../components/EmptyState";
import Skeleton from "../components/Skeleton";

const PAGE_SIZE = 24;

const TOPICS = [
  { label: "Mars", query: "mars", center: "JPL" },
  { label: "Jupiter", query: "jupiter" },
  { label: "Hubble", query: "hubble nebula" },
  { label: "Earth", query: "earth from space" },
  { label: "Moon", query: "apollo moon" },
];

// Everything about one search lives here. Explore gives it a `key`, so
// React throws this component away and starts fresh on every new search.
function Results({ active }) {
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState({});
  const [totalHits, setTotalHits] = useState(0);
  const [selected, setSelected] = useState(null);

  const { data, loading, error, retry } = useFetch(
    buildSearchUrl({ ...active, page, pageSize: PAGE_SIZE })
  );

  useEffect(() => {
    const search = normalizeSearch(data);
    if (!search) return;
    setPages((prev) => ({ ...prev, [page]: search.results }));
    setTotalHits(search.totalHits);
    // Runs only when a response arrives. Adding `page` here would re-run it
    // with the previous page's data the moment you click "Load more".
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  const items = Object.keys(pages)
    .map(Number)
    .sort((a, b) => a - b)
    .flatMap((p) => pages[p]);
  const fetchedAny = Object.keys(pages).length > 0;
  const hasMore = items.length < totalHits;

  return (
    <>
      {loading && !fetchedAny && (
        <div className="image-grid">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i}>
              <Skeleton height="150px" />
              <Skeleton height="16px" width="80%" />
            </div>
          ))}
        </div>
      )}

      {error && (
        <div>
          <p>Error: {error}</p>
          <button onClick={retry}>Try again</button>
        </div>
      )}

      {items.length > 0 && (
        <>
          <p>{totalHits.toLocaleString()} results</p>
          <ImageGrid items={items} onSelect={setSelected} />
          {hasMore && (
            <div className="load-more">
              <button onClick={() => setPage((p) => p + 1)} disabled={loading}>
                {loading ? "Loading..." : "Load more"}
              </button>
            </div>
          )}
        </>
      )}

      {fetchedAny && items.length === 0 && !error && (
        <EmptyState
          title="No results"
          message="Try different keywords, or pick one of the topics above."
        />
      )}

      {selected && (
        <ImageViewer
          items={items}
          selected={selected}
          onChange={setSelected}
          onClose={() => setSelected(null)}
        />
      )}
    </>
  );
}

function Explore() {
  useDocumentTitle("Explore");

  const [input, setInput] = useState("");
  const [topicIndex, setTopicIndex] = useState(0);
  const debouncedInput = useDebounce(input, 500);

  const active = debouncedInput.trim()
    ? { query: debouncedInput.trim() }
    : TOPICS[topicIndex];
  const queryKey = `${active.query}|${active.center ?? ""}`;

  return (
    <main>
      <h1>Explore NASA's Archive</h1>

      <input
        type="text"
        placeholder="Search images..."
        aria-label="Search NASA images"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <div className="topics">
        {TOPICS.map((topic, i) => (
          <button
            key={topic.label}
            onClick={() => {
              setInput("");
              setTopicIndex(i);
            }}
            disabled={!input && topicIndex === i}
          >
            {topic.label}
          </button>
        ))}
      </div>

      <Results key={queryKey} active={active} />
    </main>
  );
}

export default Explore;