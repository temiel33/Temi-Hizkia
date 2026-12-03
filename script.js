/* =====================================================================
   DATA — EDIT BAGIAN INI DENGAN DATA ANDA
   Gambar: taruh file di folder assets/ lalu isi field "img"/"logo"
   (kosongkan "" untuk memakai placeholder otomatis).
   ===================================================================== */
const DATA = {
  email: "email@contoh.com",

  education: [
    { org: "Nama Universitas", logo: "", date: "2025 – Sekarang", role: "Program Studi Anda", sub: "Fakultas Anda", tag: "Undergraduate" },
    { org: "Nama SMA / SMK", logo: "", date: "2022 – 2025", role: "Jurusan Anda", sub: "Senior High School", tag: "SMA" },
  ],

  experience: [
    { org: "Organisasi / Perusahaan", logo: "", date: "2026", role: "Posisi Anda", sub: "Lokasi", tag: "Internship" },
    { org: "Komunitas Kampus", logo: "", date: "2025 – 2026", role: "Core Team Member", sub: "Universitas", tag: "Community" },
    { org: "Kepanitiaan Event", logo: "", date: "2025", role: "Staff Divisi IT", sub: "Kampus", tag: "Committee" },
  ],

  projects: [
    { title: "Website Toko Online", img: "", emoji: "🛒", g: ["#6366f1", "#06b6d4"], desc: "Website e-commerce dengan katalog produk, keranjang belanja, dan proses checkout yang mudah.", tags: ["React", "Tailwind", "Node.js"], demo: "#", code: "#" },
    { title: "Aplikasi Catatan", img: "", emoji: "📝", g: ["#ec4899", "#f59e0b"], desc: "Aplikasi to-do dan catatan harian dengan penyimpanan lokal serta mode gelap.", tags: ["JavaScript", "CSS"], demo: "#", code: "#" },
    { title: "Aplikasi Cuaca", img: "", emoji: "🌦️", g: ["#10b981", "#3b82f6"], desc: "Menampilkan prakiraan cuaca real-time berdasarkan lokasi pengguna menggunakan REST API.", tags: ["JavaScript", "API"], demo: "#", code: "" },
    { title: "Desain UI Aplikasi Mobile", img: "", emoji: "📱", g: ["#8b5cf6", "#ec4899"], desc: "Perancangan UI/UX aplikasi mobile mulai dari riset pengguna, wireframe, hingga prototype.", tags: ["Figma", "UI/UX"], demo: "", code: "" },
  ],

  certificates: [
    { title: "Sertifikat Web Development", img: "", emoji: "📜", g: ["#0ea5e9", "#22d3ee"], desc: "Sertifikat penyelesaian kelas dasar pemrograman web.", tags: ["Dicoding"], demo: "#" },
    { title: "Sertifikat JavaScript", img: "", emoji: "🏅", g: ["#f59e0b", "#ef4444"], desc: "Sertifikat kelas JavaScript untuk pemula.", tags: ["Online Course"], demo: "#" },
    { title: "Sertifikat UI/UX", img: "", emoji: "🎨", g: ["#a855f7", "#6366f1"], desc: "Sertifikat bootcamp desain antarmuka dan pengalaman pengguna.", tags: ["Bootcamp"], demo: "#" },
  ],

  awards: [
    { title: "Juara Lomba Web Design", img: "", emoji: "🏆", g: ["#f59e0b", "#eab308"], desc: "Penghargaan juara pada kompetisi desain website tingkat kota.", tags: ["Kompetisi"], demo: "" },
    { title: "Finalis Hackathon", img: "", emoji: "🚀", g: ["#2563eb", "#7c3aed"], desc: "Masuk babak final hackathon dengan solusi aplikasi untuk UMKM.", tags: ["Hackathon"], demo: "" },
  ],

  socials: [
    { name: "Let's Connect", handle: "on LinkedIn", url: "#", color: "#0a66c2", icon: "M20.4 20.4h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.1zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.4H3.5V9h3.6v11.4z" },
    { name: "Instagram", handle: "@username", url: "#", color: "linear-gradient(45deg,#f9ce34,#ee2a7b,#6228d7)", icon: "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM16.5 2h-9A5.5 5.5 0 0 0 2 7.5v9A5.5 5.5 0 0 0 7.5 22h9a5.5 5.5 0 0 0 5.5-5.5v-9A5.5 5.5 0 0 0 16.5 2zm3.7 14.5a3.7 3.7 0 0 1-3.7 3.7h-9a3.7 3.7 0 0 1-3.7-3.7v-9a3.7 3.7 0 0 1 3.7-3.7h9a3.7 3.7 0 0 1 3.7 3.7z" },
    { name: "GitHub", handle: "@temiel33", url: "https://github.com/temiel33", color: "#111", icon: "M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0C17.3 4.6 18.3 5 18.3 5c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.5 11.5 0 0 0 23.5 12C23.5 5.7 18.3.5 12 .5z" },
    { name: "TikTok", handle: "@username", url: "#", color: "#111", icon: "M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-1.8-2.5V9.7a5.8 5.8 0 1 0 5 5.7V9.1a7.4 7.4 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.3-1.6z" },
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

/* ---------- Bintang di hero ---------- */
const stars = $("#stars");
for (let i = 0; i < 70; i++) {
  const s = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  s.setAttribute("cx", Math.random() * 1440); s.setAttribute("cy", Math.random() * 420);
  s.setAttribute("r", Math.random() * 1.3 + 0.3); s.setAttribute("opacity", Math.random() * 0.7 + 0.2);
  stars.appendChild(s);
}

// siluet pohon pinus: tinggi di tepi, rendah di tengah
function trees(id, baseY, minH, maxH, gap) {
  const g = $(id); let d = "";
  for (let x = -20; x < 1480; x += gap * (0.6 + Math.random() * 0.6)) {
    const edge = Math.pow(Math.abs(x - 720) / 720, 2.2);
    const h = minH + (maxH - minH) * edge * (0.75 + Math.random() * 0.5), w = h * 0.32;
    for (let k = 0; k < 3; k++) {
      const top = baseY - h + k * h * 0.28, bot = baseY - h * 0.25 + k * h * 0.22;
      d += `M${x} ${top}L${x + w * (0.6 + k * 0.25)} ${bot}L${x - w * (0.6 + k * 0.25)} ${bot}Z`;
    }
    d += `M${x - 4} ${baseY}h8v-${h * 0.3}h-8Z`;
  }
  g.innerHTML = `<path d="${d}"/><rect x="0" y="${baseY - 2}" width="1440" height="${900 - baseY + 2}"/>`;
}
trees("#treesBack", 830, 50, 520, 46);
trees("#treesFront", 900, 30, 760, 70);

/* ---------- Timeline ---------- */
function renderTimeline(el, items) {
  el.innerHTML = items.map((it, i) => `
    <li class="tl${i === 0 ? " active" : ""}">
      <span class="tl-num">${i + 1}</span>
      <div>
        <div class="tl-top">
          <span class="tl-logo">${it.logo ? `<img src="${esc(it.logo)}" alt="">` : esc(initials(it.org))}</span>
          <span class="tl-org">${esc(it.org)}</span>
          <span class="chip">${esc(it.date)}</span>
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
const FOLDERS = [["projects", "Projects"], ["certificates", "Certificates"], ["awards", "Awards"]];
$("#folders").innerHTML = FOLDERS.map(([key, label]) => {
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
let currentTab = "projects";
const ext = '<svg viewBox="0 0 24 24"><path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>';
const arrow = '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const thumb = (it) => it.img ? `<img src="${esc(it.img)}" alt="${esc(it.title)}" loading="lazy">` : esc(it.emoji || "✨");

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
        ${it.demo ? `<a class="btn btn-soft" href="${esc(it.demo)}" target="_blank" rel="noopener">${tab === "projects" ? "Live Demo" : "Lihat"} ${ext}</a>` : ""}
      </div>
    </article>`).join("") : `<p class="empty">Belum ada data.</p>`;
  track.scrollLeft = 0;
}
$$(".tab").forEach((b) => b.addEventListener("click", () => setTab(b.dataset.tab)));
setTab("projects");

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
  $("#modalTags").innerHTML = (it.tags || []).map((t) => `<span>${esc(t)}</span>`).join("");
  $("#modalActions").innerHTML =
    (it.demo ? `<a class="btn btn-blue" href="${esc(it.demo)}" target="_blank" rel="noopener">${currentTab === "projects" ? "Live Demo" : "Lihat"} ${ext}</a>` : "") +
    (it.code ? `<a class="btn btn-soft" href="${esc(it.code)}" target="_blank" rel="noopener">Source Code ${ext}</a>` : "");
  modal.classList.add("open"); modal.setAttribute("aria-hidden", "false"); $("#modalClose").focus();
});
const closeModal = () => { modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); };
$("#modalClose").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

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

$("#year").textContent = new Date().getFullYear();
document.fonts?.ready.then(() => { activeId = ""; onScroll(); });
onScroll();
