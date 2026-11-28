import { person } from "../data";
import AnimeDecorations from "./AnimeDecorations";

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero__bg" />
      <AnimeDecorations />
      <svg className="hero__sparkles" aria-hidden="true" viewBox="0 0 800 600" preserveAspectRatio="none">
        <g className="sparkle sparkle--1"><path d="M50,80 L54,92 L66,96 L54,100 L50,112 L46,100 L34,96 L46,92 Z" fill="var(--primary)" opacity="0.6" /></g>
        <g className="sparkle sparkle--2"><path d="M720,120 L724,132 L736,136 L724,140 L720,152 L716,140 L704,136 L716,132 Z" fill="var(--accent)" opacity="0.5" /></g>
        <g className="sparkle sparkle--3"><path d="M680,480 L683,489 L692,492 L683,495 L680,504 L677,495 L668,492 L677,489 Z" fill="var(--primary-2)" opacity="0.4" /></g>
        <g className="sparkle sparkle--4"><circle cx="120" cy="400" r="3" fill="var(--primary)" opacity="0.3" /></g>
        <g className="sparkle sparkle--5"><circle cx="600" cy="60" r="2" fill="var(--accent)" opacity="0.4" /></g>
      </svg>
      <div className="hero__content">
        <div className="hero__avatar">
          <img src={`${import.meta.env.BASE_URL}avatar.svg`} alt={`${person.firstName} ${person.lastName}`} />
        </div>
        <p className="hero__kicker">{person.available}</p>
        <h1 className="hero__title">
          {person.firstName} <span className="hero__accent">{person.lastName}</span>
        </h1>
        <h2 className="hero__subtitle">{person.title}</h2>
        <p className="hero__tagline">{person.tagline}</p>

        <div className="hero__actions">
          <button
            className="btn btn--primary"
            onClick={() => document.getElementById("projects").scrollIntoView({ behavior: "smooth" })}
          >
            Voir mes projets
          </button>
          <a className="btn btn--ghost" href={`${import.meta.env.BASE_URL}cv.pdf`} download>
            Télécharger mon CV
          </a>
          <button
            className="btn btn--ghost"
            onClick={() => document.getElementById("contact").scrollIntoView({ behavior: "smooth" })}
          >
            Me contacter
          </button>
        </div>

        <div className="hero__meta">
          <span>📍 {person.location}</span>
          <span>✉ {person.email}</span>
          <a href="https://www.linkedin.com/in/kanto-fitahiana-andriakotoharison-7a57b5361" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://github.com/Harison788" target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <span />
      </div>
    </section>
  );
}
