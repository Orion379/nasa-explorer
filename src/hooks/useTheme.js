import { useEffect } from "react";
import useLocalStorage from "./useLocalStorage";

export default function useTheme() {
  const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches;
  const [theme, setTheme] = useLocalStorage("nasa-theme", prefersDark ? "dark" : "light");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggle = () => setTheme((t) => (t === "dark" ? "light" : "dark"));
  return { theme, toggle };
}