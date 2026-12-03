/* =====================================================================
   DATA — EDIT BAGIAN INI DENGAN DATA ANDA
   Gambar: taruh file di folder assets/ lalu isi field "img"/"logo"
   (kosongkan "" untuk memakai placeholder otomatis).
   ===================================================================== */
const DATA = {
  email: "thtemi666@gmail.com",
  cv: "assets/CV_Temi_Hizkia.pdf", // link CV. Kosong = tombol "View CV" disembunyikan.

  education: [
    { org: "SMK MJPS 1 Tasikmalaya", logo: "assets/logo-smk-mjps1.png", date: "Lulus 2021", role: "Teknik Kendaraan Ringan (TKR)", sub: "Tasikmalaya", tag: "SMK" },
    { org: "SMP Negeri 6 Tasikmalaya", logo: "assets/logo-smpn6.png", date: "Lulus 2018", role: "Sekolah Menengah Pertama", sub: "Tasikmalaya", tag: "SMP" },
    { org: "SD Negeri Lewo 2 Tasikmalaya", logo: "assets/logo-sd-lewo.png", date: "Lulus 2015", role: "Sekolah Dasar", sub: "Tasikmalaya", tag: "SD" },
  ],

  experience: [
    { org: "PT Zunrock Jaya Berkah", logo: "assets/logo-zunrock.png", date: "Jan – Nov 2026", role: "Supervisor Admin Penjualan", sub: "Bandung", tag: "Supervisor" },
    { org: "PT Zunrock Jaya Berkah", logo: "assets/logo-zunrock.png", date: "Apr – Des 2025", role: "Staf Admin Penjualan", sub: "Bandung", tag: "Admin" },
    { org: "Zaurost Fashion", logo: "assets/logo-zaurost.png", date: "Jan – Mar 2025", role: "Social Media Specialist", sub: "Media Sosial", tag: "Freelance" },
    { org: "Warung Sembako & Agen BRILink", logo: "", date: "2021 – 2024", role: "Pengelola Usaha Keluarga", sub: "Tasikmalaya", tag: "Ritel" },
  ],

  // Tab di bagian Portofolio (juga dipakai untuk folder di bagian About)
  tabs: [
    { key: "work", label: "Pekerjaan", icon: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2M2 13h20"/>' },
    { key: "events", label: "Pesanan Event", icon: '<path d="M20.4 7.6 16 3l-2 2a2 2 0 0 1-4 0L8 3 3.6 7.6 6 10l1-1v12h10V9l1 1z"/>' },
    { key: "skills", label: "Keahlian", icon: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>' },
    { key: "achievements", label: "Pencapaian", icon: '<path d="M6 9H4a2 2 0 0 1 0-4h2M18 9h2a2 2 0 0 0 0-4h-2M6 3h12v6a6 6 0 0 1-12 0zM12 15v4M8 22h8M9 19h6"/>' },
  ],

  work: [
    { title: "Supervisor Admin Penjualan", img: "assets/g-booth.jpg", pos: "50% 12%", emoji: "📊", g: ["#2563eb", "#06b6d4"], desc: "PT Zunrock Jaya Berkah, Bandung · Januari – November 2026. Memimpin tim admin penjualan 4 orang dan menangani 4 pesanan event (27.500 unit).", tags: ["Kepemimpinan", "Pesanan Event", "Laporan"],
      points: ["Memimpin dan mengoordinasikan tim admin penjualan beranggotakan 4 orang", "Mengelola pesanan event sejak pencatatan dan pembuatan faktur hingga koordinasi pengiriman", "Memeriksa data pesanan, faktur, dan laporan penjualan serta menyusun laporan berkala untuk atasan", "Pesanan event: PORSENIJAR Sidrap PGRI Sulsel 2026, BTN Fatmawati Fun Run 2026, Moluccas Fin Run 2026, Aslah Fit Run 2026 — total 27.500 unit"] },
    { title: "Staf Admin Penjualan", img: "assets/g-gudang.jpg", pos: "50% 32%", emoji: "🧾", g: ["#6366f1", "#8b5cf6"], desc: "PT Zunrock Jaya Berkah, Bandung · April – Desember 2025. Pencatatan pesanan, faktur, rekap penjualan, dan 4 pesanan event (7.000 unit).", tags: ["Administrasi", "Faktur"],
      points: ["Mencatat pesanan, membuat faktur, dan merekap penjualan harian serta bulanan", "Berkoordinasi dengan tim penjualan dan gudang untuk pengiriman barang", "Pesanan event: HUT PGRI Sidrap 2025, Porprov Manado Juara 2025, Kemenperin Porya Festival 2025, Atta Halilintar edisi 17 Agustus 2025 — total 7.000 unit"] },
    { title: "Social Media Specialist (Freelance)", img: "assets/w-sosmed.jpg", pos: "50% 62%", emoji: "📱", g: ["#ec4899", "#f59e0b"], desc: "Zaurost Fashion · Januari – Maret 2025. Membuat video promosi produk fashion yang meraih 2,3 juta tayangan.", tags: ["Media Sosial", "Video", "Konten"], demo: "https://vt.tiktok.com/ZSsbX3h6P/", linkLabel: "Lihat Video",
      points: ["Membuat video promosi produk fashion yang meraih 2,3 juta tayangan", "Mengelola akun media sosial, menyusun jadwal konten, dan mengunggah materi promosi", "Menjawab komentar dan pesan dari calon pembeli"] },
    { title: "Warung Sembako & Agen BRILink", img: "assets/g-brilink.jpg", pos: "45% 72%", emoji: "🏪", g: ["#10b981", "#0ea5e9"], desc: "Pengelola usaha keluarga, Tasikmalaya · 2021 – 2024. Operasional warung dan layanan transaksi BRILink.", tags: ["Ritel", "Keuangan", "Pelayanan"],
      points: ["Mengelola stok, berbelanja ke pemasok, dan mencatat penjualan harian", "Melayani pelanggan untuk tarik tunai, setor tunai, transfer, dan pembayaran tagihan", "Mengelola kas harian dan mencocokkan saldo dengan catatan transaksi"] },
  ],

  events: [
    { title: "PORSENIJAR Sidrap PGRI Sulsel 2026", img: "assets/ev-porsenijar.jpg", pos: "50% 26%", emoji: "🏆", g: ["#2563eb", "#7c3aed"], desc: "25.000 topi, jersey, setelan training, dan sepatu.", tags: ["2026", "25.000 unit", "Supervisor"] },
    { title: "BTN Fatmawati Fun Run 2026", img: "assets/ev-fatmawati.jpg", pos: "50% 14%", emoji: "🏃", g: ["#0ea5e9", "#22d3ee"], desc: "1.000 paket race pack berisi jersey, medali, nomor dada (BIB), dan tas serut.", tags: ["2026", "1.000 paket", "Supervisor"] },
    { title: "Moluccas Fin Run 2026", img: "assets/ev-moluccas.jpg", pos: "50% 58%", emoji: "🏅", g: ["#10b981", "#06b6d4"], desc: "1.000 paket race pack berisi jersey, medali, nomor dada (BIB), dan tas serut.", tags: ["2026", "1.000 paket", "Supervisor"] },
    { title: "Aslah Fit Run 2026", img: "assets/g-aslah.jpg", pos: "40% 35%", emoji: "👟", g: ["#f59e0b", "#ef4444"], desc: "500 paket race pack berisi jersey, medali, nomor dada (BIB), dan tas serut.", tags: ["2026", "500 paket", "Supervisor"] },
    { title: "HUT PGRI Sidrap 2025", img: "assets/ev-hut-pgri.jpg", pos: "50% 45%", emoji: "👕", g: ["#6366f1", "#ec4899"], desc: "4.500 jersey.", tags: ["2025", "4.500 unit", "Staf Admin"] },
    { title: "Porprov Manado Juara 2025", img: "assets/ev-porprov.jpg", pos: "50% 40%", emoji: "🥇", g: ["#ef4444", "#f97316"], desc: "1.400 setelan training.", tags: ["2025", "1.400 unit", "Staf Admin"] },
    { title: "Kemenperin Porya Festival 2025", img: "assets/ev-kemenperin.jpg", pos: "50% 38%", emoji: "🎽", g: ["#14b8a6", "#3b82f6"], desc: "1.000 medali dan jersey.", tags: ["2025", "1.000 unit", "Staf Admin"] },
    { title: "Atta Halilintar edisi 17 Agustus 2025", img: "assets/ev-atta.jpg", pos: "50% 50%", emoji: "🇮🇩", g: ["#dc2626", "#f43f5e"], desc: "100 jersey custom.", tags: ["2025", "100 unit", "Staf Admin"] },
  ],

  skills: [
    { title: "Administrasi", img: "assets/sk-admin.jpg", pos: "50% 46%", emoji: "📈", g: ["#2563eb", "#22d3ee"], desc: "Administrasi dan pelaporan penjualan, pengelolaan kas dan transaksi keuangan, serta pelayanan pelanggan.", tags: ["Penjualan", "Keuangan", "Pelayanan"] },
    { title: "Kepemimpinan", img: "", emoji: "👥", g: ["#6366f1", "#2563eb"], desc: "Memimpin dan mengoordinasikan tim admin penjualan.", tags: ["Tim 4 orang"] },
    { title: "Konten & Teknologi", img: "assets/sk-konten.jpg", pos: "50% 36%", emoji: "🎬", g: ["#ec4899", "#a855f7"], desc: "Pengelolaan media sosial dan pembuatan konten. Pemanfaatan AI untuk membuat aplikasi dan situs web, menyusun konten, dan mengolah data.", tags: ["Media Sosial", "AI"] },
    { title: "Perangkat Lunak", img: "assets/sk-software.jpg", pos: "50% 62%", emoji: "💻", g: ["#10b981", "#84cc16"], desc: "Microsoft Excel, Microsoft Word, Google Sheets, Canva, CapCut, dan CorelDRAW.", tags: ["Excel", "Word", "Google Sheets", "Canva", "CapCut", "CorelDRAW"] },
    { title: "Bahasa", img: "assets/sk-bahasa.jpg", pos: "50% 42%", emoji: "🗣️", g: ["#0ea5e9", "#6366f1"], desc: "Bahasa Indonesia dan Sunda.", tags: ["Indonesia", "Sunda"] },
  ],

  achievements: [
    { title: "Promosi menjadi Supervisor dalam 9 Bulan", img: "assets/ach-spv.jpg", pos: "50% 50%", emoji: "🚀", g: ["#f59e0b", "#eab308"], desc: "Dipromosikan dari Staf menjadi Supervisor Admin Penjualan di PT Zunrock Jaya Berkah dalam 9 bulan.", tags: ["PT Zunrock Jaya Berkah"] },
    { title: "8 Pesanan Event · 34.500 Unit", img: "assets/g-packing.jpg", pos: "60% 30%", emoji: "📦", g: ["#2563eb", "#06b6d4"], desc: "Menangani 8 pesanan event olahraga dengan total 34.500 unit, termasuk satu pesanan sebesar 25.000 unit.", tags: ["2025 – 2026"] },
    { title: "Video Promosi 2,3 Juta Tayangan", img: "assets/ach-video.jpg", pos: "50% 68%", emoji: "🎥", g: ["#ec4899", "#f43f5e"], desc: "Membuat video promosi produk fashion untuk Zaurost Fashion yang meraih 2,3 juta tayangan.", tags: ["Zaurost Fashion", "2025"], demo: "https://vt.tiktok.com/ZSsbX3h6P/", linkLabel: "Lihat Video" },
  ],

  // Galeri "Di Balik Layar"
  gallery: [
    { img: "assets/g-gudang.jpg", pos: "50% 62%", caption: "Menyiapkan pesanan di gudang" },
    { img: "assets/g-booth.jpg", pos: "50% 12%", caption: "Di booth event dengan jersey Zunrockz" },
    { img: "assets/g-aslah.jpg", pos: "40% 35%", caption: "Jersey Aslah Fit Run 2026" },
    { img: "assets/g-packing.jpg", pos: "60% 30%", caption: "Pesanan jersey siap dikirim" },
    { img: "assets/g-brilink.jpg", pos: "45% 72%", caption: "Melayani di Agen BRILink, Tasikmalaya" },
    { img: "assets/g-tumpukan.jpg", caption: "Jersey pesanan siap dihitung dan dicek" },
    { img: "assets/g-kantor.jpg", caption: "Di kantor admin penjualan" },
    { img: "assets/g-serah.jpg", caption: "Serah terima jersey pesanan" },
    { img: "assets/g-kunjungan.jpg", caption: "Kunjungan kerja" },
    { img: "assets/g-produksi.jpg", caption: "Pesanan jersey di area produksi" },
    { img: "assets/g-ukuran.jpg", caption: "Paket pesanan disortir per ukuran" },
    { img: "assets/g-zunrockz.jpg", caption: "Jersey Zunrockz Apparel" },
    { img: "assets/g-muat.jpg", caption: "Memuat pesanan ke mobil pengiriman" },
    { img: "assets/g-aslah-jersey.jpg", caption: "Contoh jersey Aslah Fit Run 2026" },
    { img: "assets/g-cetak.jpg", caption: "Proses cetak jersey" },
    { img: "assets/g-koli.jpg", caption: "Pesanan dikemas per koli" },
    { img: "assets/g-fatmawati.jpg", caption: "Jersey Fatmawati Fun Run 2026" },
  ],

  socials: [
    { name: "WhatsApp", handle: "0813-1344-2026", url: "https://wa.me/6281313442026", color: "#25d366", icon: "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2.1-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm8.4-18.2A11.8 11.8 0 0 0 1.8 17.8L.1 24l6.3-1.7A11.8 11.8 0 0 0 24 12a11.7 11.7 0 0 0-3.6-8.4z" },
    { name: "Email", handle: "thtemi666@gmail.com", url: "mailto:thtemi666@gmail.com", color: "#ea4335", icon: "M2 6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v.4l-10 6.3L2 6.4zm0 2.8V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8.8l-10 6.3z" },
    { name: "Lokasi", handle: "Tasikmalaya, Jawa Barat", url: "https://www.google.com/maps/search/Tasikmalaya,+Jawa+Barat", color: "#e11d2a", icon: "M12 2a7 7 0 0 0-7 7c0 5.3 7 13 7 13s7-7.7 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" },
  ],
};

/* ===================================================================== */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const initials = (s) => s.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Topographic background (dibuat sekali di canvas) ---------- */
function makeTopo(lineColor) {
  const size = 900, step = 6, n = size / step;
  const rand = (() => { let s = 7; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();
  const layer = (L) => { const g = []; for (let i = 0; i < L * L; i++) g.push(rand()); return { L, g }; };
  const layers = [layer(5), layer(9), layer(17)];
  const smooth = (t) => t * t * (3 - 2 * t);
  const sample = ({ L, g }, x, y) => {
    const fx = x * L, fy = y * L, x0 = Math.floor(fx), y0 = Math.floor(fy), tx = smooth(fx - x0), ty = smooth(fy - y0);
    const v = (i, j) => g[((j % L) + L) % L * L + ((i % L) + L) % L];
    const a = v(x0, y0) + (v(x0 + 1, y0) - v(x0, y0)) * tx;
    const b = v(x0, y0 + 1) + (v(x0 + 1, y0 + 1) - v(x0, y0 + 1)) * tx;
    return a + (b - a) * ty;
  };
  const field = [];
  for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) {
    const x = i / n, y = j / n;
    field.push(sample(layers[0], x, y) * .6 + sample(layers[1], x, y) * .3 + sample(layers[2], x, y) * .1);
  }
  const c = document.createElement("canvas"); c.width = c.height = size;
  const ctx = c.getContext("2d"); ctx.strokeStyle = lineColor; ctx.lineWidth = 1.3; ctx.beginPath();
  const F = (i, j) => field[j * (n + 1) + i];
  for (let t = 0.2; t < 0.85; t += 0.035) {
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const a = F(i, j), b = F(i + 1, j), cc = F(i + 1, j + 1), d = F(i, j + 1);
      const idx = (a > t) * 8 + (b > t) * 4 + (cc > t) * 2 + (d > t);
      if (idx === 0 || idx === 15) continue;
      const x = i * step, y = j * step, lerp = (p, q) => (t - p) / (q - p);
      const T = [x + step * lerp(a, b), y], R = [x + step, y + step * lerp(b, cc)];
      const B = [x + step * lerp(d, cc), y + step], Lf = [x, y + step * lerp(a, d)];
      const segs = { 1: [Lf, B], 2: [B, R], 3: [Lf, R], 4: [T, R], 5: [Lf, T, B, R], 6: [T, B], 7: [Lf, T], 8: [Lf, T], 9: [T, B], 10: [T, R, Lf, B], 11: [T, R], 12: [Lf, R], 13: [B, R], 14: [Lf, B] }[idx];
      for (let k = 0; k < segs.length; k += 2) { ctx.moveTo(...segs[k]); ctx.lineTo(...segs[k + 1]); }
    }
  }
  ctx.stroke();
  return `url(${c.toDataURL("image/png")})`;
}
try {
  document.documentElement.style.setProperty("--topo-dark", makeTopo("rgba(255,255,255,0.07)"));
  document.documentElement.style.setProperty("--topo-light", makeTopo("rgba(0,0,0,0.11)"));
} catch (e) { /* tanpa pola jika canvas gagal */ }

/* ---------- Timeline ---------- */
function renderTimeline(el, items) {
  el.innerHTML = items.map((it, i) => `
    <li class="tl${i === 0 ? " active" : ""}">
      <span class="tl-num">${i + 1}</span>
      <div>
        <div class="tl-top">
          <span class="tl-logo">${it.logo ? `<img src="${esc(it.logo)}" alt="">` : esc(initials(it.org))}</span>
          <span class="tl-org">${esc(it.org)}</span>
          ${it.date ? `<span class="chip">${esc(it.date)}</span>` : ""}
        </div>
        <h4 class="tl-role">${esc(it.role)}</h4>
        <div class="tl-meta"><span>${esc(it.sub)}</span>•<span class="tag-box">${esc(it.tag)}</span></div>
      </div>
    </li>`).join("");
}
renderTimeline($("#educationList"), DATA.education);
renderTimeline($("#experienceList"), DATA.experience);

function updateTimelines() {
  const mid = window.innerHeight * 0.5;
  $$(".timeline").forEach((list) => {
    const items = $$(".tl", list);
    let best = items[0], bestD = Infinity;
    items.forEach((li) => {
      const r = li.getBoundingClientRect(), d = Math.abs(r.top + 30 - mid);
      if (r.top < mid + 40 && d < bestD) { bestD = d; best = li; }
    });
    items.forEach((li) => li.classList.toggle("active", li === best));
  });
}

/* ---------- Folder ---------- */
$("#folders").innerHTML = DATA.tabs.map(({ key, label }) => {
  const list = DATA[key];
  const papers = [0, 1, 2].map((k) => { const it = list[k % list.length] || { g: ["#555", "#333"] };
    return `<span class="paper" style="background:${it.img ? `url('${esc(it.img)}') center/cover` : `linear-gradient(135deg,${it.g[0]},${it.g[1]})`}"></span>`; }).join("");
  return `<div class="folder reveal" data-open="${key}" tabindex="0" role="button" aria-label="Buka ${label}">
    <span class="folder-back"></span>${papers}
    <div class="folder-front"><div><div class="folder-count">${list.length}</div><div class="folder-label">${label}</div></div><span class="folder-dots">ooo</span></div>
  </div>`;
}).join("");
$$(".folder").forEach((f) => {
  const go = () => { setTab(f.dataset.open); $("#portfolio").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }); };
  f.addEventListener("click", go);
  f.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
});

