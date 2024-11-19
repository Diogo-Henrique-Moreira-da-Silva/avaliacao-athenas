document.addEventListener("DOMContentLoaded", () => {
  const starsContainers = document.querySelectorAll(".stars");

  // Inicializar as estrelas para cada categoria
  starsContainers.forEach((container) => {
    const category = container.getAttribute("data-category");

    for (let i = 1; i <= 5; i++) {
      const star = document.createElement("span");
      star.textContent = "★";
      star.setAttribute("data-value", i);

      // Evento de clique para definir a avaliação
      star.addEventListener("click", () => {
        setRating(container, i);
        container.setAttribute("data-rating", i); // Armazena a avaliação no atributo
      });

      container.appendChild(star);
    }
  });

  // Função para marcar as estrelas até o valor clicado
  function setRating(container, value) {
    const stars = container.querySelectorAll("span");
    stars.forEach((star, index) => {
      if (index < value) {
        star.classList.add("active");
      } else {
        star.classList.remove("active");
      }
    });
  }
});

// Enviar o formulário de feedback
document.getElementById("feedbackForm").addEventListener("submit", async function (event) {
  event.preventDefault();

  const feedback = {
    nome: document.getElementById("nome").value,
    email: document.getElementById("email").value,
    avaliacaoGarcom: getRatingValue("garcom"),
    avaliacaoOrganizacao: getRatingValue("organizacao"),
    avaliacaoEquipe: getRatingValue("equipe"),
    avaliacaoPratos: getRatingValue("pratos"),
    comentariosAdicionais: document.getElementById("comentarios").value,
  };

  try {
    const response = await fetch("http://localhost:8080/api/feedback", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(feedback),
    });

    if (response.ok) {
      alert("Feedback enviado com sucesso!");
      document.getElementById("feedbackForm").reset();
    } else {
      alert("Erro ao enviar feedback.");
    }
  } catch (error) {
    console.error("Erro de conexão:", error);
    alert("Erro ao conectar com o servidor.");
  }
});

// Função para obter o valor de avaliação de cada categoria
function getRatingValue(category) {
  const container = document.querySelector(`.stars[data-category="${category}"]`);
  return container ? parseInt(container.getAttribute("data-rating")) || 0 : 0;
}
