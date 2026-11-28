import { useEffect } from "react";
import Modal from "./Modal";
import { useFavorites } from "../context/FavoritesContext";

function ImageViewer({ items, selected, onChange, onClose }) {
  const { toggleFavorite, isFavorite } = useFavorites();

  const index = items.findIndex((i) => i.id === selected.id);
  const prev = index > 0 ? items[index - 1] : null;
  const next = index !== -1 && index < items.length - 1 ? items[index + 1] : null;

  useEffect(() => {
    function handleKey(e) {
      if (e.key === "ArrowLeft" && prev) onChange(prev);
      if (e.key === "ArrowRight" && next) onChange(next);
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [prev, next, onChange]);

  return (
    <Modal onClose={onClose}>
      <img src={selected.thumbnail} alt={selected.title} />
      <h2>{selected.title}</h2>
      {selected.photographer && <p>By {selected.photographer}</p>}
      {selected.date && <p>{selected.date}</p>}
      <p>{selected.description}</p>

      <div className="viewer-nav">
        <button onClick={() => prev && onChange(prev)} disabled={!prev}>
          ← Previous
        </button>
        <button onClick={() => toggleFavorite(selected)}>
          {isFavorite(selected.id) ? "♥ Saved" : "♡ Save"}
        </button>
        <button onClick={() => next && onChange(next)} disabled={!next}>
          Next →
        </button>
      </div>
    </Modal>
  );
}

export default ImageViewer;