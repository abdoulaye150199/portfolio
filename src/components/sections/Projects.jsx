import { useEffect, useRef, useState } from 'react';
import SectionLabel from '../ui/SectionLabel';

function isDesignProject(project) {
  return /figma|ux|ui\/ux|photoshop|canva|illustrator/i.test(project.type);
}

function ProjectCase({ project, index, count, onClose, onStep }) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onStep(1);
      if (event.key === 'ArrowLeft') onStep(-1);
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [onClose, onStep]);

  return <div className="case-overlay" role="dialog" aria-modal="true" aria-label={`Projet ${project.name}`} onMouseDown={(event) => {
    if (event.target === event.currentTarget) onClose();
  }}>
    <div className="case-sheet">
      <header className="case-topbar">
        <button className="case-back" type="button" onClick={onClose}><span>←</span> Tous les projets</button>
        <span className="case-count">{String(index + 1).padStart(2, '0')} <i>/</i> {String(count).padStart(2, '0')}</span>
      </header>
      <div className="case-layout">
        <div className="case-copy">
          <p className="case-kicker">{project.year} <i>✳</i> {project.type}</p>
          <h2>{project.name}</h2>
          <p className="case-lead">{project.headline?.join(' ')}</p>
          <div className="case-rule" />
          <div className="case-facts">
            <span>Expertise</span><b>{project.type}</b>
            <span>Année</span><b>{project.year}</b>
          </div>
          <a className="case-visit" href={project.url} target="_blank" rel="noreferrer">Voir le projet <b>↗</b></a>
        </div>
        <figure className="case-visual"><img src={project.image} alt={`Visuel du projet ${project.name}`} /><figcaption>{project.name} · {project.type}</figcaption></figure>
      </div>
      <footer className="case-footer">
        <span>Abdoulaye Diallo <i>—</i> Portfolio</span>
        <div><button type="button" aria-label="Projet précédent" onClick={() => onStep(-1)}>←</button><button type="button" aria-label="Projet suivant" onClick={() => onStep(1)}>→</button></div>
      </footer>
    </div>
  </div>;
}

export default function Projects({ projects }) {
  const [filter, setFilter] = useState('all');
  const [view, setView] = useState('strip');
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedId, setSelectedId] = useState(null);
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const filteredProjects = projects.filter((project) => filter === 'all' || (filter === 'design' ? isDesignProject(project) : !isDesignProject(project)));
  const selectedIndex = filteredProjects.findIndex((project) => project.id === selectedId);
  const selectedProject = filteredProjects[selectedIndex];

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return undefined;
    if (view !== 'strip') {
      section.style.removeProperty('height');
      track.style.removeProperty('transform');
      return undefined;
    }

    let travel = 0;
    let frame;
    const update = () => {
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      const progress = Math.min(Math.max((window.scrollY - sectionTop) / Math.max(travel, 1), 0), 1);
      track.style.transform = `translate3d(${-progress * travel}px, 0, 0)`;

      const center = window.innerWidth / 2 + progress * travel;
      const cards = [...track.querySelectorAll('.gallery-card')];
      let nearestIndex = 0;
      let nearestDistance = Infinity;
      cards.forEach((card, index) => {
        const distance = Math.abs(card.offsetLeft + card.offsetWidth / 2 - center);
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearestIndex = index;
        }
      });
      setActiveIndex((current) => current === nearestIndex ? current : nearestIndex);
    };
    const measure = () => {
      travel = Math.max(0, track.scrollWidth - window.innerWidth);
      section.style.height = `${window.innerHeight + travel}px`;
      update();
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    measure();
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', onScroll);
      section.style.removeProperty('height');
      track.style.removeProperty('transform');
    };
  }, [filter, view, filteredProjects.length]);

  const stepProject = (step) => {
    if (!filteredProjects.length) return;
    const nextIndex = (selectedIndex + step + filteredProjects.length) % filteredProjects.length;
    setSelectedId(filteredProjects[nextIndex].id);
  };

  return <section className={`works section portfolio-gallery is-${view}`} id="projets" ref={sectionRef}>
    <div className="gallery-stage">
    <div className="gallery-heading">
      <SectionLabel number="01">Portfolio sélectionné</SectionLabel>
      <div className="gallery-controls">
        <div className="gallery-filters" role="group" aria-label="Filtrer les projets">
          {[['all', 'Tout'], ['design', 'Design'], ['development', 'Développement']].map(([value, label]) => (
            <button className={filter === value ? 'is-active' : ''} type="button" key={value} onClick={() => setFilter(value)} aria-pressed={filter === value}>{label}<span>{label === 'Tout' ? projects.length : projects.filter((project) => value === 'design' ? isDesignProject(project) : !isDesignProject(project)).length}</span></button>
          ))}
        </div>
        <div className="gallery-views" role="group" aria-label="Disposition des projets">
          <button className={view === 'strip' ? 'is-active' : ''} type="button" aria-label="Vue bandeau" title="Vue bandeau" onClick={() => setView('strip')}>
            <svg viewBox="0 0 22 14" aria-hidden="true"><rect x=".5" y="4" width="3.5" height="6"/><rect x="6.5" y="1.5" width="9" height="11"/><rect x="18" y="4" width="3.5" height="6"/></svg>
          </button>
          <button className={view === 'grid' ? 'is-active' : ''} type="button" aria-label="Vue grille" title="Vue grille" onClick={() => setView('grid')}>
            <svg viewBox="0 0 22 14" aria-hidden="true"><rect x="1.5" y="1.5" width="8.5" height="4.5"/><rect x="12" y="1.5" width="8.5" height="4.5"/><rect x="1.5" y="8" width="8.5" height="4.5"/><rect x="12" y="8" width="8.5" height="4.5"/></svg>
          </button>
        </div>
      </div>
    </div>
    <div className="gallery-title-row"><h2>Du concept <em>au concret.</em></h2><p>Une sélection de projets conçus avec attention, du premier croquis à la mise en ligne.</p></div>
    <div className="gallery-track" aria-live="polite" ref={trackRef}>
      {filteredProjects.map((project, index) => (
        <button className={`gallery-card ${index === activeIndex ? 'is-active' : index === activeIndex - 1 ? 'is-left' : index === activeIndex + 1 ? 'is-right' : index < activeIndex ? 'is-far-left' : 'is-far-right'}`} type="button" key={project.id} onClick={() => setSelectedId(project.id)} style={{ '--card-accent': project.color, '--card-ink': project.ink }}>
          <span className="gallery-card-image"><img src={project.image} alt={`Aperçu de ${project.name}`} loading="lazy"/><i className="gallery-card-shade"/><span className="gallery-card-index">{String(index + 1).padStart(2, '0')} <i>✳</i> {project.year}</span><b className="gallery-card-open">↗</b></span>
          <span className="gallery-card-info"><span><strong>{project.name}</strong><small>{project.type}</small></span><i>Ouvrir le projet</i></span>
        </button>
      ))}
    </div>
    <div className="gallery-bottom"><span>{String(filteredProjects.length).padStart(2, '0')} projets</span><span>Défiler pour explorer <b>↓</b></span></div>
    </div>
    {selectedProject && <ProjectCase project={selectedProject} index={selectedIndex} count={filteredProjects.length} onClose={() => setSelectedId(null)} onStep={stepProject} />}
  </section>;
}
