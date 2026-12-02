"use client";

import { useState } from "react";

const QUOTES = [
  {
    text: "Spector made complex decisions feel simple, and the project moved forward with a level of focus we don’t often see.",
    name: "Daniel Kessler",
    role: "Head of Digital",
    company: "Monolith",
    photo: "/sites/spector/ref/testimonial-1.jpg",
  },
  {
    text: "Working with Spector felt unusually straightforward, with decisions made early and carried through without the usual backtracking.",
    name: "James Blackwell",
    role: "Managing Partner",
    company: "Blackwell",
    photo: "/sites/spector/ref/testimonial-2.jpg",
  },
  {
    text: "They brought clarity to both the work and the process, which made collaboration easier and kept everything moving at a steady pace.",
    name: "Clara Wendrich",
    role: "Founder & Brand Director",
    company: "Wendrich",
    photo: "/sites/spector/ref/testimonial-3.jpg",
  },
  {
    text: "What we appreciated most was the consistency, from thinking to execution, nothing drifted and very little needed revisiting.",
    name: "Camille Rousseau",
    role: "Founder & CEO",
    company: "Aurelis",
    photo: "/sites/spector/ref/testimonial-4.jpg",
  },
];

export function Testimonials() {
  const [active, setActive] = useState(2);
  const quote = QUOTES[active];
  const move = (step: number) =>
    setActive((prev) => (prev + step + QUOTES.length) % QUOTES.length);

  return (
    <section className="sp-section sp2-testimonials">
      <div className="sp2-testi-head">
        <h2 className="sp-display sp2-testi-title">
          <span className="sp-mask" data-reveal>
            <span>WHAT CLIENTS SAY</span>
          </span>
        </h2>
        <p className="sp2-testi-sub sp-up">
          <span className="sp-mask" data-reveal style={{ ["--d" as string]: "0.1s" }}>
            <span>The brands refused to blend in</span>
          </span>
        </p>
      </div>

      <div className="sp2-testi-body">
        <div className="sp2-testi-copy">
          <span className="sp2-quote-mark" aria-hidden="true">
            “
          </span>
          <blockquote key={quote.name}>
            <p>{quote.text}</p>
            <footer>
              <span className="sp2-testi-name">{quote.name}</span>
              <span className="sp2-testi-role">{quote.role}</span>
              <span className="sp2-testi-company">{quote.company}</span>
            </footer>
          </blockquote>
          <div className="sp2-arrows sp2-arrows-dark">
            <button type="button" onClick={() => move(-1)} aria-label="Previous testimonial">
              ←
            </button>
            <button type="button" onClick={() => move(1)} aria-label="Next testimonial">
              →
            </button>
          </div>
        </div>

        <div className="sp2-testi-photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={quote.photo} src={quote.photo} alt={quote.name} />
        </div>
      </div>
    </section>
  );
}
