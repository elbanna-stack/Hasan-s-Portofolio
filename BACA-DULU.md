# Website portofolio Hasan Al Banna

Website statis: tidak perlu instal apa pun. Buka `index.html` dengan Chrome untuk melihatnya.

Semua isi ada di **`data.js`**. Ganti teks di antara tanda kutip, simpan, lalu refresh. Bagian yang kosong (`''` atau `[]`) otomatis disembunyikan.

## Yang bisa dilengkapi

- [ ] `karya`: tahun dan nama klien yang masih kosong

## Tampilan

- `kartuDepan` di `data.js`: tiga video kecil di belakang foto halaman depan.
- `asli: true` di `kategoriKarya`: kartu mengikuti ukuran asli tiap video, seperti di Motion graphic.
- `pita`: tulisan yang berjalan di pita biru.
- `gambar` pada tiap baris `proyek`: foto bertumpuk di kartu klien.
- `logo` pada `pendidikan`, `kerja`, dan `wisuda`: logo lembaga dari folder `logo`.
- Warna cahaya, gaya judul, dan kartu miring diatur di `cahaya.css`. Susunan dasarnya ada di `style.css`.

## Sertifikat

Gambarnya ada di folder `sertifikat`, daftarnya di bagian `sertifikat` pada `data.js`. NIK, nomor paspor, dan kode QR sudah ditutup. Sebelum menambah sertifikat baru, tutup dulu nomor identitas yang tercetak. Jangan pernah mengunggah KTP, KK, SKCK, atau surat kesehatan ke folder website, karena semua file di dalamnya bisa dibuka orang.

## Video dari Google Drive

Semua 28 video jalan otomatis tanpa suara di kartunya. Tiap kategori menampilkan video terbaiknya dulu, sisanya lewat tombol **Lihat semua**. Urutannya mengikuti daftar `karya`, dan jumlah yang langsung terlihat diatur di `kategoriKarya`. Saat kartu ditekan, 21 video diputar lengkap dari dalam website. Versi lengkap 7 video lainnya diputar dari folder **Portofolio Hasan Al Banna** di Google Drive: Farewell short movie, Grand Gempur 2024, POV mahasiswa di Saudi, Arabic Language Exhibition, Green Warriors, Quran camp hari 2, dan Lomba gerak jalan.

- Jangan hapus, pindahkan, atau tutup akses video di folder itu selama website masih dipakai.
- Kalau nanti aksesnya ditutup, tulis `tampilkanVideoDrive: false` di `data.js`.
- Menambah video dari Drive: ambil kode di antara `/d/` dan `/view` pada link file, tulis di `drive`, dan taruh gambar sampulnya di folder `gambar`.

## Album wisuda

Foto dan video kelulusan King Salman Global Academy ada di `wisuda` pada `data.js`. Tambah satu baris di `album` untuk menambah foto; `besar: true` membuat kotaknya besar.

## Presentasi Indonesia, Rusia, dan Swiss

Slide ada di folder `presentasi`, daftarnya di `presentasi` pada `data.js`. Untuk mengganti satu slide, timpa `rusia-5.webp` (1600 x 900 px) dan versi kecilnya `rusia-5-kecil.webp` (320 x 180 px).

## Mengganti foto utama

1. Hapus latar belakang fotomu, simpan sebagai WebP atau PNG tegak, sekitar 1440 x 1520 px.
2. Taruh di folder `gambar`, lalu tulis namanya di `potret` pada `data.js`. Cahaya yang mengikuti kursor otomatis menyesuaikan bentuk fotonya.

## Website Arabic Fusha Academy

Teks, angka, tautan, dan tiga tampilan di gambar HP ada di `website` pada `data.js`. Kartu Founder di Pengalaman ada di baris pertama `kerja`. Kalau materi atau jumlah gamenya berubah, ganti angkanya di `fakta`. Halaman PDF di belakang gambar HP ada di `website.pdf`; gambarnya `gambar/fusha-pdf-....webp`, ukuran A4 tegak.

Tiga video di halaman depan diatur di `kartuDepan`. `karya` harus sama dengan judul di daftar karya, `cuplikan` adalah potongan kecilnya (270 x 420 px, sekitar 4 detik, sampulnya `.webp` dengan nama yang sama).

## Menambah karya

Salin satu baris di daftar `karya` (video) atau `desain` (gambar). Untuk video siapkan tiga file di folder `video`:

- `nama.mp4`: potongan 5 sampai 10 detik tanpa suara untuk kartu
- `nama.webp`: gambar sampul dengan nama yang sama
- `nama-penuh.mp4`: video lengkap yang diputar saat kartu dibuka

## Deploy ke Vercel

**Paling cepat, tanpa Git**

1. Buka https://vercel.com/drop
2. Seret folder ini (atau ZIP-nya) ke halaman itu.
3. Isi nama proyek, klik **Deploy**.

**Memperbarui website yang sudah online:** buka proyeknya di dashboard Vercel, lalu seret folder baru ke halaman proyek itu. Alamatnya tetap sama. Kalau diseret ke vercel.com/drop lagi, Vercel membuat proyek baru dengan alamat baru.

Batas Vercel Drop: 100 MB per file dan 1 GB sekali unggah. Batas total 100 MB hanya berlaku kalau deploy lewat perintah Vercel CLI di paket gratis.

**Lewat GitHub, supaya update otomatis**

1. Buat repository baru di GitHub (boleh Private). Upload isi folder ini, bukan foldernya, supaya `index.html` berada di paling luar. GitHub hanya menerima 100 file sekali upload, jadi bagi tiga, dan klik **Commit changes** di setiap bagian:
   - Upload 1: semua file di luar folder, ditambah folder `font`, `gambar`, `ikon`, `logo`, `sertifikat` (79 file)
   - Upload 2: folder `presentasi` (76 file)
   - Upload 3: folder `video` (85 file, sekitar 91 MB)
2. Di Vercel pilih **Add New > Project**, lalu import repository itu.
3. Framework Preset: **Other**. Build command dan output directory dikosongkan. Klik **Deploy**.

Setelah online, ganti `og:image` di `index.html` dengan alamat lengkap supaya gambar pratinjau muncul saat link dibagikan.