/* ---------- Portofolio tabs + carousel ---------- */
const track = $("#track");
$("#tabs").innerHTML = DATA.tabs.map((t) => `<button class="tab" data-tab="${t.key}" role="tab"><svg viewBox="0 0 24 24">${t.icon}</svg>${esc(t.label)}</button>`).join("");
let currentTab = DATA.tabs[0].key;
const ext = '<svg viewBox="0 0 24 24"><path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>';
const arrow = '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const thumb = (it) => it.img ? `<img src="${esc(it.img)}" alt="${esc(it.title)}" loading="lazy" style="object-position:${esc(it.pos || "50% 30%")}">` : esc(it.emoji || "✨");

function setTab(tab) {
  currentTab = tab;
  $$(".tab").forEach((b) => { b.classList.toggle("active", b.dataset.tab === tab); b.setAttribute("aria-selected", b.dataset.tab === tab); });
  const list = DATA[tab];
  track.innerHTML = list.length ? list.map((it, i) => `
    <article class="pcard" style="--g1:${it.g[0]};--g2:${it.g[1]};animation-delay:${i * 80}ms">
      <div class="pcard-img">${thumb(it)}</div>
      <h3>${esc(it.title)}</h3>
      <p>${esc(it.desc)}</p>
      <div class="pcard-actions">
        <button class="btn btn-blue" data-detail="${i}">Details ${arrow}</button>
        ${it.demo ? `<a class="btn btn-soft" href="${esc(it.demo)}" target="_blank" rel="noopener">${esc(it.linkLabel || "Lihat")} ${ext}</a>` : ""}
      </div>
    </article>`).join("") : `<p class="empty">Belum ada data.</p>`;
  track.scrollLeft = 0;
}
$$(".tab").forEach((b) => b.addEventListener("click", () => setTab(b.dataset.tab)));
setTab(currentTab);

