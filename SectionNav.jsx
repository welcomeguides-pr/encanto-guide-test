function SectionNav({ lang, active, onSelect }) {
  const items = [
    { id: "wifi", icon: "wifi", es: "WiFi", en: "WiFi" },
    { id: "checkin", icon: "key-round", es: "Check-in", en: "Check-in" },
    { id: "rules", icon: "scroll-text", es: "Reglas", en: "Rules" },
    { id: "parking", icon: "car", es: "Parking", en: "Parking" },
    { id: "transporte", icon: "bus", es: "Transporte", en: "Transit" },
    { id: "piscina", icon: "waves", es: "Piscina · Playa", en: "Pool · Beach" },
    { id: "explore", icon: "map-pin", es: "Explorar", en: "Explore" },
    { id: "contacto", icon: "phone", es: "Contacto", en: "Contact" },
  ];

  React.useEffect(() => { window.lucide && window.lucide.createIcons(); });

  return (
    <nav className="eg-secnav">
      <div className="eg-secnav__inner">
        {items.map(it => (
          <button
            key={it.id}
            className={"eg-chip " + (active === it.id ? "is-active" : "")}
            onClick={() => onSelect(it.id)}
          >
            <i data-lucide={it.icon} />
            <span>{lang === "es" ? it.es : it.en}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
window.SectionNav = SectionNav;
