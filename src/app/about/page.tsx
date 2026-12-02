import type { Metadata } from "next";

import { SiteFrame } from "@/components/sites/spector/SiteFrame";
import { PageIntro } from "@/components/sites/spector/PageIntro";
import { Odometer } from "@/components/sites/spector/motion";

export const metadata: Metadata = {
  title: "About — Spector",
  description: "Spector is an independent design agency based in Soho, NY.",
};

const STATS = [
  { value: 84, label: "Projects Completed" },
  { value: 61, label: "Brands Partnered" },
  { value: 92, suffix: "%", label: "Clients Who Came Back" },
  { value: 12, label: "Industries Worked Across" },
  { value: 7, suffix: " yrs", label: "Years Independent" },
];

const PRINCIPLES = [
  {
    title: "Not everything earns a second look.",
    body: "Fewer earn a decision. We build systems that carry through the full journey, not just the first impression.",
  },
  {
    title: "Seven years in. Still picky.",
    body: "We take on fewer projects. Each one gets full attention.",
  },
  {
    title: "One room, one direction.",
    body: "Strategy, design, and build stay in the same room on purpose. Brand shapes product, product shapes the web, and the web redefines how the brand lands.",
  },
];

export default function AboutPage() {
  return (
    <SiteFrame>
      <div className="sp-page">
        <PageIntro
          kicker="Independent studio · Soho, NY"
          title={["We shape the brand.", "Then build the world around it."]}
        />

        <section className="sp-wrap sp-pad about-statement">
          <h2 className="sp-display about-giant">
            <span className="sp-mask" data-reveal>
              <span>WE ARE</span>
            </span>
            <span className="sp-mask" data-reveal style={{ ["--d" as string]: "0.07s" }}>
              <span className="sp-red">SPECTOR</span>
            </span>
          </h2>
          <div className="about-intro">
            <p className="about-address sp-t-12 sp-up">
              35 Mercer Street
              <br />
              New York, NY 10013
            </p>
            <p className="about-lede">
              Spector is an independent design agency based in Soho, NY. We work with a small number
              of partners at a time, building brands and the systems that keep them consistent long
              after launch.
            </p>
          </div>
        </section>

        <section className="sp-wrap sp-pad about-principles">
          {PRINCIPLES.map((item, index) => (
            <div
              key={item.title}
              className="about-row sp-reveal"
              data-reveal
              style={{ ["--d" as string]: `${index * 0.06}s` }}
            >
              <span className="sp-t-12 sp-up about-row-index">0{index + 1}</span>
              <h3 className="sp-display about-row-title">{item.title}</h3>
              <p className="about-row-body">{item.body}</p>
            </div>
          ))}
        </section>

        <section className="sp-wrap sp-pad about-stats">
          {STATS.map((stat, index) => (
            <div
              key={stat.label}
              className="about-stat sp-reveal"
              data-reveal
              style={{ ["--d" as string]: `${index * 0.05}s` }}
            >
              <span className="about-stat-value sp-display">
                <Odometer value={stat.value} suffix={stat.suffix ?? ""} />
              </span>
              <span className="about-stat-label sp-t-12">{stat.label}</span>
            </div>
          ))}
        </section>
      </div>
    </SiteFrame>
  );
}
