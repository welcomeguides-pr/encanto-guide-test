function HostCard({ lang }) {
  React.useEffect(() => { window.lucide && window.lucide.createIcons(); });
  return (
    <section className="eg-section" id="contacto">
      <div className="eg-section__head">
        <div className="eg-eyebrow">{lang === "es" ? "Tu anfitrión" : "Your host"}</div>
        <h2 className="eg-h2">{lang === "es" ? "Aquí para ayudarte" : "Here to help"}</h2>
      </div>
      <div className="eg-host">
        <div className="eg-host__avatar">
          <img src="../../assets/logo-encanto.png" alt="" />
        </div>
        <div className="eg-host__info">
          <div className="eg-host__name">Encanto Beach Apartment</div>
          <div className="eg-host__lang">{lang === "es" ? "Español e Inglés (bilingüe)" : "Spanish & English (bilingual)"}</div>
          <div className="eg-host__actions">
            <a className="eg-btn eg-btn--accent" href="tel:+17873991873">
              <i data-lucide="phone-call" /> {lang === "es" ? "Llamar" : "Call"} 787-399-1873
            </a>
            <a className="eg-btn eg-btn--secondary" href="mailto:bianco.denisem@gmail.com">
              <i data-lucide="mail" /> {lang === "es" ? "Escribir" : "Email"}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
window.HostCard = HostCard;
