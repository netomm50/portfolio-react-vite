import { useState } from 'react'

function ProjectCard({ titulo, resumo, detalhes, tecnologias, linkGithub }) {
  const [mostrarDetalhes, setMostrarDetalhes] = useState(false)

  return (
    <article className="project-card">
      <div>
        <h3>{titulo}</h3>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>{resumo}</p>

        <div className="project-techs">
          {tecnologias.map((tech, index) => (
            <span key={index} className="tech-badge">
              {tech}
            </span>
          ))}
        </div>

        {mostrarDetalhes && (
          <div className="project-details">
            <p>{detalhes}</p>
          </div>
        )}
      </div>

      <div className="project-actions">
        <button
          className="btn"
          onClick={() => setMostrarDetalhes(!mostrarDetalhes)}
        >
          {mostrarDetalhes ? 'Ocultar detalhes' : 'Ver detalhes'}
        </button>

        <a
          href={linkGithub}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-active"
        >
          GitHub
        </a>
      </div>
    </article>
  )
}

export default ProjectCard