const scrollByCard = (dir) => { const card = $(".pcard", track); track.scrollBy({ left: dir * ((card?.offsetWidth || 400) + 32) }); };
$("#prevBtn").addEventListener("click", () => scrollByCard(-1));
$("#nextBtn").addEventListener("click", () => scrollByCard(1));

/* ---------- Modal detail ---------- */
const modal = $("#modal");
track.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-detail]"); if (!btn) return;
  const it = DATA[currentTab][+btn.dataset.detail];
  const img = $("#modalImg"); img.style.setProperty("--g1", it.g[0]); img.style.setProperty("--g2", it.g[1]); img.innerHTML = thumb(it);
  $("#modalTitle").textContent = it.title;
  $("#modalDesc").textContent = it.desc;
  $("#modalPoints").innerHTML = (it.points || []).map((p) => `<li>${esc(p)}</li>`).join("");
  $("#modalTags").innerHTML = (it.tags || []).map((t) => `<span>${esc(t)}</span>`).join("");
  $("#modalActions").innerHTML =
    (it.demo ? `<a class="btn btn-blue" href="${esc(it.demo)}" target="_blank" rel="noopener">${esc(it.linkLabel || "Lihat")} ${ext}</a>` : "") +
    (it.code ? `<a class="btn btn-soft" href="${esc(it.code)}" target="_blank" rel="noopener">Source Code ${ext}</a>` : "");
  modal.classList.add("open"); modal.setAttribute("aria-hidden", "false"); $("#modalClose").focus();
});
const closeModal = () => { modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); };
$("#modalClose").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

