export default function SectionHeading({ eyebrow, title, note, titleId }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <div className="section-heading-row">
        <h2 id={titleId}>{title}</h2>
        {note && <p>{note}</p>}
      </div>
    </div>
  )
}
