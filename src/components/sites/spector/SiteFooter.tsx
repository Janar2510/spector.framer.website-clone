"use client";

import { useState } from "react";

const COLUMNS = [
  { title: "Navigation", links: ["Home", "Projects", "About", "Lab (Blog)", "Contact"] },
  { title: "Legal", links: ["Privacy Policy", "Terms of Service", "Disclaimer", "404"] },
  { title: "Social", links: ["X (Twitter)", "Youtube", "Linkedin", "Instagram"] },
];

export function SiteFooter() {
  const [sent, setSent] = useState(false);

  return (
    <footer className="sp-section sp2-footer">
      <div className="sp2-footer-top">
        <span className="sp2-footer-wordmark" aria-hidden="true">
          SPECTOR
        </span>
        <span className="sp2-footer-tagline">
          We leave the work better than the brief
        </span>
      </div>

      <div className="sp2-footer-main">
        <div className="sp2-newsletter">
          <h3>Newsletter</h3>
          <p>Stay informed about our latest news and updates.</p>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              setSent(true);
            }}
          >
            <input type="text" placeholder="Your Name" aria-label="Your name" />
            <input type="email" placeholder="Your Email" aria-label="Your email" required />
            <button type="submit">
              {sent ? "Subscribed" : "Subscribe"} <span aria-hidden="true">→</span>
            </button>
          </form>
          <small>One email when it’s worth your time. That’s the deal.</small>
        </div>

        <div className="sp2-footer-cols">
          {COLUMNS.map((column) => (
            <div key={column.title} className="sp2-footer-col">
              <span className="sp2-footer-col-title">{column.title}</span>
              {column.links.map((link) => (
                <a key={link} href="#top">
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="sp2-footer-bottom">
        <div className="sp2-footer-about">
          <p>
            Spector is a creative agency
            <br />
            based in New York.
          </p>
          <small>Strategy, design, and development are handled in-house.</small>
        </div>

        <div className="sp2-footer-contact">
          <a href="mailto:hey@spector.agency">hey@spector.agency</a>
          <a href="tel:+12125550198">(212) 555.0198</a>
        </div>

        <span className="sp2-footer-emblem" aria-hidden="true">
          ✳
        </span>
      </div>

      <div className="sp2-footer-legal">
        <span>© 2016-2026 Spector. All work, all rights.</span>
        <span>
          Framer template <em>designed by lamse</em>
        </span>
      </div>
    </footer>
  );
}
