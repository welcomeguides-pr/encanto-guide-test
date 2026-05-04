function EmergencyBlock({ lang }) {
  React.useEffect(() => { window.lucide && window.lucide.createIcons(); });
  return (
    <section className="eg-emergency" id="emergency">
      <div className="eg-emergency__icon"><i data-lucide="phone-call" /></div>
      <div className="eg-emergency__copy">
        <div className="eg-emergency__title">{lang === "es" ? "En caso de emergencia" : "In an emergency"}</div>
        <div className="eg-emergency__sub">{lang === "es" ? "Llama al 911 — luego avisa al anfitrión." : "Call 911 — then let your host know."}</div>
      </div>
      <a className="eg-emergency__cta" href="tel:911">911</a>
    </section>
  );
}
window.EmergencyBlock = EmergencyBlock;
