function SkillCard({ nome, categoria, descricao }) {
  return (
    <div className="skill-card">
      <span className="skill-tag">{categoria}</span>
      <h3>{nome}</h3>
      <p className="skill-level">{descricao}</p>
    </div>
  )
}

export default SkillCard