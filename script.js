const WHATSAPP_NUMBER = "62881023945781";
const root = document.documentElement;
const themeBtn = document.getElementById("themeToggle");

const setTheme = t => {
  root.dataset.theme = t;
  themeBtn.innerHTML = t === "dark" ? '<i class="bi bi-sun"></i>' : '<i class="bi bi-moon-stars"></i>';
  localStorage.setItem("theme", t);
};
setTheme(localStorage.getItem("theme") || "light");
themeBtn.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark"));

// Close mobile menu after clicking a link
document.querySelectorAll("#navMenu .nav-link").forEach(l => l.addEventListener("click", () => {
  const m = document.getElementById("navMenu");
  if (m.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(m).hide();
}));

// Active nav indicator
const links = [...document.querySelectorAll("#navMenu .nav-link")];
const sections = links.map(l => document.querySelector(l.getAttribute("href")));
const onScroll = () => {
  let cur = sections[0];
  sections.forEach(s => { if (s.getBoundingClientRect().top <= 120) cur = s; });
  links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + cur.id));
};
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Hero typing animation
const words = ["Computer & Network Engineering student", "lifelong learner", "crochet lover", "fantasy & romance reader"];
const typed = document.getElementById("typed");
let wi = 0, ci = 0, del = false;
(function type() {
  const w = words[wi];
  typed.textContent = w.slice(0, ci);
  if (!del && ci < w.length) ci++;
  else if (del && ci > 0) ci--;
  else {
    del = !del;
    if (!del) wi = (wi + 1) % words.length;
  }
  setTimeout(type, !del && ci === w.length ? 1600 : del ? 40 : 80);
})();

// Scroll reveal
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) {
    e.target.classList.add("show");
    io.unobserve(e.target);
  }
}), { threshold: 0.15 });
const observeReveal = () => document.querySelectorAll(".reveal:not(.show)").forEach(el => io.observe(el));

// Floating hearts & sparkles
const floaties = document.querySelector(".floaties");
const symbols = ["♡", "✦", "✿", "♥", "✧"];
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  setInterval(() => {
    const s = document.createElement("span");
    s.className = "floaty";
    s.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    s.style.left = Math.random() * 100 + "vw";
    s.style.fontSize = 12 + Math.random() * 18 + "px";
    s.style.animationDuration = 8 + Math.random() * 8 + "s";
    floaties.appendChild(s);
    setTimeout(() => s.remove(), 16000);
  }, 1200);
}

// Heart burst effect
function heartBurst(x, y, n = 12) {
  for (let i = 0; i < n; i++) {
    const h = document.createElement("span");
    h.className = "burst";
    h.textContent = i % 3 ? "♥" : "✦";
    const a = (Math.PI * 2 * i) / n;
    const d = 60 + Math.random() * 50;
    h.style.left = x + "px";
    h.style.top = y + "px";
    h.style.setProperty("--x", Math.cos(a) * d + "px");
    h.style.setProperty("--y", Math.sin(a) * d + "px");
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 900);
  }
}
document.querySelectorAll(".btn-pink, .hobby").forEach(el => el.addEventListener("click", e => heartBurst(e.clientX, e.clientY, 8)));

// Hero photo / doll poke interaction
const doll = document.getElementById("doll");
const say = document.getElementById("dollSay");
const lines = ["Hi there! ♡", "Hehe, that tickles!", "Made with love stitch by stitch 🧶", "Have a lovely day ✿", "You're doing great! ✦"];
let li = 0;
doll.addEventListener("click", e => {
  doll.classList.remove("wiggle");
  void doll.offsetWidth;
  doll.classList.add("wiggle");
  say.textContent = lines[li++ % lines.length];
  heartBurst(e.clientX, e.clientY, 16);
});

