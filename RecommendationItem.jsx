function RecommendationItem({ icon, name, type, tip }) {
  React.useEffect(() => { window.lucide && window.lucide.createIcons(); });
  return (
    <div className="eg-rec">
      <div className="eg-rec__icon"><i data-lucide={icon} /></div>
      <div className="eg-rec__body">
        <div className="eg-rec__name">{name}</div>
        {type && <div className="eg-rec__type">{type}</div>}
        {tip && <div className="eg-rec__tip">— {tip}</div>}
      </div>
    </div>
  );
}
window.RecommendationItem = RecommendationItem;
