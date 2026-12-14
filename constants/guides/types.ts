export interface GuideSubsection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface GuideSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  subsections?: GuideSubsection[];
  callout?: {
    title: string;
    body: string;
  };
  codeExample?: {
    label: string;
    code: string;
  };
}

export type GuideCategory =
  | "Skripsi & Akademik"
  | "Karier & Wawancara"
  | "Analisis & Produktivitas";

export interface GuideArticle {
  slug: string;
  title: string;
  subtitle: string;
  category: GuideCategory;
  readingTime: string;
  publishedIso: string;
  publishedLabel: string;
  updatedIso: string;
  updatedLabel: string;
  author: string;
  excerpt: string;
  keyTakeaways: string[];
  sections: GuideSection[];
}
