import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SiteFrame } from "@/components/sites/spector/SiteFrame";
import { articles, getArticle, nextArticle, prevArticle } from "@/data/spector/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Lab — Spector" };
  return { title: `${article.title} — Spector`, description: article.excerpt };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const previous = prevArticle(slug);
  const next = nextArticle(slug);
  const more = articles.filter((item) => item.slug !== slug).slice(0, 3);

  return (
    <SiteFrame>
      <article className="sp-page">
        <header className="article-head sp-grain">
          <div className="sp-wrap sp-pad">
            <div className="article-meta sp-t-12 sp-up">
              <span>{article.date}</span>
              <span>Written by {article.author}</span>
              <span>Reading time {article.read}</span>
            </div>
            <h1 className="sp-display article-title">
              <span className="sp-mask" data-reveal>
                <span>{article.title}</span>
              </span>
            </h1>
            <p className="article-lead sp-reveal" data-reveal style={{ ["--d" as string]: "0.12s" }}>
              {article.excerpt}
            </p>
          </div>
          <div className="article-cover sp-reveal-img" data-reveal style={{ ["--d" as string]: "0.18s" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/sites/spector/images/${article.image}.jpg`} alt="" />
          </div>
        </header>

        <div className="sp-wrap sp-pad article-body">
          {article.body.slice(0, 2).map((paragraph, index) => (
            <p key={paragraph} className="sp-reveal" data-reveal style={{ ["--d" as string]: `${index * 0.05}s` }}>
              {paragraph}
            </p>
          ))}

          <blockquote className="article-quote sp-reveal" data-reveal>
            {article.excerpt}
          </blockquote>

          {article.body.slice(2).map((paragraph) => (
            <p key={paragraph} className="sp-reveal" data-reveal>
              {paragraph}
            </p>
          ))}

          <div className="article-end sp-t-12 sp-up">
            <span>Thanks for reading</span>
            <span>
              {article.date} · By {article.author}
            </span>
          </div>
        </div>

        <nav className="sp-wrap sp-pad article-nav">
          <Link href={`/lab/${previous.slug}`} className="article-nav-item">
            <span className="sp-t-12 sp-up">Previous</span>
            <span className="sp-display article-nav-title">{previous.title}</span>
            <span className="sp-t-12 sp-up">by {previous.author}</span>
          </Link>
          <Link href={`/lab/${next.slug}`} className="article-nav-item article-nav-item--next">
            <span className="sp-t-12 sp-up">Next</span>
            <span className="sp-display article-nav-title">{next.title}</span>
            <span className="sp-t-12 sp-up">by {next.author}</span>
          </Link>
        </nav>

        <section className="sp-wrap sp-pad more-labs">
          <h2 className="sp-t-12 sp-up more-labs-title">More labs</h2>
          <div className="more-labs-grid">
            {more.map((item) => (
              <Link key={item.slug} href={`/lab/${item.slug}`} className="more-lab-card">
                <span className="more-lab-media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/sites/spector/images/${item.image}.jpg`} alt="" />
                </span>
                <span className="sp-t-12 sp-up">{item.date}</span>
                <span className="sp-display more-lab-title">{item.title}</span>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </SiteFrame>
  );
}
