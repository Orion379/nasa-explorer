import { createContext, useContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useLocalStorage("nasa-favorites", []);

  function toggleFavorite(item) {
    setFavorites((prev) => {
      const exists = prev.some((f) => f.id === item.id);
      return exists
        ? prev.filter((f) => f.id !== item.id)
        : [...prev, item];
    });
  }

  function isFavorite(id) {
    return favorites.some((f) => f.id === id);
  }

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

// Custom hook so components never import useContext + FavoritesContext directly
export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites must be used inside a FavoritesProvider");
  }
  return context;
}