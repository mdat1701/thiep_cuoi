export default function SectionHeader({ eyebrow, title }) {
  return (
    <div className="tt-section-header" data-reveal="true">
      <div className="tt-diamond"><span></span></div>
      <p className="tt-eyebrow">{eyebrow}</p>
      <h2 className="tt-section-title">{title}</h2>
      <div className="tt-rule-wrap">
        <span className="tt-rule" style={{ width: '2rem' }}></span>
        <span className="tt-dot"></span>
        <span className="tt-rule" style={{ width: '2rem' }}></span>
      </div>
    </div>
  );
}
