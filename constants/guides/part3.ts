import type { GuideArticle } from "./types";

export const GUIDES_PART_3: GuideArticle[] = [
  {
    slug: "kerangka-berpikir-pro-kontra-keputusan-sulit",
    title: "Kerangka Berpikir Pro-Kontra untuk Mengambil Keputusan Sulit Secara Objektif",
    subtitle:
      "Teknik analisis dua sisi, pembobotan kriteria, dan uji skenario terburuk agar keputusan karier maupun bisnis Anda tidak terjebak bias emosional.",
    category: "Analisis & Produktivitas",
    readingTime: "7 menit baca",
    publishedIso: "2026-12-06",
    publishedLabel: "6 Desember 2026",
    updatedIso: "2026-12-14",
    updatedLabel: "14 Desember 2026",
    author: "Tim Editorial Axiova",
    excerpt:
      "Saat menghadapi dua pilihan berat, daftar pro-kontra biasa sering kali buntu. Gunakan matriks berbobot dan analisis risiko untuk melihat pilihan terbaik.",
    keyTakeaways: [
      "Berikan bobot 1–5 pada setiap kriteria keputusan agar tidak semua poin dianggap sama penting.",
      "Uji skenario terburuk (pre-mortem): bayangkan keputusan Anda gagal 6 bulan lagi, lalu cari penyebabnya.",
      "Minta AI berperan sebagai pengkritik objektif untuk menemukan titik buta argumen Anda.",
    ],
    sections: [
      {
        id: "mengapa-pro-kontra-biasa-gagal",
        heading: "1. Mengapa Daftar Pro-Kontra Sederhana Sering Tidak Menyelesaikan Masalah",
        paragraphs: [
          "Menulis 5 poin pro dan 5 poin kontra terlihat seimbang, padahal bobot tiap poin sangat berbeda. Satu risiko kebangkrutan tentu tidak sebanding dengan satu keuntungan kecil berupa jam kerja yang lebih fleksibel.",
          "Dengan memberi bobot prioritas pada setiap faktor—misalnya stabilitas finansial, pertumbuhan karier, dan kesehatan—Anda dapat menilai pilihan secara jauh lebih jernih.",
        ],
      },
      {
        id: "teknik-pre-mortem",
        heading: "2. Teknik Pre-Mortem Sebelum Eksekusi",
        paragraphs: [
          "Sebelum mengambil keputusan besar, lakukan latihan singkat: anggap keputusan tersebut sudah berjalan enam bulan dan hasilnya gagal total. Tuliskan tiga penyebab paling masuk akal mengapa hal itu terjadi, lalu siapkan langkah pencegahan sejak hari ini.",
        ],
      },
    ],
  },
  {
    slug: "cara-merangkum-dokumen-panjang-menjadi-catatan-eksekutif",
    title: "Cara Merangkum Dokumen Panjang Menjadi Catatan Eksekutif yang Siap Dipresentasikan",
    subtitle:
      "Teknik menyaring laporan puluhan halaman, notulen rapat, atau regulasi menjadi ringkasan satu halaman berisi inti masalah, angka kunci, dan rekomendasi aksi.",
    category: "Analisis & Produktivitas",
    readingTime: "7 menit baca",
    publishedIso: "2026-12-08",
    publishedLabel: "8 Desember 2026",
    updatedIso: "2026-12-14",
    updatedLabel: "14 Desember 2026",
    author: "Tim Editorial Axiova",
    excerpt:
      "Ringkasan eksekutif bukan memendekkan semua paragraf secara rata, melainkan mengekstrak keputusan, risiko, dan angka yang dibutuhkan pengambil keputusan.",
    keyTakeaways: [
      "Mulai dari kesimpulan dan rekomendasi utama di bagian paling atas (Bottom Line Up Front).",
      "Kelompokkan isi laporan menjadi: Situasi Saat Ini, Temuan Kunci, Risiko, dan Langkah Tindak Lanjut.",
      "Gunakan poin pendek maksimal 2 baris per item agar mudah dipindai dalam 60 detik.",
    ],
    sections: [
      {
        id: "prinsip-bluf",
        heading: "1. Prinsip Bottom Line Up Front (BLUF)",
        paragraphs: [
          "Pimpinan proyek atau klien tidak punya waktu membaca kronologi panjang sebelum tahu apa kesimpulannya. Letakkan inti rekomendasi dan angka paling krusial di paragraf pertama, baru diikuti alasan pendukungnya.",
        ],
      },
      {
        id: "template-catatan-eksekutif",
        heading: "2. Template Prompt Catatan Eksekutif",
        paragraphs: [
          "Gunakan struktur instruksi berikut di Axiova saat Anda perlu menyusun ringkasan cepat dari dokumen kerja:",
        ],
        codeExample: {
          label: "Prompt Ringkasan Eksekutif",
          code: `Ubah dokumen berikut menjadi Catatan Eksekutif maksimal 1 halaman dengan struktur:
1. Inti Keputusan / Kesimpulan Utama (2 kalimat).
2. 3–5 Temuan Angka atau Fakta Terpenting.
3. Risiko Utama jika tidak segera ditindaklanjuti.
4. Daftar Aksi (Action Items) beserta prioritasnya.`,
        },
      },
    ],
  },
  {
    slug: "teknik-menguji-argumen-presentasi-agar-tahan-kritik",
    title: "Teknik Menguji Argumen Presentasi agar Tahan Kritik di Hadapan Klien atau Manajemen",
    subtitle:
      "Cara melakukan stress-test pada slide presentasi dan proposal proyek untuk menutup celah logika sebelum rapat penting dimulai.",
    category: "Analisis & Produktivitas",
    readingTime: "6 menit baca",
    publishedIso: "2026-12-10",
    publishedLabel: "10 Desember 2026",
    updatedIso: "2026-12-14",
    updatedLabel: "14 Desember 2026",
    author: "Tim Editorial Axiova",
    excerpt:
      "Presentasi yang kuat bukan yang paling banyak animasinya, melainkan yang paling siap menjawab pertanyaan tersulit dari audiens.",
    keyTakeaways: [
      "Identifikasi 3 asumsi paling rapuh di dalam proposal atau pitch deck Anda.",
      "Siapkan data pembanding untuk menjawab pertanyaan soal biaya, waktu, dan ROI.",
      "Uji alur argumen Anda dari sudut pandang pihak keuangan, operasional, dan pengguna akhir.",
    ],
    sections: [
      {
        id: "uji-tiga-perspektif",
        heading: "1. Menguji Presentasi dari Tiga Sudut Pandang Berbeda",
        paragraphs: [
          "Sebuah ide sering ditolak bukan karena buruk, melainkan karena penyajinya hanya melihat dari satu sisi. Sebelum rapat, uji materi Anda dari tiga kacamata: Direktur Keuangan (berapa biayanya dan kapan balik modal?), Manajer Operasional (apakah tim sanggup mengeksekusinya?), dan Pelanggan (apa manfaat nyatanya?).",
        ],
      },
      {
        id: "menyiapkan-slide-cadangan",
        heading: "2. Menyiapkan Jawaban Data untuk Pertanyaan Kritis",
        paragraphs: [
          "Dengan melakukan simulasi kritik di Axiova sebelum rapat, Anda dapat menyiapkan 2–3 slide lampiran berisi data pendukung sehingga tidak gugup ketika audiens menantang asumsi Anda.",
        ],
      },
    ],
  },
  {
    slug: "panduan-prompt-engineering-dan-verifikasi-fakta",
    title: "Panduan Prompt Engineering & Verifikasi Fakta untuk Hasil Analisis Bebas Halusinasi",
    subtitle:
      "Cara menyusun instruksi yang presisi, mengunci batasan format, serta protokol verifikasi silang agar output AI selalu akurat dan dapat dipertanggungjawabkan.",
    category: "Analisis & Produktivitas",
    readingTime: "8 menit baca",
    publishedIso: "2026-12-12",
    publishedLabel: "12 Desember 2026",
    updatedIso: "2026-12-14",
    updatedLabel: "14 Desember 2026",
    author: "Tim Editorial Axiova",
    excerpt:
      "Kualitas hasil AI bergantung pada kejelasan konteks dan disiplin verifikasi. Pelajari cara mencegah kesalahan faktual sejak dari cara Anda bertanya.",
    keyTakeaways: [
      "Berikan peran, konteks data, tugas spesifik, dan format output secara eksplisit.",
      "Beri izin agar AI menjawab 'tidak tahu' jika data tidak tersedia di dokumen.",
      "Selalu lakukan audit silang pada angka statistik, kutipan hukum, dan tahun referensi.",
    ],
    sections: [
      {
        id: "mencegah-halusinasi-sejak-prompt",
        heading: "1. Mencegah Halusinasi Sejak dari Struktur Prompt",
        paragraphs: [
          "Model bahasa dirancang untuk selalu memberikan jawaban yang terdengar meyakinkan. Jika Anda memaksa jawaban atas detail yang tidak ada di konteks, risiko kesalahan faktual meningkat. Tambahkan instruksi: 'Jawab hanya berdasarkan fakta yang tersedia; jika tidak cukup data, nyatakan secara singkat.'",
        ],
      },
      {
        id: "protokol-verifikasi-silang",
        heading: "2. Protokol Verifikasi Tiga Langkah Sebelum Publikasi",
        paragraphs: [
          "Sebelum menggunakan hasil analisis AI untuk laporan resmi, artikel, atau keputusan bisnis, lakukan pemeriksaan cepat: cocokkan seluruh angka dengan sumber primer, periksa konsistensi logika antarbagian, dan pastikan regulasi atau versi data yang disebut masih berlaku.",
        ],
      },
    ],
  },
];
