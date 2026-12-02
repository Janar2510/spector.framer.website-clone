import raw from "./content.json";

export type ProjectChapter = {
  kicker: [string, string];
  lead: string;
  body: string;
};

export type Project = {
  slug: string;
  title: string;
  client: string;
  tagline: string;
  description: string;
  date: string;
  year: string;
  industry: string;
  role: string[];
  deliverables: string[];
  timeframe: string;
  paras: string[];
  card: string;
  hero: string;
  gallery: string[];
  challenge: ProjectChapter;
  solution: ProjectChapter;
  statement: string;
  statement2: string;
  image: string;
};

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  read: string;
  body: string[];
  image: string;
};

export type LegalDoc = {
  slug: string;
  title: string;
  updated: string;
  intro: string;
  sections: { heading: string; paras: string[] }[];
};

const data = raw as {
  projects: Project[];
  lab: Article[];
  legal: LegalDoc[];
};

export const projects = data.projects;
export const articles = data.lab;
export const legalDocs = data.legal;

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
export const getLegal = (slug: string) => legalDocs.find((l) => l.slug === slug);

export const nextProject = (slug: string) => {
  const index = projects.findIndex((p) => p.slug === slug);
  return projects[(index + 1) % projects.length];
};

export const prevProject = (slug: string) => {
  const index = projects.findIndex((p) => p.slug === slug);
  return projects[(index - 1 + projects.length) % projects.length];
};

export const nextArticle = (slug: string) => {
  const index = articles.findIndex((a) => a.slug === slug);
  return articles[(index + 1) % articles.length];
};

export const prevArticle = (slug: string) => {
  const index = articles.findIndex((a) => a.slug === slug);
  return articles[(index - 1 + articles.length) % articles.length];
};
