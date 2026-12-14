import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, UserCheck } from "lucide-react";
import { PublicPageShell } from "@/components/public/PublicPageShell";
import { ALL_GUIDES, getGuideBySlug, getRelatedGuides } from "@/constants/guides";
import { PUBLIC_APP_URL } from "@/constants/appInfo";

export function generateStaticParams() {
  return ALL_GUIDES.map((guide) => ({
    slug: guide.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) {
    return {
      title: "Panduan Tidak Ditemukan",
    };
  }

  const canonicalUrl = `${PUBLIC_APP_URL}/panduan/${guide.slug}`;
  return {
    title: guide.title,
    description: guide.subtitle,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${guide.title} — Axiova`,
      description: guide.subtitle,
      url: canonicalUrl,
      type: "article",
      publishedTime: guide.publishedIso,
      modifiedTime: guide.updatedIso,
      authors: [guide.author],
    },
  };
}

export default async function GuideArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  const related = getRelatedGuides(guide.slug, guide.category, 3);
  const articleUrl = `${PUBLIC_APP_URL}/panduan/${guide.slug}`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.subtitle,
    datePublished: guide.publishedIso,
    dateModified: guide.updatedIso,
    inLanguage: "id-ID",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    author: {
      "@type": "Organization",
      name: guide.author,
    },
    publisher: {
      "@type": "Organization",
      name: "Axiova",
      url: PUBLIC_APP_URL,
      logo: {
        "@type": "ImageObject",
        url: `${PUBLIC_APP_URL}/icon-512.png`,
      },
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Beranda",
        item: `${PUBLIC_APP_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Panduan & Artikel",
        item: `${PUBLIC_APP_URL}/panduan`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: guide.title,
        item: articleUrl,
      },
    ],
  };

  return (
    <PublicPageShell
      activePage="guides"
      eyebrow={guide.category}
      title={guide.title}
      subtitle={guide.subtitle}
      updatedLabel={guide.updatedLabel}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Breadcrumb & Meta Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-text-muted">
        <Link
          href="/panduan"
          className="inline-flex items-center gap-1.5 font-medium text-text-secondary hover:text-text-primary transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
          <span>Kembali ke Daftar Panduan</span>
        </Link>

        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5">
            <UserCheck className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
            {guide.author}
          </span>
          <span aria-hidden="true">•</span>
          <span>Diterbitkan {guide.publishedLabel}</span>
          <span aria-hidden="true">•</span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
            {guide.readingTime}
          </span>
        </div>
      </div>

      {/* Poin Kunci */}
      <section
        aria-label="Poin kunci panduan"
        className="rounded-2xl border border-border-subtle bg-bg-surface/60 p-5 space-y-3"
      >
        <h2 className="text-sm font-semibold uppercase tracking-wider text-text-primary">
          Ringkasan Poin Kunci
        </h2>
        <ul className="space-y-2">
          {guide.keyTakeaways.map((point, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-[14px] text-text-secondary">
              <CheckCircle2
                className="w-4 h-4 text-text-primary shrink-0 mt-1"
                strokeWidth={1.75}
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Daftar Isi */}
      <nav
        aria-label="Daftar isi artikel"
        className="rounded-2xl border border-border-subtle bg-bg-elevated/40 p-5 space-y-2.5"
      >
        <h2 className="text-xs font-semibold uppercase tracking-wider text-text-muted">
          Daftar Isi
        </h2>
        <ol className="space-y-1.5 text-[13.5px]">
          {guide.sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className="text-text-secondary hover:text-text-primary hover:underline underline-offset-4 transition-colors"
              >
                {section.heading}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {/* Isi Artikel Terstruktur */}
      <div className="space-y-8">
        {guide.sections.map((section) => (
          <section key={section.id} id={section.id} className="space-y-4">
            <h2 className="text-[19px] sm:text-[21px] font-semibold tracking-tight text-text-primary">
              {section.heading}
            </h2>

            {section.paragraphs.map((paragraph, pIdx) => (
              <p key={pIdx} className="leading-[1.78] text-text-secondary">
                {paragraph}
              </p>
            ))}

            {section.bullets && section.bullets.length > 0 && (
              <ul className="list-disc pl-5 space-y-2 text-text-secondary">
                {section.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="leading-relaxed">
                    {bullet}
                  </li>
                ))}
              </ul>
            )}

            {section.subsections && section.subsections.length > 0 && (
              <div className="space-y-5 pt-1">
                {section.subsections.map((sub, sIdx) => (
                  <div key={sIdx} className="space-y-2.5">
                    <h3 className="text-[16px] sm:text-[17px] font-semibold tracking-tight text-text-primary">
                      {sub.heading}
                    </h3>
                    {sub.paragraphs.map((p, pIdx) => (
                      <p key={pIdx} className="leading-[1.75] text-text-secondary">
                        {p}
                      </p>
                    ))}
                    {sub.bullets && sub.bullets.length > 0 && (
                      <ul className="list-disc pl-5 space-y-1.5 text-text-secondary">
                        {sub.bullets.map((b, bIdx) => (
                          <li key={bIdx} className="leading-relaxed">
                            {b}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            )}

            {section.codeExample && (
              <div className="rounded-xl border border-border-subtle bg-bg-surface overflow-hidden">
                <div className="px-4 py-2 border-b border-border-subtle text-xs font-medium text-text-muted">
                  {section.codeExample.label}
                </div>
                <pre className="p-4 text-[13px] leading-relaxed font-mono text-text-primary overflow-x-auto whitespace-pre-wrap">
                  {section.codeExample.code}
                </pre>
              </div>
            )}

            {section.callout && (
              <div className="rounded-xl border border-border-strong/60 bg-bg-elevated/70 p-4 space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-text-primary">
                  {section.callout.title}
                </p>
                <p className="text-[14px] leading-relaxed text-text-secondary">
                  {section.callout.body}
                </p>
              </div>
            )}
          </section>
        ))}
      </div>

      {/* CTA ke Axiova */}
      <section className="rounded-2xl border border-border-subtle bg-bg-surface/70 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-[16px] font-semibold text-text-primary">
            Praktikkan langsung di Axiova
          </h2>
          <p className="text-[13.5px] text-text-muted">
            Uji teknik di atas pada ruang percakapan Axiova untuk analisis teks, kode, atau
            dokumen Anda.
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 px-4 py-2 text-[13px] font-medium transition-colors shrink-0"
        >
          <span>Buka Axiova</span>
          <ArrowRight className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
        </Link>
      </section>

      {/* Artikel Terkait */}
      <section aria-labelledby="artikel-terkait-heading" className="pt-4 border-t border-border-subtle space-y-4">
        <h2
          id="artikel-terkait-heading"
          className="text-base font-semibold tracking-tight text-text-primary"
        >
          Panduan Terkait Lainnya
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {related.map((item) => (
            <Link
              key={item.slug}
              href={`/panduan/${item.slug}`}
              className="rounded-xl border border-border-subtle bg-bg-elevated/40 hover:bg-bg-surface p-4 transition-colors flex flex-col justify-between gap-2"
            >
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                  {item.category}
                </span>
                <h3 className="mt-1 text-[13.5px] font-semibold text-text-primary leading-snug line-clamp-3">
                  {item.title}
                </h3>
              </div>
              <span className="text-xs font-medium text-text-secondary">
                {item.readingTime} →
              </span>
            </Link>
          ))}
        </div>
      </section>
    </PublicPageShell>
  );
}
