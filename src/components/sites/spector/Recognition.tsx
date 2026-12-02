import { Odometer } from "./motion";

const AWARDS = [
  { name: "D&AD Awards", detail: "Shortlist — Brand Identity", project: "Halden®" },
  { name: "Communication Arts", detail: "Award of Excellence — Interactive", project: "Aurelis" },
  { name: "AIGA Design Awards", detail: "Winner — Digital Systems", project: "Lindholm" },
];

const STATS = [
  {
    value: 45,
    suffix: "+",
    label: "Brands Partnered",
    body: "Not every inquiry becomes a project. The ones that do share a belief in design as a long-term investment, not a one-time transaction.",
  },
  {
    value: 94,
    suffix: "%",
    label: "Retention Rate",
    body: "Most clients return not because we ask them to, but because the work earns it. Repeat collaboration is the clearest signal that the process worked.",
  },
  {
    value: 24,
    suffix: "",
    label: "Sectors Served",
    body: "The thinking transfers across industries. What changes is the context. What doesn't is the standard we hold the work to.",
  },
  {
    value: 78,
    suffix: "%",
    label: "Long-term collaborations",
    body: "Most partnerships extend beyond the initial project. Clients return when the foundation is right.",
  },
];

export function Recognition() {
  return (
    <section className="sp-section sp2-recognition">
      <div className="sp2-wrap">
        <div className="sp2-eyebrow">
          <span className="sp2-eyebrow-label">
            <span className="sp2-star" aria-hidden="true">
              ✳
            </span>
            Recognition
          </span>
          <span className="sp2-eyebrow-right">
            <span className="sp2-jp">
              <i className="sp2-dot" aria-hidden="true" />
              信頼は続く
            </span>
            <span>Trust continues.</span>
          </span>
        </div>

        <h2 className="sp-display sp2-headline">
          <span className="sp-mask sp2-line sp2-grey" data-reveal>
            <span>WE DIDN&apos;T CHASE</span>
          </span>
          <span className="sp-mask sp2-line sp2-line-2 sp2-grey" data-reveal style={{ ["--d" as string]: "0.06s" }}>
            <span>THE RECOGNITION</span>
          </span>
          <span className="sp-mask sp2-line sp2-line-3" data-reveal style={{ ["--d" as string]: "0.12s" }}>
            <span>THE WORK</span>
          </span>
          <span className="sp-mask sp2-line sp2-line-2" data-reveal style={{ ["--d" as string]: "0.18s" }}>
            <span>DID THAT FOR US</span>
          </span>
        </h2>

        <div className="sp2-award">
          <div className="sp2-award-main">
            <div className="sp2-chips">
              <span>Winner</span>
              <span>Europe</span>
              <span>2026</span>
            </div>
            <h3 className="sp2-award-title">The One® Award</h3>
            <p className="sp2-award-sub">Best in Brand Identity — 2026</p>
            <p className="sp2-award-copy">
              One of sixteen studios recognised.
              <br />
              Selected work, not volume submissions.
            </p>
            <a href="#projects" className="sp2-pill sp2-pill-light">
              View Project <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="sp2-award-lanyard" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/sites/spector/ref/award-lanyard.png" alt="" />
          </div>

          <div className="sp2-awards">
            {AWARDS.map((award) => (
              <div key={award.name} className="sp2-award-row">
                <span className="sp2-award-name">{award.name}</span>
                <span className="sp2-award-detail">{award.detail}</span>
                <span className="sp2-award-project">{award.project}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="sp2-recognition-note">
          <span className="sp2-emblem" aria-hidden="true">
            ✳
          </span>
          <div className="sp2-note-body">
            <p className="sp2-rule-line">We take on fewer projects.</p>
            <p className="sp2-rule-line">Each one gets full attention.</p>
            <p className="sp2-note-copy">
              Fewer projects means more attention. Every brief is a commitment to the thinking
              behind it, not just the outcome. We work with a fixed number of partners at a time to
              protect the quality of the work and the depth of the relationship. Recognition follows
              work that holds up.
            </p>
          </div>
        </div>

        <div className="sp2-stats">
          {STATS.map((stat) => (
            <div key={stat.label} className="sp2-stat" data-reveal>
              <span className="sp2-stat-value">
                <Odometer value={stat.value} suffix={stat.suffix} />
              </span>
              <div className="sp2-stat-text">
                <span className="sp2-stat-label">{stat.label}</span>
                <p>{stat.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
