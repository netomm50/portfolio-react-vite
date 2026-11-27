import { useState } from 'react'

function Contact() {
  const [copiado, setCopiado] = useState(false)
  const email = 'nmse50.52@gmail.com'

  const copiarEmail = () => {
    navigator.clipboard.writeText(email)
    setCopiado(true)
    setTimeout(() => setCopiado(false), 3000)
  }

  return (
    <section className="section">
      <h2 className="section-title">Contato & Redes</h2>
      <p style={{ color: 'var(--text-secondary)' }}>
        Estou aberto a oportunidades de estágio ou posição júnior em Suporte Técnico, além de conexões
        na área de tecnologia e DevOps.
      </p>

      <div className="contact-grid">
        <div className="contact-card">
          <h3>E-mail</h3>
          <p className="contact-link">{email}</p>
          <button className="btn" onClick={copiarEmail} style={{ marginTop: '0.5rem', width: 'fit-content' }}>
            Copiar e-mail
          </button>
          {copiado && <span className="copy-feedback">E-mail copiado para a área de transferência!</span>}
        </div>

        <div className="contact-card">
          <h3>GitHub</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Repositórios e códigos dos meus estudos.
          </p>
          <a
            href="https://github.com/netomm50"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link"
          >
            github.com/netomm50
          </a>
        </div>

        <div className="contact-card">
          <h3>LinkedIn</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Trajetória acadêmica, cursos e networking.
          </p>
          <a
            href="https://www.linkedin.com/in/jos%C3%A9-manfrim-neto-342323368/"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link"
          >
            José Manfrim Neto
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contact