# Ruang Belajar SAS - Kelas 5 Akhwat

Aplikasi React 18 + Vite untuk Kisi-Kisi Sumatif Akhir Semester, semester ganjil 2026/2027, SDIT ASY SYAFI'I, Jl. Masiala, Konawe.

Guru: Rustia Ningsi, S.Pd., Gr. Kepala Sekolah: Suparno, S.Pd., M.Pd., Gr.

## Menjalankan

Gunakan Node.js 20.19+ atau 22+ dengan npm.

```sh
npm install
npm run dev
```

Buka URL yang ditampilkan Vite. Untuk uji melalui HP di jaringan yang sama, gunakan alamat Network yang ditampilkan dan izinkan akses firewall bila diperlukan.

```sh
npm run build
npm run preview
```

Build statis tersedia di `dist/`. Tidak ada backend atau kunci API. Di lingkungan pembuatan ini npm tidak tersedia; instalasi memakai pnpm dan build memakai CLI Vite langsung dengan script yang setara.

## Fitur

- Dashboard 7 mapel dengan statistik otomatis: 77 TP, 140 indikator, 140 soal.
- Detail TP berbentuk accordion, buka/tutup semua, filter level dan status.
- Pencarian lintas mapel, TP, indikator dan kode, dengan sorotan kata kunci.
- Checklist tersimpan per ID indikator, ring progres per mapel, dan reset dengan konfirmasi.
- Kartu belajar: balik kartu, swipe horizontal, tombol sebelumnya/berikutnya, dan tombol panah keyboard.
- Mode terang/gelap mengikuti preferensi sistem saat pertama dibuka; pilihan tersimpan.
- Pratinjau cetak per mapel atau semua mapel. Tombol Cetak / simpan PDF memakai dialog cetak browser. Pilih kertas A4; nonaktifkan header/footer bawaan browser untuk hasil bersih.
- Navigasi bawah untuk HP, safe area, target kontrol minimal 44px, dan reduced motion.
- Progres hanya tersedia di browser dan origin tempat belajar; tidak disinkronkan antarperangkat. Jika storage ditolak, aplikasi tetap berfungsi selama sesi dan menampilkan pemberitahuan.

## Data

`src/data/kisiKisi.js` memuat seluruh konten TP dan indikator, disalin persis dari teks permintaan pengguna. PDF digunakan untuk memverifikasi komposisi soal. Kode Inggris ganda dinormalisasi menjadi BING-5.7a dan BING-5.7b sesuai permintaan. Jangan mengganti ID indikator setelah aplikasi digunakan karena ID menghubungkan checklist dengan progres tersimpan.

Fiqih: 10 PG, 5 isian, 5 uraian. Sejarah Islam: 15 PG, 5 isian. Lima mapel lainnya: 15 PG, 5 uraian. Total TP, indikator, soal, progres, dan distribusi level dihitung dari data.

## Struktur

```text
src/
  components/  Filter, indikator, ring, count-up, sorotan teks
  features/    Pratinjau dan layout cetak
  data/        Konten kisi-kisi dan identitas sekolah
  hooks/       Penyimpanan localStorage dengan fallback
  styles/      Token, clay UI, tema, responsif, cetak
  utils/       Derivasi indikator dan perhitungan progres
```

Font Google Fonts Plus Jakarta Sans menggunakan `display=swap`. Jika offline atau Google Fonts terblokir, font sans-serif sistem dipakai. Seluruh ikon dari Phosphor; ilustrasi buku dibuat dengan CSS dan ikon Phosphor.

## Deploy statis

- Netlify: build command `npm run build`, publish directory `dist`.
- Vercel: preset Vite, build command `npm run build`, output `dist`.
- GitHub Pages: jalankan `npm ci` (jika package-lock sudah dibuat) atau `npm install`, lalu `npm run build`; unggah folder `dist` memakai GitHub Actions Pages. `base: './'` sudah mendukung subfolder repository. Tidak ada route server yang membutuhkan rewrite.
- Sites: manifest `.openai/hosting.json` menunjuk `dist`. Publikasi awal bersifat privat; berbagi kepada guru/siswi memerlukan perubahan akses yang disengaja oleh pemilik.

## Verifikasi

Baca `REVIEW.md` untuk pemeriksaan UI/UX Pro Max, mobile-native, data, build, dan keterbatasan Lighthouse serta perangkat fisik.

## Materi kartu belajar per TP

Kartu belajar memuat 77 materi: Fiqih 14, IPAS 15, Pendidikan Pancasila 11, Sejarah Islam 11, Seni Rupa 14, Bahasa Inggris 7, dan Doa 5. Setiap kartu memuat penjelasan inti serta contoh sesuai TP. Materi merupakan penjelasan tambahan yang disusun untuk aplikasi; teks TP dan indikator asli tidak diubah.

Konten tambahan disimpan di `src/data/materi.js`, dipetakan berdasarkan kode TP. Komponen `src/features/StudyCard.jsx` menampilkan materi, contoh, bacaan Arab/Latin/arti bila relevan, serta tautan rujukan. Rujukan mencakup BAZNAS, Al-Qur’an, hadis, BPIP, buku Kementerian Agama, dan British Council.

Pilih mapel, kemudian pilih TP atau gunakan tombol navigasi/swipe. Tombol Lihat TP dan indikator menampilkan acuan asli. Sudah paham menandai semua indikator dalam TP tersebut; Ulangi lagi menghapus tanda belajar untuk indikator TP itu. Keduanya memajukan kartu. Checklist per indikator tetap dapat diatur melalui detail mapel. Data progres lama tetap memakai ID yang sama.

## Revisi materi berdasarkan dokumen penilaian

Materi direvisi dengan mencocokkan cakupan tujuh PDF yang diberikan guru terhadap TP. PDF memuat kisi-kisi, kunci, dan pembahasan; bukan seluruh naskah soal lengkap. Dokumen tersebut dipakai untuk menilai cakupan dan kedalaman, sementara TP tetap menjadi dasar materi.

Setiap materi memiliki konsep inti, dua konsep terkait, dua contoh penerapan, kesalahan umum, dan latihan terbuka. Petunjuk berpikir membantu proses penalaran tanpa menampilkan jawaban ujian. Contoh mengganti konteks, objek, dan angka; fakta pokok seperti istilah, dalil, dan kronologi tetap dijelaskan secara benar.

Teks TP, indikator, ID progres, dan komposisi soal tidak diubah. Dokumen penilaian asli, hasil OCR, kunci, serta pemetaan internal tidak disertakan dalam aplikasi, ZIP distribusi, atau repository. Rujukan publik pada kartu tetap dapat dibuka.

Jalankan pemeriksaan kelengkapan materi dengan:

```sh
npm run check:content
```

Pemeriksaan ini memvalidasi pemetaan semua TP, kelengkapan bagian materi, keunikan contoh, rujukan, dan penanda naskah penilaian. Pemeriksaan pedagogis serta perbandingan konteks tetap membutuhkan pembacaan manusia.
