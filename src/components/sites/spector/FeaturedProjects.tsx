import Link from "next/link";

import { projects } from "@/data/spector/content";

export function FeaturedProjects() {
  return (
    <section className="sp-section sp-projects" id="projects">
      <div className="sp-projects-head">
        <p className="sp-display sp-t-80 sp-projects-title">
          <span className="sp-mask" data-reveal>
            <span>SELECTED PROJECTS</span>
          </span>
        </p>
        <p className="sp-projects-sub sp-t-16">
          <span className="sp-mask" data-reveal style={{ ["--d" as string]: "0.1s" }}>
            <span>A curated selection of narrative-driven client work.</span>
          </span>
        </p>
      </div>

      <div className="sp-grid sp-grid-in" id="featured-projects" data-reveal>
        {[0, 3].map((start) => (
          <div className="sp-row" key={start}>
            {projects.slice(start, start + 3).map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="sp-card"
                aria-label={`${project.title} — ${project.client}`}
              >
                <span className="sp-card-inner">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/sites/spector/images/${project.card}`}
                    alt={`${project.title} — ${project.client}`}
                    loading="lazy"
                  />
                  <span className="sp-card-shade" />
                  <span className="sp-card-caption">
                    <span className="sp-card-name">{project.title}</span>
                    <span className="sp-card-client">{project.client}</span>
                  </span>
                </span>
              </Link>
            ))}
          </div>
        ))}
      </div>

      <div className="sp-more">
        <Link href="/projects" className="sp-marquee" aria-label="More projects">
          <div
            className="sp-more-track sp-display sp-t-90 sp-up"
            style={{ animation: "sp-scroll-x 32s linear infinite" }}
          >
            {[0, 1, 2].map((i) => (
              <span key={i} style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
                <span className="sp-more-label">MORE PROJECTS</span>
                <span className="sp-dot" />
              </span>
            ))}
          </div>
        </Link>
      </div>
    </section>
  );
}
