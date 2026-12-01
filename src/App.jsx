import { useState } from 'react'
import { NavLink, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Contact from './pages/Contact'

function Header() {
  return (
    <header className="site-header">
      <NavLink className="brand" to="/">BS<span>.</span></NavLink>
      <nav className="navigation" aria-label="Navegação principal">
        <NavLink to="/" end>Início</NavLink>
        <NavLink to="/projetos">Projetos</NavLink>
        <NavLink to="/contato">Contato</NavLink>
      </nav>
    </header>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} Bruno Barbosa Sagradin</span>
      <span>Desenvolvido com React</span>
    </footer>
  )
}

export default function App() {
  // useState controla a abertura e o fechamento do menu em telas pequenas.
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="app-shell">
      <div className="container">
        <div className="mobile-menu-row">
          <span className="brand">BS<span>.</span></span>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? 'Fechar' : 'Menu'}
          </button>
        </div>

        <div className={menuOpen ? 'desktop-header menu-visible' : 'desktop-header'}>
          <Header />
        </div>

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projetos" element={<Projects />} />
            <Route path="/contato" element={<Contact />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </div>
  )
}
