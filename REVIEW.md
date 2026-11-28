# Review UI/UX dan mobile

Tanggal: 28 November 2026 (Asia/Makassar).

## Dasar review

Skill UI/UX Pro Max diterapkan untuk design system, hierarki, warna, tipografi, fokus keyboard, kontrol, dan responsif. Skill mobile-native diterapkan untuk viewport, touch, hover, safe area, scroll, dan pemeriksaan batas perangkat. Rekomendasi generik database disesuaikan dengan instruksi pengguna: mint/plum/magenta, Plus Jakarta Sans, Phosphor, React 18, CSS murni.

## Pemeriksaan yang sudah dilakukan

- Build produksi Vite berhasil tanpa warning build. Output JS sekitar 83 kB gzip dan CSS sekitar 10 kB gzip.
- Validasi programatis: 77 tujuan pembelajaran dan 140 indikator; setiap deskripsi dan indikator cocok persis dengan teks permintaan, ID unik, dan setiap mapel berjumlah 20 soal.
- Komposisi dicek secara visual dari header PDF hasil pindai: Fiqih 10 PG / 5 isian / 5 uraian; Sejarah Islam 15 PG / 5 isian; lainnya 15 PG / 5 uraian.
- Dashboard dan alur belajar diperiksa melalui browser pada viewport 360, 390, 430, 768, 1024, dan 1440 piksel. Lebar dokumen tidak melampaui viewport; ruang scrollbar browser sekitar 15px adalah normal.
- Target tombol dan select yang terlihat pada dashboard mobile memenuhi minimal 44 x 44 CSS px. Checklist memiliki seluruh label indikator sebagai target sentuh.
- Checklist Fiqih ditandai, halaman dimuat ulang, lalu mapel dibuka kembali: checklist tetap tercentang.
- Buka semua menghasilkan 14 accordion Fiqih dan 20 indikator. Filter sudah dipelajari menghasilkan satu indikator yang dicentang dalam skenario uji.
- Pencarian `Students can` menemukan konten Inggris; filter Penalaran menghasilkan satu indikator yang sesuai. Kata kunci disorot.
- Kartu dapat dibalik dan tombol Sudah paham memajukan posisi kartu dari 1 ke 2 serta memperbarui progres. Tombol sebelumnya/berikutnya dan penanganan panah keyboard tersedia.
- Dialog reset membuka modal native HTML dengan fokus di dalamnya. Batal menutup dialog; konfirmasi reset mengembalikan progres ke 0. Data uji telah dibersihkan.
- Mode gelap dan terang diperiksa secara visual. Console browser pada alur yang diuji tidak mencatat error atau warning.
- Pratinjau cetak semua mapel berisi tujuh tabel, 140 baris indikator, dan tujuh blok tanda tangan. Per mapel Fiqih berisi satu tabel dan 20 baris.
- Pratinjau cetak desktop diperiksa: kop, judul, kolom No/TP/Indikator/Level. Pada 360px tabel menjadi kartu tanpa scroll horizontal.
- CSS print menetapkan A4, kop, header tabel berulang, baris tidak dipotong jika memungkinkan, tanda tangan tidak dipisah, dan kontrol disembunyikan.
- Scan regex emoji pada source dan dokumentasi bersih. Entitas copyright dalam footer memenuhi teks copyright yang diminta; copyright tanpa presentation selector bukan emoji UI.

## Temuan yang diperbaiki

1. Teks pendukung terlalu kecil: ukuran indikator menjadi 16px; teks materi/dashboard dan metadata diperbesar sesuai hierarki. Heading, materi, dan label tidak menggunakan warna pudar yang menurunkan keterbacaan.
2. Tombol tema mobile awalnya 40px: diperbesar menjadi minimal 48px.
3. Select dan indikator semula didefinisikan sebagai komponen dalam App: dipisahkan menjadi komponen stabil agar pembaruan state tidak memasang ulang kontrol dan menghilangkan fokus keyboard.
4. Label filter ditambah nama aksesibel eksplisit. Dialog reset ditautkan ke judul dan deskripsi.
5. Identitas kepala sekolah dan alamat ditambahkan di area identitas dashboard, termasuk mobile.
6. Heading pencarian diberi batas lebar dan pemenggalan agar tetap terbaca saat teks diperbesar.
7. Filter cepat level menggunakan tombol chip dengan aria-pressed. Warna selalu disertai nama level.
8. Swipe kartu tidak bergantung pada gesture saja: tersedia tombol dan panah keyboard. Klik sintetis setelah swipe dicegah agar kartu berikutnya tidak terbalik tanpa disengaja.
9. Reset pada mobile menjadi bottom sheet dengan safe-area, gagang geser turun, tombol Batal, dan dukungan Escape.
10. Ditambahkan pratinjau cetak di aplikasi karena browser tertanam tidak menampilkan dialog cetak sistem.

## Kontras token

Rasio dihitung dengan luminans relatif sRGB WCAG.

