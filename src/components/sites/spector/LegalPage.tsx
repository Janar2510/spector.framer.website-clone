import { notFound } from "next/navigation";

import { SiteFrame } from "./SiteFrame";
import { getLegal } from "@/data/spector/content";

export function LegalPage({ slug }: { slug: string }) {
  const doc = getLegal(slug);
  if (!doc) notFound();

  return (
    <SiteFrame>
      <div className="sp-page legal-page">
        <header className="sp-wrap sp-pad legal-head">
          <p className="sp-page-kicker sp-t-12 sp-up">Legal pages</p>
          <h1 className="sp-display legal-title">
            <span className="sp-mask" data-reveal>
              <span>{doc.title}</span>
            </span>
          </h1>
          <p className="sp-t-12 sp-up legal-updated">Updated: {doc.updated}</p>
          <p className="legal-intro sp-reveal" data-reveal>
            {doc.intro}
          </p>
        </header>

        <div className="sp-wrap sp-pad legal-grid">
          <aside className="legal-aside">
            <span className="sp-t-12 sp-up legal-aside-title">On this page</span>
            {doc.sections.map((section, index) => (
              <a key={section.heading} href={`#section-${index}`} className="sp-t-12">
                {section.heading}
              </a>
            ))}
          </aside>

          <div className="legal-body">
            {doc.sections.map((section, index) => (
              <section
                key={section.heading}
                id={`section-${index}`}
                className="legal-section sp-reveal"
                data-reveal
              >
                <h2 className="sp-display legal-section-title">{section.heading}</h2>
                {section.paras.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>
            ))}
          </div>
        </div>
      </div>
    </SiteFrame>
  );
}
