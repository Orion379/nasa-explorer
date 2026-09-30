import { useFavorites } from "../context/FavoritesContext";

function ImageCard({ item, onSelect }) {
  const { toggleFavorite, isFavorite } = useFavorites();
  const favorited = isFavorite(item.id);

  return (
    <article className="image-card">
      <div onClick={() => onSelect(item)}>
        {item.thumbnail ? (
          <img src={item.thumbnail} alt={item.title} loading="lazy" />
        ) : (
          <div className="image-card__placeholder">No preview</div>
        )}
        <h3>{item.title}</h3>
        {item.date && <p>{item.date}</p>}
      </div>

      <button
        className="favorite-btn"
        onClick={(e) => {
          e.stopPropagation();
          toggleFavorite(item);
        }}
        aria-label={favorited ? "Remove from favorites" : "Add to favorites"}
      >
        {favorited ? "♥" : "♡"}
      </button>
    </article>
  );
}

export default ImageCard;