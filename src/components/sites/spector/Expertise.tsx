import { Counter } from "./motion";

export function Expertise() {
  return (
    <section className="sp-section sp2-expertise">
      <div className="sp2-wrap">
        <div className="sp2-eyebrow">
          <span className="sp2-eyebrow-label">
            <span className="sp2-star" aria-hidden="true">
              ✳
            </span>
            Expertise
          </span>
          <span className="sp2-eyebrow-right">
            <span className="sp2-jp">
              <i className="sp2-dot" aria-hidden="true" />
              意図あるデザイン
            </span>
            <span>Design with intent.</span>
          </span>
        </div>

        <h2 className="sp-display sp2-headline">
          <span className="sp-mask sp2-line sp2-grey" data-reveal>
            <span>EVERY PROJECT</span>
          </span>
          <span className="sp-mask sp2-line sp2-line-2 sp2-grey" data-reveal style={{ ["--d" as string]: "0.06s" }}>
            <span>DESERVES</span>
          </span>
          <span className="sp-mask sp2-line sp2-line-3" data-reveal style={{ ["--d" as string]: "0.12s" }}>
            <span>THOUGHT, CARE</span>
          </span>
          <span className="sp-mask sp2-line sp2-line-2" data-reveal style={{ ["--d" as string]: "0.18s" }}>
            <span>AND ATTENTION</span>
          </span>
        </h2>

        <div className="sp2-lede">
          <p>Spector is built around the work, not the workload.</p>
          <p>Every project gets the same standard — no exceptions.</p>
        </div>

        <div className="sp2-bento">
          <article className="sp2-box sp2-box-found">
            <span className="sp2-box-eyebrow">From the Founder</span>
            <p className="sp2-box-copy">
              Each project is shaped with direct creative oversight from the start. The thinking
              stays close to the work through every stage.
            </p>
            <div className="sp2-found-foot">
              <span className="sp2-found-photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/sites/spector/ref/founder.jpg" alt="Nao Fujiwara" />
              </span>
              <span className="sp2-signature" aria-hidden="true">
                Nao Fujiwara
              </span>
            </div>
            <div className="sp2-found-name">
              <span>Nao Fujiwara</span>
              <small>Founder &amp; CEO</small>
            </div>
          </article>

          <article className="sp2-box sp2-box-dark">
            <span className="sp2-rail">SPECTOR®</span>
            <div className="sp2-box-dark-inner">
              <span className="sp2-box-brand">SPECTOR®</span>
              <span className="sp2-years">7 yrs</span>
              <span className="sp2-years-label">Creative Practice</span>
              <p>A decade of work across identity, digital, and brand systems.</p>
            </div>
          </article>

          <article className="sp2-box sp2-box-control">
            <h3>
              Clear Control.
              <br />
              <span>Full Visibility.</span>
            </h3>
            <p>Scope, timeline, and approvals stay visible from the first step to the last.</p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="sp2-control-img" src="/sites/spector/ref/control.jpg" alt="" />
          </article>

          <article className="sp2-box sp2-box-precision">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="sp2-precision-img" src="/sites/spector/ref/precision.png" alt="" />
            <h3>Design Precision</h3>
            <p>Every detail is resolved with purpose, not added by habit.</p>
          </article>

          <article className="sp2-box sp2-box-plans">
            <div className="sp2-plans-head">
              <div>
                <h3>Flexible Plans</h3>
                <p>Defined scopes for one-off work. Monthly support for ongoing needs.</p>
                <a href="#pricing" className="sp2-text-link">
                  View Plans <span aria-hidden="true">→</span>
                </a>
              </div>
              <div className="sp2-plan-thumbs" aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/sites/spector/ref/plan-focus.jpg" alt="" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/sites/spector/ref/plan-advanced.jpg" alt="" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/sites/spector/ref/plan-signature.jpg" alt="" />
              </div>
            </div>
            <div className="sp2-mini-stats">
              <div>
                <span className="sp2-mini-label">Brand Recall</span>
                <span className="sp2-mini-value">
                  <Counter value={69} suffix="%" />
                </span>
                <span className="sp2-mini-note">Awareness</span>
                <span className="sp2-mini-chip">↑ 24%</span>
              </div>
              <div>
                <span className="sp2-mini-label">Qualified Leads</span>
                <span className="sp2-mini-value">
                  <Counter value={72} suffix="%" />
                </span>
                <span className="sp2-mini-note">Conversion</span>
                <span className="sp2-mini-chip">↑ 18%</span>
              </div>
            </div>
          </article>

          <article className="sp2-box sp2-box-repeat">
            <span className="sp2-repeat-label">Repeat Clients</span>
            <span className="sp2-repeat-value">
              <Counter value={98} suffix="%" />
            </span>
            <p>Work that leads to more work.</p>
          </article>
        </div>

        <div className="sp2-contact-card">
          <div>
            <span className="sp2-box-eyebrow">Questions about your project?</span>
            <p className="sp2-contact-title">
              Talk to the team that handles the work from concept to final delivery.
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
              <img className="sp2-avatar" src="/sites/spector/ref/avatar-tea.jpg" alt="" />
              <span>
                Tea Windsor
                <small>New Business</small>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
