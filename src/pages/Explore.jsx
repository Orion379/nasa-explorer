import { useState } from "react";
import useFetch from "../hooks/useFetch";
import useDebounce from "../hooks/useDebounce";
import { buildSearchUrl, normalizeSearch } from "../api/nasaLibrary";
import ImageGrid from "../components/ImageGrid";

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
  const debouncedInput = useDebounce(input, 500);

  const active = debouncedInput.trim()
    ? { query: debouncedInput }
    : TOPICS[topicIndex];

  const { data, loading, error } = useFetch(buildSearchUrl(active));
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

      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}
      {!loading && !error && search && (
        <>
          <p>{search.totalHits} results</p>
          <ImageGrid items={search.results} />
        </>
      )}
    </main>
  );
}

export default Explore;