/* ---------- Galeri (hanya tampilan) ---------- */
$("#gallery").innerHTML = DATA.gallery.map((g) => `
  <figure class="g-item reveal">
    <img src="${esc(g.img)}" alt="${esc(g.caption)}" loading="lazy" draggable="false" style="object-position:${esc(g.pos || "50% 35%")}" />
    <figcaption>${esc(g.caption)}</figcaption>
  </figure>`).join("");

/* ---------- Sosial media ---------- */
$("#socials").innerHTML = DATA.socials.map((s) => `
  <li><a href="${esc(s.url)}" target="_blank" rel="noopener">
    <span class="s-icon" style="background:${s.color}"><svg viewBox="0 0 24 24"><path d="${s.icon}"/></svg></span>
    <span class="s-text"><b>${esc(s.name)}</b><small>${esc(s.handle)}</small></span>
    <span class="s-ext">${ext}</span>
  </a></li>`).join("");

/* ---------- Form kontak (membuka aplikasi email) ---------- */
$("#contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = e.target;
  const subject = encodeURIComponent("Pesan dari " + f.name.value);
  const body = encodeURIComponent(f.message.value + "\n\nDari: " + f.name.value + " <" + f.email.value + ">");
  window.location.href = `mailto:${DATA.email}?subject=${subject}&body=${body}`;
});

