// NÚMERO DO WHATSAPP DA CLÍNICA (Código do país + DDD + Número)
const WHATSAPP_CLINICA = "5511999999999";

// 1. MENU MOBILE (ABRIR E FECHAR NO CELULAR)
const mobileToggle = document.getElementById("mobile-toggle");
const navMenu = document.getElementById("nav-menu");

mobileToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

// Fecha o menu ao clicar em um link
document.querySelectorAll(".menu a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
  });
});

// 2. MODAL DE PRÉ-AGENDAMENTO INTELIGENTE
const modal = document.getElementById("booking-modal");
const closeModalBtn = document.getElementById("close-modal");
const serviceSelect = document.getElementById("patient-service");
const bookingForm = document.getElementById("booking-form");

// Abre o modal já selecionando o tratamento clicado
document.querySelectorAll(".open-modal-btn").forEach(button => {
  button.addEventListener("click", () => {
    const tratamento = button.getAttribute("data-tratamento");
    if (tratamento) {
      // Procura se existe opção exata no select, senão deixa a padrão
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

// Fechar modal
closeModalBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.add("hidden");
  }
});

// Enviar formulário formatado para o WhatsApp
bookingForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const nome = document.getElementById("patient-name").value.trim();
  const servico = serviceSelect.value;
  const periodo = document.getElementById("patient-period").value;

  const mensagem = `Olá! Gostaria de agendar uma consulta.\n\n` +
                   `*Nome:* ${nome}\n` +
                   `*Interesse:* ${servico}\n` +
                   `*Preferência de horário:* ${periodo}`;

  const url = `https://wa.me/${WHATSAPP_CLINICA}?text=${encodeURIComponent(mensagem)}`;
  window.open(url, "_blank");
  modal.classList.add("hidden");
});

// 3. QUIZ INTERATIVO DE AUTOAVALIAÇÃO
const recomendacoes = {
  clareamento: {
    titulo: "Indicação: Clareamento Dental Combinado",
    descricao: "Ideal para remover pigmentações causadas por café, alimentos e pelo tempo, devolvendo um sorriso mais branco e natural sem sensibilidade.",
    tratamento: "Clareamento Dental"
  },
  dor: {
    titulo: "Indicação: Atendimento Prioritário / Avaliação Clínica",
    descricao: "Dor ou sensibilidade precisa ser avaliada rapidamente para evitar que o problema avance. Temos horários reservados para urgências.",
    tratamento: "Urgência / Dor de Dente"
  },
  implante: {
    titulo: "Indicação: Reabilitação com Implantes Dentários",
    descricao: "A melhor solução fixa e segura para recuperar a estética e a força da mastigação de forma definitiva.",
    tratamento: "Implantes Dentários"
  },
  aparelho: {
    titulo: "Indicação: Alinhadores Invisíveis",
    descricao: "Permite alinhar seus dentes de forma discreta, confortável e removível para comer e escovar os dentes.",
    tratamento: "Alinhadores Invisíveis"
  },
  limpeza: {
    titulo: "Indicação: Profilaxia e Check-up Digital",
    descricao: "Recomendado a cada 6 meses para remoção de tártaro, prevenção de cáries e manutenção da saúde da gengiva.",
    tratamento: "Limpeza e Prevenção"
  }
};

const quizOptions = document.querySelectorAll(".quiz-option");
const quizResult = document.getElementById("quiz-result");
const resultTitle = document.getElementById("result-title");
const resultDesc = document.getElementById("result-desc");
const resultCta = document.getElementById("result-cta");

quizOptions.forEach(option => {
  option.addEventListener("click", () => {
    quizOptions.forEach(btn => btn.classList.remove("active"));
    option.classList.add("active");

    const chave = option.getAttribute("data-result");
    const dados = recomendacoes[chave];

    resultTitle.textContent = dados.titulo;
    resultDesc.textContent = dados.descricao;
    resultCta.setAttribute("data-tratamento", dados.tratamento);
    quizResult.classList.remove("hidden");
  });
});

// 4. PERGUNTAS FREQUENTES (FAQ ACORDEÃO)
document.querySelectorAll(".faq-question").forEach(btn => {
  btn.addEventListener("click", () => {
    const item = btn.parentElement;
    item.classList.toggle("open");
    const icon = btn.querySelector("span");
    icon.textContent = item.classList.contains("open") ? "−" : "+";
  });
});

// 5. COPIAR ENDEREÇO COM UM CLIQUE
const copyBtn = document.getElementById("copy-address-btn");
copyBtn.addEventListener("click", () => {
  const addressText = document.getElementById("clinic-address").textContent;
  navigator.clipboard.writeText(addressText);
  copyBtn.textContent = "✔ Endereço Copiado!";
  setTimeout(() => {
    copyBtn.textContent = "📋 Copiar Endereço";
  }, 2500);
});