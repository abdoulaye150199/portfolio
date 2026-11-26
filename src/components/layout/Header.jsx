import { useEffect, useState } from 'react';
import { scrollToSection } from '../../utils/navigation';

export default function Header({ name, navigation }) {
  const [open, setOpen] = useState(false);
  const [screen, setScreen] = useState('home');

  useEffect(() => {
    const sections = navigation.map(({ target }) => document.getElementById(target)).filter(Boolean);
    if (!sections.length) return undefined;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]) setScreen(visible[0].target.id);
    }, { rootMargin: '-24% 0px -45% 0px', threshold: [0, .15, .35, .6] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [navigation]);

  return <header
    className={`header ${open ? 'menu-open' : ''} ${screen === 'home' ? 'is-over-dark' : 'is-over-light'}`}
  >
    <a className="logo" href="#home" onClick={(event) => scrollToSection(event, 'home')}>
      <span>{name}</span>
    </a>
    <nav className={open ? 'open' : ''}>
      {navigation.map(({ label, target }, index) => (
        <a
          key={target}
          href={`#${target}`}
          style={{ '--nav-delay': `${index * 35}ms` }}
          onClick={(event) => {
            scrollToSection(event, target);
            setOpen(false);
          }}
        >
          <span>{label}</span>
          <span className="nav-scan" aria-hidden="true">{Array.from({ length: 5 }, (_, dot) => <i key={dot} />)}</span>
        </a>
      ))}
    </nav>
    <button className="menu" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
      <i /><i />
    </button>
  </header>;
}
