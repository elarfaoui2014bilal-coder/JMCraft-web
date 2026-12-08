
const platforms = [
  {
    name: 'KICK',
    description: 'Directos y entretenimiento',
    url: 'https://kick.com/jmcraft1',
  },
  {
    name: 'TWITCH',
    description: 'Contenido en directo',
    url: 'https://www.twitch.tv/jmcraft_1',
  },
  {
    name: 'YOUTUBE',
    description: 'Vídeos y contenido',
    url: 'https://www.youtube.com/@Jmcraft35',
  },
  {
    name: 'TIKTOK',
    description: 'Clips y momentos destacados',
    url: 'https://www.tiktok.com/@juanfanyizanxavi',
  },
]

function Creator() {
  return (
    <section className="creator-section" id="creador">

      <div className="creator-visual">
        <div className="creator-glow" />

        <div className="creator-frame">
          <span className="creator-frame-label">
            THE CREATOR / 001
          </span>

          <div className="creator-monogram">JM</div>

          <span className="creator-frame-name">
            JMCRAFT
          </span>

          <span className="creator-frame-subtitle">
            GAMING · ENTERTAINMENT · COMMUNITY
          </span>

          <div className="creator-frame-line" />

          <span className="creator-frame-status">
            CREATING NEW EXPERIENCES
          </span>
        </div>

        <span className="creator-decoration">
          JMC / CREATOR PROFILE
        </span>
      </div>

      <div className="creator-content">

        <span className="section-kicker">
          01 / CONOCE AL CREADOR
        </span>

        <h2>
          DETRÁS DE
          <br />
          <span>JMCRAFT.</span>
        </h2>

        <p className="creator-lead">
          Cada comunidad tiene un comienzo.
          Este es el universo creado por JMCRAFT.
        </p>

        <p>
          JMCRAFT es el creador y anfitrión de este proyecto.
          Su universo gira alrededor de los videojuegos,
          el entretenimiento y la conexión con su comunidad.
        </p>

        <p>
          Aquí no hay un único camino: cada juego, directo
          y experiencia puede convertirse en una nueva
          aventura compartida con quienes forman parte
          de esta comunidad.
        </p>

        <div className="creator-stats">
          <div>
            <strong>01</strong>
            <span>CREADOR</span>
          </div>

          <div>
            <strong>04</strong>
            <span>PLATAFORMAS</span>
          </div>

          <div>
            <strong>∞</strong>
            <span>POSIBILIDADES</span>
          </div>
        </div>

        <a
          href="https://kick.com/jmcraft1"
          target="_blank"
          rel="noreferrer"
          className="button button-green"
        >
          VISITAR SU CANAL ↗
        </a>
      </div>

      <div className="creator-platforms">

        <div className="creator-platforms-heading">
          <span className="section-kicker">
            CONECTA CON EL CREADOR
          </span>

          <h3>SUS PLATAFORMAS</h3>

          <p>
            Sigue el contenido de JMCRAFT en sus diferentes redes.
          </p>
        </div>

        <div className="creator-platform-grid">
          {platforms.map((platform, index) => (
            <a
              key={platform.name}
              href={platform.url}
              target="_blank"
              rel="noreferrer"
              className="creator-platform-card"
            >
              <span className="creator-platform-number">
                0{index + 1}
              </span>

              <strong>{platform.name}</strong>

              <span>{platform.description}</span>

              <span className="creator-platform-arrow">↗</span>
            </a>
          ))}
        </div>

      </div>

    </section>
  )
}

export default Creator
