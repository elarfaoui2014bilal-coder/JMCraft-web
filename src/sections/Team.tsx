
const teamMembers = [
  {
    number: '01',
    name: 'JMCRAFT',
    role: 'ANFITRIÓN',
    description:
      'Creador y anfitrión de JMCraft. Lidera el proyecto, comparte contenido y reúne a la comunidad alrededor de su universo.',
    initials: 'JM',
    position: 'PROJECT HOST',
    featured: true,
  },
  {
    number: '02',
    name: 'MANUEL',
    role: 'MANO DERECHA',
    description:
      'Apoyo directo de JMCRAFT. Forma parte del equipo de confianza y contribuye al desarrollo de esta aventura.',
    initials: 'M',
    position: 'RIGHT HAND',
    featured: false,
  },
  {
    number: '03',
    name: 'RESETKRS',
    role: 'MANO IZQUIERDA',
    description:
      'Miembro del equipo de confianza de JMCraft. Acompaña al anfitrión y forma parte de este proyecto.',
    initials: 'R',
    position: 'LEFT HAND',
    featured: false,
  },
]

function Team() {
  return (
    <section className="team-section" id="datos">

      <div className="team-heading">
        <div>
          <span className="section-kicker">
            04 / EL EQUIPO
          </span>

          <h2>
            LAS PERSONAS
            <br />
            <span>DETRÁS DE JMC.</span>
          </h2>
        </div>

        <p>
          Detrás de cada proyecto hay personas que aportan
          su tiempo, confianza y dedicación. Conoce al equipo
          que forma parte del universo JMCraft.
        </p>
      </div>

      <div className="team-intro">
        <span className="team-intro-label">
          JMC / TEAM STRUCTURE
        </span>

        <h3>
          UN EQUIPO.
          <span> UNA MISMA AVENTURA.</span>
        </h3>

        <p>
          Cada miembro tiene su propio papel dentro
          de esta historia.
        </p>
      </div>

      <div className="team-grid">
        {teamMembers.map((member) => (
          <article
            className={`team-member ${member.featured ? 'team-featured' : ''}`}
            key={member.number}
          >
            <div className="team-card-top">
              <span>JMC / {member.number}</span>
              <span>{member.position}</span>
            </div>

            <div className="team-avatar">
              <span>{member.initials}</span>
              <div className="avatar-ring" />
            </div>

            <div className="team-member-info">
              <span className="team-role">
                {member.role}
              </span>

              <h3>{member.name}</h3>

              <p>{member.description}</p>
            </div>

            <div className="team-card-bottom">
              <span>JMC TEAM</span>
              <span>{member.number} / 03</span>
            </div>
          </article>
        ))}
      </div>

      <div className="team-values">
        <article>
          <span>01</span>
          <h3>CONFIANZA</h3>
          <p>Un equipo construido sobre el apoyo mutuo.</p>
        </article>

        <article>
          <span>02</span>
          <h3>COLABORACIÓN</h3>
          <p>Cada persona aporta algo al proyecto.</p>
        </article>

        <article>
          <span>03</span>
          <h3>COMUNIDAD</h3>
          <p>Una aventura que se comparte con los demás.</p>
        </article>
      </div>

      <div className="team-quote">
        <span>“</span>

        <p>
          UN PROYECTO, UN EQUIPO Y UNA HISTORIA POR CONSTRUIR.
        </p>

        <span>JMC / TEAM</span>
      </div>

    </section>
  )
}

export default Team
