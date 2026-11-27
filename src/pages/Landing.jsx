import { Link } from "react-router-dom";

const FEATURES = [
  {
    to: "/today",
    title: "Today's Picture",
    description: "NASA's Astronomy Picture of the Day, with an archive going back to 1995.",
  },
  {
    to: "/explore",
    title: "Explore",
    description: "Search NASA's full image and video library, or browse by topic.",
  },
  {
    to: "/favorites",
    title: "Favorites",
    description: "Save images you love and revisit them anytime — stored right in your browser.",
  },
];

function Landing() {
  return (
    <main>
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

      <section className="feature-grid">
        {FEATURES.map((f) => (
          <Link to={f.to} key={f.to} className="feature-card">
            <h2>{f.title}</h2>
            <p>{f.description}</p>
          </Link>
        ))}
      </section>
    </main>
  );
}

export default Landing;