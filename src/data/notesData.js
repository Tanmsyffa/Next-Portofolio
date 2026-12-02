export const technicalNotes = [
  {
    slug: "sikerja-whisper-otp",
    title: "Merancang Workflow Tugas, OTP, dan Integrasi Whisper AI pada SIKERJA",
    date: "2026",
    category: "Arsitektur Web & AI",
    readTime: "4 menit baca",
    relatedProjectId: "sikerja",
    summary:
      "Ringkasan keputusan arsitektur saat membangun sistem manajemen tugas kolaboratif untuk PUSTEKINFO Setjen DPR RI dengan autentikasi OTP, pemisahan peran, dan fitur suara berbasis Whisper AI.",
    sections: [
      {
        heading: "Konteks & Tantangan",
        paragraphs: [
          "SIKERJA (Sistem Informasi Kolaborasi Kinerja) dirancang untuk mengelola alur penugasan tim internal di lingkungan Setjen DPR RI. Tantangan utamanya adalah menjaga proses kerja tetap terstruktur antara dua peran berbeda, yaitu Supervisor dan Employee, tanpa membuat antarmuka menjadi rumit bagi pengguna harian.",
          "Selain pengelolaan tugas, aplikasi juga perlu mendukung input berbasis suara (speech-to-text) dan pembacaan kembali informasi (text-to-speech) agar pencatatan tugas bisa dilakukan lebih praktis."
        ]
      },
      {
        heading: "Pemisahan Alur Status & Hak Akses",
        paragraphs: [
          "Status tugas dibagi secara tegas menjadi tiga tahap: Draft, On Progress, dan Done. Pembagian ini memudahkan Supervisor memantau progres pekerjaan sekaligus mencegah perubahan status yang tidak sesuai urutan kerja.",
          "Untuk lapisan keamanan, alur masuk dilengkapi verifikasi OTP sebelum sesi pengguna aktif. Setelah terverifikasi, sistem menerapkan pemisahan hak akses di sisi antarmuka React maupun endpoint Node.js agar aksi administratif hanya dapat diakses oleh Supervisor."
        ]
      },
      {
        heading: "Integrasi Model Whisper AI",
        paragraphs: [
          "Fitur speech-to-text dan text-to-speech dibangun dengan menghubungkan antarmuka React ke layanan backend Node.js yang meneruskan pemrosesan audio ke model Whisper. Dengan memisahkan proses audio dari alur CRUD tugas utama, pembaruan data tugas tetap responsif meskipun fitur suara sedang berjalan."
        ]
      }
    ]
  },
  {
    slug: "splitz-mlkit-gemini",
    title: "Menggabungkan OCR Google ML Kit dan Gemini AI untuk Split Bill di Flutter",
    date: "2026",
    category: "Mobile & AI",
    readTime: "3 menit baca",
    relatedProjectId: "splitz",
    summary:
      "Alur pemrosesan struk belanja di aplikasi Splitz: membaca teks langsung di perangkat memakai Google ML Kit, lalu menyusunnya menjadi item tagihan terstruktur dengan Gemini AI.",
    sections: [
      {
        heading: "Masalah Input Manual pada Aplikasi Split Bill",
        paragraphs: [
          "Sebagian besar pengguna malas memakai aplikasi patungan karena harus mengetik ulang satu per satu nama menu, harga, pajak, dan biaya layanan dari struk yang panjang.",
          "Di Splitz, pendekatan yang dipilih adalah memindahkan tahap pembacaan teks ke kamera ponsel sehingga pengguna cukup memotret struk dan memverifikasi hasilnya."
        ]
      },
      {
        heading: "Pipeline Dua Tahap: On-Device OCR lalu AI Parsing",
        paragraphs: [
          "Tahap pertama dijalankan langsung di perangkat melalui Google ML Kit OCR. Keuntungannya, ekstraksi teks mentah berjalan cepat tanpa harus mengunggah gambar mentah berukuran besar ke server.",
          "Namun teks mentah dari struk sering tidak beraturan antara baris nama menu dan kolom harga. Di tahap kedua, teks hasil OCR dikirim ke Gemini AI untuk dipetakan menjadi daftar item terstruktur beserta kuantitas, harga satuan, dan subtotal sebelum masuk ke kalkulasi pembagian grup di Flutter."
        ]
      }
    ]
  },
  {
    slug: "optimasi-3d-webgl-gpu",
    title: "Memindahkan Gelombang 3D Three.js dari CPU ke GLSL Vertex Shader",
    date: "2026",
    category: "Performa Frontend",
    readTime: "3 menit baca",
    relatedProjectId: "personal-portfolio",
    summary:
      "Bagaimana latar wireframe 3D di portofolio ini dioptimalkan agar tetap ringan saat digulir dengan memindahkan kalkulasi vertex ke GPU, idle mount, dan dukungan reduced motion.",
    sections: [
      {
        heading: "Bottleneck Loop Vertex di CPU",
        paragraphs: [
          "Pada versi awal latar 3D wireframe, setiap frame animasi menjalankan loop JavaScript di CPU untuk menghitung posisi vertikal (sumbu Y) ribuan titik pada PlaneGeometry lalu menandai buffer untuk diunggah ulang ke GPU lewat needsUpdate = true.",
          "Pendekatan tersebut bekerja di desktop cepat, tetapi memakan siklus CPU secara terus-menerus dan dapat menurunkan kelancaran scroll di perangkat mobile."
        ]
      },
      {
        heading: "Custom GLSL Shader & Idle Initialization",
        paragraphs: [
          "Kalkulasi gelombang sinus/kosinus dan efek gelombang klik (click ripple) dipindahkan ke custom GLSL ShaderMaterial. JavaScript kini hanya mengirim nilai uniform ringan seperti uTime, uRippleCenter, dan uRippleAge per frame, sementara GPU menghitung seluruh posisi vertex secara paralel.",
          "Selain itu, inisialisasi WebGL ditunda hingga browser idle lewat requestIdleCallback agar konten utama tampil instan, render loop berhenti otomatis saat tab tidak aktif (visibilitychange), dan pengguna selalu punya tombol Jeda 3D serta dukungan prefers-reduced-motion."
        ]
      }
    ]
  }
];
