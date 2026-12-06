export const noteCategories = [
  "Semua",
  "Personal",
  "AI & Keamanan",
  "Web & Full-Stack",
  "Dashboard & Data",
  "Mobile & Android",
];

export const technicalNotes = [
  {
    slug: "ruang-kecil-untuk-satu-nama",
    title: "Ruang Kecil untuk Satu Nama",
    date: "2026",
    category: "Personal",
    format: "essay",
    readTime: "3 menit baca",
    relatedProjectId: null,
    ogImage: "/images/og/tulisan.jpg",
    summary:
      "Tentang hal-hal yang jarang kita tulis di halaman utama hidup kita, padahal justru di sanalah bagian yang paling ingin kita jaga.",
    dedication: {
      prefix: "Untuk satu nama di balik tulisan-tulisan tenang,",
      handle: "@nosignnofind",
      url: "https://medium.com/@nosignnofind",
    },
    sections: [
      {
        paragraphs: [
          "Kalau dipikir-pikir, kita hampir selalu rajin mencatat hal-hal yang bisa diukur. Hal yang selesai dikerjakan, target yang berhasil dicapai, atau daftar panjang sesuatu yang ingin dibuktikan ke dunia. Semuanya disusun rapi, diberi tanggal, lalu disimpan seolah-olah itulah keseluruhan diri kita.",
          "Padahal, ada banyak hal yang jauh lebih besar pengaruhnya dalam hidup, tapi entah kenapa justru paling sering kita simpan sendiri. Bukan karena tidak penting, melainkan karena rasanya terlalu berharga untuk sekadar diringkas jadi satu kalimat singkat.",
          "Aku baru benar-benar menyadari itu belakangan ini.",
          "Bahwa di balik hari-hari yang terlihat berjalan biasa saja, selalu ada sesuatu yang pelan-pelan mengubah cara kita melihat waktu. Cara kita bangun di pagi hari, cara kita melewati sore yang melelahkan, sampai cara kita akhirnya belajar berdamai dengan kepala sendiri saat malam mulai sunyi.",
        ],
      },
      {
        paragraphs: [
          "Awalnya, semuanya juga terasa biasa saja.",
          "Tidak ada momen dramatis seperti di film, tidak ada pertanda besar yang tiba-tiba datang memberi tahu bahwa seseorang akan jadi sepenting ini di kemudian hari. Semuanya cuma dimulai dari obrolan ringan, waktu yang entah kenapa selalu terasa cepat habis, dan kebiasaan-kebiasaan kecil yang pelan-pelan berubah jadi hal yang selalu kutunggu.",
          "Sampai suatu hari aku sadar, kamu sudah terlanjur menempati ruang yang cukup luas di kepalaku.",
          "Lucunya, aku bahkan tidak pernah benar-benar tahu sejak kapan tepatnya itu terjadi. Mungkin sejak aku mulai ingin menceritakan hal-hal paling remeh ke kamu lebih dulu sebelum ke siapa pun. Atau mungkin sejak caramu menanggapi cerita yang berulang tidak pernah membuatku merasa jadi beban.",
        ],
        quote:
          "Ternyata, rasa sayang tidak selalu datang dengan suara yang ramai. Kadang ia hanya duduk tenang di samping kita, lalu membuat hari yang berat terasa masih sanggup dijalani.",
      },
      {
        paragraphs: [
          "Ada banyak hal kecil tentang kamu yang mungkin tidak pernah benar-benar kukatakan langsung.",
          "Aku suka caramu tetap menjadi dirimu sendiri tanpa perlu berusaha keras terlihat sempurna di mata orang lain. Aku suka bagaimana bersamamu, diam pun tidak pernah terasa canggung, dan lelah tidak selalu harus disembunyikan. Dari kamu, aku pelan-pelan belajar bahwa dicintai dan mencintai tidak harus selalu rumit.",
          "Kadang cukup dengan sama-sama mau mendengar, sama-sama mau mengerti, dan tetap memilih tinggal bahkan di hari-hari ketika salah satu dari kita sedang tidak dalam versi terbaiknya.",
        ],
      },
      {
        paragraphs: [
          "Sebagian besar isi situs ini adalah hal-hal yang kubangun dengan pikiran. Tapi khusus halaman yang satu ini, sengaja kutulis dengan perasaan.",
          "Kamu mungkin tidak pernah meminta untuk ditulis di mana pun. Mungkin memang benar, kalau tidak ada tanda, tidak ada yang akan ditemukan. Tapi khusus untuk yang satu ini, biarkan halaman kecil ini jadi satu tanda yang sengaja kutinggalkan, barangkali suatu hari kamu kebetulan mampir dan membacanya sampai baris terakhir.",
          "Terima kasih sudah hadir, sudah mau berbagi cerita dan waktu, serta membuat banyak hari biasa terasa layak untuk diingat.",
          "Kalau kelak aku menoleh ke belakang dan melihat apa saja yang paling aku syukuri dari masa ini, namamu akan selalu ada di urutan paling awal.",
        ],
      },
    ],
  },
  {
    slug: "sikerja-whisper-otp",
    title: "Merancang Workflow Tugas, OTP, dan Integrasi Whisper AI pada SIKERJA",
    date: "2026",
    category: "AI & Keamanan",
    readTime: "4 menit baca",
    relatedProjectId: "sikerja",
    summary:
      "Ringkasan keputusan arsitektur saat membangun sistem manajemen tugas kolaboratif untuk PUSTEKINFO Setjen DPR RI dengan autentikasi OTP, pemisahan peran, dan fitur suara berbasis Whisper AI.",
    sections: [
      {
        heading: "Konteks & Tantangan",
        paragraphs: [
          "SIKERJA (Sistem Informasi Kolaborasi Kinerja) dirancang untuk mengelola alur penugasan tim internal di lingkungan Setjen DPR RI. Tantangan utamanya adalah menjaga proses kerja tetap terstruktur antara dua peran berbeda, yaitu Supervisor dan Employee, tanpa membuat antarmuka menjadi rumit bagi pengguna harian.",
          "Selain pengelolaan tugas, aplikasi juga perlu mendukung input berbasis suara (speech-to-text) dan pembacaan kembali informasi (text-to-speech) agar pencatatan tugas bisa dilakukan lebih praktis.",
        ],
      },
      {
        heading: "Pemisahan Alur Status & Hak Akses",
        paragraphs: [
          "Status tugas dibagi secara tegas menjadi tiga tahap: Draft, On Progress, dan Done. Pembagian ini memudahkan Supervisor memantau progres pekerjaan sekaligus mencegah perubahan status yang tidak sesuai urutan kerja.",
          "Untuk lapisan keamanan, alur masuk dilengkapi verifikasi OTP sebelum sesi pengguna aktif. Setelah terverifikasi, sistem menerapkan pemisahan hak akses di sisi antarmuka React maupun endpoint Node.js agar aksi administratif hanya dapat diakses oleh Supervisor.",
        ],
      },
      {
        heading: "Integrasi Model Whisper AI",
        paragraphs: [
          "Fitur speech-to-text dan text-to-speech dibangun dengan menghubungkan antarmuka React ke layanan backend Node.js yang meneruskan pemrosesan audio ke model Whisper. Dengan memisahkan proses audio dari alur CRUD tugas utama, pembaruan data tugas tetap responsif meskipun fitur suara sedang berjalan.",
        ],
      },
    ],
  },
  {
    slug: "sebakul-operasional-sentra-kuliner",
    title: "Arsitektur Multi-Peran untuk Manajemen Sentra Kuliner di SEBAKUL",
    date: "2026",
    category: "Dashboard & Data",
    readTime: "3 menit baca",
    relatedProjectId: "sebakul",
    summary:
      "Pemisahan hak akses dan struktur antarmuka berbasis Next.js 15 dan TypeScript untuk pengelola kawasan, penyewa warung, dan administrator platform pada SEBAKUL.",
    sections: [
      {
        heading: "Kebutuhan Tiga Peran Operasional",
        paragraphs: [
          "Operasional sentra kuliner melibatkan pihak dengan kebutuhan layar yang berbeda: pengelola kawasan memantau kondisi tenant dan aktivitas area, penyewa warung mengelola operasional dagangannya, sementara administrator mengatur data inti platform.",
          "Menyatukan ketiganya dalam satu sistem web mengharuskan batas tampilan dan navigasi tiap peran dipisahkan sejak awal agar alur kerja tetap fokus.",
        ],
      },
      {
        heading: "Konsistensi Tipe Data dengan Next.js 15 & TypeScript",
        paragraphs: [
          "Penggunaan TypeScript membantu menjaga kontrak data antara komponen dashboard, tabel operasional, dan formulir pengelolaan agar perubahan struktur data langsung terdeteksi pada tahap pengembangan.",
          "Sementara Tailwind CSS dimanfaatkan untuk menjaga kepadatan komponen dashboard tetap seragam dan mudah dibaca di layar desktop maupun perangkat seluler pengelola di lapangan.",
        ],
      },
    ],
  },
  {
    slug: "phishdeep-deteksi-phishing-malware",
    title: "Alur Analisis Tautan, File APK, dan Dokumen pada Platform PhishDeep",
    date: "2026",
    category: "AI & Keamanan",
    readTime: "4 menit baca",
    relatedProjectId: "phishdeep",
    summary:
      "Menghubungkan antarmuka TypeScript dengan layanan Python dan model Deep Learning untuk mendeteksi indikasi phishing serta malware lengkap dengan laporan forensik visual.",
    sections: [
      {
        heading: "Menyatukan Tiga Jenis Input Ancaman",
        paragraphs: [
          "Ancaman phishing dan malware tidak hanya datang dari tautan web mencurigakan, tetapi juga melalui berkas APK Android dan dokumen lampiran. PhishDeep dibangun agar ketiga jenis artefak tersebut dapat diperiksa lewat satu antarmuka web yang konsisten.",
        ],
      },
      {
        heading: "Pemisahan Layanan Frontend & Mesin Analisis Python",
        paragraphs: [
          "Lapisan antarmuka dibangun dengan TypeScript untuk menangani validasi input, status pemindaian, dan penyajian hasil secara interaktif. Proses inspeksi artefak dan inferensi model Deep Learning dijalankan terpisah di layanan Python agar dependensi machine learning tidak bercampur dengan lapisan tampilan.",
          "Hasil akhir disajikan sebagai laporan forensik terstruktur beserta bukti visual otomatis sehingga pengguna bisa memahami alasan suatu tautan atau berkas dinilai berisiko.",
        ],
      },
    ],
  },
  {
    slug: "griyacipta-kurasi-portofolio-interior",
    title: "Menyusun Kurasi Visual & Alur Konsultasi Klien pada Griyacipta Interior",
    date: "2026",
    category: "Web & Full-Stack",
    readTime: "3 menit baca",
    relatedProjectId: "web-interior",
    summary:
      "Pendekatan tata letak responsif berbasis Next.js dan Tailwind CSS untuk menampilkan layanan desain interior, custom furniture, tahapan kerja, dan jalur konsultasi klien.",
    sections: [
      {
        heading: "Menyeimbangkan Foto Proyek dan Kecepatan Muat",
        paragraphs: [
          "Website studio desain interior sangat bergantung pada kekuatan visual hasil proyek dan custom furniture. Struktur halaman dirancang agar foto kurasi menjadi fokus utama tanpa mengorbankan keterbacaan informasi layanan dan proses pengerjaan.",
        ],
      },
      {
        heading: "Alur Informasi Menuju Konsultasi",
        paragraphs: [
          "Bagian halaman disusun mengikuti urutan pertanyaan calon klien: jenis layanan yang ditawarkan, contoh hasil pengerjaan, tahapan kerja studio, lalu ajakan konsultasi langsung. Seluruh bagian dibangun menggunakan Next.js dan Tailwind CSS agar tetap proporsional di perangkat seluler.",
        ],
      },
    ],
  },
  {
    slug: "splitz-mlkit-gemini",
    title: "Menggabungkan OCR Google ML Kit dan Gemini AI untuk Split Bill di Flutter",
    date: "2026",
    category: "Mobile & Android",
    readTime: "3 menit baca",
    relatedProjectId: "splitz",
    summary:
      "Alur pemrosesan struk belanja di aplikasi Splitz: membaca teks langsung di perangkat memakai Google ML Kit, lalu menyusunnya menjadi item tagihan terstruktur dengan Gemini AI.",
    sections: [
      {
        heading: "Masalah Input Manual pada Aplikasi Split Bill",
        paragraphs: [
          "Sebagian besar pengguna malas memakai aplikasi patungan karena harus mengetik ulang satu per satu nama menu, harga, pajak, dan biaya layanan dari struk yang panjang.",
          "Di Splitz, pendekatan yang dipilih adalah memindahkan tahap pembacaan teks ke kamera ponsel sehingga pengguna cukup memotret struk dan memverifikasi hasilnya.",
        ],
      },
      {
        heading: "Pipeline Dua Tahap: On-Device OCR lalu AI Parsing",
        paragraphs: [
          "Tahap pertama dijalankan langsung di perangkat melalui Google ML Kit OCR. Keuntungannya, ekstraksi teks mentah berjalan cepat tanpa harus mengunggah gambar mentah berukuran besar ke server.",
          "Namun teks mentah dari struk sering tidak beraturan antara baris nama menu dan kolom harga. Di tahap kedua, teks hasil OCR dikirim ke Gemini AI untuk dipetakan menjadi daftar item terstruktur beserta kuantitas, harga satuan, dan subtotal sebelum masuk ke kalkulasi pembagian grup di Flutter.",
        ],
      },
    ],
  },
  {
    slug: "info-kripto-caching-vs-mode",
    title: "Strategi Caching API, Fear & Greed Index, dan VS Mode di Info Kripto",
    date: "2026",
    category: "Dashboard & Data",
    readTime: "3 menit baca",
    relatedProjectId: "info-kripto",
    summary:
      "Membangun dashboard pemantauan pasar kripto berbasis Next.js dan TypeScript dengan perbandingan antar koin, kalkulator profit, serta caching untuk menjaga batas request API.",
    sections: [
      {
        heading: "Menjaga Responsivitas Saat Mengonsumsi API Publik",
        paragraphs: [
          "API pasar kripto publik umumnya memiliki batas permintaan (rate limit) ketat. Jika setiap kunjungan langsung memanggil API eksternal tanpa lapisan cache, dashboard mudah gagal memuat data saat trafik meningkat.",
          "Info Kripto menerapkan lapisan caching respons API agar data harga pasar dan Indeks Fear & Greed tetap segar namun tidak memicu panggilan berulang yang tidak perlu.",
        ],
      },
      {
        heading: "Fitur Komparasi (VS Mode) & Kalkulator Profit",
        paragraphs: [
          "Selain tabel harga pasar, dashboard dilengkapi VS Mode untuk membandingkan metrik dua aset kripto secara berdampingan serta kalkulator estimasi profit. Struktur tipe TypeScript dipakai untuk memastikan perhitungan angka dan pemformatan mata uang tetap konsisten.",
        ],
      },
    ],
  },
  {
    slug: "sentiknn-analisis-sentimen-x",
    title: "Visualisasi Pipeline Text Mining dan Evaluasi Model KNN di SentiKNN",
    date: "2026",
    category: "Dashboard & Data",
    readTime: "3 menit baca",
    relatedProjectId: "senti-knn",
    summary:
      "Menyajikan hasil analisis sentimen masyarakat pada platform X dengan algoritma K-Nearest Neighbor (KNN) dalam bentuk ringkasan pipeline, evaluasi model, dan word cloud.",
    sections: [
      {
        heading: "Menjembatani Hasil Riset ke Antarmuka Web",
        paragraphs: [
          "Hasil eksperimen text mining sering berhenti di notebook analisis sehingga sulit dipahami pembaca non-teknis. SentiKNN dibangun dengan Next.js untuk menerjemahkan tahapan prapemrosesan teks, klasifikasi K-Nearest Neighbor (KNN), dan metrik evaluasi model ke tampilan dashboard yang terstruktur.",
        ],
      },
      {
        heading: "Ringkasan Pipeline & Word Cloud",
        paragraphs: [
          "Antarmuka menampilkan urutan pipeline analisis, ringkasan distribusi sentimen, hasil evaluasi model, serta word cloud kata dominan agar pola opini masyarakat pada platform X dapat ditinjau secara cepat dalam satu halaman.",
        ],
      },
    ],
  },
  {
    slug: "lungs-games-supabase-tesseract",
    title: "Integrasi Supabase dan OCR Tesseract.js pada Katalog Lungs Games",
    date: "2026",
    category: "Web & Full-Stack",
    readTime: "3 menit baca",
    relatedProjectId: "lungs-games",
    summary:
      "Membangun platform katalog akun game berbasis Next.js dengan penyimpanan cloud Supabase serta pembacaan teks otomatis dari gambar menggunakan Tesseract.js.",
    sections: [
      {
        heading: "Otomatisasi Ekstraksi Informasi Gambar",
        paragraphs: [
          "Dalam katalog akun game, detail penting sering terdapat pada tangkapan layar profil atau inventaris. Integrasi Tesseract.js memungkinkan teks pada gambar dipindai otomatis langsung di sisi web sehingga proses pencatatan informasi katalog menjadi lebih ringkas.",
        ],
      },
      {
        heading: "Backend Terpadu dengan Supabase",
        paragraphs: [
          "Data katalog, aset gambar, dan pembaruan daftar dikelola melalui Supabase yang terhubung ke antarmuka Next.js dan Tailwind CSS agar pengguna bisa menelusuri katalog dengan nyaman dari ponsel maupun desktop.",
        ],
      },
    ],
  },
  {
    slug: "pinocare-pwa-zod-supabase",
    title: "Membangun Mood Tracker PWA Mobile-First dengan Validasi Zod di PinoCare",
    date: "2026",
    category: "Web & Full-Stack",
    readTime: "3 menit baca",
    relatedProjectId: "pinocare",
    summary:
      "Perancangan Progressive Web App untuk jurnal harian dan mood tracker memakai Next.js, TypeScript, skema validasi Zod, serta sinkronisasi cloud Supabase.",
    sections: [
      {
        heading: "Pengalaman Mobile-First Berbasis PWA",
        paragraphs: [
          "Aplikasi pencatat suasana hati dan jurnal harian paling sering diakses lewat ponsel dalam sesi singkat. PinoCare dirancang sebagai Progressive Web App (PWA) dengan navigasi mobile-first agar terasa cepat dan dapat dipasang langsung di layar utama perangkat.",
        ],
      },
      {
        heading: "Validasi Skema Zod & Sinkronisasi Cloud",
        paragraphs: [
          "Setiap entri jurnal dan input suasana hati divalidasi menggunakan skema Zod bersama TypeScript sebelum disimpan ke Supabase. Hal ini menjaga integritas data sekaligus memastikan pesan validasi yang jelas ketika ada kolom yang belum sesuai.",
        ],
      },
    ],
  },
  {
    slug: "rempoa-weather-laravel-python-docker",
    title: "Menggabungkan Laravel, Python ML, Multi-API Cuaca, dan Docker di Rempoa Weather Insight",
    date: "2026",
    category: "Dashboard & Data",
    readTime: "4 menit baca",
    relatedProjectId: "rempoa-weather",
    summary:
      "Menyatukan sumber data Open-Meteo, OpenWeather, dan OpenAQ bersama layanan prediksi Machine Learning Python dalam dashboard Laravel yang dibungkus Docker.",
    sections: [
      {
        heading: "Agregasi Multi-Sumber Data Cuaca & Kualitas Udara",
        paragraphs: [
          "Pemantauan kondisi lingkungan lokal membutuhkan lebih dari satu penyedia data. Rempoa Weather Insight menggabungkan Open-Meteo dan OpenWeather untuk parameter meteorologi dengan OpenAQ untuk informasi kualitas udara kawasan Rempoa.",
        ],
      },
      {
        heading: "Orkestrasi Laravel + Python ML dengan Docker",
        paragraphs: [
          "Aplikasi web utama dibangun menggunakan Laravel (PHP) untuk menyajikan kondisi terkini dan analisis historis, sedangkan prediksi berbasis Machine Learning ditangani layanan Python. Keduanya dikemas dalam Docker agar konfigurasi runtime PHP dan pustaka Python ML tetap konsisten saat dijalankan di lingkungan berbeda.",
        ],
      },
    ],
  },
  {
    slug: "chatbot-wisma-dpr-express-gemini",
    title: "Merancang Asisten Virtual Layanan Wisma DPR RI dengan Express.js dan Gemini AI",
    date: "2026",
    category: "AI & Keamanan",
    readTime: "3 menit baca",
    relatedProjectId: "wisma-dpr-chatbot",
    summary:
      "Membangun backend percakapan berbasis Express.js dan Node.js yang menghubungkan pertanyaan pengunjung dengan Google Gemini AI untuk informasi layanan Wisma DPR RI.",
    sections: [
      {
        heading: "Menjawab Pertanyaan Layanan Secara Terarah",
        paragraphs: [
          "Pengunjung layanan fasilitas sering menanyakan informasi berulang seperti prosedur, fasilitas, dan jadwal layanan. Asisten virtual berbasis web dibuat agar informasi layanan Wisma DPR RI dapat diakses melalui antarmuka percakapan yang mudah dipahami.",
        ],
      },
      {
        heading: "Arsitektur Ringkas Express.js + Gemini AI",
        paragraphs: [
          "Server Express.js di atas Node.js bertugas menerima pesan pengguna, menyusun konteks informasi layanan yang relevan, lalu meneruskannya ke Google Gemini AI. Pemisahan ini menjaga kunci API tetap aman di sisi server dan memudahkan penyesuaian konteks layanan.",
        ],
      },
    ],
  },
  {
    slug: "stockflow-inventaris-nextauth-mongodb",
    title: "Sistem Inventaris, Autentikasi NextAuth, dan Ekspor PDF/Excel di StockFlow",
    date: "2025",
    category: "Dashboard & Data",
    readTime: "3 menit baca",
    relatedProjectId: "stockflow",
    summary:
      "Pengelolaan stok masuk/keluar, manajemen pengguna dengan NextAuth, penyimpanan MongoDB, serta pembuatan laporan PDF dan Excel pada StockFlow.",
    sections: [
      {
        heading: "Pencatatan Arus Barang & Kontrol Pengguna",
        paragraphs: [
          "StockFlow dirancang untuk mencatat transaksi barang masuk dan keluar secara rapi dengan basis data MongoDB. Autentikasi dan manajemen sesi ditangani oleh NextAuth agar pengelolaan pengguna dan riwayat stok tetap terkendali.",
        ],
      },
      {
        heading: "Pelaporan Praktis ke PDF & Excel",
        paragraphs: [
          "Karena kebutuhan administrasi gudang sering memerlukan dokumen rekap untuk arsip atau rapat, StockFlow dilengkapi ekspor laporan langsung ke format PDF dan Excel dari data inventaris yang aktif.",
        ],
      },
    ],
  },
  {
    slug: "prakiraan-cuaca-bmkg-python",
    title: "Integrasi API Resmi BMKG untuk Pemantauan Iklim Berbasis Python",
    date: "2026",
    category: "Web & Full-Stack",
    readTime: "2 menit baca",
    relatedProjectId: "prakiraan-cuaca-bmkg",
    summary:
      "Mengambil, mem-parsing, dan menyajikan data prakiraan cuaca resmi BMKG dalam aplikasi pemantau berbasis Python.",
    sections: [
      {
        heading: "Mengolah Struktur Data API Resmi BMKG",
        paragraphs: [
          "Data cuaca resmi dari BMKG menyediakan informasi prakiraan per wilayah dan rentang waktu yang terperinci. Fokus pengerjaan di aplikasi ini adalah membangun lapisan pengambilan dan parsing data Python yang bersih agar parameter cuaca mudah dibaca pengguna.",
        ],
      },
      {
        heading: "Penyajian Informasi Iklim yang Jelas",
        paragraphs: [
          "Informasi suhu, kondisi cuaca, dan prakiraan waktu disusun ulang ke format ringkas sehingga pengguna dapat memantau kondisi iklim wilayah tujuan tanpa membaca payload mentah.",
        ],
      },
    ],
  },
  {
    slug: "kantin-kita-pemesanan-laravel",
    title: "Alur Katalog Menu, Keranjang, dan Transaksi Online pada Kantin Kita",
    date: "2025",
    category: "Web & Full-Stack",
    readTime: "3 menit baca",
    relatedProjectId: "kantin-kita",
    summary:
      "Penerapan pola MVC Laravel, Blade templating, dan basis data MySQL untuk aplikasi pemesanan makanan online yang terstruktur.",
    sections: [
      {
        heading: "Pemodelan Data Menu & Transaksi",
        paragraphs: [
          "Kantin Kita dibangun di atas Laravel dan MySQL dengan relasi tabel untuk kategori menu, daftar makanan, item keranjang belanja, hingga detail transaksi pesanan.",
        ],
      },
      {
        heading: "Antarmuka Blade & Alur Checkout Terstruktur",
        paragraphs: [
          "Penggunaan Blade template dan validasi request Laravel menjaga alur pemilihan menu, penyesuaian jumlah pesanan di keranjang, sampai konfirmasi transaksi berjalan konsisten dari sisi pembeli maupun pengelola kantin.",
        ],
      },
    ],
  },
  {
    slug: "arisan-kami-manajemen-grup-laravel",
    title: "Pengelolaan Grup, Pengundian, dan Transparansi Iuran di Arisan Kami",
    date: "2025",
    category: "Web & Full-Stack",
    readTime: "3 menit baca",
    relatedProjectId: "arisan-kami",
    summary:
      "Digitalisasi pencatatan anggota grup arisan, status pembayaran iuran, dan mekanisme pengundian pemenang berbasis Laravel dan MySQL.",
    sections: [
      {
        heading: "Masalah Pencatatan Manual pada Grup Arisan",
        paragraphs: [
          "Pencatatan arisan secara manual rentan menimbulkan selisih catatan iuran dan kurangnya transparansi giliran pemenang. Arisan Kami dirancang untuk mencatat daftar anggota, riwayat setoran, dan status periode dalam basis data relasional MySQL.",
        ],
      },
      {
        heading: "Alur Pengundian & Riwayat Pemenang",
        paragraphs: [
          "Logika backend Laravel memastikan anggota yang sudah memenangkan periode tertentu tercatat jelas sehingga proses pengundian periode berikutnya tetap adil dan mudah diaudit oleh seluruh anggota grup.",
        ],
      },
    ],
  },
  {
    slug: "warkopnote-android-java",
    title: "Pencatatan Transaksi & Stok Harian Warung Kopi di WarkopNote Android",
    date: "2025",
    category: "Mobile & Android",
    readTime: "3 menit baca",
    relatedProjectId: "warkopnote-android",
    summary:
      "Pengembangan aplikasi Android native berbasis Java di Android Studio untuk membantu operasional harian warung kopi secara praktis.",
    sections: [
      {
        heading: "Desain Alur Cepat untuk Operasional Harian",
        paragraphs: [
          "Di lingkungan warung kopi yang dinamis, pencatatan transaksi dan stok harus bisa dilakukan dalam sedikit ketukan. WarkopNote disusun dengan alur layar Android native yang langsung mengarah ke input transaksi harian dan daftar stok barang.",
        ],
      },
      {
        heading: "Implementasi Native Java di Android Studio",
        paragraphs: [
          "Dibangun menggunakan Java di Android Studio dengan struktur Activity dan pengelolaan data terorganisir agar aplikasi ringan dijalankan di perangkat Android sehari-hari.",
        ],
      },
    ],
  },
  {
    slug: "makanyuk-foodcourt-android",
    title: "Alur Pemesanan Multi-Tenant Foodcourt dan Material Design di MakanYuk",
    date: "2025",
    category: "Mobile & Android",
    readTime: "3 menit baca",
    relatedProjectId: "makanyuk-android",
    summary:
      "Perancangan aplikasi Android native Java dengan koneksi basis data MySQL dan komponen Material Design untuk pemesanan makanan multi-tenant foodcourt.",
    sections: [
      {
        heading: "Menangani Banyak Tenant dalam Satu Alur Pesanan",
        paragraphs: [
          "Berbeda dengan aplikasi restoran tunggal, skenario foodcourt melibatkan beberapa tenant dalam satu tempat. MakanYuk menyusun struktur katalog dan pesanan berdasarkan tenant agar pelanggan dapat menelusuri menu tiap gerai dengan rapi.",
        ],
      },
      {
        heading: "Konsistensi Antarmuka Material Design & Backend MySQL",
        paragraphs: [
          "Komponen Material UI diterapkan di Android Studio (Java) agar navigasi kartu menu, detail makanan, dan ringkasan pesanan terasa familiar bagi pengguna Android, didukung penyimpanan data terstruktur menggunakan MySQL.",
        ],
      },
    ],
  },
  {
    slug: "optimasi-3d-webgl-gpu",
    title: "Memindahkan Gelombang 3D Three.js dari CPU ke GLSL Vertex Shader",
    date: "2026",
    category: "Web & Full-Stack",
    readTime: "3 menit baca",
    relatedProjectId: "personal-portfolio",
    summary:
      "Bagaimana latar wireframe 3D di portofolio ini dioptimalkan agar tetap ringan saat digulir dengan memindahkan kalkulasi vertex ke GPU, idle mount, dan dukungan reduced motion.",
    sections: [
      {
        heading: "Bottleneck Loop Vertex di CPU",
        paragraphs: [
          "Pada versi awal latar 3D wireframe, setiap frame animasi menjalankan loop JavaScript di CPU untuk menghitung posisi vertikal (sumbu Y) ribuan titik pada PlaneGeometry lalu menandai buffer untuk diunggah ulang ke GPU lewat needsUpdate = true.",
          "Pendekatan tersebut bekerja di desktop cepat, tetapi memakan siklus CPU secara terus-menerus dan dapat menurunkan kelancaran scroll di perangkat mobile.",
        ],
      },
      {
        heading: "Custom GLSL Shader & Idle Initialization",
        paragraphs: [
          "Kalkulasi gelombang sinus/kosinus dan efek gelombang klik (click ripple) dipindahkan ke custom GLSL ShaderMaterial. JavaScript kini hanya mengirim nilai uniform ringan seperti uTime, uRippleCenter, dan uRippleAge per frame, sementara GPU menghitung seluruh posisi vertex secara paralel.",
          "Selain itu, inisialisasi WebGL ditunda hingga browser idle lewat requestIdleCallback agar konten utama tampil instan, render loop berhenti otomatis saat tab tidak aktif (visibilitychange), dan pengguna selalu punya tombol Jeda 3D serta dukungan prefers-reduced-motion.",
        ],
      },
    ],
  },
];