/* ---------- Komentar (tersimpan di browser pengunjung) ---------- */
const STORE = "temi-portfolio-comments";
const loadComments = () => { try { return JSON.parse(localStorage.getItem(STORE)) || []; } catch { return []; } };
const saveComments = (c) => { try { localStorage.setItem(STORE, JSON.stringify(c)); } catch { /* storage penuh/diblokir */ } };
let comments = loadComments();

function renderComments() {
  $("#commentCount").textContent = `(${comments.length})`;
  $("#commentList").innerHTML = comments.length ? comments.map((c) => `
    <li class="comment">
      <span class="avatar">${c.photo ? `<img src="${c.photo}" alt="">` : esc(initials(c.name))}</span>
      <div class="c-body"><div class="c-head"><b>${esc(c.name)}</b><small>${new Date(c.time).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}</small></div><p>${esc(c.text)}</p></div>
    </li>`).join("")
    : `<li class="no-comment"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="10" r="3"/><path d="M6.2 18.4a7 7 0 0 1 11.6 0"/></svg>No comments yet. Start the conversation!</li>`;
}
renderComments();

let photoData = "";
$("#photoInput").addEventListener("change", (e) => {
  const file = e.target.files[0]; photoData = "";
  if (!file) { $("#fileName").textContent = "Choose Profile Photo"; return; }
  if (file.size > 5 * 1024 * 1024) { alert("Ukuran file maksimal 5MB"); e.target.value = ""; $("#fileName").textContent = "Choose Profile Photo"; return; }
  $("#fileName").textContent = file.name;
  const img = new Image();
  img.onload = () => { // perkecil ke 96px agar hemat penyimpanan
    const c = document.createElement("canvas"); c.width = c.height = 96;
    const s = Math.min(img.width, img.height);
    c.getContext("2d").drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, 96, 96);
    photoData = c.toDataURL("image/jpeg", 0.8); URL.revokeObjectURL(img.src);
  };
  img.src = URL.createObjectURL(file);
});
$("#commentForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = e.target;
  comments.unshift({ name: f.name.value.trim(), text: f.text.value.trim(), photo: photoData, time: Date.now() });
  saveComments(comments); renderComments();
  f.reset(); photoData = ""; $("#fileName").textContent = "Choose Profile Photo";
});

