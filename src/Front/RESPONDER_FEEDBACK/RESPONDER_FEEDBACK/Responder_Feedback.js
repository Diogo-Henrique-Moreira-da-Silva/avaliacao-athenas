document.addEventListener("DOMContentLoaded", () => {
    // Função para ativar as estrelas
    const starsContainers = document.querySelectorAll(".stars");
  
    starsContainers.forEach(container => {
      for (let i = 1; i <= 5; i++) {
        const star = document.createElement("i");
        star.textContent = "★";
        star.dataset.value = i;
  
        star.addEventListener("click", () => {
          const allStars = container.querySelectorAll("i");
          allStars.forEach(s => s.classList.remove("selected"));
  
          for (let j = 0; j < i; j++) {
            allStars[j].classList.add("selected");
          }
        });
  
        container.appendChild(star);
      }
    });
  
    // Função para o botão de envio
    const form = document.getElementById("feedback-form");
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      alert("Resposta enviada com sucesso!");
    });
  });
  