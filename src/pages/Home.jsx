 import { useState, useEffect } from "react";
import useFetch from "../hooks/useFetch";
import { buildApodUrl, normalizeApod } from "../api/apod";
import ApodViewer from "../components/ApodViewer";
import Skeleton from "../components/Skeleton";

const today = new Date().toISOString().slice(0, 10);

function dateMinusDays(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);
}

function Home() {
  const [date, setDate] = useState("");
  const [fallbackDays, setFallbackDays] = useState(0); // how many days back we've tried

  const activeDate = date || (fallbackDays > 0 ? dateMinusDays(fallbackDays) : "");
  const { data, loading, error, retry } = useFetch(buildApodUrl(activeDate));
  const apod = normalizeApod(data);

  // If the current entry is broken and we're on "today" mode, step back a day and try again.
  useEffect(() => {
    if (!date && apod && !apod.isRenderable && fallbackDays < 5) {
      setFallbackDays((d) => d + 1);
    }
  }, [apod, date, fallbackDays]);

  return (
    <main>
      <label>
        Pick a date:{" "}
        <input
          type="date"
          value={date}
          min="1995-06-16"
          max={today}
          onChange={(e) => {
            setDate(e.target.value);
            setFallbackDays(0); // reset fallback when user picks manually
          }}
        />
      </label>

      {loading && <Skeleton height="400px" />}

      {error && (
        <div>
          <p>Error: {error}</p>
          <button onClick={retry}>Try again</button>
        </div>
      )}

      {!loading && !error && apod && (
        <>
          {!date && fallbackDays > 0 && apod.isRenderable && (
            <p>
              <em>
                Today's picture is temporarily unavailable, showing the
                picture from {fallbackDays} day{fallbackDays > 1 ? "s" : ""} ago instead.
              </em>
            </p>
          )}
          <ApodViewer apod={apod} />
        </>
      )}
    </main>
  );
}

export default Home;