export default function StoryPanel({ entries }) {
  return (
    <div className="story-grid">
      {entries.map(entry => (
        <section key={entry.id} className="content-card">
          <h2>{entry.title}</h2>
          <p>{entry.text}</p>
        </section>
      ))}
    </div>
  )
}
