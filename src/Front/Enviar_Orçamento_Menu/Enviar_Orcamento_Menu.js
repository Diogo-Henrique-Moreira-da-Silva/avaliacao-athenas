document.getElementById("budgetForm").addEventListener("submit", function(event) {
    event.preventDefault(); // Evita o envio padrão do formulário
    document.getElementById("message").style.display = "block"; // Mostra a mensagem de confirmação
  });