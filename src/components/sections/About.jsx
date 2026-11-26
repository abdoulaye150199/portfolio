import SectionLabel from '../ui/SectionLabel';

export default function About({ content, bio }) {
  return <section className="about section" id="about">
    <SectionLabel number="02">À propos</SectionLabel>
    <div className="about-layout">
      <h2 data-reveal>{content.heading}<br /><em>{content.accent}</em></h2>
      <div className="about-copy" data-reveal>
        <p>{bio}</p>
      </div>
    </div>
    <div className="about-stats" data-reveal>
      <div><strong>{content.projects}</strong><span>projets sélectionnés</span></div>
      <div><strong>{content.years}</strong><span>années de pratique</span></div>
      <div><strong>4</strong><span>expertises complémentaires</span></div>
    </div>
    <div className="about-detail-grid">
      <div className="about-services" data-reveal>
        <p className="about-small-label">Ce que je fais <i>01 — 04</i></p>
        {content.services.map((service, index) => <article key={service.title}>
          <span>{String(index + 1).padStart(2, '0')}</span><div><h3>{service.title}</h3><p>{service.description}</p></div><b>↗</b>
        </article>)}
      </div>
      <div className="about-aside">
        <div className="about-values" data-reveal>
          <p className="about-small-label">Mes principes</p>
          {content.values.map((value, index) => <article key={value.title}><span>{String(index + 1).padStart(2, '0')}</span><div><h3>{value.title}</h3><p>{value.description}</p></div></article>)}
        </div>
        <div className="about-industries" data-reveal>
          <p className="about-small-label">Domaines explorés</p>
          <ul>{content.industries.map((industry) => <li key={industry}>{industry}</li>)}</ul>
        </div>
      </div>
    </div>
    <div className="marquee"><div>
      {content.marquee.map((item, index) => <span key={`${item}-${index}`}>{item}<i>✦</i></span>)}
    </div></div>
  </section>;
}
