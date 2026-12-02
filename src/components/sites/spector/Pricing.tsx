const PLANS = [
  {
    name: "Focus",
    price: "2,799",
    duration: "Project",
    image: "/sites/spector/ref/price-focus.jpg",
    features: ["Brand or web", "Defined scope", "One active workstream", "Direct senior access", "Milestone-based delivery"],
    cta: "Start Project",
    note: "Defined work with clear scope",
  },
  {
    name: "Advanced",
    price: "5,199",
    duration: "4–8 weeks",
    image: "/sites/spector/ref/price-advanced.jpg",
    features: ["Brand, web, or product", "Defined scope", "One active workstream", "Direct senior access", "Milestone-based delivery", "Priority scheduling"],
    cta: "Start Project",
    note: "For larger projects with broader scope and deeper involvement",
  },
  {
    name: "Signature",
    price: "7,999",
    duration: "Variable",
    image: "/sites/spector/ref/price-signature.jpg",
    features: ["Full-scope design support", "Defined scope", "Multiple workstreams", "Senior-led team access", "Milestone-based delivery", "Priority scheduling"],
    cta: "Contact Us",
    note: "For complex projects requiring end-to-end execution",
  },
];

export function Pricing() {
  return (
    <section className="sp-section sp2-pricing" id="pricing">
      <div className="sp2-wrap">
        <div className="sp2-eyebrow">
          <span className="sp2-eyebrow-label">
            <span className="sp2-star" aria-hidden="true">
              ✳
            </span>
            Pricing
          </span>
          <span className="sp2-eyebrow-right">
            <span className="sp2-jp">
              <i className="sp2-dot" aria-hidden="true" />
              価値を明確に
            </span>
            <span>Value defined clearly.</span>
          </span>
        </div>

        <h2 className="sp-display sp2-headline">
          <span className="sp-mask sp2-line sp2-grey" data-reveal>
            <span>THE RIGHT BUDGET</span>
          </span>
          <span className="sp-mask sp2-line sp2-line-2 sp2-grey" data-reveal style={{ ["--d" as string]: "0.06s" }}>
            <span>BUILDS</span>
          </span>
          <span className="sp-mask sp2-line sp2-line-3" data-reveal style={{ ["--d" as string]: "0.12s" }}>
            <span>THE RIGHT WORK</span>
          </span>
          <span className="sp-mask sp2-line sp2-line-2" data-reveal style={{ ["--d" as string]: "0.18s" }}>
            <span>AND ATTENTION</span>
          </span>
        </h2>

        <div className="sp2-lede">
          <p>What we quote is what you pay</p>
          <p>Scope locked before anything moves.</p>
        </div>

        <div className="sp2-plan-rows">
          {PLANS.map((plan) => (
            <article key={plan.name} className="sp2-plan-row" data-reveal>
              <span className="sp2-plan-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={plan.image} alt={`${plan.name} plan`} loading="lazy" />
              </span>

              <div className="sp2-plan-main">
                <h3>{plan.name}</h3>
                <p className="sp2-plan-price">
                  <span>$</span>
                  <b>{plan.price}</b>
                </p>
                <div className="sp2-plan-tags">
                  <span className="sp2-tag-dark">Project</span>
                  <span className="sp2-tag-light">Monthly</span>
                </div>
                <p className="sp2-plan-duration">Duration: {plan.duration}</p>
              </div>

              <ul className="sp2-plan-features">
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>

              <div className="sp2-plan-action">
                <a href="#contact" className="sp2-pill sp2-pill-outline">
                  {plan.cta} <span aria-hidden="true">→</span>
                </a>
                <p>{plan.note}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="sp2-contact-card">
          <div>
            <span className="sp2-box-eyebrow">Not sure which plan fits?</span>
            <p className="sp2-contact-title">
              Talk to the team to define scope, timeline and the right plan for your new project.
            </p>
            <a href="#contact" className="sp2-pill sp2-pill-outline">
              Book a Call <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="sp2-contact-person">
            <span className="sp2-contact-brand">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/sites/spector/ref/spectre-line.svg" alt="Spector" />
            </span>
            <div className="sp2-contact-person-row">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="sp2-avatar" src="/sites/spector/ref/avatar-jack.jpg" alt="" />
              <span>
                Jack Barett
                <small>Senior Project Manager</small>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
