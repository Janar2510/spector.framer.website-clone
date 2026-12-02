"use client";

import { useState } from "react";

export function Showreel() {
  const [playing, setPlaying] = useState(false);

  return (
    <section className={`sp-section sp2-showreel ${playing ? "is-playing" : ""}`} aria-label="Showreel">
      <div className="sp2-showreel-media">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/sites/spector/ref/showreel-bg.jpg" alt="Showreel still" />
      </div>

      <div className="sp2-showreel-top">
        <span className="sp2-showreel-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/sites/spector/ref/showreel-logo.svg" alt="Spector" />
          <span>/ SHOWREEL</span>
        </span>
        <button type="button" className="sp2-showreel-pill" onClick={() => setPlaying((v) => !v)}>
          <i />
          <span>{playing ? "Pause" : "Play"}</span>
          <span className="sp2-showreel-time">00:48</span>
        </button>
      </div>

      <button
        type="button"
        className="sp2-showreel-play"
        aria-label={playing ? "Pause showreel" : "Play showreel"}
        onClick={() => setPlaying((v) => !v)}
      >
        <span aria-hidden="true" />
      </button>

      <div className="sp2-showreel-bottom">
        <p className="sp2-showreel-year">(2023—2026)</p>
        <p className="sp2-showreel-caption">
          A cross-section of recent work. Identity, product, media and motion.
        </p>
      </div>
    </section>
  );
}
