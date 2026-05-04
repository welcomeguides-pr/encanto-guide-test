function WifiCard({ lang }) {
  const [copied, setCopied] = React.useState(null);
  const copy = (val, key) => {
    navigator.clipboard && navigator.clipboard.writeText(val);
    setCopied(key);
    setTimeout(() => setCopied(null), 1400);
  };
  React.useEffect(() => { window.lucide && window.lucide.createIcons(); });

  return (
    <div className="eg-wifi" id="wifi">
      <div className="eg-wifi__eyebrow">
        <i data-lucide="wifi" />
        <span>{lang === "es" ? "WiFi · Conéctate al hogar" : "WiFi · Get online"}</span>
      </div>
      <div className="eg-wifi__row">
        <div>
          <div className="eg-wifi__lbl">{lang === "es" ? "Red" : "Network"}</div>
          <div className="eg-wifi__val">ENCANTO</div>
        </div>
        <button className="eg-wifi__copy" onClick={() => copy("ENCANTO", "n")}>
          {copied === "n" ? (lang === "es" ? "¡Copiado!" : "Copied!") : (lang === "es" ? "Copiar" : "Copy")}
        </button>
      </div>
      <div className="eg-wifi__divider" />
      <div className="eg-wifi__row">
        <div>
          <div className="eg-wifi__lbl">{lang === "es" ? "Contraseña" : "Password"}</div>
          <div className="eg-wifi__val">ENCANTO@IVS</div>
        </div>
        <button className="eg-wifi__copy" onClick={() => copy("ENCANTO@IVS", "p")}>
          {copied === "p" ? (lang === "es" ? "¡Copiado!" : "Copied!") : (lang === "es" ? "Copiar" : "Copy")}
        </button>
      </div>
    </div>
  );
}
window.WifiCard = WifiCard;
