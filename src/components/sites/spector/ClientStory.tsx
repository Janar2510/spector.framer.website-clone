"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Counter } from "./motion";

const SLIDES = [
  "/sites/spector/ref/story-1.jpg",
  "/sites/spector/ref/story-2.jpg",
  "/sites/spector/ref/story-3.jpg",
];

const METRICS = [
  { value: 6, suffix: " wks", label: "From initial audit to final rollout" },
  { value: 2.7, suffix: "%", decimals: 1, label: "Engagement across product pages" },
  { value: 38, suffix: "%", label: "Conversion uplift after launch" },
];

export function ClientStory() {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setSlide((v) => (v + 1) % SLIDES.length), 3800);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="sp-section sp2-story">
      <div className="sp2-wrap">
        <div className="sp2-eyebrow">
          <span className="sp2-eyebrow-label">
            <span className="sp2-star" aria-hidden="true">
              ✳
            </span>
            Client Story
          </span>
          <span className="sp2-eyebrow-right">
            <span className="sp2-jp">
              <i className="sp2-dot" aria-hidden="true" />
              結果で示す
            </span>
            <span>Results, delivered.</span>
          </span>
        </div>

        <h2 className="sp-display sp2-headline">
          <span className="sp-mask sp2-line sp2-grey" data-reveal>
            <span>WHEN</span>
          </span>
          <span className="sp-mask sp2-line sp2-line-2 sp2-grey" data-reveal style={{ ["--d" as string]: "0.06s" }}>
            <span>THE WORK IS RIGHT</span>
          </span>
          <span className="sp-mask sp2-line sp2-line-flush" data-reveal style={{ ["--d" as string]: "0.12s" }}>
            <span>THE NUMBERS FOLLOW</span>
          </span>
        </h2>

        <div className="sp2-story-card">
          <div className="sp2-story-info">
            <span className="sp2-story-brand">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/sites/spector/ref/logo-lindholm.svg" alt="Lindholm" />
            </span>
            <h3>The Human Interface</h3>
            <p>
              We redesigned the product and its interface to better reflect how it’s actually used.
              Controls, feedback, and interaction were simplified to reduce friction in setup and
              operation.
            </p>
            <Link href="/projects/the-human-interface" className="sp2-text-link">
              View Case Study <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="sp2-story-slideshow">
            {SLIDES.map((src, index) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={src} src={src} alt="" data-active={slide === index} />
            ))}
            <div className="sp2-slideshow-bar">
              <i style={{ width: `${((slide + 1) / SLIDES.length) * 100}%` }} />
            </div>
          </div>
        </div>

        <div className="sp2-story-bottom">
          <div className="sp2-metrics">
            <div className="sp2-metrics-head">
              <span>Project metrics</span>
              <span className="sp2-metrics-sub">
                From rebuild to launch <span className="sp2-star">✳</span>
              </span>
            </div>
            <div className="sp2-metrics-grid">
              {METRICS.map((metric) => (
                <div key={metric.label}>
                  <span className="sp2-metric-value">
                    <Counter
                      value={metric.value}
                      suffix={metric.suffix}
                      decimals={"decimals" in metric ? 1 : 0}
                    />
                  </span>
                  <span className="sp2-metric-label">{metric.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="sp2-story-quote">
            <div className="sp2-story-quote-head">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/sites/spector/ref/logo-lindholm.svg" alt="Lindholm" />
              <span className="sp2-stars" aria-label="5 out of 5">
                ★★★★★
              </span>
            </div>
            <p>
              “The redesign made the product easier to understand and operate without compromising
              its capability. It feels considered from every angle.”
            </p>
            <div className="sp2-quote-person">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/sites/spector/ref/avatar-marta.png" alt="" />
              <span>
                Marta Lindholm
                <small>Founder &amp; CEO</small>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
