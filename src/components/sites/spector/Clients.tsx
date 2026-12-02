"use client";

import { useCallback, useEffect, useState } from "react";

const LOGOS = [
  { src: "/sites/spector/ref/logo-cocon.svg", name: "Cocon Céleste", width: 230 },
  { src: "/sites/spector/ref/logo-lindholm.svg", name: "Lindholm", width: 214 },
  { src: "/sites/spector/ref/logo-wendrich.svg", name: "Wendrich", width: 196 },
  { src: "/sites/spector/ref/logo-halden.svg", name: "Halden", width: 176 },
  { src: "/sites/spector/ref/logo-obliqon.svg", name: "Obliqon", width: 194 },
  { src: "/sites/spector/ref/logo-aurelis.svg", name: "Aurelis", width: 168 },
];

export function Clients() {
  const [active, setActive] = useState(2);
  const count = LOGOS.length;

  const move = useCallback(
    (step: number) => setActive((prev) => (prev + step + count) % count),
    [count],
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "ArrowRight") move(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [move]);

  return (
    <section className="sp-section sp2-clients" aria-label="Our clients">
      <div className="sp2-section-head">
        <h2 className="sp-display sp2-clients-title">
          <span className="sp-mask" data-reveal>
            <span>OUR CLIENTS</span>
          </span>
        </h2>
        <p className="sp2-sub sp-up">
          <span className="sp-mask" data-reveal style={{ ["--d" as string]: "0.1s" }}>
            <span>Brands that never settled for good enough.</span>
          </span>
        </p>
      </div>

      <div className="sp2-carousel-stage">
        <div className="sp2-carousel" role="group" aria-roledescription="carousel" aria-label="Client logos">
          {LOGOS.map((logo, index) => {
            let delta = index - active;
            if (delta > count / 2) delta -= count;
            if (delta < -count / 2) delta += count;
            const distance = Math.abs(delta);
            return (
              <button
                key={logo.name}
                type="button"
                className="sp2-carousel-item"
                data-active={delta === 0}
                tabIndex={delta === 0 ? 0 : -1}
                aria-label={`Show ${logo.name}`}
                onClick={() => setActive(index)}
                style={{
                  ["--x" as string]: `${delta * 20}rem`,
                  ["--z" as string]: `${distance * -190}px`,
                  ["--ry" as string]: `${delta * -18}deg`,
                  ["--o" as string]: `${Math.max(0.15, 1 - distance * 0.22)}`,
                  ["--blur" as string]: `${distance * 2.2}px`,
                  ["--z-index" as string]: `${20 - distance}`,
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={logo.src} alt={logo.name} style={{ width: logo.width }} />
              </button>
            );
          })}
        </div>
      </div>

      <div className="sp2-carousel-controls">
        <button type="button" onClick={() => move(-1)} aria-label="Previous client">
          <span aria-hidden="true">←</span>
        </button>
        <span className="sp2-drag-hint" aria-hidden="true">
          <span className="sp2-hand" />
        </span>
        <button type="button" onClick={() => move(1)} aria-label="Next client">
          <span aria-hidden="true">→</span>
        </button>
      </div>

      <p className="sp2-sub sp2-clients-note sp-up">
        From fintech to healthcare.
        <br />
        Six sectors, one consistent standard.
      </p>
    </section>
  );
}
