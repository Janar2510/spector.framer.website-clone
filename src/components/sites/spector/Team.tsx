const MEMBERS = [
  {
    name: "Nao Fujiwara",
    role: "Founder & CEO",
    title: "The first and last eye on every project.",
    bio: "12 years turning brand chaos into systems that actually hold. Previously at Wolff Olins. Still hasn't met a brief he couldn't make sharper.",
    image: "/sites/spector/ref/team-nao.jpg",
    socials: ["X", "ig", "in"],
  },
  {
    name: "Emily Eriksdotter",
    role: "Head of Projects",
    title: "The reason nothing ships late always.",
    bio: "Keeps the whole operation running without anyone noticing she's holding it together. Predictable timelines. Zero drama.",
    image: "/sites/spector/ref/team-emily.jpg",
    socials: ["ig", "be", "in"],
  },
  {
    name: "Dieter Hertz",
    role: "Creative Director",
    title: "The one who makes it look inevitable.",
    bio: "Obsessive about typography, hierarchy, and making sure the brand sounds the same whether it's on a billboard or a business card.",
    image: "/sites/spector/ref/team-dieter.jpg",
    socials: ["X", "ig", "in", "dr"],
  },
];

export function Team() {
  return (
    <section className="sp-section sp2-team">
      <div className="sp2-wrap">
        <div className="sp2-eyebrow">
          <span className="sp2-eyebrow-label">
            <span className="sp2-star" aria-hidden="true">
              ✳
            </span>
            The Team
          </span>
          <span className="sp2-eyebrow-right">
            <span className="sp2-jp">
              <i className="sp2-dot" aria-hidden="true" />
              直接担当
            </span>
            <span>Handled directly.</span>
          </span>
        </div>

        <h2 className="sp-display sp2-headline">
          <span className="sp-mask sp2-line sp2-grey" data-reveal>
            <span>PEOPLE YOU MEET</span>
          </span>
          <span className="sp-mask sp2-line sp2-line-2 sp2-grey" data-reveal style={{ ["--d" as string]: "0.06s" }}>
            <span>ARE THE ONES</span>
          </span>
          <span className="sp-mask sp2-line sp2-line-3" data-reveal style={{ ["--d" as string]: "0.12s" }}>
            <span>DOING THE WORK</span>
          </span>
        </h2>
      </div>

      <div className="sp2-team-photo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/sites/spector/ref/team-group.png" alt="The Spector team in the studio" />
      </div>

      <div className="sp2-wrap">
        <div className="sp2-lede sp2-lede-tight">
          <p>Works on brand, motion, and visual systems.</p>
          <p>Focus on consistency across every touchpoint.</p>
        </div>

        <div className="sp2-team-grid">
          {MEMBERS.map((member) => (
            <article key={member.name} className="sp2-team-card" data-reveal>
              <h3>{member.title}</h3>
              <p>{member.bio}</p>
              <div className="sp2-team-photo-small">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={member.image} alt={member.name} loading="lazy" />
              </div>
              <div className="sp2-team-name">
                <span>{member.name}</span>
                <small>{member.role}</small>
              </div>
              <div className="sp2-socials">
                {member.socials.map((social) => (
                  <span key={social}>{social}</span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="sp2-team-footer">
          <p>
            The people behind the work. See who they are.
          </p>
          <a href="#contact" className="sp2-text-link">
            Meet the Team <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="sp2-contact-card">
          <div>
            <span className="sp2-box-eyebrow">Early stage or ready to start?</span>
            <p className="sp2-contact-title">
              A short call to understand the project, the context, and what it really needs.
            </p>
            <a href="#contact" className="sp2-pill sp2-pill-outline">
              Let’s talk <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="sp2-contact-person">
            <span className="sp2-contact-brand">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/sites/spector/ref/spectre-line.svg" alt="Spector" />
            </span>
            <div className="sp2-contact-person-row">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="sp2-avatar" src="/sites/spector/ref/avatar-bianka.jpg" alt="" />
              <span>
                Bianka Robertson
                <small>Project Manager</small>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
