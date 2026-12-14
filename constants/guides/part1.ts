import type { GuideArticle } from "./types";

export const GUIDES_PART_1: GuideArticle[] = [
  {
    slug: "cara-membedah-jurnal-ilmiah-cepat",
    title: "Cara Membedah Jurnal Ilmiah Internasional dengan Cepat dan Akurat",
    subtitle:
      "Metode tiga lintasan (three-pass approach) dan teknik ekstraksi metodologi agar Anda mampu memahami inti paper 20 halaman dalam waktu kurang dari 15 menit.",
    category: "Skripsi & Akademik",
    readingTime: "8 menit baca",
    publishedIso: "2026-11-18",
    publishedLabel: "18 November 2026",
    updatedIso: "2026-12-14",
    updatedLabel: "14 Desember 2026",
    author: "Tim Editorial Axiova",
    excerpt:
      "Membaca jurnal dari kata pertama hingga daftar pustaka sering kali membuang waktu. Pelajari strategi membedah struktur paper secara sistematis.",
    keyTakeaways: [
      "Gunakan metode tiga lintasan: pindai struktur, baca hasil & grafik, lalu bedah asumsi metodologi.",
      "Selalu pisahkan antara klaim penulis, bukti data empiris, dan keterbatasan penelitian.",
      "Catat sitasi dan angka statistik langsung dari tabel asli sebelum memasukkannya ke naskah.",
    ],
    sections: [
      {
        id: "mengapa-membaca-linear-tidak-efektif",
        heading: "1. Mengapa Membaca Jurnal Secara Linear dari Halaman Pertama Tidak Efektif",
        paragraphs: [
          "Banyak mahasiswa tingkat akhir menghabiskan berjam-jam menerjemahkan bagian pendahuluan sebuah jurnal bahasa Inggris kata demi kata, padahal setelah selesai membaca, mereka baru menyadari bahwa metode, populasi, atau objek penelitian jurnal tersebut tidak relevan dengan topik skripsi mereka. Kebiasaan membaca secara linear dari halaman pertama hingga daftar pustaka membuat energi habis sebelum sampai pada bagian inti yang sebenarnya dibutuhkan untuk Bab II atau Bab IV.",
          "Jurnal ilmiah bukanlah novel yang harus dinikmati secara berurutan. Hampir seluruh paper akademik modern disusun dengan struktur standar IMRaD (Introduction, Methods, Results, and Discussion). Struktur baku ini sengaja dirancang agar peneliti lain dapat melompat langsung ke bagian paling bernilai—seperti desain eksperimen, tabel hasil uji statistik, atau diskusi keterbatasan—sesuai kebutuhan riset mereka saat itu.",
        ],
        subsections: [
          {
            heading: "Kesalahan Umum Mahasiswa Saat Membaca Paper",
            paragraphs: [
              "Memahami pola kesalahan berikut membantu Anda menghemat waktu hingga 60% saat menyaring puluhan referensi di Google Scholar atau Scopus:",
            ],
            bullets: [
              "Langsung menerjemahkan seluruh PDF tanpa mengecek relevansi abstrak dan kesimpulan terlebih dahulu.",
              "Hanya mengutip kalimat dari bagian Introduction milik penulis lain, bukan temuan empiris asli dari paper tersebut.",
              "Mengabaikan ukuran sampel, tahun pengambilan data, dan konteks geografis penelitian.",
            ],
          },
        ],
      },
      {
        id: "metode-tiga-lintasan",
        heading: "2. Metode Tiga Lintasan (Three-Pass Approach)",
        paragraphs: [
          "Metode tiga lintasan pertama kali dipopulerkan di kalangan peneliti ilmu komputer dan kini banyak diadopsi di berbagai disiplin ilmu karena sangat efektif untuk menyaring puluhan referensi dalam waktu singkat. Prinsipnya sederhana: jangan membaca detail sebelum Anda yakin paper tersebut layak masuk ke daftar pustaka utama.",
        ],
        subsections: [
          {
            heading: "Lintasan Pertama: Pemindaian Struktur (3–5 Menit)",
            paragraphs: [
              "Pada tahap ini, tujuan Anda hanya menjawab satu pertanyaan: apakah jurnal ini relevan dengan rumusan masalah saya? Baca judul, abstrak, seluruh subjudul bagian, serta paragraf pertama dan terakhir pada bagian kesimpulan. Perhatikan juga daftar pustaka untuk melihat apakah penulis merujuk pada teori atau tokoh utama di bidang Anda.",
            ],
          },
          {
            heading: "Lintasan Kedua: Membaca Hasil dan Grafik (10–15 Menit)",
            paragraphs: [
              "Jika paper lolos lintasan pertama, lanjutkan dengan membaca grafik, tabel hasil, dan bagian diskusi. Abaikan dulu detail penurunan rumus matematis yang rumit. Catat temuan kuantitatif utamanya—misalnya nilai signifikansi, persentase peningkatan, atau perbandingan antarvariabel—serta alasan penulis di balik hasil tersebut.",
            ],
          },
          {
            heading: "Lintasan Ketiga: Bedah Metodologi Mendalam",
            paragraphs: [
              "Lintasan ketiga hanya dilakukan untuk 5 hingga 8 jurnal inti yang menjadi tulang punggung skripsi atau tesis Anda. Pada tahap ini, periksa secara kritis bagaimana data dikumpulkan, instrumen apa yang digunakan, bagaimana validitas dan reliabilitas diuji, serta keterbatasan apa yang diakui oleh penulis.",
            ],
          },
        ],
      },
      {
        id: "studi-kasus-matriks-jurnal",
        heading: "3. Studi Kasus: Memindahkan Inti Jurnal ke Matriks Tinjauan Pustaka",
        paragraphs: [
          "Bayangkan Anda sedang meneliti pengaruh pembelajaran berbasis proyek terhadap kemampuan berpikir kritis siswa SMA. Setelah mengunduh 15 jurnal, gunakan tabel matriks sederhana berisi 6 kolom: Penulis & Tahun, Tujuan Riset, Metode & Sampel, Instrumen, Temuan Utama, dan Keterbatasan. Dengan format ini, Anda tidak lagi menulis ringkasan panjang yang sulit dibandingkan, melainkan langsung melihat pola kesamaan dan perbedaan antarpeneliti.",
        ],
        codeExample: {
          label: "Contoh Prompt Bedah Jurnal di Axiova",
          code: `Bedah teks jurnal berikut menjadi 5 poin terstruktur untuk matriks tinjauan pustaka:
1. Masalah riset dan celah yang ingin dijawab penulis.
2. Desain penelitian, jumlah sampel, lokasi, dan metode analisis data.
3. Temuan kuantitatif utama (sertakan angka/persentase persis seperti di teks).
4. Keterbatasan penelitian yang disebutkan penulis.
5. Satu kalimat sintesis: bagaimana temuan ini mendukung atau berbeda dari penelitian sebelumnya.`,
        },
        callout: {
          title: "Aturan Verifikasi Akademik",
          body: "Selalu cocokkan angka statistik, nama penulis, dan tahun terbit dengan dokumen PDF asli sebelum mengutipnya di naskah skripsi atau laporan resmi.",
        },
      },
      {
        id: "praktik-di-axiova",
        heading: "4. Langkah Praktik Membedah Jurnal",
        paragraphs: [
          "Mulailah dengan memilih 3 jurnal terbaru dari topik Anda, lakukan lintasan pertama secara manual dalam 10 menit, lalu gunakan ruang percakapan Axiova untuk membantu mengekstrak struktur metodologi dan membandingkan temuan ketiganya ke dalam satu tabel sintesis.",
        ],
      },
    ],
  },
  {
    slug: "12-pertanyaan-jebakan-sidang-skripsi",
    title: "12 Pertanyaan Jebakan Sidang Skripsi dan Cara Menjawabnya Secara Ilmiah",
    subtitle:
      "Pelajari pola pertanyaan kritis dosen penguji—mulai dari urgensi judul, pemilihan metode, hingga keterbatasan sampel—beserta contoh jawaban yang tenang dan terukur.",
    category: "Skripsi & Akademik",
    readingTime: "9 menit baca",
    publishedIso: "2026-11-20",
    publishedLabel: "20 November 2026",
    updatedIso: "2026-12-14",
    updatedLabel: "14 Desember 2026",
    author: "Tim Editorial Axiova",
    excerpt:
      "Dosen penguji tidak sedang menjatuhkan Anda, melainkan menguji apakah Anda benar-benar menguasai logika di balik setiap keputusan metodologis.",
    keyTakeaways: [
      "Jangan menjawab dengan alasan subjektif seperti 'karena mudah' atau 'karena disuruh pembimbing'.",
      "Kaitkan setiap jawaban dengan literatur, data pra-riset, atau keterbatasan objektif penelitian.",
      "Jika menemukan kelemahan penelitian, akui secara ilmiah lalu jelaskan langkah mitigasinya.",
    ],
    sections: [
      {
        id: "pola-pertanyaan-penguji",
        heading: "1. Memahami Tujuan Sebenarnya di Balik Pertanyaan Penguji",
        paragraphs: [
          "Ketegangan saat sidang skripsi sering muncul karena mahasiswa mengira setiap pertanyaan kritis berarti penelitiannya salah atau akan tidak lulus. Padahal, dosen penguji bertugas memastikan keaslian proses berpikir Anda: apakah Anda benar-benar memahami mengapa memilih metode A dibanding metode B, serta sejauh mana Anda sadar akan batas validitas hasil penelitian Anda.",
          "Ketika Anda menjawab dengan tenang, berbasis data, dan tidak defensif, penguji langsung melihat bahwa Anda menguasai naskah dari Bab I hingga Bab V.",
        ],
      },
      {
        id: "daftar-pertanyaan-jebakan",
        heading: "2. 12 Pertanyaan Jebakan Paling Sering Muncul dan Strategi Menjawabnya",
        paragraphs: [
          "Berikut adalah 12 pertanyaan yang paling sering membuat mahasiswa gugup di ruang sidang, dikelompokkan berdasarkan bab, lengkap dengan arah jawaban ilmiahnya:",
        ],
        subsections: [
          {
            heading: "Pertanyaan Seputar Judul & Latar Belakang (Bab I)",
            paragraphs: [
              "Penguji ingin memastikan masalah Anda nyata dan bukan karangan semata.",
            ],
            bullets: [
              "1. Mengapa memilih objek atau lokasi penelitian ini? -> Jawab dengan data fenomena atau masalah terukur di lokasi tersebut, bukan karena dekat dari tempat tinggal.",
              "2. Apa urgensi penelitian ini jika dibandingkan dengan isu lain? -> Kaitkan dengan dampak nyata bagi pemangku kepentingan jika masalah tersebut tidak diselesaikan.",
              "3. Apa bedanya penelitian Anda dengan penelitian terdahulu yang judulnya mirip? -> Tunjukkan perbedaan variabel, konteks waktu, metode analisis, atau celah temuan.",
              "4. Mengapa hanya membatasi pada variabel X dan Y? -> Jelaskan batasan penelitian secara logis berdasarkan teori utama yang dipakai dan fokus rumusan masalah.",
            ],
          },
          {
            heading: "Pertanyaan Seputar Metodologi & Sampel (Bab III)",
            paragraphs: [
              "Bagian ini menguji ketepatan alat ukur dan prosedur pengumpulan data Anda.",
            ],
            bullets: [
              "5. Mengapa menggunakan metode kuantitatif/kualitatif, bukan sebaliknya? -> Rujuk sifat rumusan masalah Anda (menguji pengaruh vs menggali makna mendalam).",
              "6. Mengapa jumlah sampel hanya segini? -> Sebutkan rumus atau teknik penentuan sampel (misal Slovin, Lemeshow, atau purposive sampling) beserta kriteria inklusinya.",
              "7. Bagaimana Anda memastikan kuesioner atau pedoman wawancara Anda valid? -> Jelaskan proses uji validitas, reliabilitas, atau triangulasi sumber yang telah dilakukan.",
              "8. Bagaimana jika responden mengisi kuesioner secara asal-asalan? -> Jelaskan langkah penyaringan data (screening), pengecekan outlier, atau pendampingan saat pengisian.",
            ],
          },
          {
            heading: "Pertanyaan Seputar Hasil & Kesimpulan (Bab IV & V)",
            paragraphs: [
              "Penguji menguji kemampuan Anda membaca data dan menarik kesimpulan yang jujur.",
            ],
            bullets: [
              "9. Mengapa hipotesis Anda ditolak pada variabel tertentu? -> Jelaskan secara objektif faktor lapangan atau karakteristik responden yang memengaruhi hasil, dan kaitkan dengan teori pendukung.",
              "10. Apakah hasil penelitian ini bisa digeneralisasi ke populasi yang lebih luas? -> Jawab jujur sesuai batas sampel dan konteks lokasi Anda tanpa melebih-lebihkan.",
              "11. Apa kelemahan terbesar dari penelitian Anda sendiri? -> Akui satu keterbatasan metodologis secara objektif, lalu jadikan dasar saran untuk peneliti berikutnya.",
              "12. Apa kontribusi praktis nyata dari hasil penelitian ini? -> Sebutkan pihak spesifik yang terbantu dan rekomendasi konkret yang dapat mereka terapkan.",
            ],
          },
        ],
      },
      {
        id: "contoh-dialog-dan-simulasi",
        heading: "3. Contoh Dialog Menjawab Pertanyaan Sulit dengan Tenang",
        paragraphs: [
          "Perhatikan perbedaan antara jawaban defensif dan jawaban ilmiah saat penguji menanyakan keterbatasan sampel:",
        ],
        codeExample: {
          label: "Contoh Jawaban Ilmiah Saat Sidang",
          code: `Penguji: "Sampel Anda hanya 65 responden di satu kecamatan. Bukankah ini terlalu kecil untuk menyimpulkan perilaku konsumen?"
Jawaban Mahasiswa: "Terima kasih atas masukannya, Pak/Bu. Betul bahwa cakupan geografis penelitian ini terbatas pada satu kecamatan dengan 65 responden yang dipilih melalui purposive sampling berdasarkan kriteria pengguna aktif minimal 6 bulan. Oleh karena itu, pada Bab V saya juga membatasi kesimpulan hanya untuk karakteristik segmen tersebut dan tidak menggeneralisasikannya ke tingkat kota, serta mencantumkan perluasan wilayah sampel sebagai saran penelitian lanjutan."`,
        },
        callout: {
          title: "Latihan Mandiri di Axiova",
          body: "Anda dapat melakukan simulasi sidang dengan meminta Axiova berperan sebagai dosen penguji yang mengajukan satu pertanyaan kritis per giliran, lalu mengevaluasi kejelasan argumen Anda.",
        },
      },
    ],
  },
  {
    slug: "cara-menyusun-latar-belakang-dan-rumusan-masalah",
    title: "Cara Menyusun Latar Belakang dan Rumusan Masalah Skripsi Tanpa Berputar-putar",
    subtitle:
      "Gunakan pola piramida terbalik (kondisi ideal, fakta lapangan, kesenjangan, dan solusi) agar Bab I skripsi Anda langsung disetujui dosen pembimbing.",
    category: "Skripsi & Akademik",
    readingTime: "8 menit baca",
    publishedIso: "2026-11-23",
    publishedLabel: "23 November 2026",
    updatedIso: "2026-12-14",
    updatedLabel: "14 Desember 2026",
    author: "Tim Editorial Axiova",
    excerpt:
      "Latar belakang yang kuat tidak dimulai dari definisi kamus atau sejarah dunia, melainkan dari ketimpangan nyata antara harapan dan fakta.",
    keyTakeaways: [
      "Hindari kalimat pembuka klise seperti 'Di era globalisasi saat ini...'.",
      "Bangun empat lapisan inti: Kondisi Ideal, Fakta Lapangan, Dampak Masalah, dan Celah Riset.",
      "Pastikan setiap rumusan masalah terjawab langsung oleh metode dan hasil di Bab IV.",
    ],
    sections: [
      {
        id: "kesalahan-umum-bab-1",
        heading: "1. Kesalahan Klasik yang Membuat Bab I Sering Direvisi Pembimbing",
        paragraphs: [
          "Revisi berulang pada Bab I hampir selalu disebabkan oleh paragraf pembuka yang terlalu melebar dan tidak kunjung menyentuh inti persoalan. Menulis tiga halaman tentang perkembangan internet atau era revolusi industri sebelum menyebut topik utama hanya membuat pembaca kehilangan fokus.",
          "Kesalahan kedua adalah tidak adanya data pembanding yang membuktikan bahwa masalah tersebut benar-benar ada di lapangan. Klaim seperti 'kinerja karyawan masih rendah' tanpa menyertakan angka absensi, target penjualan, atau hasil pra-survei akan langsung dicoret oleh dosen pembimbing.",
        ],
      },
      {
        id: "pola-piramida-terbalik",
        heading: "2. Pola Piramida Terbalik Empat Lapis",
        paragraphs: [
          "Susun alur latar belakang Anda mengikuti urutan logika yang ketat agar setiap paragraf terhubung secara alami menuju rumusan masalah:",
        ],
        subsections: [
          {
            heading: "Lapis 1: Das Sollen (Kondisi Ideal)",
            paragraphs: [
              "Jelaskan secara ringkas standar, target, atau teori yang seharusnya terjadi pada topik Anda. Cukup satu hingga dua paragraf yang langsung relevan.",
            ],
          },
          {
            heading: "Lapis 2: Das Sein (Fakta Lapangan)",
            paragraphs: [
              "Paparkan data empiris, angka keluhan, laporan resmi, atau hasil observasi awal yang menunjukkan bahwa kondisi nyata di lapangan tidak sesuai dengan harapan ideal tersebut.",
            ],
          },
          {
            heading: "Lapis 3: Urgensi & Dampak Masalah",
            paragraphs: [
              "Jelaskan mengapa kesenjangan antara kondisi ideal dan fakta lapangan tersebut berbahaya atau merugikan jika dibiarkan tanpa solusi.",
            ],
          },
          {
            heading: "Lapis 4: Research Gap & Arah Solusi",
            paragraphs: [
              "Tunjukkan secara singkat apa yang sudah diteliti sebelumnya, apa yang belum terjawab, dan bagaimana penelitian Anda hadir untuk menutup celah tersebut.",
            ],
          },
        ],
      },
      {
        id: "menghubungkan-rumusan-masalah",
        heading: "3. Menjaga Konsistensi antara Latar Belakang, Rumusan Masalah, dan Tujuan",
        paragraphs: [
          "Aturan emas penyusunan skripsi adalah koherensi vertikal: jika Anda memiliki tiga rumusan masalah, maka harus ada tepat tiga tujuan penelitian di Bab I, tiga metode/langkah analisis di Bab III, tiga subbab pembahasan di Bab IV, dan tiga poin kesimpulan di Bab V.",
        ],
        callout: {
          title: "Uji Cepat Bab I",
          body: "Baca kembali paragraf terakhir latar belakang Anda, lalu baca rumusan masalah. Jika rumusan masalah terasa muncul tiba-tiba tanpa dijelaskan masalahnya di atas, berarti jembatan logikanya masih terputus.",
        },
      },
    ],
  },
  {
    slug: "cara-menemukan-research-gap-dari-jurnal",
    title: "Teknik Menemukan Research Gap dari 5 Jurnal Terkini untuk Tinjauan Pustaka",
    subtitle:
      "Cara memetakan celah metodologi, celah populasi, dan kontradiksi temuan antarpeneliti agar proposal penelitian Anda memiliki kebaruan (novelty) yang jelas.",
    category: "Skripsi & Akademik",
    readingTime: "8 menit baca",
    publishedIso: "2026-11-26",
    publishedLabel: "26 November 2026",
    updatedIso: "2026-12-14",
    updatedLabel: "14 Desember 2026",
    author: "Tim Editorial Axiova",
    excerpt:
      "Kebaruan penelitian tidak harus menemukan teori baru dari nol; Anda bisa menemukannya dari celah metode, konteks lokasi, atau variabel yang terlewat.",
    keyTakeaways: [
      "Kumpulkan minimal 5 jurnal terbitan 5 tahun terakhir yang paling dekat dengan topik Anda.",
      "Buat tabel matriks perbandingan berisi Penulis, Variabel, Metode, Sampel, dan Keterbatasan.",
      "Periksa bagian 'Future Research' atau 'Limitations' di tiap jurnal—di sanalah celah riset sering tertulis eksplisit.",
    ],
    sections: [
      {
        id: "jenis-research-gap",
        heading: "1. Empat Jenis Research Gap yang Paling Mudah Dibuktikan",
        paragraphs: [
          "Banyak mahasiswa mengira research gap berarti mencari topik yang belum pernah disentuh siapa pun di dunia. Padahal, topik yang sama sekali tidak ada referensinya justru berisiko kekurangan landasan teori dan sulit dipertahankan saat seminar proposal.",
          "Dalam praktik akademik, celah penelitian umumnya terbagi menjadi empat kategori yang jelas dan mudah dipertahankan di hadapan penguji:",
        ],
        bullets: [
          "Celah Konteks atau Populasi: Studi sebelumnya dilakukan di negara maju atau perusahaan besar, belum diuji pada UMKM atau konteks lokal Indonesia.",
          "Celah Metodologi: Penelitian terdahulu hanya memakai pendekatan kualitatif deskriptif, sehingga perlu diuji secara kuantitatif atau eksperimental.",
          "Celah Kontradiksi (Empirical Gap): Jurnal A menyimpulkan variabel X berpengaruh signifikan, sedangkan Jurnal B menemukan tidak berpengaruh.",
          "Celah Variabel: Belum ada studi yang memasukkan variabel moderator atau mediator tertentu ke dalam model penelitian.",
        ],
      },
      {
        id: "matriks-pemetaan-jurnal",
        heading: "2. Langkah Menyusun Matriks Pemetaan 5 Jurnal",
        paragraphs: [
          "Setelah mengekstrak inti dari 5 jurnal utama, gabungkan ke dalam satu tabel sintesis. Dari tabel tersebut, Anda dapat langsung melihat pola yang berulang serta area kosong yang menjadi ruang kontribusi penelitian Anda. Anda juga dapat memanfaatkan Axiova untuk membantu merangkum keterbatasan dari kelima jurnal tersebut secara berdampingan agar celah risetnya langsung terlihat jelas.",
        ],
      },
    ],
  },
];
