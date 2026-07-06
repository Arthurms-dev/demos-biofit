const TIPS = [
  { tag: "Treino", title: "O melhor exercício pra glúteo", text: "Hip thrust não é só estética. É o rei da ativação. Mas sem extensão lombar no topo, viu?" },
  { tag: "Mito", title: "Musculação deixa mulher 'grande'", text: "Mulheres têm 15-20x menos testosterona que homens. Você vai ficar forte, definida, não masculinizada." },
  { tag: "Dica", title: "Quantas séries por grupo muscular?", text: "Para hipertrofia: 10-20 séries semanais por músculo. Menos que isso é manutenção, mais é overtraining." },
  { tag: "Saúde", title: "Ciclo menstrual e treino", text: "Fase follicular: treine pesado. Fase lútea: foque em intensidade moderada. Seu corpo muda, o treino também." }
];

const GALLERY = [
  "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=600&fit=crop",
  "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=500&fit=crop",
  "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=400&h=600&fit=crop",
  "https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&h=500&fit=crop"
];

const ACTION_ICONS = {
  like: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
  save: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>'
};

const tipsList = document.getElementById("tipsList");
TIPS.forEach((tip, i) => {
  const card = document.createElement("article");
  card.className = "tip-elegant";
  card.innerHTML = `
    <span class="tip-tag-elegant">${tip.tag}</span>
    <h3>${tip.title}</h3>
    <p>${tip.text}</p>
    <div class="tip-actions-elegant">
      <button class="tip-btn-elegant like" data-id="${i}">${ACTION_ICONS.like}<span>Curtir</span></button>
      <button class="tip-btn-elegant save" data-id="${i}">${ACTION_ICONS.save}<span>Salvar</span></button>
    </div>
  `;
  tipsList.appendChild(card);
});

tipsList.addEventListener("click", (e) => {
  const btn = e.target.closest(".tip-btn-elegant");
  if (!btn) return;
  btn.classList.toggle("active");
});

const gallery = document.getElementById("gallery");
GALLERY.forEach(src => {
  const item = document.createElement("div");
  item.className = "gallery-item";
  item.innerHTML = `<img src="${src}" alt="Treino" loading="lazy">`;
  gallery.appendChild(item);
});

const stickyCta = document.getElementById("stickyCta");
const heroEl = document.querySelector(".hero");
const stickyObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => stickyCta.classList.toggle("show", !e.isIntersecting));
}, { threshold: 0 });
stickyObserver.observe(heroEl);
