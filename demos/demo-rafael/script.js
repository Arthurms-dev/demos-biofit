const TIPS = [
  { tag: "MITO", tagClass: "tag-mito", icon: "warning", title: "Fazer só cardio emagrece", text: "Sem musculação, você perde músculo junto com gordura. Resultado: metabolismo lento e efeito sanfona." },
  { tag: "DICA", tagClass: "tag-dica", icon: "dumbbell", title: "Treine força 3x por semana", text: "Musculação preserva sua massa magra enquanto você perde gordura. É o segredo pra emagrecer de verdade." },
  { tag: "RECEITA", tagClass: "tag-receita", icon: "meal", title: "Café da manhã anti-fome", text: "3 ovos mexidos + 1 fatia de pão integral + 1 fruta. Proteína + fibra = saciedade por horas." },
  { tag: "DICA", tagClass: "tag-dica", icon: "sleep", title: "Durma bem, emagreça mais", text: "Quem dorme mal tem mais fome e acumula mais gordura abdominal. 7-8h por noite faz diferença." }
];

const GALLERY = [
  { image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&h=400&fit=crop", title: "Cardio HIIT", subtitle: "30min queima 400kcal", tag: "CARDIO", category: "cardio", featured: true },
  { image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=600&fit=crop", title: "Refeição fit", subtitle: "500kcal de qualidade", tag: "DIETA", category: "dieta" },
  { image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=600&fit=crop", title: "Esteira", subtitle: "Queima calórica", tag: "CARDIO", category: "cardio" },
  { image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=600&fit=crop", title: "Salada proteica", subtitle: "Almoço leve", tag: "DIETA", category: "dieta" }
];

const ICONS = {
  warning: '<svg viewBox="0 0 24 24" fill="none" stroke="var(--primary)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 2 20h20L12 3Z"/><path d="M12 10v4"/><path d="M12 17h.01"/></svg>',
  dumbbell: '<svg viewBox="0 0 24 24" fill="none" stroke="var(--primary)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 6.5v11"/><path d="M17.5 6.5v11"/><path d="M9 12h6"/><rect x="3.5" y="9" width="3" height="6" rx="1"/><rect x="17.5" y="9" width="3" height="6" rx="1"/></svg>',
  meal: '<svg viewBox="0 0 24 24" fill="none" stroke="var(--secondary)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 2v6a3 3 0 0 0 6 0V2"/><path d="M10 8v14"/><path d="M17 2c-1.5 2-1.5 5 0 7 1.5-2 1.5-5 0-7Z"/><path d="M17 9v13"/></svg>',
  sleep: '<svg viewBox="0 0 24 24" fill="none" stroke="var(--primary)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/></svg>'
};

const ACTION_ICONS = {
  like: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
  share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>',
  save: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>'
};

const scroller = document.getElementById("tipsScroller");
const dotsWrap = document.getElementById("tipsDots");
const likes = {};

TIPS.forEach((tip, i) => {
  const card = document.createElement("article");
  card.className = "tip-card";
  card.dataset.id = i;
  card.innerHTML = `
    <div class="tip-top">
      <div class="tip-icon">${ICONS[tip.icon]}</div>
      <span class="tip-tag ${tip.tagClass}">${tip.tag}</span>
    </div>
    <div class="tip-title">${tip.title}</div>
    <div class="tip-text">${tip.text}</div>
    <div class="tip-actions">
      <button class="tip-btn like" data-id="${i}">${ACTION_ICONS.like}<span class="like-count">0</span></button>
      <button class="tip-btn share" data-id="${i}">${ACTION_ICONS.share}<span>Compartilhar</span></button>
      <button class="tip-btn save" data-id="${i}">${ACTION_ICONS.save}<span>Salvar</span></button>
    </div>
  `;
  scroller.appendChild(card);

  const dot = document.createElement("span");
  dot.className = "dot" + (i === 0 ? " active" : "");
  dotsWrap.appendChild(dot);
});

const dots = dotsWrap.querySelectorAll(".dot");
scroller.addEventListener("scroll", () => {
  const cardWidth = scroller.firstElementChild.getBoundingClientRect().width + 14;
  const index = Math.round(scroller.scrollLeft / cardWidth);
  dots.forEach((d, i) => d.classList.toggle("active", i === index));
}, { passive: true });

scroller.addEventListener("click", (e) => {
  const btn = e.target.closest(".tip-btn");
  if (!btn) return;
  e.stopPropagation();
  const id = btn.dataset.id;
  if (btn.classList.contains("like")) {
    likes[id] = !likes[id];
    btn.classList.toggle("active", likes[id]);
    btn.querySelector(".like-count").textContent = likes[id] ? "1" : "0";
  }
  if (btn.classList.contains("save")) {
    btn.classList.toggle("active");
    showToast(btn.classList.contains("active") ? "Salvo ✓" : "Removido");
  }
  if (btn.classList.contains("share")) {
    const tip = TIPS[id];
    if (navigator.share) navigator.share({ title: tip.title, text: tip.text });
    else { navigator.clipboard.writeText(tip.title); showToast("Copiado!"); }
  }
});

function showToast(msg) {
  const t = document.createElement("div");
  t.textContent = msg;
  t.style.cssText = `position:fixed;bottom:90px;left:50%;transform:translateX(-50%);background:var(--primary);color:#000;padding:10px 20px;border-radius:100px;font-weight:700;font-size:14px;z-index:9999;box-shadow:0 8px 24px rgba(0,0,0,0.3);font-family:inherit;`;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2000);
}

const galleryGrid = document.getElementById("galleryGrid");
function renderGallery(filter = "all") {
  galleryGrid.innerHTML = "";
  const filtered = filter === "all" ? GALLERY : GALLERY.filter(g => g.category === filter);
  filtered.forEach(item => {
    const el = document.createElement("div");
    el.className = "gallery-item" + (item.featured && filter === "all" ? " featured" : "");
    el.innerHTML = `
      <img src="${item.image}" alt="${item.title}" loading="lazy">
      <div class="gallery-overlay">
        <span class="gallery-tag">${item.tag}</span>
        <div class="gallery-title">${item.title}</div>
        <div class="gallery-sub">${item.subtitle}</div>
      </div>
    `;
    galleryGrid.appendChild(el);
  });
}
renderGallery();

document.getElementById("galleryFilters").addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderGallery(btn.dataset.filter);
});

const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("in-view"); });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal, .pulse-divider").forEach(el => io.observe(el));

const stickyCta = document.getElementById("stickyCta");
const heroEl = document.querySelector(".hero");
const stickyObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => stickyCta.classList.toggle("show", !e.isIntersecting));
}, { threshold: 0 });
stickyObserver.observe(heroEl);