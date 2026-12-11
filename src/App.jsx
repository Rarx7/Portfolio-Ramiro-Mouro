import { lazy, Suspense, useState } from "react";
import Reveal from "./components/Reveal.jsx";
import LazyImg from "./components/LazyImg.jsx";
import { PROFILE, PROJECTS, SKILLS } from "./data/content.js";

// El modal se descarga recién cuando se abre un proyecto
const Modal = lazy(() => import("./components/Modal.jsx"));

export default function App() {
  const [open, setOpen] = useState(null);
  return (
    <>
      <nav>
        <div className="wrap">
          <b>{PROFILE.name.slice(0, 2)}<span className="red">{PROFILE.name.slice(2)}</span></b>
          <div>
            <a href="#sobre">Sobre mí</a><a href="#proyectos">Proyectos</a>
            <a href="#skills">Skills</a><a href="#contacto">Contacto</a>
          </div>
        </div>
      </nav>

      <header className="hero">
        <div className="wrap">
          <Reveal><span className="eyebrow">Game Developer</span></Reveal>
          <Reveal delay={100}><h1>Creo mundos<br />que se <span className="red">juegan.</span></h1></Reveal>
          <Reveal delay={200}><p>Desarrollador de videojuegos recién egresado, con ganas de aprender, colaborar y construir experiencias memorables.</p></Reveal>
          <Reveal delay={300} className="btns">
            <a className="btn fill" href="#proyectos">Ver proyectos</a>
            <a className="btn" href="#contacto">Contactame</a>
          </Reveal>
        </div>
      </header>

      <section id="sobre">
        <div className="wrap about">
          <Reveal>
            <span className="eyebrow">Sobre mí</span>
            <h2>Quién <span>soy</span></h2>
            <p style={{ color: "var(--muted)" }}>Escribí acá una breve presentación: qué te apasiona del desarrollo de videojuegos, cómo trabajás en equipo y qué buscás en tu primera experiencia profesional.</p>
          </Reveal>
          <Reveal delay={150} className="card">
            <small>Formación</small>
            <h3 style={{ margin: "4px 0" }}>{PROFILE.degree}</h3>
            <small>{PROFILE.school}</small>
          </Reveal>
        </div>
      </section>

      <section id="proyectos">
        <div className="wrap">
          <Reveal><span className="eyebrow">Trabajo</span><h2>Proyectos <span>destacados</span></h2></Reveal>
          <div className="grid">
            {PROJECTS.map((p, i) => (
              <Reveal key={p.id} as="button" delay={i * 120}
                      className={"card proj" + (p.big ? " big" : "")} onClick={() => setOpen(p)}>
                <LazyImg src={p.img} alt={p.title} />
                <div className="meta">
                  <h3>{p.title}</h3>
                  <small style={{ color: "var(--muted)" }}>{p.desc}</small>
                  <div>{p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="skills">
        <div className="wrap">
          <Reveal><span className="eyebrow">Herramientas</span><h2>Skills</h2></Reveal>
          <Reveal delay={100} className="skills">{SKILLS.map((s) => <span key={s}>{s}</span>)}</Reveal>
        </div>
      </section>

      <section id="contacto">
        <div className="wrap" style={{ textAlign: "center" }}>
          <Reveal>
            <span className="eyebrow">Contacto</span>
            <h2>Trabajemos <span>juntos</span></h2>
            <p style={{ color: "var(--muted)" }}>Estoy abierto a oportunidades y colaboraciones.</p>
            <div className="btns" style={{ justifyContent: "center" }}>
              <a className="btn fill" href={"mailto:" + PROFILE.email}>{PROFILE.email}</a>
              <a className="btn" href={PROFILE.linkedin}>LinkedIn</a>
              <a className="btn" href={PROFILE.github}>GitHub</a>
            </div>
          </Reveal>
        </div>
      </section>

      <footer>© 2026 · Hecho con React + Vite</footer>

      {open && (
        <Suspense fallback={null}>
          <Modal project={open} onClose={() => setOpen(null)} />
        </Suspense>
      )}
    </>
  );
}
