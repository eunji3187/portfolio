export default function SkillBadge({ skill, showDescription = false }) {
  return (
    <span className={`skill-badge${showDescription ? ' skill-badge--described' : ''}`}>
      <span className="skill-symbol" aria-hidden="true">{skill.symbol}</span>
      <span>
        <span className="skill-name">{skill.name}</span>
        {showDescription && <small>{skill.description}</small>}
      </span>
    </span>
  )
}
