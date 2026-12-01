export default function SkillCard({ name, level, category }) {
  return (
    <article className="skill-card">
      <div className="skill-card-top">
        <h3>{name}</h3>
        <span className="skill-dot" aria-hidden="true" />
      </div>
      <p>{category}</p>
      <span className="skill-level">{level}</span>
    </article>
  )
}
