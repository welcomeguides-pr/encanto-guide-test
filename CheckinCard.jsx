function CheckinCard({ lang }) {
  React.useEffect(() => { window.lucide && window.lucide.createIcons(); });

  const allowed = lang === "es"
    ? ["Late check-out", "Early check-in"]
    : ["Late check-out", "Early check-in"];

  return (
    <section className="eg-section" id="checkin">
      <div className="eg-section__head">
        <div className="eg-eyebrow">{lang === "es" ? "Llegada" : "Arrival"}</div>
        <h2 className="eg-h2">{lang === "es" ? "Cómo entrar" : "How to get in"}</h2>
      </div>
      <div className="eg-checkin">
        <div className="eg-checkin__step">
          <div className="eg-checkin__num">1</div>
          <div>
            <div className="eg-checkin__title">{lang === "es" ? "Llega después de las 3:00 PM" : "Arrive after 3:00 PM"}</div>
            <div className="eg-checkin__body">{lang === "es" ? "Te enviamos el código del lockbox una hora antes." : "We send the lockbox code an hour before check-in."}</div>
          </div>
        </div>
        <div className="eg-checkin__step">
          <div className="eg-checkin__num">2</div>
          <div>
            <div className="eg-checkin__title">{lang === "es" ? "Abre el lockbox" : "Open the lockbox"}</div>
            <div className="eg-checkin__body">{lang === "es" ? "Está al lado de la puerta principal — gírale al código y la llave estará dentro." : "It's next to the front door — dial the code and the key is inside."}</div>
          </div>
        </div>
        <div className="eg-checkin__step">
          <div className="eg-checkin__num">3</div>
          <div>
            <div className="eg-checkin__title">{lang === "es" ? "Disfruta tu estadía" : "Settle in"}</div>
            <div className="eg-checkin__body">{lang === "es" ? "Check-out a las 11:00 AM. Deja la llave en el lockbox." : "Check-out at 11:00 AM. Leave the key in the lockbox."}</div>
          </div>
        </div>
        <div className="eg-checkin__allowed">
          <div className="eg-eyebrow" style={{ color: "var(--brand-palm)" }}>{lang === "es" ? "Posible bajo solicitud" : "Available on request"}</div>
          <div className="eg-checkin__badges">
            {allowed.map(a => (
              <span className="eg-badge eg-badge--ok" key={a}>
                <i data-lucide="check" /> {a}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
window.CheckinCard = CheckinCard;
