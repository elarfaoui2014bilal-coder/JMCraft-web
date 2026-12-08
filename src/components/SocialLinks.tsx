
const socials = [
  {
    name: 'Kick',
    description: 'Directos y contenido en vivo',
    url: 'https://kick.com/jmcraft1',
  },
  {
    name: 'TikTok',
    description: 'Clips y momentos destacados',
    url: 'https://www.tiktok.com/@juanfanyizanxavi',
  },
  {
    name: 'Twitch',
    description: 'Contenido en directo',
    url: 'https://www.twitch.tv/jmcraft_1',
  },
  {
    name: 'YouTube',
    description: 'Vídeos y publicaciones',
    url: 'https://www.youtube.com/@Jmcraft35',
  },
  {
    name: 'Discord',
    description: 'Nuestra comunidad',
    url: 'https://discord.gg/mra6RX2hw',
  },
]

function SocialLinks() {
  return (
    <div className="social-grid">
      {socials.map((social, index) => (
        <a
          className="social-card"
          href={social.url}
          target="_blank"
          rel="noreferrer"
          key={social.name}
        >
          <span className="social-number">0{index + 1}</span>
          <div>
            <h3>{social.name}</h3>
            <p>{social.description}</p>
          </div>
          <span className="social-arrow">↗</span>
        </a>
      ))}
    </div>
  )
}

export default SocialLinks
