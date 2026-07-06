const TIPS = [
  {
    cat: "WOD",
    icon: "dumbbell",
    title: "Aquecimento antes do WOD",
    text: "5min de bike + mobilidade de quadril + ativação de core. Pular isso é lesão batendo na porta."
  },
  {
    cat: "FORÇA",
    icon: "chart",
    title: "Periodização ondulante",
    text: "Alterne dias pesados, leves e médios. Seu sistema nervoso precisa de variação pra evoluir."
  },
  {
    cat: "MOBIL",
    icon: "stretch",
    title: "Ombro no snatch",
    text: "Se você não tem 90° de flexão de ombro, não vai fazer snatch com qualidade. Trabalhe a mobilidade primeiro."
  },
  {
    cat: "RECOV",
    icon: "sleep",
    title: "Sono é performance",
    text: "Atleta que dorme menos de 7h tem 30% menos força. Crossfit é neurologicamente demandante. Descanse."
  },
  {
    cat: "DIETA",
    icon: "meal",
    title: "Carboidrato no momento certo",
    text: "Carbo antes e depois do treino. Reduza à noite. Simples assim. O timing importa mais que contar calorias."
  },
  {
    cat: "TÉCNICA",
    icon: "target",
    title: "Kipping vs Strict",
    text: "Kipping não é trapacear. É usar o corpo inteiro. Mas sem força strict por baixo, kipping é só um show."
  }
];

const GALLERY = [
  {
    src: "https://images.unsplash.com/photo-1532384748853-8f54a8f476e2?w=600&h=400&fit=crop",
    title: "WOD Matinal",
    subtitle: "12min AMRAP",
    tag: "WOD",
    category: "wod",
    featured: true
  },
  {
    src: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=400&h=600&fit=crop",
    title: "Back Squat",
    subtitle: "Periodização 5x5",
    tag: "FORÇA",
    category: "forca"
  },
  {
    src: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=400&h=600&fit=crop",
    title: "Box Jump",
    subtitle: "Explosão de potencia",
    tag: "BOX",
    category: "wod"
  },
  {
    src: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&h=600&fit=crop",
    title: "Power Clean",
    subtitle: "Técnica e timing",
    tag: "OLÍMPICO",
    category: "forca"
  }
];

const ICONS = {
  dumbbell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 6.5v11"/><path d="M17.5 6.5v11"/><path d="M9 12h6"/><rect x="3.5" y="9" width="3" height="6" rx="1"/><rect x="17.5" y="9" width="3" height="6" rx="1"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m7 14 4-4 4 4 5-5"/></svg>',
  stretch: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2"/><path d="M12 7v6"/><path d="M8 13h8"/><path d="M9 19l3-6 3 6"/></svg>',
  sleep: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/></svg>',
  meal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 2v6a3 3 0 0 0 6 0V2"/><path d="M10 8v14"/><path d="M17 2c-1.5 2-1.5 5 0 7 1.5-2 1.5-5 0-7Z"/><path d="M17 9v13"/></svg>',
  target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>'
};

const ACTION_ICONS = {
  like: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
  share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>',
  save: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>'
};

const tipsGrid = document.getElementById("tipsGrid");
const likes = {};

TIPS.forEach((tip, i) => {
  const card = document.createElement("article");
  card.className = "tip-card reveal";
  card.dataset.id = i;
  card.innerHTML = `
    <div class="tip-header">
      <div class="tip-icon">${ICONS[tip.icon] || ICONS.dumbbell}</div>
      <span class="tip-category">${tip.cat}</span>
    </div>
    <h3 class="tip-title">${tip.title}</h3>
    <p class="tip-text">${tip.text}</p>
    <div class="tip-actions">
      <button class="tip-btn like" data-id="${i}" aria-label="Curtir">
        ${ACTION_ICONS.like}
        <span class="like-count">0</span>
      </button>
      <button class="tip-btn share" data-id="${i}" aria-label="Compartilhar">
        ${ACTION_ICONS.share}
        <span>Compartilhar</span>
      </button>
      <button class="tip-btn save" data-id="${i}" aria-label="Salvar">
        ${ACTION_ICONS.save}
        <span>Salvar</span>
      </button>
    </div>
  `;
  tipsGrid.appendChild(card);
});

tipsGrid.addEventListener("click", (e) => {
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
    showToast(btn.classList.contains("active") ? "Salvo com sucesso ✓" : "Removido dos salvos");
  }
  
  if (btn.classList.contains("share")) {
    const tip = TIPS[id];
    const shareText = `${tip.title} - ${tip.text}`;
    if (navigator.share) {
      navigator.share({ title: tip.title, text: shareText }).catch(() => {});
    } else {
      navigator.clipboard.writeText(shareText);
      showToast("Texto copiado!");
    }
  }
});

function showToast(msg) {
  const existing = document.querySelector(".toast-notification");
  if (existing) existing.remove();
  
  const t = document.createElement("div");
  t.className = "toast-notification";
  t.textContent = msg;
  t.style.cssText = `
    position: fixed;
    bottom: 90px;
    left: 50%;
    transform: translateX(-50%);
    background: var(--primary);
    color: var(--bg);
    padding: 12px 20px;
    border-radius: 100px;
    font-weight: 700;
    font-size: 14px;
    z-index: 9999;
    box-shadow: 0 8px 24px rgba(0, 255, 136, 0.4);
    font-family: var(--font-display);
    animation: slideUp 0.3s ease;
  `;
  document.body.appendChild(t);
  setTimeout(() => {
    t.style.opacity = "0";
    t.style.transition = "opacity 0.3s";
  }, 1800);
  setTimeout(() => t.remove(), 2200);
}

const galleryGrid = document.getElementById("galleryGrid");

function renderGallery() {
  galleryGrid.innerHTML = "";
  GALLERY.forEach(item => {
    const el = document.createElement("div");
    el.className = "gallery-item reveal" + (item.featured ? " featured" : "");
    el.innerHTML = `
      <img src="${item.src}" alt="${item.title}" loading="lazy">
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

const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in-view");
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal, section").forEach(el => io.observe(el));

const stickyCta = document.getElementById("stickyCta");
const heroEl = document.querySelector(".hero");
const stickyObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => stickyCta.classList.toggle("show", !e.isIntersecting));
}, { threshold: 0 });
stickyObserver.observe(heroEl);

const style = document.createElement("style");
style.textContent = `
  @keyframes slideUp {
    from { opacity: 0; transform: translateX(-50%) translateY(20px); }
    to { opacity: 1; transform: translateX(-50%) translateY(0); }
  }
`;
document.head.appendChild(style);