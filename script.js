const WHATSAPP_CLINICA = "5511999999999";

// 1. ANIMAÇÃO DE ENTRADA SUAVE (SCROLL REVEAL)
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

// 2. MENU MOBILE
const mobileToggle = document.getElementById("mobile-toggle");
const navMenu = document.getElementById("nav-menu");

mobileToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
  mobileToggle.textContent = navMenu.classList.contains("active") ? "✕" : "☰";
});

document.querySelectorAll(".menu a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    mobileToggle.textContent = "☰";
  });
});

// 3. MODAL DE PRÉ-AGENDAMENTO
const modal = document.getElementById("booking-modal");
const closeModalBtn = document.getElementById("close-modal");
const serviceSelect = document.getElementById("patient-service");
const bookingForm = document.getElementById("booking-form");
const dateInput = document.getElementById("patient-date");

// Define data mínima como hoje
const today = new Date().toISOString().split("T")[0];
dateInput.value = today;
dateInput.min = today;

document.querySelectorAll(".open-modal-btn").forEach(button => {
  button.addEventListener("click", () => {
    const tratamento = button.getAttribute("data-tratamento");
    if (tratamento) {
      for (let option of serviceSelect.options) {
        if (option.value.toLowerCase().includes(tratamento.toLowerCase())) {
          serviceSelect.value = option.value;
          break;
        }
      }
    }
    modal.classList.remove("hidden");
  });
});

closeModalBtn.addEventListener("click", () => modal.classList.add("hidden"));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.add("hidden");
});

bookingForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const nome = document.getElementById("patient-name").value.trim();
  const servico = serviceSelect.value;
  const rawDate = dateInput.value;
  const dataFormatada = rawDate ? rawDate.split("-").reverse().join("/") : "A combinar";
  const periodo = document.getElementById("patient-period").value;
  const obs = document.getElementById("patient-notes").value.trim();

  let mensagem = `Olá! Gostaria de agendar uma consulta na *Clínica OdontoVida* (Dr. Henrique Vasconcelos) 🦷\n\n` +
                 `*Paciente:* ${nome}\n` +
                 `*Interesse:* ${servico}\n` +
                 `*Data preferida:* ${dataFormatada}\n` +
                 `*Turno:* ${periodo}`;

  if (obs) {
    mensagem += `\n*Observações:* ${obs}`;
  }

  const url = `https://wa.me/${WHATSAPP_CLINICA}?text=${encodeURIComponent(mensagem)}`;
  window.open(url, "_blank");
  modal.classList.add("hidden");
});

// 4. TRIAGEM INTERATIVA (AUTOAVALIAÇÃO)
const recomendacoes = {
  clareamento: {
    titulo: "Indicação: Clareamento Dental Combinado",
    descricao: "Ideal para remover pigmentações causadas por café, alimentos e pelo tempo, devolvendo um sorriso mais branco e natural com gel dessensibilizante.",
    tratamento: "Clareamento Dental",
    duracao: "⏱ Consulta: 50 min"
  },
  dor: {
    titulo: "Indicação: Atendimento Prioritário de Urgência",
    descricao: "Dor ou sensibilidade precisa ser avaliada rapidamente para evitar que o problema avance. Temos horários reservados hoje para alívio imediato.",
    tratamento: "Urgência / Dor de Dente",
    duracao: "⏱ Prioridade no mesmo dia"
  },
  implante: {
    titulo: "Indicação: Reabilitação com Implantes Guiados 3D",
    descricao: "A melhor solução fixa e segura para recuperar a estética e a força da mastigação sem cortes extensos.",
    tratamento: "Implantes Dentários",
    duracao: "⏱ Avaliação 3D: 45 min"
  },
  aparelho: {
    titulo: "Indicação: Alinhadores Invisíveis",
    descricao: "Alinhe seus dentes de forma discreta, confortável e removível para comer e higienizar, com previsão digital do resultado.",
    tratamento: "Alinhadores Invisíveis",
    duracao: "⏱ Escaneamento: 40 min"
  },
  lentes: {
    titulo: "Indicação: Lentes de Contato em Porcelana",
    descricao: "Lâminas cerâmicas ultrafinas planejadas digitalmente para harmonizar o formato e a cor do seu sorriso com máxima naturalidade.",
    tratamento: "Lentes de Contato",
    duracao: "⏱ Planejamento Digital: 1h"
  },
  limpeza: {
    titulo: "Indicação: Profilaxia e Check-up Digital",
    descricao: "Recomendado a cada 6 meses para remoção de tártaro com ultrassom indolor e prevenção completa da saúde gengival.",
    tratamento: "Limpeza e Check-up",
    duracao: "⏱ Consulta: 45 min"
  }
};

