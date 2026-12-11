import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import LazyMedia from "../components/LazyMedia.jsx";
import { PROJECTS } from "../data/content.js";

export default function Project() {
  const { slug } = useParams();
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  const [sel, setSel] = useState(0);
  if (idx < 0) return <Navigate to="/" replace />;

  const p = PROJECTS[idx];
  const prev = PROJECTS[(idx + PROJECTS.length - 1) % PROJECTS.length];
  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  const current = p.media[Math.min(sel, p.media.length - 1)];

  return (
    <div className="wrap">
      <Link to="/" state={{ scroll: "proyectos" }} className="back">← Volver a proyectos</Link>
      <div className="pgrid">
        <Reveal>
          {/* key fuerza a recargar el video al cambiar de miniatura */}
          <LazyMedia key={current} name={current} alt={p.title} fit="contain"
                     className={"gallery-main" + (p.portrait ? " portrait" : "")} />
          {p.media.length > 1 && (
            <div className="thumbs">
              {p.media.map((m, i) => (
                <button key={m} className={"thumb" + (i === sel ? " on" : "")} onClick={() => setSel(i)} aria-label={"Ver clip " + (i + 1)}>
                  <img src={`/media/${m}.jpg`} alt="" loading="lazy" decoding="async" />
                </button>
              ))}
            </div>
          )}
        </Reveal>

        <Reveal delay={150} className="pinfo">
          <span className="eyebrow">{p.tagline}</span>
          <h1>{p.title}</h1>
          <small className="ctx">{p.context}</small>
          <p>{p.desc}</p>
          <div>{p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
          <div className="info">
            <h4>Mi rol</h4><p>{p.role}</p>
            <h4>Problema</h4><p>{p.problem}</p>
            <h4>Solución</h4><p>{p.solution}</p>
          </div>
          <div className="dl">
            {p.downloads.length ? p.downloads.map((d) => (
              <a key={d.url || d.file} className="btn fill" href={d.url || "/downloads/" + d.file} download target="_blank" rel="noopener">⬇ Descargar · {d.label}</a>
            )) : <span className="btn off">Descarga próximamente</span>}
          </div>
        </Reveal>
      </div>

      <div className="pnav">
        <Link to={"/proyecto/" + prev.slug}>← {prev.title}</Link>
        <Link to={"/proyecto/" + next.slug}>{next.title} →</Link>
      </div>
    </div>
  );
}
