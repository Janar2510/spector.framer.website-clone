import type { Metadata } from "next";
import Link from "next/link";

import { SiteFrame } from "@/components/sites/spector/SiteFrame";
import { PageIntro } from "@/components/sites/spector/PageIntro";
import { projects } from "@/data/spector/content";

export const metadata: Metadata = {
  title: "Projects — Spector",
  description: "A curated selection of narrative-driven client work.",
};

export default function ProjectsPage() {
  return (
    <SiteFrame>
      <div className="sp-page">
        <PageIntro
          kicker="Selected work"
          title={["PROJECTS"]}
          sub="A curated selection of narrative-driven client work."
        />

        <div className="sp-wrap sp-pad work-grid">
          {projects.map((project, index) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="work-card sp-reveal"
              data-reveal
              style={{ ["--d" as string]: `${(index % 2) * 0.08}s` }}
            >
              <div className="work-media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/sites/spector/images/${project.image}.jpg`}
                  alt={`${project.title} — ${project.industry}`}
                />
              </div>
              <div className="work-meta">
                <span className="work-title sp-display">{project.title}</span>
                <span className="sp-mono work-year">{project.year}</span>
              </div>
              <p className="work-desc">{project.tagline}</p>
            </Link>
          ))}
        </div>
      </div>
    </SiteFrame>
  );
}
