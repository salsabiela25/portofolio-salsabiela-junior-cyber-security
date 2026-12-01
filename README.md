# 🚀 Portofolio Web Modern & Interaktif

Portofolio web premium berbasis Single Page Application (SPA) yang responsif, berestetika tinggi, dan kaya akan fitur interaktif modern. Siap digunakan dan dipamerkan kepada calon klien, perekrut (HRD), atau komunitas developer.

---

## ✨ Fitur-Fitur Unggulan

1. **Multi-Halaman Interaktif (SPA Routing)**:
   - **Beranda (Home)**: Hero section futuristik, animasi pengetikan dinamis (*typing effect*), counter statistik interaktif, CTA konversi, dan preview proyek pilihan.
   - **Tentang Saya (About)**: Biodata profesional, avatar visual 3D modern, cerita karir, nilai kerja, tag hobi interaktif, dan tombol cetak CV instan.
   - **Keahlian (Skills)**: Pembagian kategori teknologi (*Frontend*, *Backend*, *Tools & DevOps*) dengan progress bar beranimasi saat halaman dibuka.
   - **Proyek & Portofolio**: Filter proyek instan berdasarkan kategori (*Web*, *Mobile*, *AI & Smart Tools*, *UI/UX*), kartu proyek interaktif dengan tombol *live preview* dan modal studi kasus mendalam.
   - **Pengalaman & Sertifikasi**: Timeline vertikal perjalanan karir bercahaya (*glow indicator*) serta kartu lisensi/sertifikasi resmi.
   - **Blog & Testimoni**: Showcase artikel teknologi dengan tag durasi baca dan grid testimoni klien.
   - **Kontak & FAQ**: Form kontak langsung dengan validasi, notifikasi toast, opsi integrasi otomatis chat WhatsApp, dan akordeon FAQ interaktif.

2. **Desain Visual & Tema Dinamis**:
   - **Interactive Particle Network**: Canvas partikel konstelasi yang merespons pergerakan kursor mouse di latar belakang.
   - **4 Pilihan Tema Warna**:
     - *Cyber Midnight* (Default Indigo - Futuristik)
     - *Royal Violet* (Ungu Elegan)
     - *Aurora Emerald* (Hijau Emerald Neon)
     - *Crisp Modern Light* (Mode Terang Bersih & Minimalis)
   - **Efek Suara Web Audio API**: Suara mikro halus saat navigasi, tombol, dan pengiriman pesan (dapat diaktifkan/dinonaktifkan kapan saja).
   - **Live Customizer Drawer**: Pengunjung atau pemilik dapat menguji perubahan nama, keahlian, nomor WhatsApp, dan tema warna secara instan langsung di antarmuka web.

---

## 📁 Struktur Berkas

```
portfolio/
├── index.html            # Halaman utama dengan struktur semantik & OpenGraph SEO
├── css/
│   └── style.css         # Design system modern, tokens, glassmorphism, & animasi
├── js/
│   ├── projects-data.js  # Konfigurasi data (biodata, proyek, skill, kontak)
│   ├── particles.js      # Animasi kanvas partikel interaktif
│   └── main.js           # Logika navigasi SPA, tema, audio, form, & modal
└── README.md             # Panduan lengkap penggunaan & hosting gratis
```

---

## 🛠️ Cara Menjalankan di Komputer Lokal

### Cara 1: Langsung Buka di Browser (Paling Mudah)
Cukup cari file `index.html` di folder `portfolio`, lalu **klik dua kali** (atau klik kanan > Buka dengan Chrome / Edge / Firefox). Halaman web akan langsung terbuka sempurna!

### Cara 2: Menggunakan Local Server (Python / Node / VS Code Live Server)
Jika memiliki Python di komputermu, buka Terminal di folder ini dan jalankan:
```bash
python -m http.server 8000
```
Lalu buka browser di: `http://localhost:8000`

---

## ✏️ Cara Mengubah Data Pribadi Anda

Anda **tidak perlu** mengutak-atik kode HTML yang panjang! Cukup buka file:
`js/projects-data.js`

Di dalam file tersebut, Anda bisa langsung mengganti:
- Nama lengkap, gelar/keahlian (`name`, `title`)
- Deskripsi singkat dan biografi lengkap
- Kontak: nomor WhatsApp, email, link GitHub, dan LinkedIn
- Daftar proyek: ganti judul, gambar, deskripsi, teknologi, serta link demo & GitHub proyek Anda
- Riwayat pekerjaan, pendidikan, dan sertifikat

---

## 🌐 Cara Mempublikasikan ke Internet (Agar Bisa Dilihat Siapa Saja)

Agar portofolio ini memiliki link web sendiri (misal: `https://namamu.netlify.app` atau `https://namamu.github.io`) dan dapat dilihat oleh semua orang di internet secara **GRATIS**:

### Opsi 1: Netlify Drop (Hanya Butuh 10 Detik - Tanpa Coding)
1. Kunjungi situs resmi: [https://app.netlify.com/drop](https://app.netlify.com/drop)
2. Buat akun gratis (bisa login lewat Google / GitHub).
3. Tarik (*drag & drop*) seluruh folder `portfolio` ini ke kotak yang tersedia di layar Netlify.
4. Dalam 5 detik, Netlify akan langsung memberikan tautan link web aktif yang bisa Anda sebarkan ke media sosial atau CV!

### Opsi 2: Vercel
1. Buka [https://vercel.com](https://vercel.com) dan daftar akun gratis.
2. Unggah proyek ini atau hubungkan melalui repositori GitHub Anda.
3. Klik **Deploy**. Website portofolio Anda siap diakses di seluruh dunia dengan sertifikat HTTPS otomatis.

### Opsi 3: GitHub Pages
1. Buat repositori baru di GitHub (misal: `portofolio`).
2. Unggah semua berkas di dalam folder `portfolio` ke repositori tersebut.
3. Buka tab **Settings** > **Pages** di repositori GitHub Anda.
4. Pada bagian *Branch*, pilih `main` dan folder `/ (root)`, lalu klik **Save**.
5. Tunggu sekitar 1-2 menit, portofolio Anda akan tayang di: `https://username.github.io/portofolio/`.
