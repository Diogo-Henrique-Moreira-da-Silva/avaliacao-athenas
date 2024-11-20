document.addEventListener("DOMContentLoaded", async () => {
  const urlParams = new URLSearchParams(window.location.search);
  const idEvento = urlParams.get("idEvento"); // Captura o idEvento da URL
  console.log("ID do Evento:", idEvento); // Log para verificar o idEvento da URL

  let idBuffet = null;

  if (idEvento) {
    // Tenta buscar o idBuffet associado ao idEvento
    try {
      const buffetResponse = await fetch(`http://localhost:8080/api/feedback/${idEvento}/buffet`);
      if (buffetResponse.ok) {
        idBuffet = await buffetResponse.json();
        console.log("ID do Buffet encontrado:", idBuffet); // Log para verificar o ID do buffet
      } else {
        console.warn("Nenhum idBuffet encontrado para este idEvento.");
      }
    } catch (error) {
      console.error("Erro ao buscar idBuffet:", error);
    }

    // Tenta carregar um feedback existente para o idEvento
    const feedbackExistente = await carregarFeedbackExistente(idEvento);
    if (feedbackExistente) {
      console.log("Feedback existente encontrado:", feedbackExistente); // Log para verificar os dados do feedback
      inicializarEstrelas(false); // Inicializar as estrelas sem clique
      preencherFormulario(feedbackExistente); // Preenche o formulário com os dados do feedback
      tornarFormularioNaoEditavel(); // Torna o formulário não editável
    } else {
      console.log("Nenhum feedback encontrado para este ID de evento.");
      inicializarEstrelas(true); // Inicializa as estrelas em modo editável para um novo feedback
    }
  } else {
    console.log("ID do Evento não fornecido.");
    inicializarEstrelas(true); // Inicializa as estrelas em modo editável se não houver ID de evento
  }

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
      idEvento: idEvento ? parseInt(idEvento) : null, // Inclui o idEvento no feedback
      idBuffet: idBuffet ? parseInt(idBuffet) : null  // Inclui o idBuffet no feedback, se disponível
    };

    console.log("Feedback para envio:", feedback); // Log para verificar os dados do feedback antes do envio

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
        resetRatings(); // Reinicializa o valor das estrelas
        location.reload()
      } else {
        alert("Erro ao enviar feedback.");
      }
    } catch (error) {
      console.error("Erro de conexão:", error);
      alert("Erro ao conectar com o servidor.");
    }
  });

  // Função para carregar um feedback existente
  async function carregarFeedbackExistente(idEvento) {
    try {
      const response = await fetch(`http://localhost:8080/api/feedback/evento/${idEvento}`);
      if (response.ok) {
        const feedback = await response.json();
        console.log("Dados de feedback carregados:", feedback); // Log para verificar os dados carregados
        return feedback;
      } else if (response.status === 404) {
        console.log("Feedback não encontrado para o ID de evento:", idEvento); // Log para feedback não encontrado
        return null;
      }
    } catch (error) {
      console.error("Erro ao carregar feedback existente:", error);
    }
    return null;
  }

  // Função para inicializar as estrelas, com possibilidade de desativar o clique
  function inicializarEstrelas(editavel = true) {
    const starsContainers = document.querySelectorAll(".stars");
    starsContainers.forEach((container) => {
      const category = container.getAttribute("data-category");
      console.log("Inicializando estrelas para categoria:", category); // Log para verificar cada categoria de estrelas

      for (let i = 1; i <= 5; i++) {
        const star = document.createElement("span");
        star.textContent = "★";
        star.setAttribute("data-value", i);

        // Se for editável, permite o clique para definir a avaliação
        if (editavel) {
          star.addEventListener("click", () => {
            setRating(container, i);
            container.setAttribute("data-rating", i); 
          });
        }

        container.appendChild(star);
      }
    });
  }

  // Função para preencher o formulário com os dados do feedback
  function preencherFormulario(feedback) {
    const nomeField = document.getElementById("nome");
    const emailField = document.getElementById("email");
    const comentariosField = document.getElementById("comentarios");
    const respostaBuffetField = document.getElementById("respostaBuffet");

    if (nomeField) nomeField.value = feedback.nome;
    if (emailField) emailField.value = feedback.email;
    if (comentariosField) comentariosField.value = feedback.comentariosAdicionais;
    if (respostaBuffetField) respostaBuffetField.value = feedback.respostaBuffet || "Ainda não há resposta";

    console.log("Definindo avaliações para as estrelas"); // Log para indicar o início da marcação das estrelas
    setRating(document.querySelector(`.stars[data-category="garcom"]`), feedback.avaliacaoGarcom);
    setRating(document.querySelector(`.stars[data-category="organizacao"]`), feedback.avaliacaoOrganizacao);
    setRating(document.querySelector(`.stars[data-category="equipe"]`), feedback.avaliacaoEquipe);
    setRating(document.querySelector(`.stars[data-category="pratos"]`), feedback.avaliacaoPratos);
  }

  // Função para tornar o formulário não editável
  function tornarFormularioNaoEditavel() {
    const nomeField = document.getElementById("nome");
    const emailField = document.getElementById("email");
    const comentariosField = document.getElementById("comentarios");
    const respostaBuffetField = document.getElementById("respostaBuffet");

    if (nomeField) nomeField.setAttribute("readonly", true);
    if (emailField) emailField.setAttribute("readonly", true);
    if (comentariosField) comentariosField.setAttribute("readonly", true);
    if (respostaBuffetField) respostaBuffetField.setAttribute("readonly", true);

    console.log("Formulário definido como não editável"); // Log para indicar que o formulário foi tornado não editável

    // Ocultar botão de envio
    const submitButton = document.querySelector("button[type='submit']");
    if (submitButton) {
      submitButton.style.display = "none"; // Usa display: none para ocultar completamente
      console.log("Botão de envio ocultado"); // Log para confirmar ocultação do botão
    }
  }

  // Função para marcar as estrelas até o valor clicado
  function setRating(container, value) {
    const stars = container.querySelectorAll("span");
    console.log(`Definindo ${value} estrelas para o container`, container); // Log para verificar quantas estrelas estão sendo definidas

    stars.forEach((star, index) => {
      if (index < value) {
        star.classList.add("active");
      } else {
        star.classList.remove("active");
      }
    });
  }

  // Função para obter o valor de avaliação de cada categoria
  function getRatingValue(category) {
    const container = document.querySelector(`.stars[data-category="${category}"]`);
    const rating = container ? parseInt(container.getAttribute("data-rating")) || 0 : 0;
    console.log(`Valor de avaliação para ${category}:`, rating); // Log para verificar o valor de cada avaliação
    return rating;
  }

  // Função para reiniciar as avaliações de estrelas após o envio
  function resetRatings() {
    const starsContainers = document.querySelectorAll(".stars");
    starsContainers.forEach((container) => {
      container.setAttribute("data-rating", 0);
      const stars = container.querySelectorAll("span");
      stars.forEach(star => star.classList.remove("active"));
    });
    console.log("Estrelas reiniciadas"); // Log para confirmar o reset das estrelas
  }
});
