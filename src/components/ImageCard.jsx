import { useState } from "react";
import { useFavorites } from "../context/FavoritesContext";

function ImageCard({ item, onSelect }) {
  const { toggleFavorite, isFavorite } = useFavorites();
  const favorited = isFavorite(item.id);
  const [loaded, setLoaded] = useState(false);

  return (
    <article className="image-card">
      <button
        className="image-card__open"
        onClick={() => onSelect(item)}
        aria-label={`View ${item.title}`}
      >
        {item.thumbnail ? (
          <img
            className={loaded ? "loaded" : ""}
            src={item.thumbnail}
            alt={item.title}
            loading="lazy"
            onLoad={() => setLoaded(true)}
            onError={() => setLoaded(true)}
          />
        ) : (
          <div className="image-card__placeholder">No preview</div>
        )}
        <div className="image-card__overlay">
          <h3>{item.title}</h3>
          {item.date && <p>{item.date}</p>}
        </div>
      </button>

      <button
        className="favorite-btn"
        onClick={() => toggleFavorite(item)}
        aria-label={favorited ? "Remove from favorites" : "Add to favorites"}
      >
        {favorited ? "♥" : "♡"}
      </button>
    </article>
  );
}

export default ImageCard;