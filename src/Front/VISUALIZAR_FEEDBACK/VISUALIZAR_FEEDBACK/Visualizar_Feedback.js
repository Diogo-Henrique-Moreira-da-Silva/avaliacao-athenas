document.addEventListener("DOMContentLoaded", () => {
  fetchFeedbacks();
});

async function fetchFeedbacks() {
  try {
    const response = await fetch("http://localhost:8080/api/feedback");
    if (response.ok) {
      const feedbacks = await response.json();
      displayFeedbacks(feedbacks);
    } else {
      console.error("Erro ao carregar feedbacks:", response.statusText);
    }
  } catch (error) {
    console.error("Erro de conexão:", error);
  }
}

function displayFeedbacks(feedbacks) {
  const feedbackList = document.getElementById("feedback-list");
  feedbackList.innerHTML = "";

  if (feedbacks.length === 0) {
    feedbackList.innerHTML = "<p>Nenhum feedback encontrado.</p>";
  } else {
    feedbacks.forEach(feedback => {
      const feedbackItem = document.createElement("div");
      feedbackItem.classList.add("feedback-item");
      feedbackItem.innerHTML = `
        <p><strong>Nome:</strong> ${feedback.nome}</p>
        <p><strong>Email:</strong> ${feedback.email}</p>
        <button onclick="redirectToDetails(${feedback.id_feedback})">Ver mais</button>
      `;
      feedbackList.appendChild(feedbackItem);
    });
  }
}

function filterFeedbacks() {
  const searchValue = document.getElementById("search-bar").value.toLowerCase();
  fetchFeedbacks(searchValue);
}

function redirectToDetails(id) {
  // Redireciona para a página de detalhes com o ID do feedback na URL
  window.location.href = `../../RESPONDER_FEEDBACK/RESPONDER_FEEDBACK/Responder_Feedback.html?id=${id}`;
}
