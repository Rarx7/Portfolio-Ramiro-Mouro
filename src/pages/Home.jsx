import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import LazyMedia from "../components/LazyMedia.jsx";
import {
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  DownloadIcon,
} from "../components/Icons.jsx";
import EmailButton from "../components/EmailButton.jsx";
import {
  PROFILE,
  BIO,
  EDUCATION,
  ENGLISH,
  SKILL_GROUPS,
  PROJECTS,
} from "../data/content.js";

// El proyecto destacado va primero y ocupa todo el ancho
const ORDERED = [...PROJECTS].sort(
  (a, b) => Number(!!b.featured) - Number(!!a.featured),
);

// Convierte **texto** en negrita
const rich = (s) =>
  s.split("**").map((t, i) =>
    i % 2 ? (
      <b key={i} style={{ color: "var(--text)" }}>
        {t}
      </b>
    ) : (
      t
    ),
  );

const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${PROFILE.email}&su=${encodeURIComponent("Contacto desde tu portfolio")}`;

export default function Home() {
  return (
    <>
      <header className="hero">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">{PROFILE.role}</span>
          </Reveal>
          <Reveal delay={100}>
            <h1>
              Creo mundos
              <br />
              que se <span className="red">juegan.</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p>
              Hola, soy{" "}
              <b style={{ color: "var(--text)" }}>{PROFILE.fullName}</b>.
              Graduado en Diseño y Programación de Simuladores Virtuales, con
              base en Buenos Aires.
            </p>
          </Reveal>
          <Reveal delay={250}>
            <span className="avail">{PROFILE.availability}</span>
          </Reveal>
          <Reveal delay={300} className="btns">
            <a
              className="btn fill"
              href="#/proyectos"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("proyectos")
                  .scrollIntoView({ behavior: "smooth" });
              }}
            >
              Ver proyectos
            </a>
            <a
              className="btn"
              href={PROFILE.cv}
              download="CV-Ramiro-Mouro.pdf"
              target="_blank"
              rel="noopener"
            >
              <DownloadIcon />
              Descargar CV
            </a>
            <a
              className="btn"
              href="#/contacto"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("contacto")
                  .scrollIntoView({ behavior: "smooth" });
              }}
            >
              <MailIcon />
              Contactame
            </a>
          </Reveal>
        </div>
      </header>

      <section id="sobre">
        <div className="wrap about">
          <Reveal>
            <span className="eyebrow">Sobre mí</span>
            <h2>
              Quién <span>soy</span>
            </h2>
            {BIO.map((t, i) => (
              <p key={i} style={{ color: "var(--muted)" }}>
                {rich(t)}
              </p>
            ))}
          </Reveal>
          <div className="side">
            <Reveal delay={150} className="card">
              <small>Formación</small>
              {EDUCATION.map((e) => (
                <div className="edu" key={e.title}>
                  <b>{e.title}</b>
                  <small>
                    {e.where} · <span className="red">{e.status}</span>
                  </small>
                </div>
              ))}
            </Reveal>
            <Reveal delay={250} className="card">
              <small>Idiomas</small>
              <h3 style={{ margin: "4px 0" }}>{ENGLISH.level}</h3>
              <small>{ENGLISH.detail}</small>
              <div className="btns" style={{ marginTop: 16 }}>
                <a
                  className="btn fill"
                  href={ENGLISH.pdf}
                  target="_blank"
                  rel="noopener"
                >
                  Ver certificado
                </a>
                <a
                  className="btn"
                  href={ENGLISH.verify}
                  target="_blank"
                  rel="noopener"
                >
                  Verificar
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="proyectos">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">Trabajo</span>
            <h2>
              Proyectos <span>destacados</span>
            </h2>
          </Reveal>
          <div className="grid">
            {ORDERED.map((p, i) => (
              <Reveal
                key={p.slug}
                delay={(i % 3) * 120}
                className={p.featured ? "big" : ""}
              >
                <Link
                  to={"/proyecto/" + p.slug}
                  className="card proj"
                  style={{ display: "block" }}
                >
                  {p.featured && (
                    <span className="badge">★ Proyecto final</span>
                  )}
                  <LazyMedia name={p.media[0]} alt={p.title} />
                  <div className="meta">
                    <h3>{p.title}</h3>
                    <small style={{ color: "var(--muted)" }}>{p.tagline}</small>
                    <div>
                      {p.tags.map((t) => (
                        <span className="tag" key={t}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="skills">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">Stack técnico</span>
            <h2>
              Skills y <span>herramientas</span>
            </h2>
          </Reveal>
          {SKILL_GROUPS.map((g, i) => (
            <Reveal key={g.label} delay={i * 80}>
              <div className="sgroup">{g.label}</div>
              <div className="skills" style={{ marginTop: 10 }}>
                {g.items.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="contacto">
        <div className="wrap" style={{ textAlign: "center" }}>
          <Reveal>
            <span className="eyebrow">Contacto</span>
            <h2>
              Trabajemos <span>juntos</span>
            </h2>
            <p style={{ color: "var(--muted)" }}>
              {PROFILE.availability}.<br />
              {PROFILE.location}
            </p>
            <div className="btns" style={{ justifyContent: "center" }}>
              <EmailButton email={PROFILE.email} />
              <a className="btn" href={gmail} target="_blank" rel="noopener">
                <MailIcon />
                Abrir en Gmail
              </a>
              <a
                className="btn"
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener"
              >
                <LinkedinIcon />
                LinkedIn
              </a>
              <a
                className="btn"
                href={PROFILE.github}
                target="_blank"
                rel="noopener"
              >
                <GithubIcon />
                GitHub
              </a>
              <a
                className="btn"
                href={PROFILE.cv}
                download="CV-Ramiro-Mouro.pdf"
                target="_blank"
                rel="noopener"
              >
                <DownloadIcon />
                Descargar CV
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
