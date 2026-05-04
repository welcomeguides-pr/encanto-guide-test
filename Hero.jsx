function Hero({ lang }) {
  const copy = lang === "es"
    ? { eyebrow: "Carolina · Puerto Rico", title: "Bienvenidos a Encanto", lead: "Tu estudio frente al mar — todo lo que necesitas para sentirte en casa." }
    : { eyebrow: "Carolina · Puerto Rico", title: "Welcome home", lead: "Your studio by the sea — everything you need to settle in." };

  return (
    <section className="eg-hero">
      <div className="eg-hero__img" />
      <div className="eg-hero__overlay" />
      <div className="eg-hero__content">
        <div className="eg-hero__eyebrow">{copy.eyebrow}</div>
        <h1 className="eg-hero__title">{copy.title}</h1>
        <p className="eg-hero__lead">{copy.lead}</p>
        <div className="eg-hero__times">
          <div className="eg-hero__time">
            <span className="eg-hero__time-lbl">{lang === "es" ? "Check-in" : "Check-in"}</span>
            <span className="eg-hero__time-val">3:00 PM</span>
          </div>
          <div className="eg-hero__time-divider" />
          <div className="eg-hero__time">
            <span className="eg-hero__time-lbl">{lang === "es" ? "Check-out" : "Check-out"}</span>
            <span className="eg-hero__time-val">11:00 AM</span>
          </div>
        </div>
      </div>
    </section>
  );
}
window.Hero = Hero;
