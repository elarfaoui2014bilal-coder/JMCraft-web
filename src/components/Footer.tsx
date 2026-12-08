
const socialLinks = [
  { name: 'Kick', url: 'https://kick.com/jmcraft1' },
  { name: 'TikTok', url: 'https://www.tiktok.com/@juanfanyizanxavi' },
  { name: 'Twitch', url: 'https://www.twitch.tv/jmcraft_1' },
  { name: 'YouTube', url: 'https://www.youtube.com/@Jmcraft35' },
  { name: 'Discord', url: 'https://discord.gg/mra6RX2hw' },
]

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a className="brand" href="#inicio">
            <span className="brand-icon">JM</span>
            <span>JMCraft<span className="brand-dot">.</span></span>
          </a>
          <p>Gaming, entretenimiento y una comunidad sin límites.</p>
        </div>

        <div className="footer-socials">
          <h3>SÍGUENOS</h3>
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noreferrer"
            >
              {social.name} ↗
            </a>
          ))}
        </div>

        <div className="footer-navigation">
          <h3>EXPLORAR</h3>
          <a href="#creador">El creador</a>
          <a href="#gaming">Gaming</a>
          <a href="#comunidad">Comunidad</a>
          <a href="#datos">Nuestro equipo</a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} JMCraft. Todos los derechos reservados.</span>
        <a href="#inicio">Volver arriba ↑</a>
      </div>
    </footer>
  )
}

export default Footer
