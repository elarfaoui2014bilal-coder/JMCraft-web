
const newsItems = [
  {
    number: '01',
    category: 'PROYECTO',
    date: 'NOVEDADES',
    title: 'EL UNIVERSO JMCRAFT',
    description:
      'Conoce el proyecto, sus diferentes espacios y todo lo que forma parte de la identidad JMCraft.',
    status: 'PROYECTO',
    icon: '🌐',
  },
  {
    number: '02',
    category: 'COMUNIDAD',
    date: 'COMUNIDAD',
    title: 'UNA AVENTURA COMPARTIDA',
    description:
      'Descubre las actividades, conversaciones y experiencias que reúnen a los miembros.',
    status: 'COMUNIDAD',
    icon: '👥',
  },
  {
    number: '03',
    category: 'GAMING',
    date: 'VIDEOJUEGOS',
    title: 'NUEVOS MUNDOS',
    description:
      'Videojuegos, partidas y experiencias diferentes dentro del universo gaming.',
    status: 'GAMING',
    icon: '🎮',
  },
  {
    number: '04',
    category: 'ANUNCIOS',
    date: 'INFORMACIÓN',
    title: 'COMUNICADOS OFICIALES',
    description:
      'Un espacio para consultar anuncios importantes y comunicaciones del proyecto.',
    status: 'ANUNCIOS',
    icon: '📢',
  },
]

function News() {
  return (
    <section className="news-section" id="noticias">

      <div className="news-heading">
        <div>
          <span className="section-kicker">
            05 / ACTUALIDAD
          </span>

          <h2>
            EL PRESENTE.
            <br />
            <span>LO QUE VIENE.</span>
          </h2>
        </div>

        <p>
          El centro de información de JMCraft.
          Aquí encontrarás novedades, anuncios y acontecimientos
          relacionados con el proyecto y su comunidad.
        </p>
      </div>

      <div className="news-featured">

        <div className="news-featured-visual">
          <span className="news-visual-top">
            JMC / NEWSROOM
          </span>

          <div className="news-visual-symbol">N</div>

          <div className="news-visual-lines">
            <span />
            <span />
            <span />
          </div>

          <span className="news-visual-bottom">
            INFORMATION CENTER
          </span>
        </div>

        <div className="news-featured-content">
          <span className="news-tag">
            JMC OFFICIAL NEWS
          </span>

          <h3>
            SIEMPRE
            <br />
            <span>INFORMADO.</span>
          </h3>

          <p>
            Este espacio reúne la información importante
            de JMCraft: novedades del proyecto, anuncios,
            actualizaciones y noticias de la comunidad.
          </p>

          <a
            href="https://discord.gg/mra6RX2hw"
            target="_blank"
            rel="noreferrer"
            className="text-link"
          >
            CONSULTAR DISCORD →
          </a>
        </div>

      </div>

      <div className="news-list-heading">
        <div>
          <span className="section-kicker">
            EXPLORE THE LATEST
          </span>

          <h3>ÁREAS DE ACTUALIDAD</h3>
        </div>

        <span className="news-list-code">
          JMC / INFORMATION
        </span>
      </div>

      <div className="news-grid">
        {newsItems.map((item) => (
          <article className="news-card" key={item.number}>

            <div className="news-card-top">
              <span>{item.category}</span>
              <span>JMC / {item.number}</span>
            </div>

            <div className="news-card-decoration">
              <span>{item.icon}</span>
              <div />
            </div>

            <span className="news-date">
              {item.date}
            </span>

            <h3>{item.title}</h3>

            <p>{item.description}</p>

            <div className="news-card-bottom">
              <span>{item.status}</span>
              <span>JMC NEWS</span>
            </div>

          </article>
        ))}
      </div>

      <div className="news-footer">
        <div>
          <span className="section-kicker">
            NEVER MISS AN UPDATE
          </span>

          <h3>¿QUIERES ESTAR AL DÍA?</h3>

          <p>
            Sigue el servidor oficial para consultar
            los anuncios y novedades de JMCraft.
          </p>
        </div>

        <a
          href="https://discord.gg/mra6RX2hw"
          target="_blank"
          rel="noreferrer"
          className="button button-discord"
        >
          VER DISCORD ↗
        </a>
      </div>

    </section>
  )
}

export default News
