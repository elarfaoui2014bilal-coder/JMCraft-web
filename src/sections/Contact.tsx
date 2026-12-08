
const contactPlatforms = [
  {
    name: 'KICK',
    description: 'Directos y contenido en vivo',
    url: 'https://kick.com/jmcraft1',
    number: '01',
    icon: '▶',
    type: 'LIVE PLATFORM',
  },
  {
    name: 'TWITCH',
    description: 'Canal de Twitch',
    url: 'https://www.twitch.tv/jmcraft_1',
    number: '02',
    icon: '◈',
    type: 'STREAMING',
  },
  {
    name: 'YOUTUBE',
    description: 'Vídeos y contenido',
    url: 'https://www.youtube.com/@Jmcraft35',
    number: '03',
    icon: '▷',
    type: 'VIDEO PLATFORM',
  },
  {
    name: 'TIKTOK',
    description: 'Clips y momentos destacados',
    url: 'https://www.tiktok.com/@juanfanyizanxavi',
    number: '04',
    icon: '♪',
    type: 'SHORT CONTENT',
  },
  {
    name: 'DISCORD',
    description: 'Comunidad oficial de JMCraft',
    url: 'https://discord.gg/mra6RX2hw',
    number: '05',
    icon: '◎',
    type: 'COMMUNITY',
  },
]

function Contact() {
  return (
    <section className="contact-section" id="contacto">

      <div className="contact-heading">
        <span className="section-kicker">
          06 / CONECTA CON NOSOTROS
        </span>

        <h2>
          EL UNIVERSO
          <br />
          <span>ESTÁ CONECTADO.</span>
        </h2>

        <p>
          Cada plataforma ofrece una forma diferente
          de descubrir JMCraft. Elige dónde quieres
          seguir la aventura.
        </p>
      </div>

      <div className="contact-intro">
        <div>
          <span className="section-kicker">
            OFFICIAL PLATFORMS
          </span>

          <h3>ENCUENTRA A JMCRAFT</h3>

          <p>
            Accede directamente a sus canales y redes oficiales.
          </p>
        </div>

        <span className="contact-platform-count">
          05 / PLATFORMS
        </span>
      </div>

      <div className="contact-platforms">
        {contactPlatforms.map((platform) => (
          <a
            className="contact-platform"
            href={platform.url}
            target="_blank"
            rel="noreferrer"
            key={platform.number}
          >
            <span className="contact-number">
              {platform.number}
            </span>

            <span className="contact-platform-icon">
              {platform.icon}
            </span>

            <div className="contact-platform-info">
              <span className="contact-platform-type">
                {platform.type}
              </span>

              <h3>{platform.name}</h3>

              <p>{platform.description}</p>
            </div>

            <span className="contact-arrow">↗</span>
          </a>
        ))}
      </div>

      <div className="contact-final">
        <span className="section-kicker">
          THE JMCRAFT UNIVERSE
        </span>

        <h3>
          LA AVENTURA
          <br />
          <span>CONTINÚA.</span>
        </h3>

        <p>
          Descubre, participa y forma parte de todo
          lo que está por venir.
        </p>

        <div className="contact-final-actions">
          <a
            href="https://kick.com/jmcraft1"
            target="_blank"
            rel="noreferrer"
            className="button button-green"
          >
            VISITAR KICK ↗
          </a>

          <a
            href="https://discord.gg/mra6RX2hw"
            target="_blank"
            rel="noreferrer"
            className="button button-discord"
          >
            UNIRME A DISCORD ↗
          </a>
        </div>

        <span className="contact-final-decoration">
          JMC / ENDLESS EXPERIENCES
        </span>
      </div>

    </section>
  )
}

export default Contact
