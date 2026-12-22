import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PublicPageShell } from "@/components/public/PublicPageShell";
import {
  AXIOVA_APP_VERSION,
  PUBLIC_APP_URL,
  PUBLIC_CONTACT_EMAIL,
} from "@/constants/appInfo";

export const metadata: Metadata = {
  title: {
    absolute: "Tentang Axiova — Ruang Kerja Asisten AI Jernih & Terstruktur",
  },
  description:
    "Mengenal Axiova: platform asisten kecerdasan buatan berbahasa Indonesia untuk penalaran analitis, pemrograman, bedah dokumen PDF, analisis link web, dan latihan wawancara kerja.",
  alternates: {
    canonical: `${PUBLIC_APP_URL}/about`,
  },
  openGraph: {
    siteName: "Axiova",
    title: "Tentang Axiova — Ruang Kerja Asisten AI Jernih & Terstruktur",
    description:
      "Filosofi, kapabilitas utama, tim pengembang, serta komitmen privasi dan performa di balik platform AI Axiova.",
    url: `${PUBLIC_APP_URL}/about`,
    type: "website",
    images: [
      {
        url: `${PUBLIC_APP_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Axiova — Ruang Kerja Asisten AI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tentang Axiova — Ruang Kerja Asisten AI Jernih & Terstruktur",
    description:
      "Filosofi, kapabilitas utama, tim pengembang, serta komitmen privasi dan performa di balik platform AI Axiova.",
    images: [`${PUBLIC_APP_URL}/og-image.png`],
  },
};

const KEY_CAPABILITIES = [
  {
    title: "Percakapan AI Real-Time (Mode Cepat & Mendalam)",
    description:
      "Aliran respons langsung untuk tanya-jawab harian, penulisan kode, maupun eksplorasi analitis berlapis melalui pilihan profil Axiova Omni, Axiova Pro, dan Axiova Architect.",
  },
  {
    title: "Bedah Dokumen PDF, Analisis Link Web, & Gambar",
    description:
      "Unggah berkas PDF, tempel tautan artikel/lowongan publik, atau kirim foto catatan untuk dirangkum dan dibedah secara akurat sesuai isi sumber.",
  },
  {
    title: "Simulasi Wawancara + Rapor & Axiova Lens",
    description:
      "Latihan tanya-jawab wawancara kerja atau sidang akademik satu per satu lengkap dengan rapor evaluasi, serta analisis dua sisi pro-kontra untuk keputusan sulit.",
  },
  {
    title: "Ruang Proyek, Checkpoint, & Infografis Edukasi",
    description:
      "Simpan instruksi khusus proyek, kunci syarat wajib percakapan, serta susun ringkasan visual berbentuk infografis vektor tajam bebas teks acak.",
  },
] as const;

interface CreatorMember {
  initials: string;
  name: string;
  role: string;
  linkedinUrl?: string;
  githubUrl?: string;
}

const CREATOR_TEAM: ReadonlyArray<CreatorMember> = [
  {
    initials: "NR",
    name: "Muhammad Nizam Putra Rasya",
    role: "Lead Developer & System Architect",
  },
  {
    initials: "RR",
    name: "Muhammad Rendy Ramadhani",
    role: "Frontend UI/UX & Cross-Device Engineer",
  },
  {
    initials: "DR",
    name: "Desbellion Seccar Ramis",
    role: "AI Prompt Specialist & Quality Assurance",
  },
];

export default function AboutPage() {
  return (
    <PublicPageShell
      activePage="about"
      eyebrow={`Profil Platform · ${AXIOVA_APP_VERSION}`}
      title="Tentang Axiova"
      subtitle="Ruang kerja kecerdasan buatan yang dirancang agar proses berpikir, menelaah dokumen, berlatih wawancara, dan menulis kode terasa jernih, ringan, serta terstruktur."
    >
      <section className="space-y-3">
        <h2 className="text-lg font-semibold tracking-tight text-text-primary">
          Makna &amp; Filosofi Axiova
        </h2>
        <p>
          Nama <strong className="text-text-primary">Axiova</strong> memadukan gagasan{" "}
          <em>aksioma</em>—sebuah landasan pemikiran dasar yang jernih bagi penalaran logis—dengan
          semangat <em>nova</em> sebagai simbol inovasi dan cakrawala baru. Di tengah banyaknya
          antarmuka aplikasi AI yang terasa padat dan membingungkan, Axiova dibangun dengan prinsip
          kesederhanaan editorial: menyingkirkan gangguan visual yang tidak perlu agar fokus pengguna
          tetap tertuju pada substansi gagasan, akurasi argumen, dan ketepatan eksekusi.
        </p>
        <p>
          Melalui domain resmi <strong className="text-text-primary">axiova.my.id</strong>, baik saat
          Anda sedang merancang perangkat lunak, membedah jurnal akademik dalam berkas PDF, meninjau
          tautan artikel web, maupun berlatih wawancara kerja dalam bahasa Indonesia dan bahasa
          daerah, Axiova menyesuaikan gaya komunikasi secara alami sesuai konteks kebutuhan Anda.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold tracking-tight text-text-primary">
          Kapabilitas Utama yang Aktif
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {KEY_CAPABILITIES.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-border-subtle bg-bg-elevated p-4 sm:p-5 space-y-1.5"
            >
              <h3 className="text-[15px] font-semibold leading-snug text-text-primary">
                {item.title}
              </h3>
              <p className="text-[13.5px] leading-relaxed text-text-muted">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold tracking-tight text-text-primary">
          Komitmen Transparansi, Privasi, &amp; Kenyamanan
        </h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong className="text-text-primary">Kuota Token yang Transparan:</strong> Axiova
            menampilkan pemakaian token harian secara terbuka melalui diagram persentase dan rincian
            komposisi pertanyaan (<em>Input</em>) dibandingkan jawaban AI (<em>Output</em>) yang
            direset otomatis setiap pukul 00.00 WIB.
          </li>
          <li>
            <strong className="text-text-primary">Kendali Privasi di Tangan Pengguna:</strong>{" "}
            Informasi lokasi kamera pada foto yang Anda lampirkan dihapus otomatis langsung di
            peramban sebelum dikirim ke peladen, dan seluruh riwayat percakapan dapat dihapus kapan
            saja secara mandiri melalui menu Setelan.
          </li>
          <li>
            <strong className="text-text-primary">Ringan &amp; Cepat di Ponsel Maupun Laptop:</strong>{" "}
            Tampilan Axiova dirancang agar hemat pemakaian kuota data dan hanya memuat fitur saat
            dibutuhkan, sehingga tetap lancar dibuka baik di komputer kerja maupun layar ponsel.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold tracking-tight text-text-primary">
          Tim Pengembang
        </h2>
        <div className="divide-y divide-border-subtle rounded-2xl border border-border-subtle bg-bg-elevated px-4 sm:px-5">
          {CREATOR_TEAM.map((member) => (
            <div
              key={member.initials}
              className="py-3.5 flex flex-wrap items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-9 h-9 rounded-full bg-bg-surface border border-border-subtle text-xs font-semibold text-text-primary flex items-center justify-center shrink-0 select-none">
                  {member.initials}
                </div>
                <div className="min-w-0">
                  <div className="text-[14px] font-medium text-text-primary leading-snug">
                    {member.name}
                  </div>
                  <div className="text-xs text-text-muted leading-snug mt-0.5">
                    {member.role}
                  </div>
                </div>
              </div>

              {(member.linkedinUrl || member.githubUrl) && (
                <div className="flex items-center gap-2 shrink-0">
                  {member.linkedinUrl && (
                    <a
                      href={member.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-border-subtle bg-bg-surface hover:bg-bg-primary text-xs font-medium text-text-secondary hover:text-text-primary transition-colors"
                    >
                      <span>LinkedIn</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  )}
                  {member.githubUrl && (
                    <a
                      href={member.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-border-subtle bg-bg-surface hover:bg-bg-primary text-xs font-medium text-text-secondary hover:text-text-primary transition-colors"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-border-subtle bg-bg-surface/60 p-5 sm:p-6 space-y-2">
        <h2 className="text-base font-semibold text-text-primary">
          Hubungi Tim Axiova
        </h2>
        <p className="text-[13.5px] leading-relaxed text-text-muted">
          Punya masukan fitur, pertanyaan kemitraan, atau laporan teknis? Silakan hubungi kami
          melalui email{" "}
          <a
            href={`mailto:${PUBLIC_CONTACT_EMAIL}`}
            className="font-medium text-text-primary underline underline-offset-4"
          >
            {PUBLIC_CONTACT_EMAIL}
          </a>{" "}
          atau kirim pesan langsung di halaman{" "}
          <Link href="/contact" className="font-medium text-text-primary underline underline-offset-4">
            Kontak &amp; Bantuan
          </Link>
          .
        </p>
      </section>
    </PublicPageShell>
  );
}
