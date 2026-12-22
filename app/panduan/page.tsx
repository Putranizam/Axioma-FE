import type { Metadata } from "next";
import { PublicPageShell } from "@/components/public/PublicPageShell";
import { PanduanCatalogClient } from "@/components/public/PanduanCatalogClient";
import { ALL_GUIDES, GUIDE_CATEGORIES } from "@/constants/guides";
import { PUBLIC_APP_URL, PUBLIC_LEGAL_UPDATED_LABEL } from "@/constants/appInfo";

export const metadata: Metadata = {
  title: "Panduan & Artikel AI Bahasa Indonesia",
  description:
    "Kumpulan panduan mendalam Bahasa Indonesia tentang riset jurnal & skripsi, simulasi wawancara kerja metode STAR, evaluasi CV, hingga kerangka berpikir kritis bersama Axiova.",
  alternates: {
    canonical: `${PUBLIC_APP_URL}/panduan`,
  },
  openGraph: {
    title: "Panduan & Artikel AI — Axiova",
    description:
      "Pelajari strategi membedah jurnal ilmiah, persiapan sidang skripsi, simulasi wawancara kerja, dan produktivitas berbasis AI secara praktis.",
    url: `${PUBLIC_APP_URL}/panduan`,
    type: "website",
  },
};

const LATEST_GUIDE_UPDATED_LABEL =
  [...ALL_GUIDES].sort((a, b) => b.updatedIso.localeCompare(a.updatedIso))[0]?.updatedLabel ||
  PUBLIC_LEGAL_UPDATED_LABEL;

const COLLECTION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Panduan & Artikel AI — Axiova",
  description:
    "Pusat pengetahuan dan panduan praktis Bahasa Indonesia mengenai skripsi & akademik, karier & wawancara kerja, serta analisis & produktivitas.",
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
      subtitle="Referensi mendalam berbahasa Indonesia tentang riset jurnal & skripsi, persiapan wawancara kerja, berpikir kritis, dan produktivitas berbasis AI."
      updatedLabel={LATEST_GUIDE_UPDATED_LABEL}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(COLLECTION_JSON_LD) }}
      />

      <PanduanCatalogClient guides={ALL_GUIDES} categories={GUIDE_CATEGORIES} />
    </PublicPageShell>
  );
}
