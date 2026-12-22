"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, Search, X } from "lucide-react";
import type { GuideArticle, GuideCategory } from "@/constants/guides";

interface PanduanCatalogClientProps {
  guides: ReadonlyArray<GuideArticle>;
  categories: ReadonlyArray<GuideCategory>;
}

export function PanduanCatalogClient({
  guides,
  categories,
}: PanduanCatalogClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<"Semua" | GuideCategory>("Semua");
  const [query, setQuery] = useState("");

  const filteredGuides = useMemo(() => {
    const cleanQuery = query.trim().toLowerCase();
    return guides.filter((guide) => {
      if (selectedCategory !== "Semua" && guide.category !== selectedCategory) {
        return false;
      }
      if (!cleanQuery) return true;
      return (
        guide.title.toLowerCase().includes(cleanQuery) ||
        guide.subtitle.toLowerCase().includes(cleanQuery) ||
        guide.excerpt.toLowerCase().includes(cleanQuery) ||
        guide.category.toLowerCase().includes(cleanQuery)
      );
    });
  }, [guides, selectedCategory, query]);

  return (
    <>
      {/* Ringkasan Editorial & Filter Kategori */}
      <section className="rounded-2xl border border-border-subtle bg-bg-surface/60 p-5 sm:p-6 space-y-4">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-text-muted">
          <BookOpen className="w-4 h-4 shrink-0" strokeWidth={1.75} />
          <span>Tentang Pusat Panduan Ini</span>
        </div>
        <p className="text-[14.5px] leading-relaxed text-text-secondary">
          Seluruh panduan di halaman ini disusun secara orisinal oleh Tim Editorial Axiova untuk
          membantu mahasiswa, pencari kerja, dan profesional di Indonesia menyiapkan riset jurnal,
          sidang skripsi, simulasi wawancara kerja, hingga analisis dokumen secara terstruktur dan
          bertanggung jawab.
        </p>

        {/* Search Input */}
        <div className="relative flex items-center pt-1">
          <Search
            className="w-4 h-4 text-text-muted absolute left-3.5 pointer-events-none"
            strokeWidth={1.75}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari topik panduan (misal: jurnal, STAR, CV, sidang)..."
            aria-label="Cari artikel panduan"
            className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-bg-primary border border-border-subtle focus:border-border-strong text-[14px] text-text-primary placeholder:text-text-muted focus:outline-none transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Bersihkan kata kunci pencarian"
              className="absolute right-2.5 p-1 rounded-lg text-text-muted hover:text-text-primary transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category Filter Buttons */}
        <div
          role="tablist"
          aria-label="Filter kategori panduan"
          className="flex flex-wrap gap-2 pt-0.5"
        >
          {(["Semua", ...categories] as const).map((cat) => {
            const isActive = selectedCategory === cat;
            const count =
              cat === "Semua"
                ? guides.length
                : guides.filter((g) => g.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(cat)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "border-zinc-900 bg-zinc-900 text-white dark:border-white dark:bg-white dark:text-zinc-950 shadow-2xs"
                    : "border-border-subtle bg-bg-primary text-text-secondary hover:text-text-primary hover:border-border-strong"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`text-[11px] tabular-nums ${
                    isActive ? "opacity-80" : "text-text-muted"
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Daftar Artikel Terfilter */}
      <section aria-labelledby="daftar-panduan-heading" className="space-y-4">
        <div className="flex items-baseline justify-between gap-2">
          <h2
            id="daftar-panduan-heading"
            className="text-lg sm:text-xl font-semibold tracking-tight text-text-primary"
          >
            {selectedCategory === "Semua"
              ? `Semua Panduan (${filteredGuides.length} Artikel)`
              : `${selectedCategory} (${filteredGuides.length} Artikel)`}
          </h2>
          <span className="text-xs text-text-muted">Bahasa Indonesia · Gratis</span>
        </div>

        {filteredGuides.length === 0 ? (
          <div className="rounded-2xl border border-border-subtle bg-bg-elevated/40 p-8 text-center space-y-3">
            <p className="text-[14.5px] font-medium text-text-primary">
              Belum ada panduan yang cocok dengan pencarian Anda.
            </p>
            <p className="text-[13px] text-text-muted">
              Coba kata kunci lain atau tampilkan kembali seluruh kategori.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCategory("Semua");
              }}
              className="inline-flex items-center px-4 py-2 rounded-full bg-bg-surface hover:bg-bg-elevated border border-border-subtle text-xs font-medium text-text-primary transition-colors cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {filteredGuides.map((guide) => (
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
        )}
      </section>
    </>
  );
}
