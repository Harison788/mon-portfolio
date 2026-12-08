import { useEffect, useState } from "react";
import { projects } from "../data";

export default function Projects() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (!active) return;
    const onKey = (e) => {
      if (e.key === "Escape") setActive(null);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active]);

  const imgSrc = (p) => `${import.meta.env.BASE_URL}${p.image.replace(/^\//, "")}`;

  return (
    <section id="projects" className="section reveal">
      <div className="container">
        <div className="section__head">
          <p className="section__kicker">Projets</p>
          <h2 className="section__title">Réalisations académiques</h2>
          <p className="projects__hint">Clique sur un projet pour l'ouvrir</p>
        </div>

        <div className="projects__grid">
          {projects.map((p) => {
            const Wrapper = p.link ? "a" : "article";
            return (
              <Wrapper
                key={p.title}
                className="card project-card project-card--clickable"
                {...(p.link
                  ? { href: p.link, target: "_blank", rel: "noreferrer" }
                  : {
                      role: "button",
                      tabIndex: 0,
                      onClick: () => setActive(p),
                      onKeyDown: (e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActive(p);
                        }
                      },
                    })}
              >
                {p.image && (
                  <div className="project-card__image">
                    <img src={imgSrc(p)} alt={`Aperçu du projet ${p.title}`} />
                    <span className="project-card__overlay">
                      {p.link ? "Ouvrir le projet ↗" : "Voir le projet →"}
                    </span>
                  </div>
                )}
                <div className="project-card__head">
                  <h3>{p.title}</h3>
                  <span className="project-card__role">{p.role}</span>
                </div>
                <p className="project-card__period">{p.period}</p>
                <p className="project-card__desc">{p.description}</p>
                <div className="project-card__tech">
                  {p.tech.map((t) => (
                    <span key={t} className="tech-tag">{t}</span>
                  ))}
                </div>
              </Wrapper>
            );
          })}
        </div>
      </div>

      {active && (
        <div className="project-modal" role="dialog" aria-modal="true" aria-label={active.title} onClick={() => setActive(null)}>
          <div className="project-modal__panel" onClick={(e) => e.stopPropagation()}>
            <button className="project-modal__close" onClick={() => setActive(null)} aria-label="Fermer">
              ×
            </button>
            {active.image && (
              <div className="project-modal__image">
                <img src={imgSrc(active)} alt={`Aperçu du projet ${active.title}`} />
              </div>
            )}
            <div className="project-modal__body">
              <h3>{active.title}</h3>
              <p className="project-modal__role">
                {active.role} · <span>{active.period}</span>
              </p>
              <p className="project-modal__desc">{active.description}</p>
              <div className="project-card__tech">
                {active.tech.map((t) => (
                  <span key={t} className="tech-tag">{t}</span>
                ))}
              </div>
              {active.link && (
                <a className="btn btn--primary project-modal__link" href={active.link} target="_blank" rel="noreferrer">
                  Voir le projet en ligne
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
