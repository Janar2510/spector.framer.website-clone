"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const LINKS = [
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Lab", href: "/lab" },
  { label: "Contact", href: "/contact" },
];

export function Nav() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 140 && y > last);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sp-nav" data-hidden={hidden}>
      <div className="sp-nav-inner">
        <Link href="/" className="sp-logo" aria-label="Spector — home">
          <span className="sp-logo-word">SPECTOR</span>
          <svg className="sp-logo-star" viewBox="0 0 12 12" aria-hidden="true">
            <path
              d="M6 0.6v10.8M0.6 6h10.8M2.3 2.3l7.4 7.4M9.7 2.3l-7.4 7.4"
              stroke="currentColor"
              strokeWidth="1.05"
              strokeLinecap="round"
            />
          </svg>
        </Link>

        <nav className="sp-nav-links" aria-label="Primary">
          {LINKS.map((link) => (
            <Link key={link.label} href={link.href} className="sp-nav-link">
              <span>{link.label}</span>
              <span aria-hidden="true">{link.label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
