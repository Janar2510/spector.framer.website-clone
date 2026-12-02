"use client";

import { useState } from "react";

const ITEMS = [
  {
    q: "How do we start working together?",
    a: "We begin with a short call to understand scope, timeline, and priorities. If there’s a fit, we define the engagement and start with a clear plan.",
  },
  {
    q: "Who will I work with day to day?",
    a: "The same person who leads the work stays involved throughout. No handoffs, no layered communication.",
  },
  {
    q: "What’s included in the monthly hours?",
    a: "Design, direction, and iteration within the agreed scope. That includes brand, web, and product work depending on the plan.",
  },
  {
    q: "What happens if the scope changes?",
    a: "We adjust the scope together before continuing. No silent overages, no unclear extensions.",
  },
  {
    q: "Can I cancel or pause the engagement?",
    a: "Yes. Engagements run month to month with a 30-day notice. Long-term setups can be adjusted if priorities shift.",
  },
  {
    q: "How involved do I need to be?",
    a: "We handle the work, but key decisions stay collaborative. Regular check-ins keep things aligned without slowing progress.",
  },
  {
    q: "What do you need from me to get started?",
    a: "Clarity on goals, access to existing materials, and a single point of contact. Everything else is structured together at the start.",
  },
];

function FaqItem({ item, index }: { item: (typeof ITEMS)[number]; index: number }) {
  const [open, setOpen] = useState(index === 0);

  return (
    <div className="sp2-faq-item" data-open={open}>
      <button
        type="button"
        className="sp2-faq-q"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span>{item.q}</span>
        <span className="sp2-faq-icon" aria-hidden="true" />
      </button>
      <div className="sp2-faq-a" data-open={open}>
        <div>
          <p>{item.a}</p>
        </div>
      </div>
    </div>
  );
}

export function Faq() {
  return (
    <section className="sp-section sp2-faq" id="contact">
      <div className="sp2-wrap">
        <div className="sp2-eyebrow">
          <span className="sp2-eyebrow-label">
            <span className="sp2-star" aria-hidden="true">
              ✳
            </span>
            FAQ
          </span>
          <span className="sp2-eyebrow-right">
            <span className="sp2-jp">
              <i className="sp2-dot" aria-hidden="true" />
              明確に答える
            </span>
            <span>Clear answers.</span>
          </span>
        </div>

        <h2 className="sp-display sp2-headline">
          <span className="sp-mask sp2-line sp2-grey" data-reveal>
            <span>WHAT</span>
          </span>
          <span className="sp-mask sp2-line sp2-line-2 sp2-grey" data-reveal style={{ ["--d" as string]: "0.06s" }}>
            <span>YOU NEED TO KNOW</span>
          </span>
          <span className="sp-mask sp2-line sp2-line-3" data-reveal style={{ ["--d" as string]: "0.12s" }}>
            <span>BEFORE WE START</span>
          </span>
        </h2>

        <div className="sp2-faq-body">
          <div className="sp2-faq-intro">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/sites/spector/ref/faq-team.jpg" alt="The Spector team" loading="lazy" />
            <h3>Have queries?<br />Need help?</h3>
            <p>Here are answers to the most common questions about partnering with us.</p>
          </div>

          <div className="sp2-faq-list">
            {ITEMS.map((item, index) => (
              <FaqItem key={item.q} item={item} index={index} />
            ))}
          </div>
        </div>

        <div className="sp2-contact-card">
          <div>
            <span className="sp2-box-eyebrow">Still have questions?</span>
            <p className="sp2-contact-title">
              If anything is unclear, we can walk through it together and define what makes sense
              for your project.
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
              <img className="sp2-avatar" src="/sites/spector/ref/avatar-ricardo.jpg" alt="" />
              <span>
                Ricardo Donelli
                <small>Senior Project Manager</small>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