const quizOptions = document.querySelectorAll(".quiz-option");
const quizResult = document.getElementById("quiz-result");
const resultTitle = document.getElementById("result-title");
const resultDesc = document.getElementById("result-desc");
const resultDuration = document.getElementById("result-duration");
const resultCta = document.getElementById("result-cta");

quizOptions.forEach(option => {
  option.addEventListener("click", () => {
    quizOptions.forEach(btn => btn.classList.remove("active"));
    option.classList.add("active");

    const chave = option.getAttribute("data-result");
    const dados = recomendacoes[chave];

    resultTitle.textContent = dados.titulo;
    resultDesc.textContent = dados.descricao;
    resultDuration.textContent = dados.duracao;
    resultCta.setAttribute("data-tratamento", dados.tratamento);
    quizResult.classList.remove("hidden");
  });
});

// 5. FILTRO DE CATEGORIAS + BUSCA DE TRATAMENTOS
const filterPills = document.querySelectorAll(".filter-pill");
const treatmentCards = document.querySelectorAll("#treatments-grid .card");
const searchInput = document.getElementById("treatment-search");
let activeCat = "todos";

function filterTreatments() {
  const term = searchInput.value.toLowerCase().trim();
  treatmentCards.forEach(card => {
    const matchCat = activeCat === "todos" || card.getAttribute("data-cat") === activeCat;
    const matchText = card.textContent.toLowerCase().includes(term);
    card.style.display = (matchCat && matchText) ? "flex" : "none";
  });
}

filterPills.forEach(pill => {
  pill.addEventListener("click", () => {
    filterPills.forEach(p => p.classList.remove("active"));
    pill.classList.add("active");
    activeCat = pill.getAttribute("data-cat");
    filterTreatments();
  });
});

searchInput.addEventListener("input", filterTreatments);

// 6. COMPARADOR ANTES & DEPOIS (MOUSE + TOQUE NO CELULAR)
const baContainer = document.getElementById("ba-container");
const baBefore = document.getElementById("ba-before");
const baLine = document.getElementById("ba-line");
const baBeforeImg = baBefore.querySelector("img");

function updateBeforeWidth() {
  if (baContainer) {
    baBeforeImg.style.width = `${baContainer.offsetWidth}px`;
  }
}
window.addEventListener("resize", updateBeforeWidth);
updateBeforeWidth();

function moveSlider(clientX) {
  const rect = baContainer.getBoundingClientRect();
  let pos = ((clientX - rect.left) / rect.width) * 100;
  pos = Math.max(5, Math.min(95, pos));
  baBefore.style.width = `${pos}%`;
  baLine.style.left = `${pos}%`;
}

baContainer.addEventListener("mousemove", (e) => moveSlider(e.clientX));
baContainer.addEventListener("touchmove", (e) => {
  if (e.touches.length > 0) moveSlider(e.touches[0].clientX);
}, { passive: true });

// 7. SIMULADOR DE PARCELAMENTO
const simProc = document.getElementById("sim-procedure");
const simParc = document.getElementById("sim-installments");
const simParcLabel = document.getElementById("sim-parc-label");
const simMonthlyVal = document.getElementById("sim-monthly-value");

function updateSimulator() {
  const total = parseFloat(simProc.value);
  const parcelas = parseInt(simParc.value, 10);
  const valorParcela = (total / parcelas).toFixed(2).replace(".", ",");

  simParcLabel.textContent = parcelas === 1 ? "À vista (1x)" : `${parcelas}x sem juros`;
  simMonthlyVal.textContent = `${parcelas}x de R$ ${valorParcela}`;
}

simProc.addEventListener("change", updateSimulator);
simParc.addEventListener("input", updateSimulator);
updateSimulator();

// 8. FAQ ACORDEÃO
document.querySelectorAll(".faq-question").forEach(btn => {
  btn.addEventListener("click", () => {
    const item = btn.parentElement;
    item.classList.toggle("open");
    const icon = btn.querySelector("span");
    icon.textContent = item.classList.contains("open") ? "−" : "+";
  });
});

// 9. COPIAR ENDEREÇO
const copyBtn = document.getElementById("copy-address-btn");
copyBtn.addEventListener("click", () => {
  const addressText = document.getElementById("clinic-address").textContent;
  navigator.clipboard.writeText(addressText);
  copyBtn.textContent = "✔ Copiado!";
  setTimeout(() => {
    copyBtn.textContent = "📋 Copiar Endereço";
  }, 2500);
});