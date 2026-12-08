
const gamingCategories = [
  {
    number: '01',
    title: 'ACCIÓN',
    description: 'Combates, desafíos y experiencias llenas de intensidad.',
    icon: '⚔️',
    tag: 'ACTION',
  },
  {
    number: '02',
    title: 'SANDBOX',
    description: 'Construye, explora y crea tus propias aventuras.',
    icon: '🌍',
    tag: 'OPEN WORLD',
  },
  {
    number: '03',
    title: 'MULTIJUGADOR',
    description: 'Juega, compite y comparte momentos con otros jugadores.',
    icon: '🎮',
    tag: 'MULTIPLAYER',
  },
  {
    number: '04',
    title: 'SUPERVIVENCIA',
    description: 'Supera desafíos y descubre nuevos mundos.',
    icon: '🛡️',
    tag: 'SURVIVAL',
  },
  {
    number: '05',
    title: 'SIMULACIÓN',
    description: 'Vive experiencias que recrean situaciones del mundo real.',
    icon: '🚗',
    tag: 'SIMULATION',
  },
  {
    number: '06',
    title: 'AVENTURA',
    description: 'Explora escenarios, descubre historias y supera misiones.',
    icon: '🧭',
    tag: 'ADVENTURE',
  },
]

const featuredGames = [
  {
    name: 'ROBLOX',
    description: 'Un universo de experiencias creadas por la comunidad.',
    category: 'SANDBOX · MULTIPLAYER',
    icon: '🧱',
  },
  {
    name: 'MINECRAFT',
    description: 'Construcción, exploración y creatividad sin límites.',
    category: 'SANDBOX · SURVIVAL',
    icon: '⛏️',
  },
  {
    name: 'ROCKET LEAGUE',
    description: 'Velocidad, habilidad y competición.',
    category: 'SPORTS · COMPETITIVE',
    icon: '🚀',
  },
  {
    name: 'MÁS JUEGOS',
    description: 'Siempre hay una nueva experiencia por descubrir.',
    category: 'COMING NEXT',
    icon: '✦',
  },
]

function Gaming() {
  return (
    <section className="gaming-section" id="gaming">

      <div className="gaming-header">
        <div>
          <span className="section-kicker">
            02 / EL UNIVERSO GAMING
          </span>

          <h2>
            UN UNIVERSO.
            <br />
            <span>INFINITAS PARTIDAS.</span>
          </h2>
        </div>

        <p>
          No existe un único estilo de juego.
          Cada partida es una oportunidad para descubrir,
          competir, explorar y divertirse.
        </p>
      </div>

      <div className="gaming-feature">
        <div className="gaming-feature-visual">
          <span className="feature-decoration">
            JM / GAMING DIVISION
          </span>

          <div className="gaming-symbol">G</div>

          <div className="gaming-visual-circles">
            <span />
            <span />
            <span />
          </div>

          <span className="feature-bottom">
            PLAY YOUR WAY.
          </span>
        </div>

        <div className="gaming-feature-content">
          <span className="feature-label">
            THE GAMING EXPERIENCE
          </span>

          <h3>
            JUEGA.
            <br />
            EXPLORA.
            <br />
            <span>SUPERA TUS LÍMITES.</span>
          </h3>

          <p>
            Desde mundos abiertos hasta partidas competitivas.
            JMCRAFT apuesta por la variedad y por disfrutar
            de los videojuegos junto a su comunidad.
          </p>

          <a
            href="https://discord.gg/mra6RX2hw"
            target="_blank"
            rel="noreferrer"
            className="text-link"
          >
            ENTRAR EN LA COMUNIDAD →
          </a>
        </div>
      </div>

      <div className="gaming-block-heading">
        <span className="section-kicker">
          EXPLORE DIFFERENT WORLDS
        </span>

        <h3>MODOS Y GÉNEROS</h3>

        <p>
          Diferentes formas de jugar. Una misma pasión.
        </p>
      </div>

      <div className="gaming-categories">
        {gamingCategories.map((category) => (
          <article className="gaming-card" key={category.number}>
            <div className="gaming-card-top">
              <span>{category.number}</span>
              <span>{category.icon}</span>
            </div>

            <span className="gaming-card-tag">
              {category.tag}
            </span>

            <h3>{category.title}</h3>

            <p>{category.description}</p>

            <div className="gaming-card-line" />
          </article>
        ))}
      </div>

      <div className="gaming-block-heading">
        <span className="section-kicker">
          THE GAME COLLECTION
        </span>

        <h3>JUEGOS DESTACADOS</h3>

        <p>
          Algunos de los universos que forman parte
          del entretenimiento de JMCRAFT.
        </p>
      </div>

      <div className="gaming-featured-grid">
        {featuredGames.map((game, index) => (
          <article className="gaming-featured-card" key={game.name}>
            <div className="gaming-featured-top">
              <span>0{index + 1} / GAME</span>
              <span>{game.icon}</span>
            </div>

            <span className="gaming-featured-category">
              {game.category}
            </span>

            <h3>{game.name}</h3>

            <p>{game.description}</p>

            <div className="gaming-featured-line" />
          </article>
        ))}
      </div>

      <div className="gaming-bottom">
        <div>
          <span className="section-kicker">
            THE NEXT ADVENTURE
          </span>

          <h3>¿QUÉ JUGAREMOS DESPUÉS?</h3>

          <p>
            La próxima aventura también puede decidirla
            la comunidad.
          </p>
        </div>

        <a
          href="https://discord.gg/mra6RX2hw"
          target="_blank"
          rel="noreferrer"
          className="button button-green"
        >
          PARTICIPA EN DISCORD ↗
        </a>
      </div>

    </section>
  )
}

export default Gaming
