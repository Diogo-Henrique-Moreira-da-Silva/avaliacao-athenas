const feedbacks = [
    { nome: "Davi", email: "Davi@gmail.com.br" },
    { nome: "Ana", email: "Ana@gmail.com" },
    { nome: "Carlos", email: "Carlos@gmail.com" }
  ];
  
  function filterFeedbacks() {
    const searchValue = document.getElementById("search-bar").value.toLowerCase();
    const feedbackList = document.getElementById("feedback-list");
    
    feedbackList.innerHTML = "";
    
    const filteredFeedbacks = feedbacks.filter(feedback =>
      feedback.nome.toLowerCase().includes(searchValue)
    );
    
    if (filteredFeedbacks.length === 0) {
      feedbackList.innerHTML = "<p>Nenhum feedback encontrado.</p>";
    } else {
      filteredFeedbacks.forEach(feedback => {
        const feedbackItem = document.createElement("div");
        feedbackItem.classList.add("feedback-item");
        feedbackItem.innerHTML = `
          <p><strong>Nome:</strong> ${feedback.nome}</p>
          <p><strong>Email:</strong> ${feedback.email}</p>
          <button>Ver mais</button>
        `;
        feedbackList.appendChild(feedbackItem);
      });
    }
  }