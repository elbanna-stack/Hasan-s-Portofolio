/* ============================================================
   ISI WEBSITE KAMU ADA DI FILE INI.
   Ganti teks di antara tanda kutip '...', simpan, lalu refresh.
   Bagian yang dikosongkan ('' atau []) otomatis disembunyikan.
   ============================================================ */

window.DATA = {

  // 7 video diputar lengkap dari Google Drive. Folder Drive-nya harus TETAP dibagikan ke
  // "Siapa saja yang memiliki link". Kalau aksesnya ditutup, tulis false supaya video itu disembunyikan.
  tampilkanVideoDrive: true,

  nama: 'Hasan Al Banna',
  sapa: 'Assalamu\'alaikum, saya',
  // Pisahkan tiap profesi dengan tanda |
  peran: 'Videographer | Video Editor | Graphic Designer',
  intro: 'Selamat datang di portofolio saya. Di sini Anda dapat melihat berbagai karya video, fotografi, dan desain visual yang saya kerjakan di Indonesia dan Arab Saudi.',

  // Foto WebP atau PNG TANPA latar belakang, tegak, disimpan di folder "gambar".
  potret: 'gambar/hasan-hd.webp',

  // Tiga video terbaik di halaman depan. karya = judul dari daftar karya, cuplikan = potongan kecilnya. Yang pertama tampil di tengah.
  kartuDepan: [
    { karya: 'Riyadh ke Makkah', cuplikan: 'video/depan-umroh.mp4' },
    { karya: 'Jabal Khandamah', cuplikan: 'video/depan-khandamah.mp4' },
    { karya: 'Khataman Al-Qur\'an', cuplikan: 'video/depan-khataman.mp4' }
  ],
  // Tulisan yang berjalan di pita biru.
  pita: ['Video umroh', 'Sinematik', 'Motion graphic', 'Hyperlapse', 'Makkah', 'Desain grafis', 'Riyadh'],

  // Tiga angka di halaman depan, muncul dengan animasi menghitung.
  // urut = langkah hitungan untuk nilai yang bukan angka biasa.
  angka: [
    { nilai: '6', label: 'Tahun pengalaman di bidang multimedia' },
    { nilai: '50+', label: 'Karya video' },
    { nilai: 'A2', label: 'Bahasa Arab', urut: ['A1', 'A2'] }
  ],

  // Kategori pertama di Karya video. "karya" harus sama dengan judul di daftar karya.
  tanahSuci: {
    nama: 'Umroh dan Makkah', singkat: 'Umroh',
    pilihan: [
      { karya: 'Riyadh ke Makkah', isi: 'Video sinematik umroh' },
      { karya: 'Jabal Khandamah', isi: 'Video sinematik Makkah' }
    ],
    // Geser dua gambar. Ukuran keduanya harus sama.
    banding: {
      nama: 'Siang dan malam', isi: 'Jabal Khandamah, Makkah',
      kiri: { gambar: 'gambar/khandamah-siang.webp', label: 'Siang' }, kanan: { gambar: 'gambar/khandamah-malam.webp', label: 'Malam' }
    }
  },

  tentang: {
    judul: ['Tentang', 'saya'],
    isi: ['Saya Hasan, videographer, video editor, dan graphic designer asal Kudus. Enam tahun ini saya banyak merekam acara, kegiatan sekolah, dan perjalanan. Saya juga founder Arabic Fusha Academy, platform belajar bahasa Arab yang saya kembangkan sendiri.']
  },

  // Tambah video: salin satu baris, ganti isinya.
  // file   = potongan pendek tanpa suara untuk kartu (sampulnya .webp dengan nama yang sama)
  // penuh  = video lengkap yang diputar saat kartu dibuka
  // rasio  = '9/16' video tegak, '16/9' video lebar
  // lebar  = true membuat kartu melebar dua kolom
  // drive  = kode file Google Drive, untuk video besar
  // Urutan di daftar = urutan tampil. Taruh yang terbaik paling atas di tiap kategori.
  // awal = jumlah video yang langsung terlihat, sisanya muncul lewat tombol "Lihat semua".
  judulKarya: ['Karya', 'video'], scriptKarya: 'Sinematik',
  kategoriKarya: [
    { nama: 'Perjalanan', awal: 3 },
    { nama: 'Acara', awal: 3 },
    { nama: 'Promosi', awal: 4, kipas: true },
    { nama: 'Motion graphic', awal: 4, asli: true },   // asli: true = kartu mengikuti rasio tiap video
    { nama: 'Sekolah dan pesantren', awal: 4 }
  ],
  karya: [
    // Umroh (tampil di bagian Umroh & Makkah)
    { judul: 'Riyadh ke Makkah', klien: 'Video sinematik umroh', tahun: '', kategori: 'Umroh', file: 'video/umroh.mp4', penuh: 'video/umroh-penuh.mp4', rasio: '9/16' },
    { judul: 'Jabal Khandamah', klien: 'Video sinematik Makkah', tahun: '', kategori: 'Umroh', file: 'video/khandamah.mp4', penuh: 'video/khandamah-penuh.mp4', rasio: '9/16' },

    // Perjalanan
    { judul: 'Sehari di Riyadh', klien: 'Keseharian pelajar di King Salman Global Academy', tahun: '', kategori: 'Perjalanan', file: 'video/riyadh.mp4', penuh: 'video/riyadh-penuh.mp4', rasio: '16/9', lebar: true },
    { judul: 'Kehidupan pelajar di Arab Saudi', klien: 'Cerita pelajar internasional', tahun: '', kategori: 'Perjalanan', file: 'video/pov.mp4', rasio: '9/16', drive: '1m9uPJwP22YexVm0lDR2xhtzlrGSCE6zS' },
    { judul: 'Pengalaman di Arab Saudi', klien: 'Video narasi', tahun: '', kategori: 'Perjalanan', file: 'video/muda.mp4', penuh: 'video/muda-penuh.mp4', rasio: '4/3' },

    // Acara
    { judul: 'Khataman Al-Qur\'an', klien: 'PPTQ Abi Ummi', tahun: '', kategori: 'Acara', file: 'video/khataman.mp4', penuh: 'video/khataman-penuh.mp4', rasio: '9/16' },
    { judul: 'Seminar parenting', klien: 'SMPIT Al-Islam Kudus', tahun: '2025', kategori: 'Acara', file: 'video/parenting.mp4', penuh: 'video/parenting-penuh.mp4', rasio: '9/16' },
    { judul: 'Film pendek perpisahan', klien: 'King Salman Global Academy', tahun: '', kategori: 'Acara', file: 'video/farewell.mp4', rasio: '16/9', drive: '1NNvWOoVkCmBHfM8KRYHf10CnkLrbCsNc', lebar: true },
    { judul: 'Arabic Language Exhibition', klien: 'King Salman Global Academy', tahun: '', kategori: 'Acara', file: 'video/pameran.mp4', rasio: '9/16', drive: '1jzqz-gge5pMx4zQJ033tISZPXCkbtXxq' },
    { judul: 'Wisuda santri', klien: 'Pesantren HPA International Center', tahun: '2024', kategori: 'Acara', file: 'video/merapi.mp4', penuh: 'video/merapi-penuh.mp4', rasio: '9/16' },
    { judul: 'Green Warriors Student #3', klien: 'Rangkuman acara', tahun: '', kategori: 'Acara', file: 'video/green.mp4', rasio: '16/9', drive: '1gcvo3z-NoX9yi_eChCHQgATpmbgKJzv3', lebar: true },
    { judul: 'Grand Gempur 2024', klien: 'Pembuka acara, HPA International', tahun: '', kategori: 'Acara', file: 'video/gempur.mp4', rasio: '16/9', drive: '10Npk3uKy6Mf8NB7utxeiSRW8xFJvXkBE', lebar: true },
    { judul: 'Lomba gerak jalan', klien: 'SMPIT Al-Islam Kudus', tahun: '2025', kategori: 'Acara', file: 'video/gerak.mp4', rasio: '9/16', drive: '1YReeLB0U1END2Twmx_7o7zWpS2NXF5SC' },
    { judul: 'Seminar motivasi', klien: 'SMPIT Al-Islam Kudus', tahun: '2025', kategori: 'Acara', file: 'video/motivasi.mp4', penuh: 'video/motivasi-penuh.mp4', rasio: '9/16' },

    // Promosi
    { judul: 'Saudi Education Expo', klien: 'Promosi belajar bahasa Arab', tahun: '2026', kategori: 'Promosi', file: 'video/expo.mp4', penuh: 'video/expo-penuh.mp4', rasio: '9/16' },
    { judul: 'Bakso Nusantara', klien: 'Iklan promo', tahun: '', kategori: 'Promosi', file: 'video/bakso.mp4', penuh: 'video/bakso-penuh.mp4', rasio: '9/16' },
    { judul: 'Iklan Radix', klien: 'HPA International, Malaysia', tahun: '2024', kategori: 'Promosi', file: 'video/radix-tegak.mp4', penuh: 'video/radix-penuh.mp4', rasio: '16/9' },
    { judul: 'Pendaftaran santri baru', klien: 'Pesantren Rijalul Qur\'an', tahun: '2025/2026', kategori: 'Promosi', file: 'video/rijalul.mp4', penuh: 'video/rijalul-penuh.mp4', rasio: '9/16' },

    // Motion graphic (kartu mengikuti ukuran asli tiap video)
    { judul: 'El Banna Studio', klien: 'Animasi logo', tahun: '', kategori: 'Motion graphic', file: 'video/motion-elbanna.mp4', penuh: 'video/motion-elbanna.mp4', rasio: '1046/760' },
    { judul: 'HPA, Radix, dan Pak Haji', klien: 'Animasi logo', tahun: '', kategori: 'Motion graphic', file: 'video/motion-hpa.mp4', penuh: 'video/motion-hpa.mp4', rasio: '720/902' },
    { judul: 'Flamo Academy', klien: 'Proses animasi logo', tahun: '', kategori: 'Motion graphic', file: 'video/motion-flamo.mp4', penuh: 'video/motion-flamo.mp4', rasio: '720/866' },
    { judul: 'Radix Original', klien: 'Animasi logo', tahun: '', kategori: 'Motion graphic', file: 'video/motion-radix.mp4', penuh: 'video/motion-radix.mp4', rasio: '1014/760' },

    // Sekolah dan pesantren
    { judul: 'Keseharian santri', klien: 'SMPTQ Abi Ummi', tahun: '', kategori: 'Sekolah dan pesantren', file: 'video/harian.mp4', penuh: 'video/harian-penuh.mp4', rasio: '9/16' },
    { judul: 'Seleksi penerimaan siswa', klien: 'PPTQ Abi Ummi', tahun: '', kategori: 'Sekolah dan pesantren', file: 'video/ppdb.mp4', penuh: 'video/ppdb-penuh.mp4', rasio: '9/16' },
    { judul: 'Murottal santri', klien: 'SMPIT Al-Islam Kudus', tahun: '2024', kategori: 'Sekolah dan pesantren', file: 'video/murottal.mp4', penuh: 'video/murottal-penuh.mp4', rasio: '9/16' },
    { judul: 'Kelas memasak', klien: 'SMPIT Al-Islam Kudus', tahun: '2025', kategori: 'Sekolah dan pesantren', file: 'video/masak.mp4', penuh: 'video/masak-penuh.mp4', rasio: '9/16' },
    { judul: 'Quran camp hari 1', klien: 'SMPIT Al-Islam Kudus', tahun: '2024', kategori: 'Sekolah dan pesantren', file: 'video/camp1.mp4', penuh: 'video/camp1-penuh.mp4', rasio: '9/16' },
    { judul: 'Quran camp hari 2', klien: 'SMPIT Al-Islam Kudus', tahun: '2024', kategori: 'Sekolah dan pesantren', file: 'video/camp2.mp4', rasio: '9/16', drive: '1gO7NazTOcWB7nrIBsvJF4c-KdJQr2KiW' }
  ],

  // Riwayat kerja
  // sekarang: true = pekerjaan yang masih berjalan, tampil sebagai kartu lebar paling atas
  kerja: [
    { posisi: 'Founder & Developer', tempat: 'Arabic Fusha Academy', tahun: '2026 - sekarang', sekarang: true, logo: 'logo/fusha.webp', isi: ['Merancang dan mengembangkan website serta game interaktifnya', 'Menyusun dan mendesain 50 bab materi PDF', 'Mengelola akses dan layanan pengguna'] },
    { posisi: 'Guru multimedia dan guru tahfidz', tempat: 'PPTQ Abi Ummi', tahun: 'Sampai sekarang', sekarang: true, isi: ['Mengajar multimedia', 'Anggota tim multimedia dan content creator', 'Membimbing hafalan Al-Qur\'an santri'] },
    { posisi: 'Anggota Divisi Media dan Informasi', tempat: 'PPMI Riyadh, Arab Saudi', tahun: '2025 - 2026', logo: 'logo/ppmi.webp', isi: ['Membuat konten media dan desain untuk organisasi pelajar', 'Mendapat piagam penghargaan dari KBRI Riyadh'] },
    { posisi: 'Multimedia official dan guru tahfidz', tempat: 'SMPIT Al-Islam Boarding School Tahfidz, Kudus', tahun: '2024 - 2025', isi: ['Videografer untuk acara sekolah, rihlah, dan piknik', 'Mengelola konten multimedia resmi sekolah di media sosial', 'Membimbing hafalan santri SMP'] },
    { posisi: 'Guru karate', tempat: 'SDIT Umar bin Khattab, Gokasi Forki', tahun: '2024 - 2025', isi: ['Melatih siswa SD dan menyusun program latihannya'] }
  ],

  pendidikan: [
    { tempat: 'King Salman Global Academy for Arabic Language', jurusan: 'Program bahasa Arab intensif, 8 bulan. Riyadh, Arab Saudi', tahun: '2025 - 2026', logo: 'logo/ksga.webp' },
    { tempat: 'Pesantren HPA International Center', jurusan: 'Program tahfidz dan ilmu agama. Yogyakarta', tahun: '2020 - 2024', logo: 'logo/hpa.webp' },
    { tempat: 'Sijil Herbalogi ASEAN', jurusan: 'Program herbalogi, juara 2. Kedah, Malaysia', tahun: '2022', logo: 'logo/hpa.webp' },
    { tempat: 'PKBM Widya Bhakti', jurusan: 'Setara SMA', tahun: '2019 - 2022', logo: 'logo/pkbm.webp' },
    { tempat: 'Pesantren Tahfidz Rijalul Qur\'an', jurusan: 'Program tahfidz Al-Qur\'an', tahun: '2016 - 2020', logo: 'logo/rijalul.webp' }
  ],

  // Daftar klien dan proyek
  proyek: [
    { nama: 'SMPIT Al-Islam Kudus', isi: 'Reels acara sekolah, Quran camp, seminar, dan penerimaan siswa', gambar: ['video/camp1.webp', 'video/gerak.webp', 'video/parenting.webp'] },
    { nama: 'PPTQ Abi Ummi', isi: 'Sinematik khataman, keseharian santri, dan seleksi PPDB', gambar: ['video/ppdb.webp', 'gambar/smatq-asesmen.webp', 'video/khataman.webp'] },
    { nama: 'HPA International', isi: 'Iklan Radix, intro Grand Gempur, dan dokumentasi acara di Jakarta dan Yogyakarta', ket: 'Malaysia dan Indonesia', gambar: ['video/merapi.webp', 'gambar/hpa-biru.webp', 'video/radix-tegak.webp'] },
    { nama: 'Saudi Education Expo 2026', isi: 'Narasumber, panitia, dan pembuat konten promosi', ket: 'Jakarta', gambar: ['gambar/expo-c.webp', 'gambar/expo-b.webp', 'video/expo.webp'] },
    { nama: 'Tim Indonesia, Rusia, dan Swiss', isi: 'Editor utama presentasi tiga negara, slide berbahasa Arab', ket: 'Riyadh', gambar: ['presentasi/swiss-6-kecil.webp', 'presentasi/rusia-2-kecil.webp', 'presentasi/indonesia-1-kecil.webp'] },
    { nama: 'Teman pelajar internasional', isi: 'Video pribadi untuk teman dari Rusia, Turki, Georgia, dan Tajikistan', ket: 'Riyadh' },
    { nama: 'Kegiatan alam dan lingkungan', isi: 'Videografer, editor, dan pembuat materi kampanye', ket: 'Kudus', gambar: ['gambar/green-c.webp', 'gambar/green-b.webp', 'video/green.webp'] }
  ],

  // utama: true = tampil sebagai label besar. Sisanya label kecil.
  keahlian: [
    { judul: 'Keahlian video', grup: [
      { nama: 'Teknik', utama: true, isi: ['Video sinematik', 'Motion graphic', 'Hyperlapse', 'Slow motion', 'B-roll'] },
      { nama: 'Dasar pengambilan gambar', isi: ['Komposisi', 'Ukuran shot', 'Sudut kamera', 'Gerakan kamera', 'Pencahayaan', 'Eksposur', 'Fokus', 'Ruang tajam', 'White balance', 'Frame rate', 'Framing'] },
      { nama: 'Cerita dan editing', isi: ['Alur cerita', 'Storyboard', 'Pemotongan gambar', 'Ritme', 'Transisi', 'Koreksi warna', 'Color grading', 'Sound design', 'Musik', 'Teks dan subtitle'] }
    ] },
    { judul: 'Keahlian desain', grup: [
      { nama: 'Hasil', utama: true, isi: ['Poster', 'Konten media sosial', 'Slide presentasi'] },
      { nama: 'Unsur desain', isi: ['Titik', 'Garis', 'Bidang', 'Bentuk', 'Warna', 'Gelap terang', 'Tekstur', 'Ruang', 'Ukuran', 'Tipografi', 'Gambar'] },
      { nama: 'Prinsip desain', isi: ['Keseimbangan', 'Kontras', 'Hierarki', 'Penekanan', 'Proporsi', 'Irama', 'Kesatuan', 'Perataan', 'Kedekatan', 'Pengulangan', 'Ruang kosong'] }
    ] }
  ],
  bahasa: [
    { nama: 'Indonesia', tingkat: 'Native speaker' },
    { nama: 'Arab', tingkat: 'A2' },
    { nama: 'Inggris', tingkat: 'A2' },
    { nama: 'Mandarin', tingkat: 'A1' }
  ],
  // ikon = file logo asli di folder "ikon". Tambah warna kalau logonya butuh kotak latar.
  // Software tanpa ikon tampil sebagai tulisan di bawah deretan logo.
  software: [
    { nama: 'CapCut PC', ikon: 'ikon/capcut.webp' },
    { nama: 'Alight Motion', ikon: 'ikon/alightmotion.webp' },
    { nama: 'Lightroom Mobile', ikon: 'ikon/lightroom.webp' },
    { nama: 'Snapseed', ikon: 'ikon/snapseed.webp' },
    { nama: 'Canva', ikon: 'ikon/canva.webp' },
    { nama: 'CorelDRAW', ikon: 'ikon/coreldraw.webp' },
    { nama: 'Affinity', ikon: 'ikon/affinity.webp' },
    { nama: 'PixelLab', ikon: 'ikon/pixellab.webp' },
    { nama: 'Ibis Paint X', ikon: 'ikon/ibispaintx.webp' }
  ],
  organisasi: ['PPMI Riyadh', 'Garuda Keadilan', 'Binar Anom', 'Himpunan Dakwah Islam Indonesia', 'UNPIX Sector Ngedit', 'CSID Academy', 'Pixellab Academy'],


  // Website buatan sendiri. layar = tiga tampilan di dalam gambar HP, yang di tengah boleh video.
  website: {
    judul: ['My website', 'project'],
    nama: 'Arabic Fusha Academy', logo: 'logo/fusha.webp',
    peran: 'Founder & Developer',
    isi: 'Platform belajar bahasa Arab fusha yang saya rancang dan kembangkan secara mandiri, mulai dari 50 bab materi PDF, desain, website, hingga game interaktifnya.',
    fakta: [{ nilai: '50', label: 'Bab materi' }, { nilai: '14', label: 'Game' }, { nilai: '362', label: 'Kosakata' }],
    link: 'https://arabicfushaacademy.com', tombol: 'Buka website',
    layar: [
      { judul: 'Halaman utama', file: 'gambar/fusha-beranda.webp' },
      { judul: 'Dunia Kata', file: 'video/dunia-kata.mp4' },
      { judul: 'Jalur belajar', file: 'gambar/fusha-jalur.webp' }
    ],
    // contoh halaman PDF di belakang gambar HP, ukuran A4 tegak
    pdf: [
      { judul: 'PDF Kosakata', file: 'gambar/fusha-pdf-kosakata.webp' },
      { judul: 'PDF Percakapan', file: 'gambar/fusha-pdf-percakapan.webp' },
      { judul: 'PDF Latihan soal', file: 'gambar/fusha-pdf-latihan.webp' },
      { judul: 'PDF Kunci jawaban', file: 'gambar/fusha-pdf-kunci.webp' }
    ]
  },

  // Presentasi negara. Tiap slide punya gambar kecil dengan akhiran -kecil.webp
  presentasi: {
    judul: ['Presentasi', 'tiga negara'],
    isi: 'Saya dipercaya sebagai editor utama presentasi Indonesia, Rusia, dan Swiss di King Salman Global Academy, Riyadh.',
    // foto = dua foto di samping slide. album = deretan di bawahnya (boleh video). kotak = bentuk di deretan.
    proyek: [
      {
        nama: 'Indonesia', isi: 'Editor dan desainer utama', klien: 'Presentasi negara Indonesia, Riyadh',
        slide: [
          { judul: 'Pelajar Indonesia', file: 'presentasi/indonesia-1.webp' },
          { judul: 'Tempat wisata', file: 'presentasi/indonesia-2.webp' },
          { judul: 'Raja Ampat', file: 'presentasi/indonesia-3.webp' },
          { judul: 'Labuan Bajo', file: 'presentasi/indonesia-4.webp' },
          { judul: 'Danau Toba', file: 'presentasi/indonesia-5.webp' },
          { judul: 'Pulau Komodo', file: 'presentasi/indonesia-6.webp' },
          { judul: 'Makanan dan minuman', file: 'presentasi/indonesia-7.webp' },
          { judul: 'Rendang', file: 'presentasi/indonesia-8.webp' },
          { judul: 'Nasi goreng', file: 'presentasi/indonesia-9.webp' },
          { judul: 'Martabak', file: 'presentasi/indonesia-10.webp' },
          { judul: 'Seni dan tari', file: 'presentasi/indonesia-11.webp' },
          { judul: 'Batik', file: 'presentasi/indonesia-12.webp' },
          { judul: 'Bela diri', file: 'presentasi/indonesia-13.webp' }
        ],
        foto: [
          { judul: 'Presentasi di panggung akademi', file: 'presentasi/indo-panggung.webp', rasio: '1400/935' },
          { judul: 'Bersama tamu acara', file: 'presentasi/indo-tamu.webp', rasio: '1400/935' }
        ],
        album: [
          { judul: 'Membawa bendera di panggung', file: 'presentasi/indo-video.mp4', penuh: 'presentasi/indo-video.mp4', rasio: '464/832', kotak: '3/4' },
          { judul: 'Menyusun slide', file: 'presentasi/indo-kerja.webp', rasio: '3/4' },
          { judul: 'Bersama tim Indonesia', file: 'presentasi/indo-tim.webp', rasio: '900/938' },
          { judul: 'Pencak silat', file: 'presentasi/indo-silat.webp', rasio: '3/4' },
          { judul: 'Seluruh peserta di depan akademi', file: 'presentasi/indo-gedung.webp', rasio: '1500/820' }
        ]
      },
      {
        nama: 'Rusia', isi: 'Editor dan desainer utama', klien: 'Presentasi negara Rusia, Riyadh',
        slide: [
          { judul: 'Tempat wisata', file: 'presentasi/rusia-1.webp' },
          { judul: 'Moskow', file: 'presentasi/rusia-2.webp' },
          { judul: 'Sankt-Peterburg', file: 'presentasi/rusia-3.webp' },
          { judul: 'Tatarstan', file: 'presentasi/rusia-4.webp' },
          { judul: 'Danau Baikal dan Kamchatka', file: 'presentasi/rusia-5.webp' },
          { judul: 'Olahraga', file: 'presentasi/rusia-6.webp' },
          { judul: 'Kuliner Rusia', file: 'presentasi/rusia-7.webp' },
          { judul: 'Budaya dan tari', file: 'presentasi/rusia-8.webp' }
        ],
        foto: [
          { judul: 'Bersama tim Rusia', file: 'presentasi/tim-rusia.webp', rasio: '1200/741' },
          { judul: 'Diskusi konsep dan desain', file: 'presentasi/diskusi.webp', rasio: '460/226' }
        ]
      },
      {
        nama: 'Swiss', isi: 'Editor dan desainer utama', klien: 'Presentasi negara Swiss, Riyadh',
        slide: [
          { judul: 'Pembuka', file: 'presentasi/swiss-1.webp' },
          { judul: 'Switzerland', file: 'presentasi/swiss-2.webp' },
          { judul: 'Bahasa di Swiss', file: 'presentasi/swiss-3.webp' },
          { judul: 'Sapi di Swiss', file: 'presentasi/swiss-4.webp' },
          { judul: 'Merek jam tertua', file: 'presentasi/swiss-5.webp' },
          { judul: 'Tempat wisata', file: 'presentasi/swiss-6.webp' },
          { judul: 'Interlaken', file: 'presentasi/swiss-7.webp' },
          { judul: 'Zermatt dan Matterhorn', file: 'presentasi/swiss-8.webp' },
          { judul: 'Luzern', file: 'presentasi/swiss-9.webp' },
          { judul: 'Jenewa', file: 'presentasi/swiss-10.webp' },
          { judul: 'Musik dan tari', file: 'presentasi/swiss-11.webp' }
        ],
        foto: [
          { judul: 'Bersama teman dari Swiss', file: 'presentasi/teman-swiss.webp', rasio: '1200/825' },
          { judul: 'Saat presentasi berlangsung', file: 'presentasi/presentasi-swiss.webp', rasio: '460/176' }
        ]
      }
    ]
  },

  // Album kelulusan. besar: true = kotak besar.
  wisuda: {
    judul: ['Wisuda', '& kelulusan'],
    // keterangan di bawah foto wisuda Riyadh
    kampus: { logo: 'logo/ksga.webp', nama: 'King Salman Global Academy for Arabic Language', arab: 'مجمع الملك سلمان العالمي للغة العربية', tempat: 'Riyadh, Kingdom of Saudi Arabia, 2026' },
    tempat: 'King Salman Global Academy for Arabic Language',
    tahun: '2026',
    album: [
      { judul: 'Bersama teman seangkatan', file: 'gambar/ksga-bersama.webp', besar: true },
      { judul: 'Menerima syahadah', file: 'video/wisuda-panggung.mp4', besar: true },
      { judul: 'Syahadah kelulusan', file: 'gambar/ksga-syahadah.webp' },
      { judul: 'Gedung kampus', file: 'gambar/ksga-gedung.webp' },
      { judul: 'Di depan lokasi wisuda', file: 'video/wisuda-depan.mp4' },
      { judul: 'Abjad Center', file: 'gambar/ksga-abjad.webp' }
    ],
    lain: [
      { nama: 'Pesantren HPA International Center', isi: 'Yogyakarta, Indonesia, 2024', logo: 'logo/hpa.webp', posisi: '50% 12%',
        foto: { judul: 'Wisuda Pesantren HPAIC Merapi', klien: 'Pesantren HPA International Center, Yogyakarta', tahun: '2024', file: 'gambar/wisuda-hpaic.webp', rasio: '1080/1159' } },
      { nama: 'Sijil Herbalogi ASEAN, juara 2', isi: 'HPA International, Malaysia, 2022', logo: 'logo/hpa.webp', posisi: '50% 30%',
        foto: { judul: 'Penyerahan Sijil Herbalogi ASEAN', klien: 'HPA International, Malaysia', tahun: '2022', file: 'gambar/herbalogi-malaysia.webp', rasio: '3/2' } }
    ]
  },

  // Gambar sertifikat ada di folder "sertifikat". NIK, nomor paspor, dan kode QR sudah ditutup.
  // utama: true = kartu besar di baris atas (tiga buah).
  sertifikat: [
    { nama: 'Penghargaan Anggota Divisi Menfo PPMI Riyadh', dari: 'Kedutaan Besar Republik Indonesia, Riyadh', tahun: '2026', file: 'sertifikat/kbri-riyadh.webp', rasio: '710/990', utama: true },
    { nama: 'Penghargaan Narasumber Saudi Education Expo 2026', dari: 'Kedutaan Besar Republik Indonesia, Riyadh', tahun: '2026', file: 'sertifikat/kbri-expo.webp', rasio: '904/1280', utama: true },
    { nama: 'Lulus program bahasa Arab', dari: 'King Salman Global Academy for Arabic Language', tahun: '2026', file: 'sertifikat/arab-lulus.webp', utama: true },
    { nama: 'Bahasa Arab level 1, nilai 99', dari: 'Abjad Center, Riyadh', tahun: '2025', file: 'sertifikat/arab-1.webp' },
    { nama: 'Bahasa Arab level 2, nilai 96', dari: 'Abjad Center, Riyadh', tahun: '2026', file: 'sertifikat/arab-2.webp' },
    { nama: 'Bahasa Arab level 3, nilai 93', dari: 'Abjad Center, Riyadh', tahun: '2026', file: 'sertifikat/arab-3.webp' },
    { nama: 'Bahasa Arab level 4, nilai 92', dari: 'Abjad Center, Riyadh', tahun: '2026', file: 'sertifikat/arab-4.webp' },
    { nama: 'Pelatihan Our Values Are a Beacon', dari: 'King Abdulaziz Center for Cultural Communication', tahun: '2025', file: 'sertifikat/komunikasi-budaya.webp' },
    { nama: 'Hafalan 20 juz', dari: 'Pesantren HPAIC Merapi', tahun: '2024', file: 'sertifikat/hafalan-20.webp' },
    { nama: 'Tahfidz 30 hari 30 juz', dari: 'Pesantren HPAIC Merapi', tahun: '2024', file: 'sertifikat/hafalan-30-a.webp' },
    { nama: 'Tahfidz 30 hari 30 juz, versi kedua', dari: 'Pesantren HPAIC Merapi', tahun: '2024', file: 'sertifikat/hafalan-30-b.webp' },
    { nama: 'Juara 2 Sijil Herbalogi ASEAN', dari: 'HPA International, Malaysia', tahun: '2022', file: 'sertifikat/herbalogi-juara.webp', rasio: '1075/1520' },
    { nama: 'Sijil Herbalogi ASEAN', dari: 'HPA International, Malaysia', tahun: '2022', file: 'sertifikat/herbalogi.webp', rasio: '1075/1520' }
  ],

  // Desain grafis, tampil sebagai deretan yang bisa digeser. link = alamat postingan (boleh dihapus).
  judulDesain: ['Desain', 'grafis'],
  isiDesain: '',
  desain: [
    { judul: 'Menfo PPMI Riyadh', klien: 'Divisi Media dan Informasi', tahun: '2025/2026', kategori: 'Organisasi dan pendidikan', file: 'gambar/menfo.webp', rasio: '4/5', link: 'https://www.instagram.com/p/DQqZHy7DJX8/' },
    { judul: 'End of Semester Assessment', klien: 'SMATQ Abi-Ummi', tahun: '2026', kategori: 'Organisasi dan pendidikan', file: 'gambar/smatq-asesmen.webp', rasio: '4/5' },
    { judul: 'Ketua PPMI Riyadh', klien: 'PPMI Riyadh', tahun: '2026', kategori: 'Organisasi dan pendidikan', file: 'gambar/ketua-ppmi.webp', rasio: '3/4' },
    { judul: 'Study Abroad', klien: 'Kenangan belajar di luar negeri', tahun: '', kategori: 'Organisasi dan pendidikan', file: 'gambar/study-abroad.webp', rasio: '3/4' },
    { judul: 'Workshop Extreme Class', klien: 'Mahasiswa Unpix, visual design', tahun: '', kategori: 'Organisasi dan pendidikan', file: 'gambar/unpix.webp', rasio: '4/5' },
    { judul: 'Puasa setahun', klien: 'Poster dakwah', tahun: '', kategori: 'Dakwah', file: 'gambar/puasa-setahun.webp', rasio: '4/5' },
    { judul: 'Musuh yang nyata', klien: 'Unpix dan Akhwat Creative Project', tahun: '', kategori: 'Dakwah', file: 'gambar/musuh-nyata.webp', rasio: '4/5' },
    { judul: 'Kebaikan adalah sedekah', klien: 'Poster dakwah', tahun: '', kategori: 'Dakwah', file: 'gambar/sedekah.webp', rasio: '4/5' },
    { judul: 'Promo UAS, versi merah', klien: 'Bakso Nusantara', tahun: '', kategori: 'Promosi', file: 'gambar/bakso-merah.webp', rasio: '3/4' },
    { judul: 'Promo UAS, versi cokelat', klien: 'Bakso Nusantara', tahun: '', kategori: 'Promosi', file: 'gambar/bakso-cokelat.webp', rasio: '3/4' },
    { judul: 'The Art of Healing', klien: 'HPA International', tahun: '', kategori: 'Promosi', file: 'gambar/hpa-biru.webp', rasio: '4/5' },
    { judul: 'Makanan sebagai obatmu', klien: 'HPA International', tahun: '', kategori: 'Promosi', file: 'gambar/hpa-hijau.webp', rasio: '4/5' },
    { judul: 'Islam Makhachev', klien: 'Poster olahraga', tahun: '', kategori: 'Olahraga', file: 'gambar/makhachev.webp', rasio: '4/5' },
    { judul: 'Khabib Nurmagomedov', klien: 'Poster olahraga', tahun: '', kategori: 'Olahraga', file: 'gambar/khabib.webp', rasio: '4/5' },
    { judul: 'Mohamed Salah', klien: 'Poster olahraga', tahun: '', kategori: 'Olahraga', file: 'gambar/salah.webp', rasio: '4/5' }
  ],

  kontak: {
    judul: ['Mari', 'bekerja sama'],
    isi: 'Terbuka untuk proyek video umroh, perjalanan, dan acara. Siap bekerja di Makkah dan Madinah.',
    email: 'bannabinachsan@gmail.com',
    whatsapp: '6285150769647',     // diawali 62, tanpa + dan spasi. Kosongkan untuk menyembunyikan tombolnya
    instagram: 'elbanna_27',       // username tanpa @
    kota: 'Kudus, Jawa Tengah'
  }
};
