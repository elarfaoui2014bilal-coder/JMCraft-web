
import { useState } from 'react'
import './App.css'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './sections/Home'
import Creator from './sections/Creator'
import Gaming from './sections/Gaming'
import Community from './sections/Community'
import Team from './sections/Team'
import News from './sections/News'
import Contact from './sections/Contact'

export type Section =
  | 'inicio'
  | 'creador'
  | 'gaming'
  | 'comunidad'
  | 'datos'
  | 'noticias'
  | 'contacto'

function App() {
  const [activeSection, setActiveSection] =
    useState<Section>('inicio')

  const sections = {
    inicio: <Home />,
    creador: <Creator />,
    gaming: <Gaming />,
    comunidad: <Community />,
    datos: <Team />,
    noticias: <News />,
    contacto: <Contact />,
  }

  return (
    <div className="app">
      <Navbar
        activeSection={activeSection}
        onNavigate={setActiveSection}
      />

      <main key={activeSection} className="page-transition">
        {sections[activeSection]}
      </main>

      <Footer />
    </div>
  )
}

export default App
