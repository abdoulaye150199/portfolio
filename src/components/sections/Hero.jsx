import { useEffect, useRef, useState } from 'react';
import { scrollToSection } from '../../utils/navigation';

export default function Hero({ ready, content }) {
  const media = useRef();
  const [skillIndex, setSkillIndex] = useState(0);
  const [changingSkill, setChangingSkill] = useState(false);
  const skillSlides = content.skillSlides ?? [content.lines];

  useEffect(() => {
    const move = (event) => {
      if (event.pointerType !== 'mouse') return;
      const bounds = media.current?.getBoundingClientRect();
      if (!bounds) return;
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;
      const inside = x >= 0 && y >= 0 && x <= bounds.width && y <= bounds.height;
      if (!inside) return;
      media.current.style.setProperty('--pointer-x', `${x}px`);
      media.current.style.setProperty('--pointer-y', `${y}px`);
      media.current.classList.add('has-liquid');
    };

    window.addEventListener('pointermove', move);
    return () => {
      window.removeEventListener('pointermove', move);
    };
  }, []);

  useEffect(() => {
    if (!ready || skillSlides.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let changeTimer;
    const interval = window.setInterval(() => {
      setChangingSkill(true);
      changeTimer = window.setTimeout(() => {
        setSkillIndex((index) => (index + 1) % skillSlides.length);
        requestAnimationFrame(() => setChangingSkill(false));
      }, 320);
    }, 3600);
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(changeTimer);
    };
  }, [ready, skillSlides.length]);

  const handlePointerLeave = () => media.current?.classList.remove('has-liquid');
  const currentSlide = skillSlides[skillIndex] ?? content.lines;
  const currentRole = content.skillRoles?.[skillIndex] ?? content.role ?? 'Designer';

  return <section className={`hero ${ready ? 'ready' : ''}`} id="home">
    <div className="hero-media" ref={media} onPointerLeave={handlePointerLeave}>
      <img className="hero-photo" src="/assets/photo.png" alt="Abdoulaye Diallo dans son espace de travail" fetchPriority="high" />
      <div className="hero-shade" />
      <svg className="hero-filter-defs" aria-hidden="true" focusable="false">
        <defs><filter id="hero-liquid-filter" x="-8%" y="-8%" width="116%" height="116%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.009 0.014" numOctaves="2" seed="8" result="ripple">
            <animate attributeName="baseFrequency" dur="9s" values="0.009 0.014;0.014 0.008;0.009 0.014" repeatCount="indefinite" />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="ripple" scale="28" xChannelSelector="R" yChannelSelector="G" />
        </filter></defs>
      </svg>
      <img className="hero-liquid-image" src="/assets/photo.png" alt="" aria-hidden="true" />
      <h1 className={`hero-title ${changingSkill ? 'is-changing' : ''}`} aria-label={`${currentSlide.join(' ')} ${currentRole}`}>
        <span className="hero-title-lead">
          {currentSlide.map((word, index) => <span className={word === '&' ? 'hero-title-amp' : 'hero-title-word'} key={`${skillIndex}-${word}`} style={{ '--d': `${index * 0.07}s` }}>{word}</span>)}
        </span>
        <span className="hero-title-role" style={{ '--d': '0.2s' }}>{currentRole}</span>
      </h1>
      <a className="hero-scroll" href="#projets" onClick={(event) => scrollToSection(event, 'projets')} aria-label="Défiler pour consulter le portfolio"><span>Défiler pour consulter le portfolio</span><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M12 4.5v14.5" pathLength="1"/><path d="M6.75 13.75 12 19l5.25-5.25" pathLength="1"/></svg></a>
    </div>
  </section>;
}
