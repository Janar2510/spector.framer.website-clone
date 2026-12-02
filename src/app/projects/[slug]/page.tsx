import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SiteFrame } from "@/components/sites/spector/SiteFrame";
import { getProject, nextProject, prevProject, projects } from "@/data/spector/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project — Spector" };
  return { title: `${project.title} — Spector`, description: project.tagline };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const prev = prevProject(slug);
  const next = nextProject(slug);

  return (
    <SiteFrame>
      <article className="pd">
        <header className="pd-hero">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="pd-hero-media"
            src={`/sites/spector/images/${project.hero}`}
            alt={`${project.title} — ${project.client}`}
          />
          <span className="pd-hero-veil" />
          <div className="pd-hero-inner">
            <h1 className="pd-hero-title">{project.title}</h1>
            <p className="pd-hero-tagline">{project.tagline}</p>
            <p className="pd-hero-desc">{project.description}</p>
          </div>
        </header>

        <section className="pd-info">
          <div className="pd-wrap sp-pad">
            <div className="pd-info-grid">
              <div className="pd-info-left">
                <h2 className="pd-info-title">{project.title}</h2>
                <p className="pd-info-date">{project.date}</p>
              </div>
              <dl className="pd-meta">
                <div className="pd-meta-row">
                  <dt>Industry</dt>
                  <dd>{project.industry}</dd>
                </div>
                <div className="pd-meta-row">
                  <dt>Role</dt>
                  <dd>
                    {project.role.map((role) => (
                      <span key={role}>{role}</span>
                    ))}
                  </dd>
                </div>
                <div className="pd-meta-row">
                  <dt>Deliverables</dt>
                  <dd>
                    {project.deliverables.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </dd>
                </div>
                <div className="pd-meta-row">
                  <dt>Timeframe</dt>
                  <dd>{project.timeframe}</dd>
                </div>
              </dl>
            </div>
            <a className="pd-view" href="#challenge">
              View project
            </a>
          </div>
        </section>

        <section className="pd-chapter" id="challenge">
          <div className="pd-wrap sp-pad">
            <p className="pd-chapter-label">Challenge</p>
            <div className="pd-kicker">
              <span className="pd-kicker-line">{project.challenge.kicker[0]}</span>
              <span className="pd-kicker-line pd-kicker-line--ink">{project.challenge.kicker[1]}</span>
            </div>
            <div className="pd-cols">
              <p className="pd-lead">{project.challenge.lead}</p>
              <p className="pd-body">{project.challenge.body}</p>
            </div>
          </div>
        </section>

        <section className="pd-chapter">
          <div className="pd-wrap sp-pad">
            <p className="pd-chapter-label">Solution</p>
            <div className="pd-kicker">
              <span className="pd-kicker-line">{project.solution.kicker[0]}</span>
              <span className="pd-kicker-line pd-kicker-line--ink">{project.solution.kicker[1]}</span>
            </div>
            <div className="pd-cols">
              <p className="pd-lead">{project.solution.lead}</p>
              <p className="pd-body">{project.solution.body}</p>
            </div>
          </div>
        </section>

        <section className="pd-content">
          <div className="pd-wrap sp-pad">
            <p className="pd-statement">{project.statement}</p>
            <ul className="pd-tags">
              {project.role.map((role) => (
                <li key={role}>{role}</li>
              ))}
            </ul>
          </div>

          <figure className="pd-figure">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/sites/spector/images/${project.gallery[1]}`} alt={project.title} loading="lazy" />
            <figcaption className="pd-statement pd-statement--overlay">{project.statement2}</figcaption>
          </figure>

          <div className="pd-gallery">
            {project.gallery.slice(2).map((image) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={image} src={`/sites/spector/images/${image}`} alt={project.title} loading="lazy" />
            ))}
          </div>
        </section>

        <nav className="pd-nav" aria-label="Project navigation">
          <div className="pd-wrap sp-pad pd-nav-grid">
            <Link href={`/projects/${prev.slug}`} className="pd-nav-item">
              <span className="pd-nav-label">Previous</span>
              <span className="pd-nav-name">{prev.title}</span>
              <span className="pd-nav-client">{prev.client}</span>
            </Link>
            <Link href={`/projects/${next.slug}`} className="pd-nav-item pd-nav-item--next">
              <span className="pd-nav-label">Next</span>
              <span className="pd-nav-name">{next.title}</span>
              <span className="pd-nav-client">{next.client}</span>
            </Link>
          </div>
          <div className="pd-wrap sp-pad">
            <Link href="/projects" className="pd-all">
              All projects
            </Link>
          </div>
        </nav>
      </article>
    </SiteFrame>
  );
}
