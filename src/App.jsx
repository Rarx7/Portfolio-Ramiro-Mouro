import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Nav from "./components/Nav.jsx";
import Home from "./pages/Home.jsx";
import Project from "./pages/Project.jsx";

export default function App() {
  const { pathname, state } = useLocation();

  // Al cambiar de página: arriba de todo (salvo que se pida una sección)
  useEffect(() => {
    if (state?.scroll) setTimeout(() => document.getElementById(state.scroll)?.scrollIntoView(), 50);
    else window.scrollTo(0, 0);
  }, [pathname, state]);

  return (
    <>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/proyecto/:slug" element={<Project />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <footer>© 2026 Ramiro Mouro · Hecho con React + Vite</footer>
    </>
  );
}
