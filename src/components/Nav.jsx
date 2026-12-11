import { useLocation, useNavigate } from "react-router-dom";
import { PROFILE } from "../data/content.js";

const LINKS = [["sobre", "Sobre mí"], ["proyectos", "Proyectos"], ["skills", "Skills"], ["contacto", "Contacto"]];

export default function Nav() {
  const nav = useNavigate();
  const { pathname } = useLocation();

  // Desde la home hace scroll; desde un proyecto vuelve a la home y luego baja a la sección
  const go = (id) => (e) => {
    e.preventDefault();
    if (pathname === "/") document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    else nav("/", { state: { scroll: id } });
  };

  return (
    <nav>
      <div className="wrap">
        <b>{PROFILE.first}<span className="red">{PROFILE.last}</span></b>
        <div>{LINKS.map(([id, t]) => <a key={id} href={"#/" + id} onClick={go(id)}>{t}</a>)}</div>
      </div>
    </nav>
  );
}