| Teks               | Latar                   | Rasio   |
| ------------------ | ----------------------- | ------- |
| Plum #34213e       | Surface #f8fcfa         | 14,16:1 |
| Muted #655c6c      | Mint background #eaf5f0 | 5,70:1  |
| Putih              | Magenta #a22b68         | 6,81:1  |
| Putih              | Plum #6b4383            | 7,62:1  |
| Plum #34213e       | Mint badge #b7e8d3      | 10,81:1 |
| Dark muted #c2b6c9 | Dark surface #33253e    | 7,34:1  |
| Dark text #f3ebf5  | Dark surface #33253e    | 12,21:1 |

## Pemeriksaan mobile dari kode

- viewport-fit=cover, interactive-widget=resizes-content, theme-color sesuai tema.
- Input dan select 16px; zoom tidak dinonaktifkan.
- Hover hanya dalam `(hover: hover) and (pointer: fine)`.
- Feedback active, touch-action manipulation, tap highlight transparan, user-select none hanya pada kontrol.
- Safe area untuk header, navigasi bawah, toast, dan bottom sheet; ruang bawah footer menghindari konten tertutup navigasi.
- Flashcard memakai touch-action pan-y dan threshold swipe horizontal; halaman tetap dapat digulir vertikal.
- prefers-reduced-motion mematikan animasi dan transisi; count-up juga menghormatinya.
- Animasi masuk dan dekorasi memakai transform/opacity; ring SVG dan progress bar diperbarui saat progres berubah.

## Batas verifikasi yang masih ada

Lighthouse mobile belum menghasilkan skor. Dua percobaan CLI gagal karena Chrome headless tidak membuka port debugging di lingkungan ini. Target Performance >=90, Accessibility >=95, dan Best Practices >=95 **belum dapat dinyatakan lulus**. Jalankan Lighthouse pada deployment melalui Chrome DevTools atau `npx lighthouse URL --view`.

Tidak ada HP fisik yang terhubung. Ergonomi jempol, sticky hover perangkat nyata, keyboard iOS, notch, home indicator, swipe dengan jari, landscape perangkat, pembesaran teks sistem, dan performa pada HP lama memerlukan verifikasi perangkat nyata. Hasil emulasi viewport tidak diklaim sebagai hasil uji hardware.

Pratinjau cetak telah diperiksa, tetapi paginasi PDF akhir dan hasil printer fisik belum dirender/diverifikasi: browser tertanam tidak membuka dialog cetak sistem. Gunakan Chrome/Safari, pilih A4, lalu periksa Print Preview sebelum mencetak.

## Perubahan 29 November 2026

Label di samping logo buku menjadi Kisi-Kisi. Teks motivasi yang disebutkan pengguna, deskripsi kartu statistik dan mapel, kartu level belajar, serta kartu saran sidebar dihapus. Tidak ditambahkan kalimat pengganti. Pemeriksaan browser memastikan label baru dan elemen yang dihapus; build produksi diperiksa kembali.

## Penambahan materi per TP - 29 November 2026

- Data materi terpisah mencakup seluruh 77 kode TP; setiap entri memiliki judul, tiga pokok penjelasan, dan contoh. Teks TP serta 140 indikator asli tidak berubah.
- Browser memeriksa semua pilihan TP pada ketujuh mapel: Fiqih 14, IPAS 15, Pendidikan Pancasila 11, Sejarah Islam 11, Seni Rupa 14, Bahasa Inggris 7, Doa 5. Tidak ada kartu tanpa materi atau salah kode.
- Kartu sekarang satu per TP. Materi muncul terlebih dahulu; tombol eksplisit membuka TP dan indikator. Materi berupa artikel yang dapat diseleksi, sehingga teks panjang serta tautan rujukan tidak berada di dalam tombol.
- Dua bacaan doa memuat Arab RTL, Latin, dan arti. Rujukan terbuka melalui elemen details/summary, dengan tautan yang aman di tab baru.
- Rujukan hadis diperiksa, termasuk Muslim 2727a untuk tasbih/tahmid 33 dan takbir 34, Abu Dawud 2357 untuk doa berbuka, serta Bukhari 6324 dan 162 untuk bangun tidur.
- UI/UX Pro Max: hierarki judul, materi, contoh, rujukan; kontras token yang sama; teks materi 16px; fokus terlihat; kontrol flip terpisah; materi dapat dipilih langsung melalui select TP.
- mobile-native: artikel tetap dapat digulir vertikal; swipe horizontal memiliki threshold dan tidak dimulai pada tautan, summary, atau kontrol. Tombol navigasi tetap tersedia. Tidak ada ukuran tinggi tetap yang memotong materi.
- Viewport 360px dan 1440px diperiksa tanpa overflow horizontal. Teks materi 16px dan bacaan Arab memakai dir=rtl. Uji perangkat fisik tetap belum dilakukan.
- Uji progres pada FIQIH-5.3: kedua indikator berubah menjadi sudah dipelajari, tetap tersimpan setelah reload, lalu dikembalikan ke status sebelum uji. Tidak ada error/warning console dalam alur uji.
- Materi ialah penjelasan tambahan sesuai cakupan TP, bukan salinan dari buku guru sekolah. Materi IPAS, seni, dan contoh penerapan dirumuskan sebagai penjelasan dasar; tautan rujukan ditampilkan untuk pokok yang diperiksa dari sumber.
