const portfolioData = {
  profile: {
    name: "Dyanti Salma Salsabiela",
    title: "Informatika | CyberSecurity/Information Security",
    shortBio: "Lulusan Informatika yang tertarik pada keamanan digital, analisis sistem, dan desain yang fungsional.",
    about: "Saya tertarik pada teknologi, terutama keamanan informasi dan perancangan sistem. Saya senang belajar hal baru, bekerja dengan teliti, dan mengembangkan kemampuan dari setiap pengalaman.",
    location: "Depok, Indonesia",
    email: "dyantiss2564@gmail.com",
    phone: "+62 813-1747-0515",
    whatsapp: "6281317470515",
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
    status: "Tersedia untuk Pekerjaan & Freelance"
  },

  skills: {
    cybersecurity: [
      { name: "Kriptografi Terapan (AES-CBC & RSA)", level: 88, icon: "ri-lock-2-line", color: "#6366F1" },
      { name: "Analisis IoC & Threat Intelligence", level: 89, icon: "ri-shield-check-line", color: "#10B981" },
      { name: "Analisis Lalu Lintas Jaringan", level: 87, icon: "ri-pulse-line", color: "#06B6D4" },
      { name: "Keamanan Web & Python Scripting", level: 83, icon: "ri-terminal-box-line", color: "#F59E0B" },
      { name: "IT Support & Troubleshooting", level: 85, icon: "ri-customer-service-2-line", color: "#8B5CF6" }
    ],
    analysis: [
      { name: "Analisis Kebutuhan & Alur Sistem", level: 90, icon: "ri-node-tree", color: "#EC4899" },
      { name: "Pemodelan Flowchart & Proses Bisnis", level: 92, icon: "ri-flow-chart", color: "#EAB308" },
      { name: "Evaluasi Kinerja & Metrik (MSE/MAE/PSNR)", level: 88, icon: "ri-bar-chart-box-line", color: "#06B6D4" },
      { name: "Perancangan UI/UX & Wireframing", level: 85, icon: "ri-layout-4-line", color: "#6366F1" },
      { name: "Analisis Data & Dokumentasi Teknis", level: 88, icon: "ri-file-list-3-line", color: "#10B981" }
    ],
    tools: [
      { name: "Wireshark", level: 88, icon: "ri-pulse-line", color: "#1679A7" },
      { name: "VirusTotal", level: 90, icon: "ri-shield-keyhole-line", color: "#394EFF" },
      { name: "Draw.io", level: 93, icon: "ri-flow-chart", color: "#EAB308" },
      { name: "Figma", level: 83, icon: "ri-pen-nib-line", color: "#F24E1E" },
      { name: "Python", level: 85, icon: "ri-code-s-slash-line", color: "#3776AB" },
      { name: "VirtualBox", level: 80, icon: "ri-computer-line", color: "#3B82F6" },
      { name: "Microsoft Excel", level: 88, icon: "ri-file-excel-2-line", color: "#107C41" },
      { name: "Git & GitHub", level: 85, icon: "ri-git-branch-line", color: "#F05032" },
      { name: "VS Code", level: 88, icon: "ri-code-box-line", color: "#007ACC" }
    ]
  },

  projectCategories: [
    {
      id: "security",
      name: "Web & Keamanan",
      icon: "ri-shield-keyhole-line",
      color: "#6366f1",
      badge: "Web & Security",
      description: "Koleksi aplikasi web keamanan, sistem enkripsi client-server, dan alat pemeriksaan keamanan."
    },
    {
      id: "analysis",
      name: "Analisis",
      icon: "ri-bar-chart-box-line",
      color: "#06b6d4",
      badge: "System & Threat Analysis",
      description: "Analisis kinerja sistem, evaluasi metrik kualitas enkripsi, serta analisis indikator kompromi (IoC)."
    },
    {
      id: "uiux",
      name: "Bagan Alir & UI/UX",
      icon: "ri-flow-chart",
      color: "#ec4899",
      badge: "Flowchart & Mockup",
      description: "Dokumentasi perancangan alur proses sistem (flowchart, DFD, user flow) dan prototipe desain antarmuka pengguna."
    },
    {
      id: "network",
      name: "Jaringan & Audit Keamanan",
      icon: "ri-pulse-line",
      color: "#10b981",
      badge: "Wireshark & Packet Analysis",
      description: "Analisis inspeksi lalu lintas paket data jaringan, pengujian celah keamanan, dan pemetaan port terbuka."
    }
  ],

  projects: [
    {
      id: "proyek-1",
      title: "Website Enkripsi Hibrida AES-CBC dan RSA Client-Server",
      category: "security",
      categoryLabel: "Web & Keamanan",
      description: "Sistem enkripsi file berbasis web dengan arsitektur Client-Server, mengombinasikan algoritma AES-CBC dan RSA.",
      longDescription: "Proyek sistem keamanan data berbasis web yang merancang dan mengimplementasikan enkripsi file menggunakan pendekatan kriptografi hibrida. Mengombinasikan kecepatan enkripsi simetris AES-CBC untuk file berukuran besar dan keandalan algoritma asimetris RSA untuk pengamanan pertukaran kunci rahasia secara otomatis antara Client dan Server.",
      image: "img/website enkripsi client server.png",
      tags: ["Kriptografi", "AES-CBC", "RSA", "Cyber Security", "Client-Server", "Python / Web"],
      features: [
        "Kombinasi algoritma simetris (AES-CBC) dan asimetris (RSA) berstandar industri",
        "Mendukung proses enkripsi & dekripsi untuk berbagai jenis file (dokumen, gambar, dll)",
        "Pengamanan pertukaran kunci rahasia secara otomatis tanpa intervensi manual",
        "Teruji aman terhadap serangan sniffing transmisi data jaringan"
      ],
      demoUrl: "",
      githubUrl: "https://github.com",
      featured: true
    },
    {
      id: "proyek-2",
      title: "Website Analisis Kinerja dan Kualitas Metrik Enkripsi Hibrida AES-CBC dan RSA",
      category: ["security", "analysis"],
      categoryLabel: "Web & Keamanan • Analisis",
      description: "Sistem Enkripsi Hibrida AES-CBC dan RSA yang dilengkapi dengan analisis kinerja dan kualitas metrik.",
      longDescription: "Sistem ini dilengkapi dengan fitur visualisasi dan histogram serta log aktivitas pada setiap proses. Analisis kinerja yang digunakan mencangkup perbandingan perubahan ukuran dan waktu proses, sedangkan kualitas metrik dianalisis menggunakan perhitungan MSE, MAE, dan PSNR. Hasil analisis tersebut dapat dilihat secara keseluruhan dan juga dapat diunduh.",
      image: "img/web enkrip analisis.png",
      tags: ["Kriptografi", "AES-CBC", "RSA", "Cyber Security", "Analisis Kinerja", "Analisis Kualitas Metrik", "Python / Web"],
      features: [
        "Sistem mudah dipahami user karena proses runtut dan jelas",
        "Dilengkapi analisis kinerja dan kulitas metrik guna mengetahui seberapa baik sistem enkripsi bekerja",
        "Hasil analisis dapat diunduh"
      ],
      demoUrl: "https://github.com/salsabiela25/web-enkripsi-hibrida-dan-analisis",
      githubUrl: "https://github.com/salsabiela25/web-enkripsi-hibrida-dan-analisis",
      featured: true
    },
    {
      id: "proyek-3",
      title: "Analisis Indicators of Compromise (IoC)",
      category: ["security", "analysis"],
      categoryLabel: "Web & Keamanan • Analisis",
      description: "Mengumpulkan dan menganalisis indikator kompromi publik, seperti alamat IP, hash, domain, dan URL, menggunakan VirusTotal.",
      longDescription: "Melakukan analisis IoC dengan mengumpulkan indikator dari sumber online, kemudian memeriksa reputasi indikator yang didukung seperti alamat IP, hash, domain, dan URL menggunakan VirusTotal. Informasi hasil pemeriksaan dirangkum untuk membantu mengindentifikasi indikator yang terdeteksi mencurigakan atau berbahaya. Hasil analisis merupakan referensi dan tidak menjadi bukti mutlak bahwa suatu indikator aman atau berbahaya.",
      image: "img/IoC_virustotal.png",
      tags: ["IoC", "Virus Total", "Threat Intelligence", "Analisis Ancaman", "OSINT", "Microsoft Excel"],
      features: [
        "Mengumpulkan indikator kompromi dari sumber online yang tersedia untuk publik",
        "Memeriksa reputasi indikator yang didukung VirusTotal, seperti IP, hash, domain, dan URL",
        "Mencatat indikator, sumber, hasil pemeriksaan, dan, kesimpulan dalam Microsoft Excel"
      ],
      demoUrl: "https://docs.google.com/spreadsheets/d/1lcqR6yW5Q_5SOGmIXvehaWL05ahJwTRf/edit?usp=sharing&ouid=103249804870793480177&rtpof=true&sd=true",
      // githubUrl: "",
      featured: true
    },
    {
      id: "proyek-4",
      title: "Pemeriksa Reputasi URL dengan VirusTotal API",
      category: "security",
      categoryLabel: "Keamanan Web & Threat Intelligence",
      description: "Program Python yang mengirim URL ke VirusTotal untuk mendapatkan ringkasan deteksi dari berbagai mesin keamanan.",
      longDescription: "Membangun program pemeriksa URL menggunakan VirusTotal API v3. Pengguna memasukkan URL, program mengirimkannya untuk dianalisis, menunggu hasil, lalu menampilkan jumlah deteksi berbahaya, mencurigakan, tidak berbahaya, dan tidak terdeteksi. API key dibaca dari environment variable agar tidak ditulis langsung di source code. Hasil pemindaian merupakan indikator reputasi dan bukan jaminan mutlak bahwa situs aman.",
      image: "img/keamanan_siber_vt.png",
      tags: ["Python", "VirusTotal API", "URL Reputation", "Threat Intelligence", "Keamanan Web"],
      features: [
        "Menerima URL dari input pengguna dan meminta konfirmasi sebelum pemindaian",
        "Mengirim URL ke VirusTotal API dan mengambil hasil analisis",
        "Menampilkan ringkasan deteksi serta menggunakan API key dari environment variable"
      ],
      demoUrl: "",
      githubUrl: "https://github.com/salsabiela25/keamanan-siber-virustotal-API",
      featured: false
    },
    {
      id: "proyek-5",
      title: "UI/UX Halaman Login dan Registrasi BukuKita",
      category: "uiux",
      categoryLabel: "Bagan Alir & UI/UX",
      description: "Merancang tampilan awal, login, dan registrasi untuk website BukuKita sebagai bootcamp Dibimbing.",
      longDescription: "Mengerjakan desain UI/UX untuk website BukuKita dengan fokus pada tampilan awal serta alur login dan registrasi pengguna. Proyek ini dibuat sebagai bagian dari bootcamp Dibimbing.",
      image: "img/bukukita.png",
      tags: ["UI/UX", "Figma", "Web Design", "Login", "Registrasi", "Bootcamp Dibimbing"],
      features: [
        "Merancang tampilan awal website BukuKita",
        "Membuat desain halaman login dan registrasi",
        "Menyusun tampilan antarmuka yang konsisten untuk alur autentikasi pengguna"
      ],
      demoUrl: "https://www.figma.com/design/6Szgm8HtYGHwszRtmkWgvl/BukuKita?node-id=0-1&t=tpAXFbRg9G2rOX7o-1",
      // githubUrl: "",
      featured: false
    },
    {
      id: "proyek-6",
      title: "Analisis Data dan Perancangan Sistem Buana Petshop",
      category: ["uiux", "analysis"],
      categoryLabel: "Bagan Alir & UI/UX • Analisis",
      description: "Menganalisis kebutuhan data dan merancang alur sistem website Buana Petshop, termasuk layanan perawatan hewan dan dashboard admid.",
      longDescription: "Menganalisis kebutuhan sistem untuk website Buana Petshop dengan mengidetifikasi dan mengelompokkan data dokter, produk, obat, pelanggan, dan layanan perawatan hewan. Merancang alur proses bisnis dan alur sistem, termasuk pengelolaan data dan tampilan dashboard admin. Dashboard dirancang untuk menyajikan statistik, seperti produk yang paling banyak terjual, sebagai bahan pemantauan dan pengambilan keputusan",
      image: "img/dashboard_petshop.png",
      tags: ["Analisis Sistem", "Perancangan Sistem", "Analisis Data", "Dashboard Admin", "Petshop", "Perawatan Hewan", "Proses Bisnis"],
      features: [
        "Mengindentifikasi kebutuhan data dokter, produk, obat, pelanggan, dan perawatan hewan",
        "Merancang alur proses bisnis dan alur sistem website",
        "Merancang dashboard admin dengan statistik penjualan dan produk terlaris"
      ],
      demoUrl: "",
      // githubUrl: "",
      featured: false
    },
    {
      id: "proyek-7",
      title: "Analisis Paket Data pada Website Enkripsi Hibrida",
      category: ["network", "analysis"],
      categoryLabel: "Jaringan & Audit • Analisis",
      description: "Mengamati paket data yang dikirim oleh website enkrispi hibrida menggunakan Wireshark.",
      longDescription: "Melakukan packet capture saat website enkripsi hibrida memproses dan mengirim data. Paket dianalisis menggunakan Wireshark untuk mengamati struktur komunikasi, metadata file, dan bagian data terenkripsi. Analisis juga mencakup pemeriksaan apakah isi file asli dapat dilihat pada paket serta perbandingan hasil sebelum dan sesudah proses dekripsi",
      image: "img/capture_wireshark.png",
      tags: ["Wireshark", "Packet Capture", "Analisis Jaringan", "AES-CBC", "RSA-OAEP", "Ciphertext"],
      features: [
        "Menangkap paket data saat website melakukan proses enkripsi",
        "Mengamati struktur paket dan membedakan metadata dari data terenkripsi",
        "Memeriksa apakah isi file asli terlihat pada paket yang ditangkap",
        "Mendokumentasikan hasil pengamatan lalu lintas jaringan"
      ],
      demoUrl: "",
      // githubUrl: "https://github.com",
      featured: false
    }
  ],

  experience: [
    {
      role: "IT Intern",
      company: "PT Nindya Karya",
      period: "Okt 2025 - Des 2025",
      location: "Jakarta Timur (WFO)",
      description: "Mengerjakan proyek keamanan informasi mencakup pengembangan website enkripsi hibrida, analisis indikator kompromi (IoC), serta produksi video edukasi keamanan siber untuk karyawan.",
      highlights: [
        "Membuat website client-server untuk enkripsi hibrida menggunakan AES-CBC dan RSA",
        "Mengumpulkan IoC dari sumber online dan memeriksa indikator seperti alamat IP, hash, serta informasi terkait email menggunakan VirusTotal",
        "Membuat video edukasi tentang penggunaan media sosial yang bijak dan cara mengenali tautan berbahaya",
        "Membuat video edukasi dengan voice-over tentang ancaman malware, termasuk APK yang dibagikan melalui WhatsApp dan email perusahaan palsu"
      ],
      certificate: {
        id: "sertif-magang-nindya",
        name: "Sertifikat Magang — IT Intern",
        issuer: "PT Nindya Karya",
        year: "2025",
        image: "img/sertifikasi_magang.png"
      }
    },
  ],

  education: [
    {
      degree: "Sarjana Komputer (S.Kom) - Teknik Informatika",
      institution: "Universitas Ahmad Dahlan (UAD)",
      period: "2022 - 2026",
      gpa: "IPK: 3.64 / 4.00 (Cum Laude)",
      notes: "Fokus Keamanan Siber, Kriptografi, dan Forensik Digital."
    }
  ],

  certifications: [
    {
      id: "sertif-magang-nindya",
      name: "Sertifikat Magang — IT Intern",
      issuer: "PT Nindya Karya",
      year: "2025",
      badge: "Magang",
      image: "img/sertifikasi_magang.png",
      link: "https://drive.google.com/file/d/1wwv7yeDkQhGKUDzNvBPnBPe4W8jCNxel/view?usp=sharing"
    },
    {
      name: "Junior Cyber Security",
      issuer: "Badan Nasional Sertifikasi Profesi (BNSP)",
      year: "2025",
      badge: "BNSP",
      image: "img/sertifikasi_BNSP_JCS.png",
      link: "https://drive.google.com/file/d/1s73squskzbi8vv9OO6ZLJH5XpW9LWoAC/view?usp=sharing"
    },
    {
      name: "Getting Started in Cybersecurity 3.0",
      issuer: "Fortinet Training Institute",
      year: "2025",
      badge: "Course Completion",
      image: "img/sertifikasi_fortinet_cybersecurity_3.png",
      link: "https://drive.google.com/file/d/11lks_WDEniP8W434kwyEozKzCiL4aEVf/view?usp=sharing"
    },
    {
      name: "Network Defense",
      issuer: "Cisco Networking Academy",
      year: "2025",
      badge: "Course Completion",
      image: "img/sertifikasi_network_defense.png",
      link: "https://drive.google.com/file/d/1UkAXNHEPhb9ki4oSmRjT8-HkAMq3KZlV/view?usp=sharing"
    },
    {
      name: "Introduction to the Threat Landscape 3.0",
      issuer: "Fortinet Training Institute",
      year: "2025",
      badge: "Course Completion",
      image: "img/sertifikasi_fortinet_introduction_threat.png",
      link: "https://drive.google.com/file/d/1ljJFZf25GZXaHo4v-OXGk4KxQ47Unp3O/view?usp=sharing"
    },
    {
      name: "Python Essentials 1",
      issuer: "Cisco Networking Academy / Digitalent Kominfo",
      year: "2025",
      badge: "Course Completion",
      image: "img/sertifikasi_python_essentials1.png",
      link: "https://drive.google.com/file/d/188hVUMhasbI84xsbSoEHiuyYuh9wzWKd/view?usp=sharing"
    },
    {
      name: "DSF 33 - UI/UX Design",
      issuer: "diBimbing",
      year: "2024",
      badge: "Certification of Participation",
      image: "img/sertifikasi_uiux_dibimbing.png",
      link: "https://drive.google.com/file/d/16mPaYPehtZRZgXfhwwEaqbv4P_V6NSZe/view?usp=sharing"
    }
  ],
};

window.portfolioData = portfolioData;
