import { useEffect } from "react";
import LazyImg from "./LazyImg.jsx";

export default function Modal({ project: p, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="modal" onClick={onClose}>
      <div className="box" onClick={(e) => e.stopPropagation()}>
        <LazyImg src={p.img} alt={p.title} />
        <div className="body">
          <button className="close" onClick={onClose} aria-label="Cerrar">×</button>
          <h3 className="red" style={{ marginTop: 0 }}>{p.title}</h3>
          <p>{p.desc}</p>
          <p style={{ color: "var(--muted)" }}>{p.role}</p>
          {p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
        </div>
      </div>
    </div>
  );
}
