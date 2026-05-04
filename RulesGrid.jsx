function RulesGrid({ lang }) {
  React.useEffect(() => { window.lucide && window.lucide.createIcons(); });

  const rules = [
    { icon: "cigarette-off", es: "No fumar", en: "No smoking" },
    { icon: "party-popper", es: "No fiestas", en: "No parties" },
    { icon: "dog", es: "No mascotas", en: "No pets" },
    { icon: "baby", es: "No niños", en: "No children" },
  ];

  return (
    <section className="eg-section" id="rules">
      <div className="eg-section__head">
        <div className="eg-eyebrow">{lang === "es" ? "Reglas de la casa" : "House rules"}</div>
        <h2 className="eg-h2">{lang === "es" ? "Para todos cómodos" : "So everyone's comfortable"}</h2>
      </div>
      <div className="eg-rules">
        {rules.map(r => (
          <div className="eg-rule" key={r.icon}>
            <div className="eg-rule__icon"><i data-lucide={r.icon} /></div>
            <div className="eg-rule__label">{lang === "es" ? r.es : r.en}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
window.RulesGrid = RulesGrid;
