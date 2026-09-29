import { useState } from "react";
import useFetch from "../hooks/useFetch";
import useDebounce from "../hooks/useDebounce";
import { buildSearchUrl, normalizeSearch } from "../api/nasaLibrary";
import ImageGrid from "../components/ImageGrid";
import Modal from "../components/Modal";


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
  const [selected, setSelected] = useState(null); // NEW
  const debouncedInput = useDebounce(input, 500);

  const active = debouncedInput.trim()
    ? { query: debouncedInput }
    : TOPICS[topicIndex];

  const { data, loading, error } = useFetch(buildSearchUrl(active));
  const search = normalizeSearch(data);

  return (
    <main>
      {/* ...search box and topic buttons unchanged... */}

      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}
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