"use client";

import { useState } from "react";
import { SplitLetters } from "./motion";

const SERVICES = [
  {
    name: "Brand Identity",
    caption: "Positioning, naming and a visual system that holds beyond the launch deck.",
    tags: ["Logo Systems", "Typography", "Art Direction", "Brand Guidelines"],
    image: "/sites/spector/ref/service-1.jpg",
  },
  {
    name: "Product Design",
    caption: "Interfaces built around real tasks, not feature lists.",
    tags: ["User Experience Design", "Visual Design", "Design Systems", "Prototypes"],
    image: "/sites/spector/ref/service-2.jpg",
  },
  {
    name: "Web Systems",
    caption: "Every screen solves a task. We design flows, not just layouts.",
    tags: ["Website Design", "CMS Setup", "Components", "Content Structure"],
    image: "/sites/spector/ref/service-3.jpg",
  },
  {
    name: "Development",
    caption: "Built as a system, not a set of pages. Easy to update, extend, and reuse.",
    tags: ["Next.js", "Motion Engineering", "Performance", "Accessibility"],
    image: "/sites/spector/ref/service-1.jpg",
  },
  {
    name: "Content & Messaging",
    caption: "The words that make the work legible before anyone opens the deck.",
    tags: ["Positioning", "Tone of Voice", "Editorial", "Naming"],
    image: "/sites/spector/ref/service-2.jpg",
  },
  {
    name: "Motion & Interaction",
    caption: "Movement as part of the identity, not decoration applied at the end.",
    tags: ["Animation", "Scroll Choreography", "3D & Film", "Sound Design"],
    image: "/sites/spector/ref/service-3.jpg",
  },
];

export function Services() {
  const [active, setActive] = useState(2);

  return (
    <section className="sp-section sp2-services" id="about">
      <div className="sp2-wrap">
        <div className="sp2-eyebrow">
          <span className="sp2-eyebrow-label">
            <span className="sp2-star" aria-hidden="true">
              ✳
            </span>
            Services
          </span>
          <span className="sp2-eyebrow-right">
            <span className="sp2-jp">
              <i className="sp2-dot" aria-hidden="true" />
              アイデアを形にする
            </span>
            <span>Turning ideas into form.</span>
          </span>
        </div>

        <h2 className="sp-display sp2-headline">
          <span className="sp-mask sp2-line sp2-grey" data-reveal>
            <span>WE</span>
          </span>
          <span className="sp-mask sp2-line sp2-line-2 sp2-grey" data-reveal style={{ ["--d" as string]: "0.06s" }}>
            <span>BUILD BRANDS.</span>
          </span>
          <span className="sp-mask sp2-line sp2-line-3" data-reveal style={{ ["--d" as string]: "0.12s" }}>
            <span>THEN WE GIVE THEM</span>
          </span>
          <span className="sp-mask sp2-line sp2-line-2" data-reveal style={{ ["--d" as string]: "0.18s" }}>
            <span>SOMEWHERE TO LIVE.</span>
          </span>
        </h2>

        <div className="sp2-services-layout">
          <ul className="sp2-services-list" onMouseLeave={() => setActive(2)}>
            {SERVICES.map((service, index) => (
              <li key={service.name}>
                <button
                  type="button"
                  className="sp2-service-btn"
                  data-active={active === index}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  aria-pressed={active === index}
                >
                  {service.name}
                </button>
              </li>
            ))}
            <li className="sp2-service-note">
              Built as a system, not a set of pages. Easy to update, extend, and reuse.
            </li>
          </ul>

          <div className="sp2-service-panel">
            {SERVICES.map((service, index) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={service.name}
                src={service.image}
                alt=""
                aria-hidden="true"
                data-active={active === index}
              />
            ))}
            <ul className="sp2-service-tags">
              {SERVICES[active].tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <span className="sp2-service-caption sp-up">{SERVICES[active].caption}</span>
            <span className="sp2-service-word" key={SERVICES[active].name}>
              <SplitLetters text={SERVICES[active].name} stagger={0.024} />
            </span>
            <span className="sp2-service-index">
              .{String(active + 1).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
