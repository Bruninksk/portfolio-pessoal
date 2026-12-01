import { useState } from 'react'
import { Link } from 'react-router-dom'
import SectionTitle from '../components/SectionTitle'
import SkillCard from '../components/SkillCard'
import { skills } from '../data/skills'

export default function Home() {
  // Exemplo de useState: o botão mostra ou esconde uma informação adicional.
  const [showMore, setShowMore] = useState(false)

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> PORTFÓLIO PESSOAL</p>
          <h1>Olá, eu sou<br /><span>Bruno Sagradin.</span></h1>
          <p className="hero-description">
            Estudante de Análise e Desenvolvimento de Sistemas, interessado em
            tecnologia e desenvolvimento de soluções.
          </p>
          <div className="hero-actions">
            <Link className="button button-dark" to="/projetos">Ver projetos <span>↗</span></Link>
            <Link className="text-link" to="/contato">Entrar em contato</Link>
          </div>
        </div>

        <div className="profile-panel">
          <img
  src="/perfil.jpg"
  alt="Minha foto de perfil"
  className="profile-photo"
/>
          <div className="profile-caption">
            <span className="profile-label">ESTUDANTE DE ADS</span>
            <span className="profile-location">São José do Rio Preto, SP</span>
          </div>
          <div className="profile-index">01 / 03</div>
        </div>
      </section>

      <section className="about section-block">
        <SectionTitle eyebrow="01 — SOBRE" title="Um pouco sobre mim" />
        <div className="about-content">
          <p className="about-lead">
            Estou construindo minha trajetória na área de tecnologia, unindo
            aprendizado acadêmico e prática.
          </p>
          <div className="about-details">
            <p>
              Atualmente curso Análise e Desenvolvimento de Sistemas na Unilago.
              Também tenho formação técnica em TI pelo Senac e busco ampliar
              meus conhecimentos em programação, desenvolvimento web e banco de dados.
            </p>
            <button className="inline-button" onClick={() => setShowMore(!showMore)}>
              {showMore ? 'Mostrar menos −' : 'Ler mais sobre minha formação +'}
            </button>
            {showMore && (
              <div className="extra-info">
                <p>
                  Minha formação inclui estudos de SQL, Excel e C#. Este portfólio
                  será atualizado conforme eu desenvolver novos projetos e avançar
                  nos conteúdos do curso.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="skills section-block">
        <SectionTitle
          eyebrow="02 — CONHECIMENTOS"
          title="Tecnologias e ferramentas"
          description="Conhecimentos que fazem parte da minha formação e do meu aprendizado."
        />
        <div className="skills-grid">
          {skills.map((skill) => (
            <SkillCard
              key={skill.name}
              name={skill.name}
              level={skill.level}
              category={skill.category}
            />
          ))}
        </div>
      </section>

      <section className="education section-block">
        <SectionTitle eyebrow="03 — FORMAÇÃO" title="Minha trajetória acadêmica" />
        <div className="timeline">
          <article className="timeline-item">
            <span className="timeline-date">2025 — 2027 (previsão)</span>
            <div><h3>Análise e Desenvolvimento de Sistemas</h3><p>Unilago · Em andamento</p></div>
          </article>
          <article className="timeline-item">
            <span className="timeline-date">2023 — 2025</span>
            <div><h3>Técnico em Tecnologia da Informação</h3><p>Senac · Concluído</p></div>
          </article>
          <article className="timeline-item">
            <span className="timeline-date">Cursos complementares</span>
            <div><h3>C# e Excel</h3><p>Senai · C# | Microlins · Excel básico</p></div>
          </article>
        </div>
      </section>

      <section className="closing-cta">
        <div><p className="eyebrow">VAMOS CONVERSAR?</p><h2>Tem um projeto em mente?</h2></div>
        <Link className="button button-light" to="/contato">Fale comigo <span>↗</span></Link>
      </section>
    </>
  )
}
