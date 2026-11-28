import { useState } from "react";
import { useFavorites } from "../context/FavoritesContext";
import ImageGrid from "../components/ImageGrid";
import ImageViewer from "../components/ImageViewer";
import EmptyState from "../components/EmptyState";
import useDocumentTitle from "../hooks/useDocumentTitle";

function Favorites() {
  useDocumentTitle("Favorites");
  const { favorites } = useFavorites();
  const [selected, setSelected] = useState(null);

  return (
    <main>
      <h1>Favorites</h1>

      {favorites.length === 0 ? (
        <EmptyState
          icon="♡"
          title="No favorites yet"
          message="Tap the heart on any image to save it here."
          actionLabel="Explore images"
          actionTo="/explore"
        />
      ) : (
        <ImageGrid items={favorites} onSelect={setSelected} />
      )}

      {selected && (
        <ImageViewer
          items={favorites}
          selected={selected}
          onChange={setSelected}
          onClose={() => setSelected(null)}
        />
      )}
    </main>
  );
}

export default Favorites;