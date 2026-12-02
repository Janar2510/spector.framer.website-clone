import type { Metadata } from "next";
import Link from "next/link";

import { SiteFrame } from "@/components/sites/spector/SiteFrame";
import { PageIntro } from "@/components/sites/spector/PageIntro";
import { articles } from "@/data/spector/content";

export const metadata: Metadata = {
  title: "Lab — Spector",
  description: "A collection of ideas, experiments, and working principles from Spector.",
};

export default function LabPage() {
  return (
    <SiteFrame>
      <div className="sp-page">
        <PageIntro
          kicker="Field notes"
          title={["THE LAB"]}
          sub="A collection of ideas, experiments, and working principles from Spector."
        />

        <div className="sp-wrap sp-pad lab-list">
          {articles.map((article, index) => (
            <Link
              key={article.slug}
              href={`/lab/${article.slug}`}
              className="lab-row sp-reveal"
              data-reveal
              style={{ ["--d" as string]: `${index * 0.05}s` }}
            >
              <span className="lab-date sp-mono">{article.date}</span>
              <span className="lab-main">
                <span className="lab-title sp-display">{article.title}</span>
                <span className="lab-excerpt">{article.excerpt}</span>
                <span className="lab-author sp-t-12 sp-up">{article.author}</span>
              </span>
              <span className="lab-thumb">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/sites/spector/images/${article.image}.jpg`} alt="" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </SiteFrame>
  );
}
