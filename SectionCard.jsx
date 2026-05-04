function SectionCard({ icon, accent, title, meta, children, id }) {
  React.useEffect(() => { window.lucide && window.lucide.createIcons(); });
  const cls = "eg-card eg-card--" + (accent || "teal");
  return (
    <article className={cls} id={id}>
      <div className="eg-card__icon"><i data-lucide={icon} /></div>
      <div className="eg-card__title">{title}</div>
      {meta && <div className="eg-card__meta">{meta}</div>}
      <div className="eg-card__body">{children}</div>
    </article>
  );
}
window.SectionCard = SectionCard;
