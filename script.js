// Efek mengetik di hero
const roles = ["Web Developer", "Frontend Developer", "UI Enthusiast", "Problem Solver"];
const typingEl = document.getElementById("typing");
let roleIdx = 0, charIdx = 0, deleting = false;

function type() {
  const current = roles[roleIdx];
  typingEl.textContent = current.slice(0, charIdx);
  if (!deleting && charIdx < current.length) charIdx++;
  else if (deleting && charIdx > 0) charIdx--;
  else {
    deleting = !deleting;
    if (!deleting) roleIdx = (roleIdx + 1) % roles.length;
    return setTimeout(type, deleting ? 1500 : 300);
  }
  setTimeout(type, deleting ? 50 : 100);
}
type();

// Navbar saat scroll + tombol kembali ke atas + link aktif
const navbar = document.getElementById("navbar");
const toTop = document.getElementById("toTop");
const sections = document.querySelectorAll("section[id]");
const links = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  const y = window.scrollY;
  navbar.classList.toggle("scrolled", y > 50);
  toTop.classList.toggle("show", y > 500);

  let currentId = "home";
  sections.forEach((s) => { if (y >= s.offsetTop - 150) currentId = s.id; });
  links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + currentId));
});

// Menu mobile
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", () => {
  menuBtn.classList.toggle("open");
  navLinks.classList.toggle("open");
});
links.forEach((a) => a.addEventListener("click", () => {
  menuBtn.classList.remove("open");
  navLinks.classList.remove("open");
}));

// Animasi muncul saat scroll + hitung angka statistik
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("visible");
    entry.target.querySelectorAll("[data-count]").forEach((el) => {
      const target = +el.dataset.count;
      let n = 0;
      const step = () => { el.textContent = ++n; if (n < target) setTimeout(step, 1200 / target); };
      step();
    });
    observer.unobserve(entry.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Form kontak: buka aplikasi email
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = e.target;
  const subject = encodeURIComponent("Pesan dari " + f.name.value);
  const body = encodeURIComponent(f.message.value + "\n\nDari: " + f.email.value);
  window.location.href = `mailto:email@contoh.com?subject=${subject}&body=${body}`;
});

document.getElementById("year").textContent = new Date().getFullYear();
