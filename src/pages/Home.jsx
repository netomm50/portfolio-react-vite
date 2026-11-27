import { useState } from 'react'
import SkillCard from '../components/SkillCard'

const listaHabilidades = [
  { nome: 'Python', categoria: 'Linguagens', descricao: 'Automação de tarefas, scripts e lógica de programação.' },
  { nome: 'JavaScript', categoria: 'Linguagens', descricao: 'Manipulação do DOM, interatividade web e React.' },
  { nome: 'C++', categoria: 'Linguagens', descricao: 'Fundamentos de algoritmos, estruturas de dados e lógica.' },
  { nome: 'HTML & CSS', categoria: 'Frontend', descricao: 'Estruturação semântica e estilização responsiva.' },
  { nome: 'React + Vite', categoria: 'Frontend', descricao: 'Componentização, props, estado (useState) e rotas.' },
  { nome: 'Git & GitHub', categoria: 'DevOps & Ferramentas', descricao: 'Controle de versão, branches e hospedagem de código.' },
  { nome: 'Cultura DevOps', categoria: 'DevOps & Ferramentas', descricao: 'Estudos contínuos em infraestrutura, automação e ambientes.' },
  { nome: 'Suporte Técnico', categoria: 'Infraestrutura', descricao: 'Diagnóstico de problemas, atendimento e manutenção de sistemas.' }
]

function Home() {
  const [filtroCategoria, setFiltroCategoria] = useState('Todas')

  const categorias = ['Todas', 'Linguagens', 'Frontend', 'DevOps & Ferramentas', 'Infraestrutura']

  const habilidadesFiltradas = filtroCategoria === 'Todas'
    ? listaHabilidades
    : listaHabilidades.filter((item) => item.categoria === filtroCategoria)

  return (
    <div>
      {/* Apresentação Pessoal */}
      <section className="hero">
        <img
          src="https://github.com/netomm50.png"
          alt="Foto de perfil de José Manfrim Neto"
          className="profile-img"
        />
        <div className="hero-text">
          <h1>José Manfrim Neto</h1>
          <p className="subtitle">Estudante de ADS (4º Período) | Foco em Suporte Técnico & DevOps</p>
          <p className="hero-description">
            Olá! Sou estudante de Análise e Desenvolvimento de Sistemas, apaixonado por tecnologia,
            resolução de problemas e infraestrutura. Busco minha primeira oportunidade na área de
            Suporte Técnico para construir uma base sólida e evoluir rumo à engenharia DevOps.
          </p>
        </div>
      </section>

      {/* Sobre Mim */}
      <section className="section">
        <h2 className="section-title">Sobre mim</h2>
        <div className="about-box">
          <p>
            Atualmente estou cursando o <strong>4º período de Análise e Desenvolvimento de Sistemas (ADS)</strong>.
            Durante a graduação, tive contato prático com programação e desenvolvimento web, criando projetos
            iniciais em Python e JavaScript.
          </p>
          <p>
            Meu objetivo profissional é iniciar minha carreira em <strong>Suporte Técnico</strong>, atuando
            diretamente na análise de incidentes, atendimento e entendimento de ambientes reais de TI.
            Paralelamente à faculdade, dedico meu tempo livre a cursos e estudos voltados para
            <strong> DevOps</strong>, automação, versionamento com Git e boas práticas de operação de sistemas.
          </p>
        </div>
      </section>

      {/* Habilidades */}
      <section className="section">
        <h2 className="section-title">Habilidades e Tecnologias</h2>

        <div className="filter-buttons">
          {categorias.map((categoria) => (
            <button
              key={categoria}
              className={`btn ${filtroCategoria === categoria ? 'btn-active' : ''}`}
              onClick={() => setFiltroCategoria(categoria)}
            >
              {categoria}
            </button>
          ))}
        </div>

        <div className="skills-grid">
          {habilidadesFiltradas.map((habilidade, index) => (
            <SkillCard
              key={index}
              nome={habilidade.nome}
              categoria={habilidade.categoria}
              descricao={habilidade.descricao}
            />
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home