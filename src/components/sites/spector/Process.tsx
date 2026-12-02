"use client";

import { useState } from "react";

const STEPS = [
  {
    num: "01",
    title: "Discovery",
    body: "Understanding the problem comes first.",
    time: "2–3 days",
    items: ["We study the context.", "We define the goal.", "We clarify the constraints."],
    image: "/sites/spector/ref/process-1.jpg",
  },
  {
    num: "02",
    title: "Strategy",
    body: "We decide what matters before making anything.",
    time: "3-5 days",
    items: ["We map the approach.", "We align on priorities.", "We define what success looks like."],
    image: "/sites/spector/ref/process-2.jpg",
  },
  {
    num: "03",
    title: "Concept",
    body: "Ideas tested before they become designs.",
    time: "4-8 days",
    items: ["We explore directions.", "We pressure-test assumptions.", "We choose the strongest path forward."],
    image: "/sites/spector/ref/process-3.jpg",
  },
  {
    num: "04",
    title: "Design",
    body: "What was designed is what gets built.",
    time: "2-3 days",
    items: ["We build the system.", "We refine the hierarchy.", "We present with full rationale."],
    image: "/sites/spector/ref/process-4.jpg",
  },
  {
    num: "05",
    title: "Build",
    body: "No handoffs. No translation loss.",
    time: "4-8 weeks",
    items: ["We develop exactly what was designed.", "We test across every breakpoint.", "We launch when it's ready — not before."],
    image: "/sites/spector/ref/process-5.jpg",
  },
];

export function Process() {
  const [start, setStart] = useState(0);
  const max = STEPS.length - 3;

  return (
    <section className="sp-section sp2-process">
      <div className="sp2-wrap">
        <div className="sp2-eyebrow">
          <span className="sp2-eyebrow-label">
            <span className="sp2-star" aria-hidden="true">
              ✳
            </span>
            Process
          </span>
          <span className="sp2-eyebrow-right">
            <span className="sp2-jp">
              <i className="sp2-dot" aria-hidden="true" />
              信頼は続く
            </span>
            <span>From thinking to form.</span>
          </span>
        </div>

        <h2 className="sp-display sp2-headline">
          <span className="sp-mask sp2-line sp2-grey" data-reveal>
            <span>WE DON&rsquo;T START</span>
          </span>
          <span className="sp-mask sp2-line sp2-line-2 sp2-grey" data-reveal style={{ ["--d" as string]: "0.06s" }}>
            <span>WITH ANSWERS</span>
          </span>
          <span className="sp-mask sp2-line sp2-line-3" data-reveal style={{ ["--d" as string]: "0.12s" }}>
            <span>WE START WITH THE</span>
          </span>
          <span className="sp-mask sp2-line sp2-line-2" data-reveal style={{ ["--d" as string]: "0.18s" }}>
            <span>RIGHT QUESTIONS</span>
          </span>
        </h2>

        <div className="sp2-process-viewport">
          <div className="sp2-process-track" style={{ ["--i" as string]: start }}>
            {STEPS.map((step) => (
              <article key={step.title} className="sp2-process-card">
                <div className="sp2-process-head">
                  <h3 className="sp2-process-title">{step.title}</h3>
                  <span className="sp2-process-num">/{step.num}</span>
                </div>
                <p className="sp2-process-body">{step.body}</p>
                <p className="sp2-process-time">Timeframe {step.time}</p>
                <div className="sp2-process-image">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={step.image} alt="" loading="lazy" />
                </div>
                <ul className="sp2-process-list">
                  {step.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <div className="sp2-arrows">
          <button
            type="button"
            onClick={() => setStart((v) => Math.max(0, v - 1))}
            disabled={start === 0}
            aria-label="Previous process step"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => setStart((v) => Math.min(max, v + 1))}
            disabled={start >= max}
            aria-label="Next process step"
          >
            →
          </button>
        </div>

        <div className="sp2-contact-card">
          <div>
            <span className="sp2-box-eyebrow">We don’t pitch. We have a conversation.</span>
            <p className="sp2-contact-title">
              Every project begins with a free discovery call. No commitment, no pressure.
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
                Lora Mitchell
                <small>Account Director</small>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