/* ---------- Navbar: pill aktif + maskot ---------- */
const nav = $("#nav"), pill = $("#navPill"), mascot = $("#mascot");
const navLinks = $$(".nav a");
let activeId = "";
function moveNav(id) {
  if (id === activeId) return; activeId = id;
  const link = navLinks.find((a) => a.dataset.target === id) || navLinks[0];
  navLinks.forEach((a) => a.classList.toggle("active", a === link));
  pill.style.left = link.offsetLeft + "px"; pill.style.width = link.offsetWidth + "px";
  mascot.style.left = link.offsetLeft + link.offsetWidth / 2 - 20 + "px";
  mascot.classList.remove("moving"); void mascot.offsetWidth; mascot.classList.add("moving");
}
window.addEventListener("resize", () => { const id = activeId; activeId = ""; moveNav(id || "home"); });

// mata maskot mengikuti kursor + berkedip
document.addEventListener("mousemove", (e) => {
  const r = mascot.getBoundingClientRect();
  const dx = e.clientX - (r.left + 20), dy = e.clientY - (r.top + 20), d = Math.hypot(dx, dy) || 1;
  $$(".eye i", mascot).forEach((p) => (p.style.transform = `translate(${(dx / d) * 2}px, ${(dy / d) * 2.5}px)`));
});
setInterval(() => { mascot.classList.add("blink"); setTimeout(() => mascot.classList.remove("blink"), 140); }, 3800);

