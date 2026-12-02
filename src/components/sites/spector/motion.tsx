"use client";

import { useEffect, useRef, useState } from "react";

/** Adds `.is-in` to every [data-reveal] element once it enters the viewport. */
export function ScrollObserver() {
  useEffect(() => {
    const pending = new Set(Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]")));

    const reveal = (node: HTMLElement) => {
      node.classList.add("is-in");
      pending.delete(node);
    };

    // Rect check keeps reveals working where observers are throttled.
    const sweep = () => {
      const limit = window.innerHeight * 0.94;
      pending.forEach((node) => {
        const rect = node.getBoundingClientRect();
        if (rect.top < limit && rect.bottom > 0) reveal(node);
      });
    };

    sweep();

    if (!("IntersectionObserver" in window)) {
      pending.forEach(reveal);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            reveal(entry.target as HTMLElement);
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 },
    );
    pending.forEach((node) => io.observe(node));

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        sweep();
        if (pending.size === 0) {
          window.removeEventListener("scroll", onScroll);
          window.removeEventListener("resize", onScroll);
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}

/** 0 → 1 progress of an element travelling through the viewport. */
export function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const distance = rect.height - window.innerHeight;
      const value = distance <= 0 ? 0 : Math.min(1, Math.max(0, -rect.top / distance));
      setProgress((prev) => (Math.abs(prev - value) > 0.001 ? value : prev));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return { ref, progress };
}

/** Counts up to `value` the first time it is seen. */
export function Counter({
  value,
  suffix = "",
  prefix = "",
  duration = 1500,
  decimals = 0,
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        io.disconnect();
        if (reduced) {
          setShown(value);
          return;
        }
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setShown(Number((value * eased).toFixed(decimals)));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [value, duration, decimals]);

  return (
    <span ref={ref}>
      {prefix}
      {shown.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/** Splits a phrase into masked lines that rise into place. */
export function MaskLines({
  lines,
  className,
  delay = 0,
  step = 0.07,
}: {
  lines: (string | React.ReactNode)[];
  className?: string;
  delay?: number;
  step?: number;
}) {
  return (
    <span className={className} style={{ display: "block" }}>
      {lines.map((line, i) => (
        <span
          key={i}
          className="sp-mask"
          data-reveal
          style={{ ["--d" as string]: `${delay + i * step}s` }}
        >
          <span>{line}</span>
        </span>
      ))}
    </span>
  );
}

/** Rolling digit reels: each digit spins from 0 to its value like an odometer. */
export function Odometer({
  value,
  suffix = "",
  duration = 1,
}: {
  value: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        io.disconnect();
        setLive(true);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <span className="sp-odo" ref={ref} aria-label={`${value}${suffix}`}>
      {String(value)
        .split("")
        .map((digit, index) => (
          <span className="sp-odo-digit" key={index} aria-hidden="true">
            <span
              className="sp-odo-reel"
              data-live={live}
              style={{
                ["--digit" as string]: Number(digit),
                ["--dur" as string]: `${duration}s`,
                ["--delay" as string]: `${index * 90}ms`,
              }}
            >
              {Array.from({ length: 10 }).map((_, n) => (
                <span key={n}>{n}</span>
              ))}
            </span>
          </span>
        ))}
      {suffix ? (
        <span className="sp-odo-suffix" aria-hidden="true">
          {suffix}
        </span>
      ) : null}
    </span>
  );
}

/** A phrase split into per-letter spans that rise into place. */
export function SplitLetters({
  text,
  className,
  stagger = 0.02,
  delay = 0,
}: {
  text: string;
  className?: string;
  stagger?: number;
  delay?: number;
}) {
  return (
    <span className={className} aria-label={text}>
      {text.split("").map((char, index) => (
        <span
          key={`${char}-${index}`}
          className="sp-letter"
          aria-hidden="true"
          style={{
            ["--i" as string]: index,
            ["--stagger" as string]: `${stagger}s`,
            ["--delay" as string]: `${delay}s`,
          }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
}

export function Marquee({
  children,
  speed = 40,
  reverse = false,
  className,
}: {
  children: React.ReactNode;
  speed?: number;
  reverse?: boolean;
  className?: string;
}) {
  return (
    <div className={`sp-marquee ${reverse ? "sp-marquee-rev" : ""} ${className ?? ""}`}>
      <div className="sp-marquee-track" style={{ ["--speed" as string]: `${speed}s` }}>
        <div style={{ display: "flex", alignItems: "center" }}>{children}</div>
        <div style={{ display: "flex", alignItems: "center" }} aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
