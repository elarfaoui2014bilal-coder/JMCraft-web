
function Home() {
  return (
    <section className="home-page-hero" id="inicio">

      <div className="home-hero-background">
        <div className="home-hero-grid" />
        <div className="home-hero-glow" />
      </div>

      <div className="home-hero-content">

        <span className="home-hero-kicker">
          GAMING · ENTERTAINMENT · COMMUNITY
        </span>

        <h1>
          BIENVENIDO
          <br />
          A <span>JMCRAFT.</span>
        </h1>

        <p>
          Descubre un universo de videojuegos, entretenimiento
          y comunidad. Todo lo que necesitas para formar parte
          de la experiencia JMCraft está aquí.
        </p>

        <div className="home-hero-actions">
          <a
            href="https://kick.com/jmcraft1"
            target="_blank"
            rel="noreferrer"
            className="button button-green"
          >
            VISITAR CANAL ↗
          </a>

          <a
            href="https://discord.gg/mra6RX2hw"
            target="_blank"
            rel="noreferrer"
            className="button button-outline"
          >
            UNIRME A DISCORD
          </a>
        </div>

        <div className="home-hero-platforms">
          <span>ENCUENTRA A JMCRAFT EN</span>
          <div>
            <a href="https://kick.com/jmcraft1" target="_blank" rel="noreferrer">KICK</a>
            <a href="https://www.twitch.tv/jmcraft_1" target="_blank" rel="noreferrer">TWITCH</a>
            <a href="https://www.youtube.com/@Jmcraft35" target="_blank" rel="noreferrer">YOUTUBE</a>
            <a href="https://www.tiktok.com/@juanfanyizanxavi" target="_blank" rel="noreferrer">TIKTOK</a>
          </div>
        </div>

      </div>

      <div className="home-hero-art">
        <div className="home-art-ring ring-one" />
        <div className="home-art-ring ring-two" />

        <div className="home-art-logo">
          <span>THE WORLD OF</span>
          <strong>JM</strong>
          <h2>JMCRAFT</h2>
          <small>GAMING UNIVERSE</small>
        </div>

        <div className="home-art-label">
          <span>01 / JMC</span>
          <strong>THE NEXT LEVEL</strong>
        </div>
      </div>

    </section>
  )
}

export default Home
