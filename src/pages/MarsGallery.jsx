import useFetch from "../hooks/useFetch";
import { buildSearchUrl, normalizeSearch } from "../api/nasaLibrary";

function MarsGallery() {
  const { data, loading, error } = useFetch(buildSearchUrl({ query: "mars", center: "JPL" }));
  const search = normalizeSearch(data);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <p>{search.totalHits} results</p>
      {search.results.map((item) => (
        <div key={item.id}>
          <img src={item.thumbnail} alt={item.title} width="200" />
          <p>{item.title}</p>
        </div>
      ))}
    </div>
  );
}

export default MarsGallery;