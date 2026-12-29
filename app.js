/* Isi website ada di data.js. File ini hanya menyusun tampilannya. */
(() => {
  const D = window.DATA; D.karya = D.karya.filter(k => !k.drive || D.tampilkanVideoDrive);
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tautan = u => /^(https?:|mailto:|#)/.test(u) ? esc(u) : '#';
  // tenang = pengunjung mematikan efek animasi di perangkatnya. Video, pop in, dan blur in tetap jalan (versi lembut);
  // yang dimatikan hanya gerakan besar: pita berjalan, paralaks, dan kartu yang miring mengikuti kursor.
  const tenang = matchMedia('(prefers-reduced-motion:reduce)').matches, akar = document.documentElement;

  const ik = {
    putar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg>',
    surat: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M3 7.5l9 6 9-6"/></svg>',
    telp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 1 3.6 6.7L3.5 20l1.3-3.9A8 8 0 0 1 4 12z"/><path d="M9 11.5h6M9 14.5h3.5"/></svg>',
    at: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M16 8v5.2a2.6 2.6 0 0 0 5 0V12a9 9 0 1 0-3.7 7.3"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    kiri: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>', kanan: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>'
  };
  const media = (f, alt = '') => /\.(mp4|webm)$/i.test(f)
    ? `<video src="${esc(f)}" muted loop playsinline preload="metadata" poster="${esc(f.replace(/\.\w+$/, '.webp'))}" aria-label="${esc(alt)}"></video>`
    : `<img src="${esc(f)}" alt="${esc(alt)}" loading="lazy" decoding="async">`;
  const ket = k => esc([k.klien, k.tahun].filter(Boolean).join(', '));
  // judul dipecah per kata supaya tiap kata muncul dari blur satu per satu
  const kata = t => esc(t).split(' ').map(w => `<span class="w">${w}</span>`).join(' ');
  const h2 = (a, gaya = 'silang') => `<h2 class="j-${gaya}" data-m="kata"><span class="t1">${kata(a[0])}</span>${a[1] ? ` <em>${kata(a[1])}</em>` : ''}</h2>`;
  // lapisan latar: cahaya, garis kisi, panel miring, bola kaca, dan huruf raksasa
  const lapis = (nama, isi = '') => `<div class="lapis l-${nama}" aria-hidden="true">${isi}</div>`, i = (...k) => k.map(x => `<i class="${x}"></i>`).join('');
  const pita = (kelas = '') => { const s = (D.pita || []).map(t => `<span>${esc(t)}</span><svg><use href="#logo"/></svg>`).join(''); return s ? `<div class="pita ${kelas}" aria-hidden="true"><div>${s.repeat(4)}</div></div>` : ''; };
  // angka yang menghitung naik: semua langkah ditumpuk lalu digulung sampai nilai akhir
  const hitung = a => { const n = parseInt(a.nilai), T = String(a.nilai).replace(/^\d+/, ''), L = a.urut || (n >= 0 ? [...new Set(Array.from({ length: Math.min(n, 14) + 1 }, (_, i, m = Math.min(n, 14)) => Math.round(n * i / (m || 1))))].map(x => x + T) : [a.nilai]);
    return `<span class="hitung" style="--n:${L.length - 1}"><span>${L.map(x => `<i>${esc(x)}</i>`).join('')}</span></span>`; };
  const nomor = String(D.kontak.whatsapp || '').replace(/\D/g, ''), wa = `https://wa.me/${nomor}?text=${encodeURIComponent(`Assalamu'alaikum ${D.nama}, saya sudah melihat portofolio Anda.`)}`, indeks = j => D.karya.findIndex(k => k.judul === j);
  const rasio = k => { const [w, h] = (k.rasio || '9/16').split('/'); return [+w, +h]; };

  /* ---------- susunan halaman ---------- */
  $('#merek').textContent = D.nama;

  const lambang = f => f ? `<img class="lambang" src="${esc(f)}" alt="" width="96" height="96" loading="lazy">` : '';
  const bagian = {
    hero: () => `<section class="hero" id="beranda"><div class="panggung" aria-hidden="true">
        <i class="kisi"></i><i class="surya"></i><b class="hantu">${esc(D.nama.split(' ')[0])}</b><i class="noda"></i><svg class="cap"><use href="#logo"/></svg><i class="sorot"></i>
        <i class="urat"></i><i class="bola b1"></i><i class="bola b2"></i></div>
      <div class="wadah">
      <div class="tebar">${(D.kartuDepan || []).map((k, n) => { const j = indeks(k.karya); return j < 0 ? '' : `<button class="t${n + 1}" data-k="${j}" aria-label="Putar ${esc(k.karya)}">${media(k.cuplikan || D.karya[j].file.replace(/\.\w+$/, '.webp'))}<i class="play">${ik.putar}</i></button>`; }).join('')}</div>
      <div class="judul" role="img" aria-label="Portfolio"><span class="port" aria-hidden="true">${[...'PORT'].map((h, i) => `<span class="huruf" style="--i:${i}">${h}</span>`).join('')}<i class="rangka">${'<u></u>'.repeat(8)}</i></span><span class="folio" aria-hidden="true">Folio</span>
        <i class="tunjuk" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 2.4 21 10.6 13.2 13.2 10.2 21Z"/></svg><b>${esc(D.nama.split(' ')[0])}</b></i></div>
      <div class="orang"><div class="pot" style="--pot:url('${esc(D.potret)}')"><i class="bayang"></i><div class="tubuh"><img src="${esc(D.potret)}" alt="Potret ${esc(D.nama)} memegang kamera" fetchpriority="high"><i class="lampu"></i><i class="redup-bawah"></i></div></div></div>
      <div class="kiri">${D.sapa ? `<p class="sapa" data-m="kabur">${esc(D.sapa)}</p>` : ''}<h1 data-m="kata">${kata(D.nama.replace(/\bAl /, 'Al\u00a0'))}</h1><p class="peran" data-m="kabur"><span>${D.peran.split('|').map(p => `<i>${esc(p.trim())}</i>`).join(' ')}</span></p><p class="intro" data-m="kabur">${esc(D.intro)}</p>
        <div class="aksi" data-m="muncul"><a class="tombol" href="#karya">Lihat karya</a><a class="tombol garis" href="#kontak">Hubungi saya</a></div></div>
      <ul class="kanan">${D.angka.map(a => `<li data-m="muncul"><b role="img" aria-label="${esc([a.nilai, a.satuan].filter(Boolean).join(' '))}">${hitung(a)}${a.satuan ? `<small>${esc(a.satuan)}</small>` : ''}</b><span>${esc(a.label)}</span></li>`).join('')}</ul>
    </div></section>`,

    tentang: () => `<section class="tentang" id="tentang">${lapis('tentang', i('surya', 'kisi', 'bola b1'))}${pita('silang')}${pita()}<div class="wadah">${h2(D.tentang.judul)}<div>${D.tentang.isi.map(t => `<p data-m="kabur">${esc(t)}</p>`).join('')}</div></div></section>`,

    // kategori umroh tampil lebih besar, lengkap dengan perbandingan siang dan malam
    umroh: () => { const t = D.tanahSuci; if (!t) return ''; const b = t.banding;
      return `<div class="kelompok suci" data-kat="${esc(t.singkat)}"><div class="namakat" data-m="kabur"><h3>${esc(t.nama)}</h3></div>
      <ul>${t.pilihan.filter(p => indeks(p.karya) >= 0).map(p => { const k = D.karya[indeks(p.karya)]; return `<li data-m="muncul"><button class="bingkai" data-k="${indeks(p.karya)}" aria-label="Putar ${esc(k.judul)}">${media(k.file, k.judul)}<i class="play">${ik.putar}</i></button><h3>${esc(k.judul)}</h3><p>${esc(p.isi)}</p></li>`; }).join('')}
      ${!b ? '' : `<li data-m="muncul"><div class="bingkai geser" id="geser"><img src="${esc(b.kanan.gambar)}" alt="${esc(b.kanan.label)}" loading="lazy"><img class="g2" src="${esc(b.kiri.gambar)}" alt="${esc(b.kiri.label)}" loading="lazy"><i class="grs"></i><span>${esc(b.kiri.label)}</span><span>${esc(b.kanan.label)}</span><input type="range" min="0" max="100" value="50" step=".5" aria-label="Geser untuk membandingkan ${esc(b.kiri.label)} dan ${esc(b.kanan.label)}"></div><h3>${esc(b.nama)}</h3><p>${esc(b.isi)}</p></li>`}</ul></div>`; },

    karya: () => { const kat = D.kategoriKarya.filter(c => D.karya.some(k => k.kategori === c.nama));
      return `<section class="galeri" id="karya">${lapis('karya', i('kisi', 'sinar', 'bola b1', 'bola b2', 'bilah kiri'))}<div class="wadah"><div class="kepala">${h2([D.judulKarya.join(' '), D.scriptKarya], 'pil')}
      <div class="saring" id="saringKarya" data-m="kabur" role="group" aria-label="Pilih kategori video">${['Semua', ...(D.tanahSuci ? [D.tanahSuci.singkat] : []), ...kat.map(c => c.nama)].map((k, i) => `<button aria-pressed="${!i}" data-kat="${esc(k)}">${esc(k)}</button>`).join('')}</div></div>
      ${bagian.umroh()}${kat.map(c => { const isi = D.karya.map((k, i) => [k, i]).filter(x => x[0].kategori === c.nama); return `<div class="kelompok ${c.kipas ? 'kipas' : c.asli ? 'asli' : ''}" data-kat="${esc(c.nama)}"><div class="namakat" data-m="kabur"><h3>${esc(c.nama)}</h3>${isi.length > c.awal ? `<button class="lebih" aria-expanded="false">Lihat semua ${isi.length} video</button>` : ''}</div>
      <ul class="grid">${isi.map(([k, i], n) => `<li class="${k.lebar ? 'lebar' : ''}" data-m="muncul" style="--vt:k${i};--r:${(rasio(k)[0] / rasio(k)[1]).toFixed(4)}"${n >= c.awal ? ' data-sisa hidden' : ''}><button data-k="${i}"><span class="gb">${media(k.file, k.judul)}<i class="play">${ik.putar}</i></span><span class="tx"><b>${esc(k.judul)}</b><small>${ket(k)}</small></span></button></li>`).join('')}</ul></div>`; }).join('')}</div></section>`; },

    pendidikan: () => !D.pendidikan?.length ? '' : `<section class="profil" id="pendidikan">${lapis('pendidikan', i('surya', 'bola b1'))}<div class="wadah">${h2(['Riwayat', 'pendidikan'])}
      <ul class="proyek ${D.pendidikan.some(p => p.logo) ? 'berlogo' : ''}">${D.pendidikan.map(p => `<li data-m="kabur"><i class="lg">${lambang(p.logo)}</i><h3>${esc(p.tempat)}</h3><p>${esc(p.jurusan)}</p><span>${esc(p.tahun)}</span></li>`).join('')}</ul></div></section>`,

    keahlian: () => `<section class="profil" id="keahlian">${lapis('keahlian', i('lantai', 'noda', 'bola b1', 'bola b2'))}<div class="wadah">${h2(['Software', '& keahlian'], 'tengah')}
      <ul class="alat">${D.software.filter(s => s.ikon).map(s => `<li data-m="muncul"><span class="${s.warna ? 'kotak' : ''}" style="--w:${esc(s.warna || 'none')}"><img src="${esc(s.ikon)}" alt="" width="84" height="84"></span>${esc(s.nama)}</li>`).join('')}</ul>
      ${D.software.some(s => !s.ikon) ? `<ul class="pil lainnya" data-m="kabur">${D.software.filter(s => !s.ikon).map(s => `<li>${esc(s.nama)}</li>`).join('')}</ul>` : ''}
      <div class="duo">
        ${D.keahlian.map(k => `<div class="ahli" data-m="kabur"><h3>${esc(k.judul)}</h3>${k.grup.map(g => `<h4>${esc(g.nama)}</h4><ul class="pil ${g.utama ? 'utama-pil' : ''}">${g.isi.map(s => `<li>${esc(s)}</li>`).join('')}</ul>`).join('')}</div>`).join('')}
        <div class="bhs" data-m="kabur"><h3>Bahasa</h3><dl>${D.bahasa.map(b => `<div><dt>${esc(b.nama)}</dt><dd>${esc(b.tingkat)}</dd></div>`).join('')}</dl></div>
      </div></div></section>`,

    pengalaman: () => `<section class="profil kerja" id="pengalaman">${lapis('kerja', i('bilah kiri', 'bilah kanan'))}<div class="latar" aria-hidden="true"><svg class="cap"><use href="#logo"/></svg></div><div class="wadah">${h2(['Pengalaman', '& organisasi'])}
      <ol class="jejak">${D.kerja.map(k => `<li class="${k.logo ? 'ada-logo' : ''} ${k.sekarang ? 'kini' : ''}" data-m="kabur">${lambang(k.logo)}<span class="thn">${esc(k.tahun)}</span><h3>${esc(k.posisi)}</h3><p>${esc(k.tempat)}</p><ul>${k.isi.map(t => `<li>${esc(t)}</li>`).join('')}</ul></li>`).join('')}</ol>
      ${!D.organisasi?.length ? '' : `<div class="orgn" data-m="kabur"><h3>Organisasi dan komunitas</h3><ul class="pil">${D.organisasi.map(s => `<li>${esc(s)}</li>`).join('')}</ul></div>`}</div></section>`,

    klien: () => !D.proyek?.length ? '' : `<section class="profil" id="klien">${lapis('klien', i('kisi', 'surya') + '<b class="hantu">Klien</b>')}<div class="wadah">${h2(['Klien', '& proyek'], 'miring')}
      <ul class="papan">${D.proyek.map(p => `<li data-m="muncul">${p.gambar?.length ? `<div class="susun">${p.gambar.map(g => `<img src="${esc(g)}" alt="" loading="lazy" decoding="async">`).join('')}</div>` : ''}<h3>${esc(p.nama)}</h3><p>${esc(p.isi)}</p>${p.ket ? `<span>${esc(p.ket)}</span>` : ''}</li>`).join('')}</ul></div></section>`,

    presentasi: () => { const p = D.presentasi; return !p?.proyek?.length ? '' : `<section class="presen" id="presentasi">${lapis('presen', i('bilah kiri', 'bilah kanan', 'noda', 'noda n2', 'noda n3'))}<div class="wadah"><div class="kepala">${h2(p.judul, 'miring')}<p data-m="kabur">${esc(p.isi)}</p></div>
      ${p.proyek.map((q, n) => `<div class="negara"><div class="ket" data-m="kabur"><h3>${esc(q.nama)}</h3><p>${esc(q.isi)}</p></div>
      <div class="meja ${n % 2 ? 'balik' : ''}"><div data-m="muncul"><button class="bingkai layar" aria-label="Perbesar slide ${esc(q.nama)}" style="background-image:url('${esc(q.slide[0].file.replace(/\.webp$/, '-kecil.webp'))}')">${q.slide.map((s, i) => `<img class="${i ? '' : 'on'}" ${i ? 'data-src' : 'src'}="${esc(s.file)}" alt="${esc(s.judul)}" loading="lazy" decoding="async">`).join('')}</button>
        <ul class="roll" style="--n:${q.slide.length}">${q.slide.map((s, i) => `<li><button class="bingkai" aria-label="Slide ${esc(s.judul)}" aria-pressed="${!i}"><img src="${esc(s.file.replace(/\.webp$/, '-kecil.webp'))}" alt="" loading="lazy" decoding="async"></button></li>`).join('')}</ul></div>
      <ul class="foto">${(q.foto || []).map(f => { const [w, h] = rasio(f); return `<li class="${w / h > 2.2 ? 'pipih' : ''}" style="--r:${w}/${h}" data-m="muncul"><button class="bingkai" aria-label="Buka ${esc(f.judul)}">${media(f.file, f.judul)}</button></li>`; }).join('')}</ul></div>
      ${!q.album?.length ? '' : `<ul class="strip">${q.album.map(f => { const [w, h] = (f.kotak || f.rasio).split('/'); return `<li class="${w / h > 1.4 ? 'panjang' : ''}" style="--r:${(w / h).toFixed(4)}" data-m="muncul"><button class="bingkai" aria-label="Buka ${esc(f.judul)}">${media(f.file, f.judul)}${f.penuh ? `<i class="play">${ik.putar}</i>` : ''}</button></li>`; }).join('')}</ul>`}</div>`).join('')}</div></section>`; },

    website: () => { const w = D.website; return !w?.nama ? '' : `<section class="situs" id="website">${lapis('situs', i('surya', 'kisi', 'urat', 'bola b1', 'bola b2'))}<div class="wadah">${h2(w.judul, 'tengah')}
      <div class="rupa"><div class="cerita"><div class="jati" data-m="kabur">${lambang(w.logo)}<div><h3>${esc(w.nama)}</h3><p>${esc(w.peran)}</p></div></div><p class="isi" data-m="kabur">${esc(w.isi).replace(/[\wÀ-ž]+-[\wÀ-ž]+/g, '<span class="utuh">$&</span>')}</p>
        <ul class="fakta" data-m="kabur">${(w.fakta || []).map(f => `<li><b>${esc(f.nilai)}</b><span>${esc(f.label)}</span></li>`).join('')}</ul>
        ${w.link ? `<div class="aksi" data-m="muncul"><a class="tombol besar" href="${tautan(w.link)}" target="_blank" rel="noopener">${esc(w.tombol)}</a><span>${esc(w.link.replace(/^https?:\/\/|\/$/g, ''))}</span></div>` : ''}</div>
      <ul class="gabung">${[...(w.pdf || []).map((l, n) => [l, 'lembar k' + (n + 1), w.layar.length + n]), ...(w.layar || []).map((l, n) => [l, 'hape h' + (n + 1), n])].map(([l, c, n]) => `<li class="${c}" data-m="muncul"><button data-h="${n}" aria-label="Perbesar ${esc(l.judul)}">${media(l.file, l.judul)}</button></li>`).join('')}</ul></div></div></section>`; },

    wisuda: () => !D.wisuda?.album?.length ? '' : `<section class="wisuda" id="wisuda">${lapis('wisuda', i('surya', 'kisi', 'bola b1'))}<div class="wadah"><div class="kepala">${h2(D.wisuda.judul)}</div>
      ${!D.wisuda.kampus ? '' : (k => `<div class="kampus" data-m="kabur">${lambang(k.logo)}<div><h3>${esc(k.nama)}</h3><p>${esc(k.tempat)}</p></div><p class="arab" lang="ar" dir="rtl">${esc(k.arab)}</p></div>`)(D.wisuda.kampus)}
      <ul>${D.wisuda.album.map((w, i) => `<li class="${w.besar ? 'besar' : ''}" data-m="muncul"><button class="bingkai" data-w="${i}" aria-label="Buka ${esc(w.judul)}">${media(w.file, w.judul)}</button></li>`).join('')}</ul>
      ${!D.wisuda.lain?.length ? '' : `<ul class="juga">${D.wisuda.lain.map((l, i) => `<li data-m="muncul"><div class="kepala-juga">${lambang(l.logo)}<div><h3>${esc(l.nama)}</h3><p>${esc(l.isi)}</p></div></div><button class="bingkai" data-w="${D.wisuda.album.length + i}" aria-label="Buka ${esc(l.foto.judul)}" style="--pos:${esc(l.posisi || '50% 50%')}">${media(l.foto.file, l.foto.judul)}</button></li>`).join('')}</ul>`}</div></section>`,

    sertifikat: () => !D.sertifikat?.length ? '' : `<section class="sertif" id="sertifikat">${lapis('sertif', i('surya', 'urat') + '<b class="hantu">Piagam</b>')}<div class="wadah">${h2(['Sertifikat', '& penghargaan'], 'tengah')}
      ${[true, false].map(u => `<ul class="${u ? 'utama' : 'lain'}">${D.sertifikat.map((s, i) => !!s.utama !== u ? '' : `<li data-m="muncul"><button data-s="${i}"><span class="kertas"><img src="${esc(s.file)}" alt="${esc(s.nama)}" loading="lazy" decoding="async"></span><b>${esc(s.nama)}</b><small>${esc(s.dari)}, ${esc(s.tahun)}</small></button></li>`).join('')}</ul>`).join('')}</div></section>`,

    // tumpukan kartu 3D: geser, klik kartu samping, tombol panah, atau pilih gambar kecil di bawahnya
    desain: () => !D.desain?.length ? '' : `<section class="desain" id="desain">${lapis('desain', i('surya', 'kisi', 'urat', 'bola b1', 'bola b2') + '<b class="hantu">Desain</b>')}<div class="wadah">${h2(D.judulDesain, 'raksasa')}
      <div class="saring" id="saringDesain" data-m="kabur" role="group" aria-label="Pilih kategori desain">${['Semua', ...new Set(D.desain.map(d => d.kategori))].map((k, n) => `<button aria-pressed="${!n}" data-dk="${esc(k)}">${esc(k)}</button>`).join('')}</div></div>
      <div class="dek" id="dek" data-m="muncul" role="group" aria-roledescription="deretan kartu" aria-label="Deretan desain"><ul>${D.desain.map((d, n) => `<li data-dk="${esc(d.kategori)}"><button data-d="${n}" aria-label="Buka ${esc(d.judul)}">${media(d.file, d.judul)}</button></li>`).join('')}</ul></div>
      <div class="wadah dek-bawah" data-m="kabur"><button class="bulat" data-arah="-1" aria-label="Desain sebelumnya">${ik.kiri}</button><p id="dekKet" aria-live="polite"><b></b><small></small></p><button class="bulat" data-arah="1" aria-label="Desain berikutnya">${ik.kanan}</button></div>
      <ul class="kecil-kecil" id="dekKecil" data-m="kabur">${D.desain.map((d, n) => `<li><button data-kecil="${n}" aria-label="Pilih ${esc(d.judul)}"><img src="${esc(d.file)}" alt="" loading="lazy" decoding="async"></button></li>`).join('')}</ul></section>`,

    kontak: () => { const k = D.kontak; return `<section class="kontak" id="kontak">${lapis('kontak', i('kisi', 'sinar', 'bilah kiri', 'bilah kanan', 'bola b1', 'bola b2'))}<div class="latar" aria-hidden="true"><svg class="cap"><use href="#logo"/></svg></div>${pita()}<div class="wadah">${h2(k.judul, 'belah')}<p class="isi" data-m="kabur">${esc(k.isi)}</p>
      <div class="aksi" data-m="muncul">${nomor ? `<a class="tombol besar" href="${wa}" target="_blank" rel="noopener">Kirim WhatsApp</a>` : ''}<a class="tombol besar ${nomor ? 'garis' : ''}" href="mailto:${esc(k.email)}">Kirim email</a><button class="tombol besar garis" id="salin">Salin alamat email</button></div>
      <ul class="alamat">${!nomor ? '' : `<li data-m="kabur"><a href="${wa}" target="_blank" rel="noopener">${ik.telp}<span>+${nomor.replace(/^(62)(\d{3})(\d{4})(\d+)$/, '$1 $2-$3-$4')}</span></a></li>`}<li data-m="kabur"><a href="mailto:${esc(k.email)}">${ik.surat}<span>${esc(k.email)}</span></a></li>
      ${!k.instagram ? '' : `<li data-m="kabur"><a href="https://instagram.com/${esc(k.instagram)}" target="_blank" rel="noopener">${ik.at}<span>@${esc(k.instagram)}</span></a></li>`}
      ${!k.kota ? '' : `<li data-m="kabur"><div>${ik.pin}<span>${esc(k.kota)}</span></div></li>`}</ul></div>
      <footer><div class="wadah"><span class="ttd"><img src="ikon.svg" alt="" width="36" height="36" loading="lazy">${esc(D.nama)}, ${new Date().getFullYear()}</span><a href="#beranda">Kembali ke atas</a></div></footer></section>`; }
  };
  $('#isi').innerHTML = ['hero', 'tentang', 'karya', 'desain', 'presentasi', 'website', 'keahlian', 'pendidikan', 'pengalaman', 'klien', 'sertifikat', 'wisuda', 'kontak'].map(b => bagian[b]()).join('');

  /* ---------- menu ---------- */
  const menu = $('#menu'), burger = $('#burger'), nav = $('#nav');
  const buka = b => { menu.classList.toggle('buka', b); burger.setAttribute('aria-expanded', b); burger.setAttribute('aria-label', b ? 'Tutup menu' : 'Buka menu'); };
  burger.onclick = () => buka(!menu.classList.contains('buka'));
  menu.onclick = e => { if (e.target.closest('a')) buka(false); };
  addEventListener('keydown', e => { if (e.key === 'Escape') buka(false); });
  const induk = { desain: 'karya', presentasi: 'karya', website: 'karya', pendidikan: 'pengalaman', klien: 'pengalaman', wisuda: 'sertifikat' };
  const pantau = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$('#menu a').forEach(a => a.classList.toggle('sini', a.hash === '#' + (induk[e.target.id] || e.target.id))); }), { rootMargin: '-45% 0px -50% 0px' });
  $$('section[id]').forEach(s => pantau.observe(s));

  /* ==========================================================
     GERAK MASUK: blur in untuk teks, pop in untuk kartu
     Tiap elemen [data-m] tampil sekali saat masuk layar, berurutan.
     ========================================================== */
  const semuaGerak = $$('[data-m]');
  const beres = el => { el.classList.remove('masuk'); el.classList.add('beres'); };
  function masuk(el, d = 0) {
    if (el.classList.contains('masuk') || el.classList.contains('beres')) return; intip.unobserve(el);
    el.style.setProperty('--d', d + 'ms'); $$('.w', el).forEach((w, i) => w.style.setProperty('--j', i)); el.classList.add('masuk', 'hidup');
    setTimeout(beres, d + 1500 + $$('.w', el).length * 70, el);
  }
  const intip = new IntersectionObserver(es => {
    let n = 0;
    es.filter(e => e.isIntersecting || e.boundingClientRect.bottom < 0).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
      .forEach(e => { if (e.boundingClientRect.bottom < 0) { intip.unobserve(e.target); beres(e.target); } else masuk(e.target, Math.min(n++ * 80, 480)); });
  }, { rootMargin: '0px 0px -7% 0px', threshold: .08 });
  // pengguna keyboard langsung melihat semuanya
  addEventListener('keydown', e => { if (e.key === 'Tab') { semuaGerak.forEach(beres); akar.classList.add('siap', 'langsung'); } });

  /* ---------- galeri, saringan, dialog ---------- */
  const pindah = kerja => { if (document.startViewTransition && !tenang) document.startViewTransition(kerja); else kerja(); };
  const kelompok = $$('.kelompok'); let kategori = 'Semua';
  const susunKarya = () => kelompok.forEach(el => { const satu = kategori === el.dataset.kat, b = $('.lebih', el), buka = satu || b?.getAttribute('aria-expanded') === 'true';
    el.hidden = kategori !== 'Semua' && !satu; if (b) b.hidden = satu; $$('[data-sisa]', el).forEach(li => { li.hidden = !buka; if (buka) beres(li); }); if (satu) $$('[data-m]', el).forEach(beres); });
  $('#saringKarya').onclick = e => { const k = e.target.closest('button')?.dataset.kat; if (!k) return; pindah(() => { kategori = k; $$('#saringKarya button').forEach(b => b.setAttribute('aria-pressed', b.dataset.kat === k)); susunKarya(); }); };
  $$('.lebih').forEach(b => { const asal = b.textContent; b.onclick = () => pindah(() => { const buka = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', buka); b.textContent = buka ? 'Tampilkan ringkas' : asal; susunKarya(); }); });

  const dlg = $('#lihat'); let kini = 0, daftar = D.karya;
  const piagam = (D.sertifikat || []).map(s => ({ judul: s.nama, klien: s.dari, tahun: s.tahun, file: s.file, rasio: s.rasio || '1519/1075' }));
  const album = [...(D.wisuda?.album || []), ...(D.wisuda?.lain || []).map(l => l.foto)].map(w => ({ klien: D.wisuda.tempat, tahun: D.wisuda.tahun, rasio: '1/1', ...w }));
  const situs = [...(D.website?.layar || []).map(l => ({ rasio: '390/844', ...l })), ...(D.website?.pdf || []).map(l => ({ rasio: '794/1123', ...l }))].map(l => ({ klien: D.website.nama, ...l }));
  function tampil(i, l = daftar) {
    daftar = l; kini = (i + l.length) % l.length; const k = l[kini], [rw, rh] = rasio(k);
    $('#lhMedia').innerHTML = k.penuh ? `<video src="${esc(k.penuh)}" poster="${esc(k.file.replace(/\.\w+$/, '.webp'))}" controls autoplay playsinline></video>`
      : k.drive ? `<div class="drv"><p>Memuat video dari Google Drive</p><iframe src="https://drive.google.com/file/d/${esc(k.drive)}/preview" allow="autoplay; fullscreen" allowfullscreen title="${esc(k.judul)}"></iframe></div>` : media(k.file, k.judul);
    const vd = $('#lhMedia video'); if (vd) vd.play().catch(() => { vd.muted = true; vd.play().catch(() => {}); });
    const lk = $('#lhDrive'), alamat = k.link || (k.drive && !k.penuh ? `https://drive.google.com/file/d/${k.drive}/view` : ''); lk.hidden = !/^https:/.test(alamat);
    if (!lk.hidden) { lk.href = alamat; lk.textContent = !k.link ? 'Tonton lengkap di Google Drive' : /instagram\.com/.test(k.link) ? 'Lihat di Instagram' : 'Buka tautan'; }
    $('#lhMedia').style.setProperty('--rasio', `${rw}/${rh}`); $('#lhJudul').textContent = k.judul; $('#lhKet').textContent = [k.klien, k.tahun].filter(Boolean).join(', ');
    dlg.style.setProperty('--ra', (rw / rh).toFixed(4)); dlg.classList.toggle('lebar', rw > rh); dlg.classList.toggle('persegi', rw === rh);
    if (!dlg.open) dlg.showModal();
  }
  document.addEventListener('click', e => { for (const [a, l] of [['k', D.karya], ['s', piagam], ['w', album], ['d', D.desain], ['h', situs]]) { const b = e.target.closest(`[data-${a}]`); if (b) return tampil(+b.dataset[a], l); } });
  $('#lhPrev').onclick = () => tampil(kini - 1); $('#lhNext').onclick = () => tampil(kini + 1); $('#lhTutup').onclick = () => dlg.close(); dlg.addEventListener('close', () => { if (!dlg.open) $('#lhMedia').innerHTML = ''; });
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', e => { if (e.target.tagName === 'VIDEO') return; if (e.key === 'ArrowLeft') tampil(kini - 1); if (e.key === 'ArrowRight') tampil(kini + 1); });
  // pemutar Drive diblokir (misalnya di halaman pratinjau): putar cuplikannya, tombol Drive tetap ada
  document.addEventListener('securitypolicyviolation', e => { if (/^(frame|child)-src/.test(e.effectiveDirective)) { const d = $('.drv'); if (d) d.outerHTML = media(daftar[kini].file, daftar[kini].judul); const v = $('#lhMedia video'); if (v) mainkan(v); } });

  /* ---------- video hanya berputar saat terlihat ---------- */
  // Sebagian HP (mode hemat baterai) menolak putar otomatis: videonya dicoba lagi pada sentuhan pertama.
  const tampak = new Set(), mainkan = v => { v.muted = true; v.play().catch(() => {}); };
  const putar = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { tampak.add(e.target); mainkan(e.target); } else { tampak.delete(e.target); e.target.pause(); } }), { threshold: .2 });
  $$('#isi video').forEach(v => { v.muted = v.defaultMuted = true; putar.observe(v); });
  const lanjut = () => { if (!document.hidden) tampak.forEach(v => { if (v.paused) mainkan(v); }); };
  addEventListener('touchend', lanjut, { passive: true }); addEventListener('click', lanjut); document.addEventListener('visibilitychange', lanjut);

  /* ---------- slide presentasi: ganti sendiri saat terlihat, berhenti kalau dipilih ---------- */
  $$('.negara').forEach((el, n) => {
    const q = D.presentasi.proyek[n], isi = [...q.slide, ...(q.foto || []), ...(q.album || [])].map(s => ({ ...s, klien: q.klien, rasio: s.rasio || '16/9' }));
    const layar = $('.layar', el), g = [...layar.children], t = $$('.roll button', el); let i = 0, auto = true, dilihat = false;
    const muat = k => { const im = g[(k + g.length) % g.length]; if (im.dataset.src) { im.loading = 'eager'; im.src = im.dataset.src; delete im.dataset.src; } return im.decode().catch(() => {}); };
    const ganti = k => { t[i].setAttribute('aria-pressed', false); i = (k + g.length) % g.length; t[i].setAttribute('aria-pressed', true); const n = i; muat(n).then(() => { if (n !== i) return; g.forEach((x, j) => x.classList.toggle('on', j === n)); muat(n + 1); }); };
    t.forEach((b, k) => b.onclick = () => { auto = false; ganti(k); }); layar.onclick = () => tampil(i, isi);
    $$('.foto button, .strip button', el).forEach((b, k) => b.onclick = () => tampil(q.slide.length + k, isi));
    new IntersectionObserver(e => dilihat = e[0].isIntersecting, { threshold: .4 }).observe(layar);
    setInterval(() => { if (auto && dilihat && !document.hidden && !dlg.open) ganti(i + 1); }, 3600);
  });

  /* ---------- geser siang/malam, deretan desain, salin email ---------- */
  const gs = $('#geser'); if (gs) $('input', gs).oninput = e => gs.style.setProperty('--p', e.target.value + '%');
  const dek = $('#dek');
  if (dek) {
    const li = $$('li', dek), kecil = $$('#dekKecil button'), jd = $('#dekKet b'), kt = $('#dekKet small'), mod = (a, n) => ((a % n) + n) % n;
    let isi = li.map((_, n) => n), pos = 0, tujuan = 0, jalanD = 0, sentuh = false, terlihat = false, mulai = null, seret = 0, kiniD = -1;
    const lukis = () => { const n = isi.length, L = li[0].offsetWidth, sempit = innerWidth < 761;
      li.forEach((el, k) => { const u = isi.indexOf(k); if (u < 0) { el.style.visibility = 'hidden'; el.style.opacity = 0; return; }
        let o = mod(u - pos + n / 2, n) - n / 2; if (n < 3) o = u - pos; const a = Math.abs(o), t = Math.sign(o), d = Math.min(a, 1), x = t * (d * (sempit ? .6 : .74) + Math.max(0, a - 1) * (sempit ? .36 : .5)) * L;
        el.style.transform = `translate(-50%,-50%) translate3d(${x.toFixed(1)}px,${(a * a * 5).toFixed(1)}px,${(-d * 130 - Math.max(0, a - 1) * 95).toFixed(1)}px) rotateY(${(-t * d * 26 - t * Math.max(0, a - 1) * 5).toFixed(2)}deg) rotateZ(${(o * 1.7).toFixed(2)}deg)`;
        el.style.zIndex = 50 - Math.round(a * 4); el.style.opacity = Math.max(0, Math.min(1, 3.7 - a)); el.style.visibility = a > 3.7 ? 'hidden' : ''; el.style.setProperty('--gelap', Math.min(.62, a * .24).toFixed(3)); });
      const c = isi[mod(Math.round(pos), n)]; if (c === kiniD) return; kiniD = c;
      li.forEach((el, k) => { el.classList.toggle('depan', k === c); el.firstChild.tabIndex = k === c ? 0 : -1; }); kecil.forEach((b, k) => { b.setAttribute('aria-pressed', k === c); });
      const b = kecil[c], w = $('#dekKecil'); w.scrollTo({ left: b.parentNode.offsetLeft - w.clientWidth / 2 + b.offsetWidth / 2, behavior: tenang ? 'auto' : 'smooth' });
      jd.textContent = D.desain[c].judul; kt.textContent = [D.desain[c].klien, D.desain[c].tahun].filter(Boolean).join(', '); };
    const putarD = () => { const d = tujuan - pos; pos += d * .13; if (Math.abs(d) < .002) pos = tujuan; lukis(); jalanD = pos === tujuan && !mulai ? 0 : requestAnimationFrame(putarD); };
    const ke = (p, langsung) => { tujuan = p; if (tenang || langsung) { pos = p; lukis(); } else if (!jalanD) jalanD = requestAnimationFrame(putarD); };
    const pilih = k => { const n = isi.length, u = isi.indexOf(k); if (u < 0) return; const p = Math.round(tujuan); let g = mod(u - p, n); if (g > n / 2) g -= n; ke(p + g); };
    dek.addEventListener('pointerdown', e => { if (e.button) return; mulai = { x: e.clientX, p: tujuan }; seret = 0; sentuh = true; });
    addEventListener('pointermove', e => { if (!mulai) return; seret = e.clientX - mulai.x; if (Math.abs(seret) > 6) { dek.classList.add('seret'); ke(mulai.p - seret / (li[0].offsetWidth * .72)); } });
    const lepas = () => { if (!mulai) return; const p = mulai.p, g = seret; mulai = null; dek.classList.remove('seret'); if (Math.abs(g) > 6) { let q = Math.round(tujuan); if (q === p && Math.abs(g) > 40) q = p - Math.sign(g); ke(q); } };
    addEventListener('pointerup', lepas); addEventListener('pointercancel', lepas);
    dek.addEventListener('dragstart', e => e.preventDefault());
    dek.addEventListener('click', e => { const el = e.target.closest('li'); if (Math.abs(seret) > 6) { e.stopPropagation(); seret = 0; return; } if (el && !el.classList.contains('depan')) { e.stopPropagation(); pilih(li.indexOf(el)); } });
    dek.addEventListener('keydown', e => { const a = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (a) { e.preventDefault(); sentuh = true; ke(Math.round(tujuan) + a); setTimeout(() => $('.depan button', dek)?.focus({ preventScroll: true }), 420); } });
    $$('[data-arah]').forEach(b => b.onclick = () => { sentuh = true; ke(Math.round(tujuan) + +b.dataset.arah); }); kecil.forEach((b, k) => b.onclick = () => { sentuh = true; pilih(k); });
    $('#saringDesain').onclick = e => { const k = e.target.closest('button')?.dataset.dk; if (!k) return; $$('#saringDesain button').forEach(b => b.setAttribute('aria-pressed', b.dataset.dk === k));
      isi = D.desain.map((_, n) => n).filter(n => k === 'Semua' || D.desain[n].kategori === k); kecil.forEach((b, n) => b.parentNode.hidden = !isi.includes(n)); kiniD = -1; pos = tenang ? 0 : -1; ke(0); };
    new IntersectionObserver(e => terlihat = e[0].isIntersecting, { threshold: .5 }).observe(dek);
    if (!tenang) setInterval(() => { if (!sentuh && terlihat && !document.hidden && !$('#lihat').open) ke(Math.round(tujuan) + 1); }, 3400);
    addEventListener('resize', lukis); lukis();
  }

  /* ---------- dock software: ikon membesar di dekat kursor ---------- */
  const dock = $('.alat');
  if (dock && !tenang && matchMedia('(hover:hover) and (min-width:981px)').matches) {
    const ikon = $$('li', dock), atur = x => ikon.forEach(el => { const r = el.offsetLeft + el.offsetWidth / 2, j = x === null ? 1 : Math.min(1, Math.abs(x - r) / 210); el.style.setProperty('--b', (1 + (1 - j) * (1 - j) * .42).toFixed(3)); });
    dock.addEventListener('pointermove', e => atur(e.clientX - dock.getBoundingClientRect().left)); dock.addEventListener('pointerleave', () => atur(null));
  }

  /* ---------- kartu miring mengikuti arah kursor di atasnya ---------- */
  if (!tenang && matchMedia('(hover:hover)').matches) $$('.suci li>:first-child, .gb, .papan li').forEach(el => {
    el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); el.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5).toFixed(3)); el.style.setProperty('--rx', ((e.clientY - r.top) / r.height - .5).toFixed(3)); });
    el.addEventListener('pointerleave', () => { el.style.setProperty('--ry', 0); el.style.setProperty('--rx', 0); });
  });
  $('#salin').onclick = async e => {
    const b = e.currentTarget, asal = 'Salin alamat email'; let ok = true;
    try { await navigator.clipboard.writeText(D.kontak.email); } catch { const t = document.createElement('textarea'); t.value = D.kontak.email; document.body.append(t); t.select(); ok = document.execCommand('copy'); t.remove(); }
    b.textContent = ok ? 'Alamat tersalin' : D.kontak.email; setTimeout(() => b.textContent = asal, 2200);
  };

  /* ---------- gerak yang mengikuti scroll dan kursor ---------- */
  const hero = $('.hero'), pot = $('.pot'), tuju = { x: 74, y: 22 }, kiniL = { x: 74, y: 22 }; let jalan = 0;
  const halus = () => { jalan = 0; const dx = tuju.x - kiniL.x, dy = tuju.y - kiniL.y; kiniL.x += dx * .07; kiniL.y += dy * .07; pot.style.setProperty('--lx', kiniL.x.toFixed(2) + '%'); pot.style.setProperty('--ly', kiniL.y.toFixed(2) + '%'); pot.style.setProperty('--gx', ((kiniL.x - 50) * -.18).toFixed(2) + 'px'); if (Math.abs(dx) + Math.abs(dy) > .2) jalan = requestAnimationFrame(halus); };
  if (!tenang && matchMedia('(hover:hover)').matches) hero.addEventListener('pointermove', e => { const r = pot.getBoundingClientRect(); tuju.x = Math.max(-10, Math.min(110, (e.clientX - r.left) / r.width * 100)); tuju.y = Math.max(-10, Math.min(90, (e.clientY - r.top) / r.height * 100)); pot.classList.add('ikut'); if (!jalan) jalan = requestAnimationFrame(halus); });
  let tik = 0;
  function gulir() {
    tik = 0; const y = scrollY, T = innerHeight; nav.classList.toggle('turun', y > 20);
    if (tenang) return; if (y < T * 1.2) hero.style.setProperty('--s', Math.min(1, y / T).toFixed(3));
  }
  const minta = () => { if (!tik) tik = requestAnimationFrame(gulir); };
  addEventListener('scroll', minta, { passive: true }); addEventListener('resize', minta); gulir();

  /* ---------- mulai ---------- */
  const foto = $('.pot img'), siap = Promise.all([document.fonts.ready, foto.decode().catch(() => {})]);
  Promise.race([siap, new Promise(r => setTimeout(r, 1800))]).then(() => {
    akar.classList.add('siap');
    $$('.hero [data-m]').forEach((el, i) => el.getBoundingClientRect().top < innerHeight * .93 ? masuk(el, 1050 + i * 110) : intip.observe(el));
    semuaGerak.filter(el => !hero.contains(el)).forEach(el => intip.observe(el));
  });
})();