/* ---------- Efek scroll ---------- */
const bigtext = $("#bigtext"), bigWord = $("#bigWord"), heroBg = $("#heroBg");
const sections = $$("[data-section]");
const lerp = (a, b, t) => a + (b - a) * t;

function onScroll() {
  const y = window.scrollY, vh = window.innerHeight;

  // section aktif untuk navbar
  let current = "home";
  sections.forEach((s) => { if (s.getBoundingClientRect().top <= vh * 0.35) current = s.dataset.section; });
  moveNav(current);

  // parallax hero
  if (!reduceMotion && y < vh) heroBg.style.transform = `translateY(${y * 0.35}px) scale(${1 + y / vh * 0.08})`;

  // teks besar PORTOFOLIO: membesar, miring, lalu latar berubah terang
  const r = bigtext.getBoundingClientRect();
  const p = Math.min(1, Math.max(0, -r.top / (r.height - vh)));
  const scale = reduceMotion ? 1 : lerp(1, 3.2, Math.pow(p, 1.6));
  const rot = reduceMotion ? 0 : lerp(0, -6, Math.min(1, p * 2));
  bigWord.style.transform = `scale(${scale}) rotate(${rot}deg)`;
  const lightT = Math.min(1, Math.max(0, (p - 0.55) / 0.35));
  const c = Math.round(lerp(5, 247, lightT));
  bigtext.style.backgroundColor = `rgb(${c},${c},${Math.round(lerp(16, 248, lightT))})`;
  bigtext.style.backgroundImage = lightT > 0.5 ? "var(--topo-light)" : "var(--topo-dark)";
  bigWord.style.opacity = 1 - lightT;

  // tema navbar terang di bagian berlatar terang
  const navY = 70;
  const under = sections.find((s) => { const b = s.getBoundingClientRect(); return b.top <= navY && b.bottom > navY; });
  const isLight = under && (under.classList.contains("light") || (under === bigtext && lightT > 0.5));
  document.body.classList.toggle("nav-light", !!isLight);

  updateTimelines();
}
let ticking = false;
window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { onScroll(); ticking = false; }); } }, { passive: true });

/* ---------- Reveal saat scroll ---------- */
const io = new IntersectionObserver((entries) => entries.forEach((en) => {
  if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
}), { threshold: 0.12 });
$$(".reveal").forEach((el) => io.observe(el));

if (DATA.cv) $("#cvBtn").href = DATA.cv; else $("#cvBtn").remove();
$("#year").textContent = new Date().getFullYear();
document.fonts?.ready.then(() => { activeId = ""; onScroll(); });
onScroll();
