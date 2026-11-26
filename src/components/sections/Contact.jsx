import SectionLabel from '../ui/SectionLabel';

export default function Contact({ profile }) {
  const sendMessage = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Nouveau projet — ${form.get('name')}`);
    const body = encodeURIComponent(`Nom : ${form.get('name')}\nRéponse à : ${form.get('reply')}\n\nProjet :\n${form.get('message')}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return <section className="contact section" id="contact">
    <SectionLabel number="05">Contact</SectionLabel>
    <div className="contact-content">
      <div className="contact-copy">
        <p data-reveal>Une idée à concrétiser ?</p>
        <a className="contact-title" data-reveal href={`mailto:${profile.email}`}>Parlons<br />de votre projet <b>↗</b></a>
        <a className="contact-email" data-reveal href={`mailto:${profile.email}`}>{profile.email}</a>
      </div>
      <div className="contact-aside">
        <div className="contact-links" data-reveal>
          {profile.phones.map((phone) => <a href={phone.href} key={phone.href}><span className="contact-link-liquid">{phone.label}</span><span className="contact-link-crisp">{phone.label}</span></a>)}
          {profile.socials.map((social) => (
            <a href={social.url} target="_blank" rel="noreferrer" key={social.label}><span className="contact-link-liquid">{social.label}</span><span className="contact-link-crisp">{social.label}</span><b>↗</b></a>
          ))}
        </div>
        <form className="contact-form" onSubmit={sendMessage} data-reveal>
          <label><span>Votre nom</span><input name="name" autoComplete="name" placeholder="Nom et prénom" required /></label>
          <label><span>Pour vous répondre</span><input name="reply" autoComplete="email" type="email" placeholder="Adresse e-mail" required /></label>
          <label><span>Parlez-moi du projet</span><textarea name="message" rows="2" placeholder="Quelques mots sur votre idée…" required /></label>
          <button type="submit">Envoyer une demande <b>↗</b></button>
        </form>
      </div>
    </div>
    <footer>
      <span>© 2026 {profile.name}</span>
      <span>{profile.location} · {profile.availability}</span>
      <a href="#home">Retour en haut ↑</a>
    </footer>
  </section>;
}
