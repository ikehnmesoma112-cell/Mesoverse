export default function SectionHeading({ label, title, intro, center = false, as = 'h2' }) {
  const Tag = as;
  return (
    <div className={`section-header ${center ? 'center' : ''}`}>
      {label ? <p className="section-label">{label}</p> : null}
      <Tag className="section-title">{title}</Tag>
      {intro ? <p className="section-intro">{intro}</p> : null}
    </div>
  );
}
