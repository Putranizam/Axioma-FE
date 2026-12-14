import type { GuideArticle, GuideCategory } from "./types";
import { GUIDES_PART_1 } from "./part1";
import { GUIDES_PART_2 } from "./part2";
import { GUIDES_PART_3 } from "./part3";

export type { GuideArticle, GuideCategory, GuideSection } from "./types";

export const ALL_GUIDES: GuideArticle[] = [
  ...GUIDES_PART_1,
  ...GUIDES_PART_2,
  ...GUIDES_PART_3,
];

export const GUIDE_CATEGORIES: ReadonlyArray<GuideCategory> = [
  "Skripsi & Akademik",
  "Karier & Wawancara",
  "Analisis & Produktivitas",
];

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return ALL_GUIDES.find((guide) => guide.slug === slug);
}

export function getRelatedGuides(
  currentSlug: string,
  category: GuideCategory,
  limit = 3
): GuideArticle[] {
  const sameCategory = ALL_GUIDES.filter(
    (g) => g.slug !== currentSlug && g.category === category
  );
  const others = ALL_GUIDES.filter(
    (g) => g.slug !== currentSlug && g.category !== category
  );
  return [...sameCategory, ...others].slice(0, limit);
}
