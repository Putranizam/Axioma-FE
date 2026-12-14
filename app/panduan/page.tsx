import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { PublicPageShell } from "@/components/public/PublicPageShell";
import { ALL_GUIDES, GUIDE_CATEGORIES } from "@/constants/guides";
import { PUBLIC_APP_URL, PUBLIC_LEGAL_UPDATED_LABEL } from "@/constants/appInfo";

export const metadata: Metadata = {
  title: "Panduan & Artikel AI Bahasa Indonesia",
  description:
    "Kumpulan panduan mendalam, teknik prompt engineering, analisis dokumen PDF, arsitektur web TypeScript/Next.js, serta etika verifikasi fakta bersama Axiova.",
  alternates: {
    canonical: `${PUBLIC_APP_URL}/panduan`,
  },
  openGraph: {
    title: "Panduan & Artikel AI — Axiova",
    description:
      "Pelajari teknik prompt engineering, riset dokumen, pengembangan perangkat lunak, dan produktivitas berbasis AI secara praktis.",
    url: `${PUBLIC_APP_URL}/panduan`,
    type: "website",
  },
};

const COLLECTION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Panduan & Artikel AI — Axiova",
  description:
    "Pusat pengetahuan dan panduan praktis Bahasa Indonesia mengenai prompt engineering, analisis dokumen, rekayasa perangkat lunak, dan produktivitas.",
  url: `${PUBLIC_APP_URL}/panduan`,
  inLanguage: "id-ID",
  publisher: {
    "@type": "Organization",
    name: "Axiova",
    url: PUBLIC_APP_URL,
  },
};

export default function PanduanHubPage() {
  return (
    <PublicPageShell
      activePage="guides"
      eyebrow="Pusat Pengetahuan & Editorial"
      title="Panduan & Artikel Axiova"
      subtitle="Referensi mendalam berbahasa Indonesia tentang teknik prompt engineering, riset dokumen, arsitektur perangkat lunak, berpikir kritis, dan keamanan data."
      updatedLabel={PUBLIC_LEGAL_UPDATED_LABEL}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(COLLECTION_JSON_LD) }}
      />

      {/* Ringkasan Editorial */}
      <section className="rounded-2xl border border-border-subtle bg-bg-surface/60 p-5 sm:p-6 space-y-3">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-text-muted">
          <BookOpen className="w-4 h-4 shrink-0" strokeWidth={1.75} />
          <span>Tentang Pusat Panduan Ini</span>
        </div>
        <p className="text-[14.5px] leading-relaxed text-text-secondary">
          Seluruh panduan di halaman ini disusun secara orisinal oleh Tim Editorial &amp; Riset
          Axiova untuk membantu mahasiswa, pengembang perangkat lunak, analis bisnis, dan
          profesional di Indonesia memanfaatkan kecerdasan buatan secara akurat, terstruktur, dan
          bertanggung jawab.
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          {GUIDE_CATEGORIES.map((category) => (
            <span
              key={category}
              className="inline-flex items-center rounded-full border border-border-subtle bg-bg-primary px-3 py-1 text-xs font-medium text-text-secondary"
            >
              {category}
            </span>
          ))}
        </div>
      </section>

      {/* Daftar Artikel Lengkap */}
      <section aria-labelledby="daftar-panduan-heading" className="space-y-4">
        <div className="flex items-baseline justify-between gap-2">
          <h2
            id="daftar-panduan-heading"
            className="text-lg sm:text-xl font-semibold tracking-tight text-text-primary"
          >
            Semua Panduan ({ALL_GUIDES.length} Artikel)
          </h2>
          <span className="text-xs text-text-muted">Bahasa Indonesia · Gratis</span>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {ALL_GUIDES.map((guide) => (
            <Link
              key={guide.slug}
              href={`/panduan/${guide.slug}`}
              className="group block rounded-2xl border border-border-subtle bg-bg-elevated/40 hover:bg-bg-surface/80 hover:border-border-strong p-5 transition-colors"
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-text-muted mb-2">
                <span className="font-semibold text-text-primary">{guide.category}</span>
                <span aria-hidden="true">•</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
                  {guide.readingTime}
                </span>
                <span aria-hidden="true">•</span>
                <span>Diperbarui {guide.updatedLabel}</span>
              </div>

              <h3 className="text-[16.5px] sm:text-[18px] font-semibold tracking-tight text-text-primary group-hover:underline decoration-border-strong underline-offset-4 leading-snug">
                {guide.title}
              </h3>

              <p className="mt-2 text-[14px] leading-relaxed text-text-secondary">
                {guide.excerpt}
              </p>

              <div className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-medium text-text-primary">
                <span>Baca panduan lengkap</span>
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </PublicPageShell>
  );
}
