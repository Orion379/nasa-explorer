import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import MarsGallery from "./pages/MarsGallery";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/mars" element={<MarsGallery />} />
      </Route>
    </Routes>
  );
}

export default App;