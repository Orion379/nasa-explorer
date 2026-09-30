import { useFavorites } from "../context/FavoritesContext";
import ImageGrid from "../components/ImageGrid";
import { useState } from "react";
import Modal from "../components/Modal";

function Favorites() {
  const { favorites } = useFavorites();
  const [selected, setSelected] = useState(null);

  return (
    <main>
      <h1>Favorites</h1>
      <ImageGrid items={favorites} onSelect={setSelected} />

      {selected && (
        <Modal onClose={() => setSelected(null)}>
          <img src={selected.thumbnail} alt={selected.title} />
          <h2>{selected.title}</h2>
          <p>{selected.description}</p>
        </Modal>
      )}
    </main>
  );
}

export default Favorites;