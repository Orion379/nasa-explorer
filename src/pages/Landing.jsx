 import { Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { buildSearchUrl, normalizeSearch } from "../api/nasaLibrary";

const FEATURES = [
  {
    to: "/discover",
    title: "Discover",
    description: "A featured image from NASA's archive each day, with more to explore on the same topic.",
  },
  {
    to: "/explore",
    title: "Explore",
    description: "Search NASA's full image and video library, or browse by topic.",
  },
  {
    to: "/favorites",
    title: "Favorites",
    description: "Save images you love and revisit them anytime, stored right in your browser.",
  },
];

// Renders nothing at all if the request fails, so the landing page can never show an error.
function FreshStrip() {
  const { data, error } = useFetch(
    buildSearchUrl({ query: "james webb nebula", pageSize: 10 })
  );
  const search = normalizeSearch(data);
  const items = search?.results.filter((item) => item.thumbnail) ?? [];

  if (error || items.length === 0) return null;

  return (
    <section className="fresh">
      <h2>Fresh from the archive</h2>
      <div className="fresh-strip">
        {items.map((item) => (
          <Link key={item.id} to="/explore" className="fresh-item">
            <img src={item.thumbnail} alt={item.title} loading="lazy" />
            <span>{item.title}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Landing() {
  useDocumentTitle();

  return (
    <>
      <section className="hero">
        <h1>Explore the Universe, Curated by NASA</h1>
        <p className="hero-subtitle">
          Browse daily astronomy pictures, search decades of NASA's image archive,
          and build your own collection of favorites.
        </p>
        <Link to="/explore" className="hero-cta">
          Start Exploring
        </Link>
      </section>

      <main>
        <section className="feature-grid">
          {FEATURES.map((f) => (
            <Link to={f.to} key={f.to} className="feature-card">
              <h2>{f.title}</h2>
              <p>{f.description}</p>
            </Link>
          ))}
        </section>

        <FreshStrip />
      </main>
    </>
  );
}

export default Landing;