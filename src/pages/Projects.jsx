import SectionTitle from '../components/SectionTitle'

const projects = [
  {
    number: '01',
    title: 'Portfólio pessoal',
    type: 'Desenvolvimento web',
    description: 'Site desenvolvido com React e Vite para apresentar minha formação, conhecimentos e evolução na programação.',
    status: 'Em desenvolvimento',
  },
  {
  number: '02',
  title: 'Testes Em C#',
  type: 'Programação em C#',
  description: 'Projetos iniciais desenvolvidos em C# para praticar conceitos de programação e aplicações de console.',
  status: 'Projeto de estudo',
},
]

export default function Projects() {
  return (
    <section className="inner-page">
      <SectionTitle
        eyebrow="04 — PROJETOS"
        title="Trabalhos e experiências"
        description="Um espaço para reunir projetos acadêmicos, exercícios práticos e experiências relevantes."
      />
      <div className="projects-list">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <span className="project-number">{project.number}</span>
            <div className="project-main">
              <p className="eyebrow">{project.type}</p>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              <span className="project-status">{project.status}</span>
            </div>
            <span className="project-arrow">↗</span>
          </article>
        ))}
      </div>
      <p className="page-note">Novos projetos serão adicionados conforme avanço na minha formação e aprimoro meus conhecimentos em programação.</p>
    </section>
  )
}
