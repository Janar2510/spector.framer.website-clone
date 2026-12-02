import { HeroCanvas } from "./HeroCanvas";

const SERVICES = ["Brand", "Product", "Web", "Motion"];

function Emblem() {
  return (
    <svg className="sp-hero-emblem" viewBox="-12 -12 24 24" aria-hidden="true">
      {[0, 45, 90, 135].map((angle) => (
        <ellipse
          key={angle}
          cx="0"
          cy="-6.1"
          rx="3.05"
          ry="5.9"
          transform={`rotate(${angle})`}
          fill="currentColor"
        />
      ))}
    </svg>
  );
}

export function Hero() {
  return (
    <section className="sp-hero" id="top">
      <div className="sp-hero-media">
        <HeroCanvas />
        <div className="sp-hero-shade" aria-hidden="true" />
      </div>

      <div className="sp-hero-top">
        <div className="sp-hero-col">
          <div className="sp-hero-ja-row sp-anim" style={{ ["--d" as string]: "0.12s" }}>
            <span className="sp-hero-dot" aria-hidden="true" />
            <p className="sp-hero-ja">デザインスタジオ</p>
          </div>
          <h1 className="sp-hero-tagline sp-anim" style={{ ["--d" as string]: "0.22s" }}>
            Design Agency
          </h1>
          <p className="sp-hero-address sp-anim" style={{ ["--d" as string]: "0.32s" }}>
            35 Mercer Street
            <br />
            New York, NY 10013
            <br />
            United States
          </p>
        </div>

        <div className="sp-hero-col sp-hero-col--right">
          <div className="sp-hero-year sp-anim sp-anim-up" style={{ ["--d" as string]: "0s" }}>
            <span className="sp-hero-plus" aria-hidden="true">
              +
            </span>
            <span className="sp-hero-year-text sp-anim" style={{ ["--d" as string]: "0.18s" }}>
              Y2K26
            </span>
          </div>

          <div className="sp-hero-services-block">
            <span className="sp-hero-rule" aria-hidden="true" />
            <ul className="sp-hero-services sp-anim sp-anim-down" style={{ ["--d" as string]: "0.42s" }}>
              {SERVICES.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="sp-hero-bottom">
        <h2 className="sp-hero-headline">
          <span className="sp-hero-line sp-hero-line--red">
            <span className="sp-hero-word" style={{ ["--d" as string]: "0.4s" }}>
              OUR BRANDS
            </span>
            <span className="sp-hero-emblem-wrap">
              <Emblem />
            </span>
          </span>
          <span className="sp-hero-line">
            <span className="sp-hero-word sp-hero-grad" style={{ ["--d" as string]: "0.5s" }}>
              JUST REFUSE
            </span>
          </span>
          <span className="sp-hero-line">
            <span className="sp-hero-word" style={{ ["--d" as string]: "0.6s" }}>
              TO BLEND IN
            </span>
          </span>
        </h2>
      </div>

      <div className="sp-hero-meta" aria-hidden="true">
        <span className="sp-hero-barcode" />
        <span className="sp-hero-barcode" />
        <span className="sp-hero-barcode" />
        <span className="sp-hero-meta-line">Spector Design</span>
        <span className="sp-hero-meta-sub">All work, all rights.</span>
      </div>
    </section>
  );
}
