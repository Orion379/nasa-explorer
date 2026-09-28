import useFetch from "./hooks/useFetch";
import { buildApodUrl, normalizeApod } from "./api/apod";

function App() {
  const { data, loading, error } = useFetch(buildApodUrl());

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  const apod = normalizeApod(data);

  return (
    <div>
      <h1>{apod.title}</h1>
      {apod.mediaType === "image" ? (
        <img src={apod.mediaUrl} alt={apod.alt} width="400" />
      ) : (
        <iframe src={apod.mediaUrl} title={apod.title} width="560" height="315" allowFullScreen />
      )}
      <p>{apod.explanation}</p>
    </div>
  );
}

export default App;