// Crochet gallery + lightbox
const crochet = [
  { src: "images/crochet/ayambawabunga.jpg", name: "Chicken with Flowers", desc: "cute little chicken holding blooms 🐥" },
  { src: "images/crochet/bajuboneka.jpg", name: "Doll Outfit", desc: "tiny cozy outfit for dolls 👗" },
  { src: "images/crochet/bebek-dower.jpg", name: "Silly Duck", desc: "plump lips & goofy vibes 🦆" },
  { src: "images/crochet/beruang.jpg", name: "Little Bear", desc: "soft & huggable mini bear 🧸" },
  { src: "images/crochet/bintang.jpg", name: "Star Plushie", desc: "a little star to brighten your day ⭐" },
  { src: "images/crochet/bouquetblanket.jpg", name: "Bouquet Blanket", desc: "flowers that unfold into a blanket 💐" },
  { src: "images/crochet/cupcake-princess.jpg", name: "Cupcake Princess", desc: "sweet princess dressed as a cupcake 🧁" },
  { src: "images/crochet/cupccake-princess2.jpg", name: "Cupcake Princess II", desc: "another sweet cupcake royal look ✨" },
  { src: "images/crochet/dompetijo.jpg", name: "Green Pouch", desc: "fresh green mini pouch for small things 🍃" },
  { src: "images/crochet/dompetpink.jpg", name: "Pink Pouch", desc: "pretty pink pouch made stitch by stitch 🎀" },
  { src: "images/crochet/jepit.jpg", name: "Hair Clips", desc: "cute handmade clips for daily hairdos ✨" },
  { src: "images/crochet/jumbobouquetkuning.jpg", name: "Jumbo Yellow Bouquet", desc: "sunny & cheerful jumbo flower bunch 🌻" },
  { src: "images/crochet/jumbobouquetpink.jpg", name: "Jumbo Pink Bouquet", desc: "big sweet pink bouquet that never wilts 🌸" },
  { src: "images/crochet/keluarga-patrick.jpg", name: "Patrick Family", desc: "the whole starfish squad together 🌟" },
  { src: "images/crochet/kodok-kejepit.jpg", name: "Frog Clip", desc: "bouncy little frog hair clip 🐸" },
  { src: "images/crochet/koleksibunga.jpg", name: "Flower Collection", desc: "handcrafted flowers arranged with care 🌷" },
  { src: "images/crochet/koleksibunga2.jpg", name: "Flower Collection II", desc: "cozy flower shelf & fairy lights ✨" },
  { src: "images/crochet/lamputumblr.jpg", name: "Tumblr Lamp", desc: "warm glowing string of little blooms 💡" },
  { src: "images/crochet/luffydanzoro.jpg", name: "Luffy & Zoro", desc: "duo anime from one piece 🏴‍☠️" },
  { src: "images/crochet/mawar.jpg", name: "Roses", desc: "everlasting crocheted roses in bloom 🌹" },
  { src: "images/crochet/minion.jpg", name: "Minion", desc: "tiny mischievous yellow buddy 💛" },
  { src: "images/crochet/oreo.jpg", name: "Oreo", desc: "cookies & cream cute creation 🍪" },
  { src: "images/crochet/oreo2.jpg", name: "Oreo II", desc: "sweet little twist on a classic treat 🖤" },
  { src: "images/crochet/pascal.jpg", name: "Pascal", desc: "color-changing little chameleon friend 🦎" },
  { src: "images/crochet/princessmini.jpg", name: "Mini Princess", desc: "pocket-sized fairy tale charm 👑" },
  { src: "images/crochet/sepatubayi.jpg", name: "Baby Shoes", desc: "tiny soft booties made with extra love 🍼" },
  { src: "images/crochet/shrek.jpg", name: "Shrek", desc: "lovable ogre in yarn form 🟢" },
  { src: "images/crochet/spiderman-spidergwen.jpg", name: "Spider-Man & Spider-Gwen", desc: "friendly neighborhood hero duo 🕷️" },
  { src: "images/crochet/tony-tony-chopper.jpg", name: "Tony Tony Chopper", desc: "cute little reindeer doctor from one piece 🏴‍☠️" },
  { src: "images/crochet/topimocca.jpg", name: "Mocca Hat", desc: "warm mocca-toned hat for chilly days 🤎" },
];

const CROCHET_COUNT = crochet.length;
const gallery = document.getElementById("gallery");
crochet.forEach((c, i) => {
  gallery.insertAdjacentHTML(
    "beforeend",
    `<div class="col-6 col-md-4 col-lg-3 reveal"><button class="crochet-item" data-i="${i}" aria-label="Open ${c.name}"><div class="crochet-art"><img src="${c.src}" alt="${c.name}" loading="lazy"></div><div class="cap"><h3>${c.name}</h3><small>${c.desc}</small></div></button></div>`
  );
});

// Organization documentation photos (share the lightbox)
const orgDocs = {
  bem: [
    ["prokerpkkmb2026", "PKKMB 2026"],
    ["prokermakrab2026", "Makrab 2026"],
    ["kunjunganindustrifiki", "FIKI Industrial Visit"],
  ],
  hima: [
    ["prokerldkm2026", "LDKM 2026"],
    ["kaderisasipengurushima", "HIMA Cadre Training"],
    ["prokersertijab2026", "Inauguration 2026"],
    ["prokerhmiftourxitdays", "HMIF Tour x IT Days"],
  ],
};

document.querySelectorAll(".docs").forEach(d => {
  orgDocs[d.dataset.org].forEach(([f, n]) => {
    const i = crochet.length;
    crochet.push({ src: `images/organizations/${f}.jpg`, name: n, desc: "" });
    d.insertAdjacentHTML(
      "beforeend",
      `<button class="doc" data-i="${i}" aria-label="Open ${n}"><img src="images/organizations/${f}.jpg" alt="${n}" loading="lazy"><span>${n}</span></button>`
    );
  });
});

observeReveal();

const lb = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbCap = document.getElementById("lbCap");
let cur = 0, group = [0, CROCHET_COUNT];

const show = i => {
  const [a, b] = group;
  const n = b - a;
  cur = a + (((i - a) % n) + n) % n;
  const c = crochet[cur];
  lbImg.src = c.src;
  lbImg.alt = c.name;
  lbCap.textContent = c.desc ? `${c.name} — ${c.desc}` : c.name;
};

document.addEventListener("click", e => {
  const b = e.target.closest(".crochet-item, .doc");
  if (!b) return;
  group = b.classList.contains("doc") ? [CROCHET_COUNT, crochet.length] : [0, CROCHET_COUNT];
  show(+b.dataset.i);
  lb.hidden = false;
});

lb.querySelector(".lb-close").onclick = () => (lb.hidden = true);
lb.querySelector(".prev").onclick = () => show(cur - 1);
lb.querySelector(".next").onclick = () => show(cur + 1);
lb.addEventListener("click", e => { if (e.target === lb) lb.hidden = true; });
addEventListener("keydown", e => {
  if (lb.hidden) return;
  if (e.key === "Escape") lb.hidden = true;
  if (e.key === "ArrowLeft") show(cur - 1);
  if (e.key === "ArrowRight") show(cur + 1);
});

// WhatsApp contact form
document.getElementById("waForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const msg = document.getElementById("message").value.trim();
  const err = document.getElementById("formError");
  if (!name || !msg || !/^\S+@\S+\.\S+$/.test(email)) {
    err.textContent = "Please fill in your name, a valid email and a message ♡";
    return;
  }
  err.textContent = "";
  const text = `Hi Alifa! ♡\n\nName: ${name}\nEmail: ${email}\n\n${msg}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
});

document.getElementById("year").textContent = new Date().getFullYear();
