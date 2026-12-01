import SectionTitle from '../components/SectionTitle'

export default function Contact() {
  return (
    <section className="inner-page contact-page">
      <SectionTitle
        eyebrow="05 — CONTATO"
        title="Vamos conversar."
        description="Entre em contato para conhecer meu trabalho ou conversar sobre oportunidades profissionais."
      />

      <a
        className="contact-card"
        href="mailto:bruno.sagradin@gmail.com"
      >
        <div>
          <span className="contact-label">E-MAIL</span>
          <h2>bruno.sagradin@gmail.com</h2>
          <p>Entre em contato comigo por e-mail.</p>
        </div>
        <span className="contact-symbol">↗</span>
      </a>

      <a
        className="contact-card"
        href="https://github.com/Bruninksk"
        target="_blank"
        rel="noopener noreferrer"
      >
        <div>
          <span className="contact-label">GITHUB</span>
          <h2>Bruninksk</h2>
          <p>Acompanhe meus projetos e minha evolução.</p>
        </div>
        <span className="contact-symbol">↗</span>
      </a>
    </section>
  )
}