import { useState } from "react";
import useFetch from "../hooks/useFetch";
import { buildApodUrl, normalizeApod } from "../api/apod";
import ApodViewer from "../components/ApodViewer";

const today = new Date().toISOString().slice(0, 10);

function Home() {
  const [date, setDate] = useState("");
  const { data, loading, error } = useFetch(buildApodUrl(date));
  const apod = normalizeApod(data);

  return (
    <main>
      <label>
        Pick a date:{" "}
        <input
          type="date"
          value={date}
          min="1995-06-16"
          max={today}
          onChange={(e) => setDate(e.target.value)}
        />
      </label>

      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}
      {!loading && !error && apod && <ApodViewer apod={apod} />}
    </main>
  );
}

export default Home;