export default function PageHeading({ label, title, description }) {
  return (
    <header className="page-heading">
      <p className="eyebrow">{label}</p>
      <h1>{title}</h1>
      <p className="page-description">{description}</p>
    </header>
  )
}
