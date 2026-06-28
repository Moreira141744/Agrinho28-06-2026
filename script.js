/* =========================================
   AGROVERDE - SCRIPT PROFISSIONAL
   CONCURSO AGRINHO 2026
========================================= */

/* ========= UTIL ========= */
const $ = (el) => document.querySelector(el);
const $$ = (el) => document.querySelectorAll(el);

/* ========= THEME TOGGLE ========= */
function toggleTheme() {
  const html = document.documentElement;
  const current = html.getAttribute("data-theme");
  html.setAttribute("data-theme", current === "dark" ? "light" : "dark");
}

/* ========= FONT SIZE ========= */
let fontSize = 16;

function changeFontSize(delta) {
  fontSize += delta;
  document.body.style.fontSize = fontSize + "px";
}

/* ========= MOBILE MENU ========= */
const menuOpen = $("#menu-open");
const menuClose = $("#menu-close");
const mobileMenu = $("#mobile-menu");

if (menuOpen && mobileMenu) {
  menuOpen.onclick = () => mobileMenu.classList.add("active");
}

if (menuClose) {
  menuClose.onclick = () => mobileMenu.classList.remove("active");
}

/* ========= BACK TO TOP ========= */
const backTop = $("#back-to-top");

window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    backTop.style.display = "block";
  } else {
    backTop.style.display = "none";
  }
});

backTop?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ========= COUNTER ANIMATION ========= */
function animateCounters() {
  const counters = $$("[data-counter]");

  counters.forEach((counter) => {
    const target = +counter.dataset.target;
    const suffix = counter.dataset.suffix || "";
    const decimals = counter.dataset.decimals ? +counter.dataset.decimals : 0;

    let count = 0;
    const step = target / 100;

    const update = () => {
      count += step;

      if (count < target) {
        counter.textContent = count.toFixed(decimals) + suffix;
        requestAnimationFrame(update);
      } else {
        counter.textContent = target.toFixed(decimals) + suffix;
      }
    };

    update();
  });
}

window.addEventListener("load", animateCounters);

/* ========= QUIZ ========= */
const quizData = [
  {
    q: "O que é agricultura de precisão?",
    options: [
      "Uso de tecnologia para otimizar produção",
      "Plantio manual tradicional",
      "Apenas uso de fertilizantes",
      "Agricultura sem máquinas"
    ],
    a: 0
  },
  {
    q: "Qual tecnologia reduz o uso de água?",
    options: [
      "Irrigação por gotejamento",
      "Queimada controlada",
      "Arado manual",
      "Desmatamento"
    ],
    a: 0
  },
  {
    q: "O que são drones agrícolas?",
    options: [
      "Aves de controle biológico",
      "Máquinas aéreas de monitoramento",
      "Tratores antigos",
      "Animais treinados"
    ],
    a: 1
  },
  {
    q: "Qual energia é mais sustentável no agro moderno?",
    options: [
      "Carvão",
      "Gasolina",
      "Solar",
      "Diesel"
    ],
    a: 2
  }
];

let quizIndex = 0;
let quizScore = 0;

const startBtn = $("#quiz-start-btn");
const startScreen = $("#quiz-start");
const questionArea = $("#quiz-question-area");
const questionText = $("#quiz-question");
const optionsBox = $("#quiz-options");
const nextBtn = $("#quiz-next");
const resultBox = $("#quiz-result");

startBtn?.addEventListener("click", startQuiz);

function startQuiz() {
  quizIndex = 0;
  quizScore = 0;

  startScreen.style.display = "none";
  resultBox.style.display = "none";
  questionArea.style.display = "block";

  loadQuestion();
}

function loadQuestion() {
  const q = quizData[quizIndex];

  $("#quiz-q-num").textContent = `Pergunta ${quizIndex + 1} de ${quizData.length}`;
  questionText.textContent = q.q;

  optionsBox.innerHTML = "";

  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.className = "quiz-option";
    btn.textContent = opt;

    btn.onclick = () => checkAnswer(i);

    optionsBox.appendChild(btn);
  });

  nextBtn.style.display = "none";
}

function checkAnswer(selected) {
  const q = quizData[quizIndex];

  if (selected === q.a) quizScore++;

  $$(".quiz-option").forEach((b, i) => {
    b.disabled = true;
    if (i === q.a) b.style.background = "#2ecc71";
    if (i === selected && selected !== q.a) b.style.background = "#e74c3c";
  });

  nextBtn.style.display = "inline-block";
}

