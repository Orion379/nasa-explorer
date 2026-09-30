import { useState } from "react";
import useFetch from "../hooks/useFetch";
import useDebounce from "../hooks/useDebounce";
import { buildSearchUrl, normalizeSearch } from "../api/nasaLibrary";
import ImageGrid from "../components/ImageGrid";
import Modal from "../components/Modal";
import Skeleton from "../components/Skeleton";

const TOPICS = [
  { label: "Mars", query: "mars", center: "JPL" },
  { label: "Jupiter", query: "jupiter" },
  { label: "Hubble", query: "hubble nebula" },
  { label: "Earth", query: "earth from space" },
  { label: "Moon", query: "apollo moon" },
];

function Explore() {
  const [input, setInput] = useState("");
  const [topicIndex, setTopicIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const debouncedInput = useDebounce(input, 500);

  const active = debouncedInput.trim()
    ? { query: debouncedInput }
    : TOPICS[topicIndex];

  const { data, loading, error, retry } = useFetch(buildSearchUrl(active));
  const search = normalizeSearch(data);

  return (
    <main>
      <h1>Explore NASA's Archive</h1>

      <input
        type="text"
        placeholder="Search images..."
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

      {loading && (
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

      {!loading && !error && search && (
        <>
          <p>{search.totalHits} results</p>
          <ImageGrid items={search.results} onSelect={setSelected} />
        </>
      )}

      {selected && (
        <Modal onClose={() => setSelected(null)}>
          <img src={selected.thumbnail} alt={selected.title} />
          <h2>{selected.title}</h2>
          {selected.photographer && <p>By {selected.photographer}</p>}
          {selected.date && <p>{selected.date}</p>}
          <p>{selected.description}</p>
        </Modal>
      )}
    </main>
  );
}

export default Explore;