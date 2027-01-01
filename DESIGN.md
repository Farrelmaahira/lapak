# Landing page LAPAK

Landing page ini memperluas identitas dashboard. Token warna, font, radius, dan tombol tetap dari `src/styles` dan `src/components/ui`.

## Concept card

- **Ide:** pemilik warung jualan, LAPAK yang membereskan berkas pajaknya.
- **Momen utama:** "Cuma tiga langkah". Rel terisi saat digulir, langkah aktif jadi kuning, layar ponselnya ikut berganti.
- **Kata kerja gerak:** muncul dari bawah.
- **Frame yang dibagikan:** judul besar dua baris di atas latar abstrak, tangan memegang ponsel di kanan. Sisi kiri diisi huruf, jangan ditambah aset.

## Rujukan

- **Fintech Website Landing Page Design, Design Monks (Figma Community):** susunan halaman. Dipakai tata letaknya saja, asetnya tidak. Baris partner dan testimoni sengaja tidak dipakai karena LAPAK belum punya.
- **Flip, DANA:** hero satu warna penuh, teks di kiri, ponsel di tangan, kalimat pendek.
- **PandaPay:** huruf besar hitam putih, orang gambar tangan.

## Susunan

1. Hero
2. Cara kerja: tiga langkah yang tertahan saat digulir, mockup HP tanpa foto latar, di layar kecil satu langkah per layar
3. Catat jualan: teks di kiri, laptop di kanan tanpa kartu, nasi goreng kiri bawah, kopi kanan atas
4. Kendali: band foto gelap selebar layar
5. Fitur: satu-satunya bento, tiga kartu
6. Masalah: tiga kartu orang
7. FAQ, penutup, footer tengah

## Sistem

- **Warna:** token dashboard. Kuning `chart-1` warna utama sekaligus PPh Final, biru `chart-2` PBJT (`data/tax-tones.ts`), hitam `primary` untuk aksi.
- **Latar hero:** lipatan gelombang abstrak (`hero-flow.tsx`, `public/latar/kain.webp`): krem tenang di belakang teks (tanpa putih), lipatan kuning dan biru di belakang tangan. Tepi lembut, bintik halus, tidak bergerak. Menetap di layar selama hero dan cara kerja digulir, lalu memudar di akhir cara kerja. Arahnya dari Antikode, warnanya dari dashboard.
- **Footer:** hitam dengan sudut atas membulat, memakai token gelap.
- **Bendahara:** nama bot AI LAPAK. Diperkenalkan lewat badge robot di atas judul hero, lalu disebut di subjudul dan kartu fitur. Selalu sebut dia menyiapkan draf, bukan membayar atau melapor.
- **Tanpa garis.** Pemisahan memakai jarak dan blok solid.
- **Tema:** selalu terang.
- **Logo:** `atoms/logo-mark.tsx` dari `public/logo`, warnanya ikut latar. Tulisannya "lapak", huruf kecil, Inter semibold. Kalau logonya berubah, ambil ulang mockup laptop, `opengraph-image.png`, dan `favicon.ico`.
- **Huruf:** Inter, skala `text-display-*`.
- **Copy:** judul paling banyak dua baris, baris panjang di atas dan pendek di bawah. Penjelas paling banyak dua kalimat pendek.
- **Tombol utama:** `molecules/circle-link.tsx`. Header dan menu HP memakai `arrow-link.tsx`.
- **Ilustrasi orang di landing:** Open Peeps (CC0) di `public/peeps`.
- **Ilustrasi pesan dan toast:** Open Doodles (CC0) di `public/doodles`, lewat `atoms/doodle.tsx`. Aksennya diputihkan dan kulitnya tembus, jadi selalu di lingkaran kuning.
- **Objek 3D:** `koin`, `berkas`, dan `lembar` dari 3dicons (CC0 menurut pembuatnya) di `public/objek`, lewat `atoms/cutout.tsx`. Berkas dan lembar diwarnai ulang jadi biru dan putih.
- **Aset baru:** cari yang CC0. File gratis di Figma Community umumnya CC BY dan wajib kredit, sedangkan halaman ini sengaja tanpa kredit.
- **Navbar:** bening di puncak, menyingkir saat turun, kembali sebagai kaca saat naik.
- **Jarak:** tepi halaman `--page-gutter`, antarbagian `py-24` di HP dan `py-36` di desktop.
- **Foto:** Unsplash di `public/photos`, lewat `atoms/photo.tsx`. Beri `shade` kalau ada tulisan di atasnya.
- **Mockup:** `public/mockups`. Layar di `ponsel-di-tangan.webp` menyatu dengan fotonya, jadi buat ulang kalau angka contoh berubah.
- **Gerak:** intro hero memakai CSS supaya tampil tanpa JavaScript. Sisanya GSAP dengan satu jam, dan Lenis ikut ticker GSAP. Target GSAP jangan satu elemen dengan `paper-settle`.

## Masuk dan daftar

- `/login` dan `/register` dibagi dua lewat `(auth)/layout.tsx`: panel foto di kiri, form di kanan di atas putih polos.
- Panel (`auth-showcase.tsx`): foto resto digelapkan (`public/photos/resto.jpg`, Unsplash), logo putih di kiri atas, badge Bendahara di kanan atas, tangan memegang HP dari hero, judul besar di bawah. Di bawah `lg` panel pindah ke atas form tanpa tangan, selebar layar, dan lembar putih form naik menimpa foto dengan sudut atas membulat.
- Judul polos tanpa blok highlight.
- Kolom isian abu tanpa garis, tombol hitam selebar form. Galat tampil di form, bukan toast.
- Form panjang memakai `features/wizard`: paling banyak tiga isian per langkah, bilah kuning untuk kemajuan. Langkah legalitas hanya muncul untuk badan usaha.
- Keadaan kosong dan pesan selesai memakai `illustrated-message.tsx`: adegan di lingkaran kuning, judul besar di tengah, penjelasan di bawahnya. Toast memakai susunan yang sama, lebih besar, dan muncul di tengah layar. Pilih adegan yang cocok dengan pesannya, misalnya `unboxing` untuk daftar kosong dan `clumsy` untuk gagal.

## Batas klaim

- Semua angka diambil dari `src/dummy`. Label "Contoh data" sengaja dihapus atas permintaan pemilik.
- Jangan menulis tarif atau batas pajak baru di halaman ini. Ambil dari langkah hitung di data produk.
- Draf bukan laporan resmi, dan LAPAK tidak membayar atau melaporkan pajak sendiri.
