import { education } from "../data";

export default function Education() {
  return (
    <section id="education" className="section section--alt reveal">
      <div className="container">
        <div className="section__head">
          <p className="section__kicker">Parcours</p>
          <h2 className="section__title">Formation académique</h2>
        </div>

        <div className="timeline">
          {education.map((e, i) => {
            const parts = e.degree.split(" — ");
            const isLicenceYear = /^(1ère|2ème|3ème) année/i.test(e.degree);
            return (
              <div key={i} className="timeline__item">
                <div className="timeline__dot" />
                <div className="timeline__content card">
                  <h3>
                    {isLicenceYear ? <span className="timeline__year">{parts[0]}</span> : parts[0]}
                    {parts.length > 1 ? ` — ${parts.slice(1).join(" — ")}` : ""}
                  </h3>
                  <p className="timeline__school">{e.school}</p>
                  <p className="timeline__period">{e.period}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
