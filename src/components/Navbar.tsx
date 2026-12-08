
import type { Section } from '../App'

type NavbarProps = {
  activeSection: Section
  onNavigate: (section: Section) => void
}

const navigation: { label: string; section: Section }[] = [
  { label: 'Inicio', section: 'inicio' },
  { label: 'Creador', section: 'creador' },
  { label: 'Gaming', section: 'gaming' },
  { label: 'Comunidad', section: 'comunidad' },
  { label: 'Datos', section: 'datos' },
  { label: 'Noticias', section: 'noticias' },
  { label: 'Contacto', section: 'contacto' },
]

function Navbar({ activeSection, onNavigate }: NavbarProps) {
  return (
    <header className="navbar">
      <button
        className="brand"
        onClick={() => onNavigate('inicio')}
        aria-label="Volver al inicio"
      >
        <span className="brand-icon">JM</span>
        <span>
          JMCraft<span className="brand-dot">.</span>
        </span>
      </button>

      <nav className="nav-links">
        {navigation.map((item) => (
          <button
            key={item.section}
            className={activeSection === item.section ? 'active' : ''}
            onClick={() => onNavigate(item.section)}
            aria-current={
              activeSection === item.section ? 'page' : undefined
            }
          >
            {item.label}
          </button>
        ))}
      </nav>

      <a
        className="nav-button"
        href="https://kick.com/jmcraft1"
        target="_blank"
        rel="noreferrer"
      >
        Ver canal <span>↗</span>
      </a>
    </header>
  )
}

export default Navbar
