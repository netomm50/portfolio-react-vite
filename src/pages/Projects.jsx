import ProjectCard from '../components/ProjectCard'

function Projects() {
  const projetos = [
    {
      titulo: 'Automação e Utilitários em Python',
      resumo: 'Projeto prático desenvolvido em Python para automatizar rotinas simples e processar dados.',
      detalhes: 'Utilizei estruturas condicionais, laços de repetição e manipulação de arquivos para resolver tarefas repetitivas de forma rápida pelo terminal, aplicando lógica de programação e boas práticas.',
      tecnologias: ['Python', 'Lógica de Programação', 'Git'],
      linkGithub: 'https://github.com/netomm50'
    },
    {
      titulo: 'Aplicação Web Interativa com JavaScript',
      resumo: 'Página web dinâmica focada em manipulação do DOM e eventos do usuário.',
      detalhes: 'Desenvolvido com HTML5, CSS3 e JavaScript puro para praticar validação de entradas, atualização dinâmica de elementos na tela e organização de código.',
      tecnologias: ['HTML', 'CSS', 'JavaScript'],
      linkGithub: 'https://github.com/netomm50'
    },
    {
      titulo: 'Portfólio Pessoal em React + Vite',
      resumo: 'Aplicação SPA (Single Page Application) com navegação entre rotas e componentes reutilizáveis.',
      detalhes: 'Projeto desenvolvido para a disciplina de Frontend utilizando React, Vite, React Router DOM, passagem de dados via props e gerenciamento de estado com useState.',
      tecnologias: ['React', 'Vite', 'React Router', 'CSS'],
      linkGithub: 'https://github.com/netomm50'
    }
  ]

  return (
    <section className="section">
      <h2 className="section-title">Projetos e Experiências</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
        Abaixo estão alguns dos projetos que desenvolvi durante meus estudos na graduação e por conta própria.
        Clique em "Ver detalhes" para saber mais sobre cada um.
      </p>

      <div className="projects-grid">
        {projetos.map((projeto, index) => (
          <ProjectCard
            key={index}
            titulo={projeto.titulo}
            resumo={projeto.resumo}
            detalhes={projeto.detalhes}
            tecnologias={projeto.tecnologias}
            linkGithub={projeto.linkGithub}
          />
        ))}
      </div>
    </section>
  )
}

export default Projects