nextBtn?.addEventListener("click", () => {
  quizIndex++;

  if (quizIndex < quizData.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  questionArea.style.display = "none";
  resultBox.style.display = "block";

  $("#quiz-score-text").textContent = `${quizScore}/${quizData.length}`;

  let medal = "🥉";
  if (quizScore >= 4) medal = "🥈";
  if (quizScore === quizData.length) medal = "🥇";

  $("#quiz-medal").textContent = medal;
  $("#quiz-score-sub").textContent =
    quizScore === quizData.length
      ? "Perfeito! Você domina o agro sustentável!"
      : "Bom trabalho! Continue aprendendo.";
}

$("#quiz-restart")?.addEventListener("click", startQuiz);

/* ========= SIMULADOR ========= */
const practices = [
  { name: "Plantio Direto", prod: 15, sust: 25, bio: 20 },
  { name: "Agrotóxicos Intensivos", prod: 20, sust: -30, bio: -25 },
  { name: "Irrigação Inteligente", prod: 10, sust: 30, bio: 10 },
  { name: "Desmatamento", prod: 25, sust: -40, bio: -50 },
  { name: "ILPF", prod: 20, sust: 35, bio: 40 }
];

let simState = { prod: 0, sust: 0, bio: 0 };

const simBox = $("#sim-practices");

practices.forEach((p, i) => {
  const btn = document.createElement("button");
  btn.className = "sim-btn";
  btn.textContent = p.name;

  btn.onclick = () => togglePractice(p);

  simBox?.appendChild(btn);
});

function togglePractice(p) {
  simState.prod += p.prod;
  simState.sust += p.sust;
  simState.bio += p.bio;

  updateSim();
}

function updateSim() {
  const clamp = (v) => Math.max(0, Math.min(100, v));

  const prod = clamp(simState.prod);
  const sust = clamp(simState.sust);
  const bio = clamp(simState.bio);

  const total = Math.round((prod + sust + bio) / 3);

  $("#sim-prod-fill").style.width = prod + "%";
  $("#sim-sust-fill").style.width = sust + "%";
  $("#sim-bio-fill").style.width = bio + "%";

  $("#sim-prod-val").textContent = prod + "%";
  $("#sim-sust-val").textContent = sust + "%";
  $("#sim-bio-val").textContent = bio + "%";

  $("#sim-score").textContent = total + "%";
}

/* reset */
$("#sim-reset")?.addEventListener("click", () => {
  simState = { prod: 0, sust: 0, bio: 0 };
  updateSim();
});

/* ========= CALCULADORA ========= */
$("#calc-btn")?.addEventListener("click", () => {
  const trees = +$("#calc-trees").value || 0;
  const area = +$("#calc-area").value || 0;
  const water = +$("#calc-water").value || 0;
  const energy = +$("#calc-energy").value || 0;

  const co2Trees = trees * 22;
  const co2Area = area * 5500;
  const co2Energy = energy * 0.5;

  $("#res-co2-trees").textContent = co2Trees.toFixed(0) + " kg";
  $("#res-co2-area").textContent = co2Area.toFixed(0) + " kg";
  $("#res-water").textContent = water + " m³";
  $("#res-energy").textContent = co2Energy.toFixed(0) + " kg";

  const total = co2Trees + co2Area + co2Energy;

  $("#res-total").textContent = (total / 1000).toFixed(2) + " t CO₂";
});

/* ========= CURIOUS FACTS ========= */
const curiosities = [
  "O Brasil é um dos maiores exportadores de soja do mundo.",
  "A agricultura digital reduz até 30% do uso de insumos.",
  "Drones podem mapear lavouras em minutos.",
  "O plantio direto ajuda a preservar o solo.",
  "Sensores IoT evitam desperdício de água.",
  "O agro brasileiro alimenta mais de 1 bilhão de pessoas indiretamente.",
  "ILPF integra árvores, lavoura e pecuária.",
  "Bioinsumos substituem químicos agressivos.",
  "Satélites monitoram plantações em tempo real.",
  "O agro pode ser carbono neutro até 2050."
];

let curIndex = 0;

function showCuriosity() {
  $("#cur-text").textContent = curiosities[curIndex];
  $("#cur-counter").textContent = `${curIndex + 1} / ${curiosities.length}`;
}

$("#cur-btn")?.addEventListener("click", () => {
  curIndex = (curIndex + 1) % curiosities.length;
  showCuriosity();
});

window.addEventListener("load", showCuriosity);