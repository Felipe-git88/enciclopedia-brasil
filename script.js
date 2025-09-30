// Menu lateral retrátil
const sidebar = document.querySelector(".sidebar");
const toggleBtn = document.createElement("button");
toggleBtn.classList.add("toggle-btn");
toggleBtn.textContent = "☰";
document.body.appendChild(toggleBtn);

toggleBtn.addEventListener("click", () => {
  sidebar.classList.toggle("collapsed");
  toggleBtn.textContent = sidebar.classList.contains("collapsed") ? "☰" : "✖";
});

// Quiz interativo com feedback correto/incorreto
const alternativas = document.querySelectorAll(".alt");

alternativas.forEach(alt => {
  alt.addEventListener("click", () => {
    const pergunta = alt.closest(".quiz-pergunta");
    const respostaDiv = pergunta.querySelector(".resposta");

    // Resetar todas as alternativas da pergunta
    pergunta.querySelectorAll(".alt").forEach(b => {
      b.style.background = "#f1f1f1";
      b.style.color = "#000";
    });

    // Exibir feedback
    respostaDiv.style.display = "block";
    respostaDiv.textContent = alt.dataset.feedback;

    // Corrigir marcação correta/incorreta
    if (alt.dataset.correct === "true") {
      respostaDiv.className = "resposta correta";
      alt.style.background = "#28a745";
      alt.style.color = "#fff";
    } else {
      respostaDiv.className = "resposta errada";
      alt.style.background = "#dc3545";
      alt.style.color = "#fff";
    }
  });
});
