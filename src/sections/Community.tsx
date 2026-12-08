
const communityFeatures = [
  {
    number: '01',
    title: 'CONECTA',
    description: 'Conoce a otros miembros que comparten tus intereses y pasión por los videojuegos.',
    icon: '◎',
    tag: 'MEET PEOPLE',
  },
  {
    number: '02',
    title: 'PARTICIPA',
    description: 'Únete a conversaciones, comparte opiniones y participa en la comunidad.',
    icon: '✦',
    tag: 'BE ACTIVE',
  },
  {
    number: '03',
    title: 'COMPARTE',
    description: 'Publica tus experiencias, ideas, capturas y mejores momentos.',
    icon: '◇',
    tag: 'SHARE MOMENTS',
  },
  {
    number: '04',
    title: 'DESCUBRE',
    description: 'Mantente al día de las novedades y de las próximas experiencias.',
    icon: '⌘',
    tag: 'STAY UPDATED',
  },
]

const communityChannels = [
  {
    number: '01',
    title: 'CONVERSACIONES',
    description: 'Un espacio para hablar y conocer a otros miembros.',
    icon: '💬',
  },
  {
    number: '02',
    title: 'VIDEOJUEGOS',
    description: 'Comparte tus juegos favoritos y experiencias gaming.',
    icon: '🎮',
  },
  {
    number: '03',
    title: 'NOVEDADES',
    description: 'Consulta las noticias y anuncios de JMCraft.',
    icon: '📢',
  },
]

function Community() {
  return (
    <section className="community-section" id="comunidad">

      <div className="community-heading">
        <span className="section-kicker">
          03 / NUESTRA COMUNIDAD
        </span>

        <h2>
          MUCHO MÁS QUE
          <br />
          <span>UNA COMUNIDAD.</span>
        </h2>

        <p>
          Las mejores experiencias se disfrutan compartiéndolas.
          Conoce a las personas que forman parte del universo
          JMCraft y encuentra tu lugar.
        </p>
      </div>

      <div className="community-main">

        <div className="community-discord-card">
          <div className="discord-orbit orbit-a" />
          <div className="discord-orbit orbit-b" />

          <span className="discord-label">
            JMC / OFFICIAL COMMUNITY
          </span>

          <div className="discord-symbol">◉</div>

          <span className="community-card-small">
            YOUR PLACE TO CONNECT
          </span>

          <h3>
            TU COMUNIDAD.
            <br />
            <span>TU ESPACIO.</span>
          </h3>

          <p>
            Discord es el punto de encuentro de JMCraft.
            Un lugar para conversar, compartir momentos,
            conocer a otros miembros y descubrir novedades.
          </p>

          <a
            href="https://discord.gg/mra6RX2hw"
            target="_blank"
            rel="noreferrer"
            className="button button-discord"
          >
            UNIRME A DISCORD ↗
          </a>

          <span className="discord-decoration">
            JMC / COMMUNITY
          </span>
        </div>

        <div className="community-features">
          {communityFeatures.map((feature) => (
            <article
              className="community-feature"
              key={feature.number}
            >
              <span className="community-feature-number">
                {feature.number}
              </span>

              <span className="community-feature-icon">
                {feature.icon}
              </span>

              <div>
                <span className="community-feature-tag">
                  {feature.tag}
                </span>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>
              </div>

              <span className="community-feature-arrow">
                ↗
              </span>
            </article>
          ))}
        </div>

      </div>

      <div className="community-channels-heading">
        <span className="section-kicker">
          EXPLORE THE COMMUNITY
        </span>

        <h3>UN ESPACIO PARA CADA MOMENTO</h3>

        <p>
          Diferentes temas para compartir lo que más te interesa.
        </p>
      </div>

      <div className="community-channels">
        {communityChannels.map((channel) => (
          <article
            className="community-channel-card"
            key={channel.number}
          >
            <div className="community-channel-top">
              <span>{channel.number} / JMC</span>
              <span>{channel.icon}</span>
            </div>

            <h3>{channel.title}</h3>

            <p>{channel.description}</p>

            <a
              href="https://discord.gg/mra6RX2hw"
              target="_blank"
              rel="noreferrer"
            >
              DESCUBRIR ↗
            </a>
          </article>
        ))}
      </div>

      <div className="community-footer">
        <span>JMC COMMUNITY</span>

        <p>
          UNA COMUNIDAD. MUCHAS HISTORIAS POR COMPARTIR.
        </p>

        <span>EST. JMCRAFT</span>
      </div>

    </section>
  )
}

export default Community
