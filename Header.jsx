function Header({ lang, setLang }) {
  return (
    <header className="eg-header">
      <div className="eg-header__inner">
        <div className="eg-header__brand">
          <img src="../../assets/logo-encanto.png" alt="Encanto" className="eg-header__logo" />
          <div className="eg-header__title">
            <div className="eg-header__name">Encanto</div>
            <div className="eg-header__sub">Beach Apartments · Carolina, PR</div>
          </div>
        </div>
        <div className="eg-langtoggle">
          <button
            className={"eg-langtoggle__btn " + (lang === "es" ? "is-active" : "")}
            onClick={() => setLang("es")}
          >ES</button>
          <button
            className={"eg-langtoggle__btn " + (lang === "en" ? "is-active" : "")}
            onClick={() => setLang("en")}
          >EN</button>
        </div>
      </div>
    </header>
  );
}
window.Header = Header;
