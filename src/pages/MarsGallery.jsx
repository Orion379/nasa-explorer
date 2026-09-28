import useFetch from "../hooks/useFetch";
import { buildSearchUrl, normalizeSearch } from "../api/nasaLibrary";
import ImageGrid from "../components/ImageGrid";

function MarsGallery() {
  const { data, loading, error } = useFetch(
    buildSearchUrl({ query: "mars", center: "JPL" })
  );
  const search = normalizeSearch(data);

  return (
    <main>
      <h1>Mars Gallery</h1>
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

export default MarsGallery;