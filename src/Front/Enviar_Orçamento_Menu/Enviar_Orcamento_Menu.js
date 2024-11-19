document.addEventListener('DOMContentLoaded', function() {
  // Função para capturar o parâmetro 'eventoId' da URL
  function getEventIdFromURL() {
      const urlParams = new URLSearchParams(window.location.search);
      console.log("Parâmetros da URL:", window.location.search); // Log para verificar os parâmetros
      return urlParams.get('eventoId'); // Atualizado para 'eventoId'
  }

  const eventId = getEventIdFromURL();
  console.log("eventoId capturado da URL:", eventId);

  // Adiciona o evento de submit ao formulário
  document.getElementById('budgetForm').addEventListener('submit', function(event) {
      event.preventDefault();

      // Captura o userId do local storage
      const userId = localStorage.getItem('userId');
      
      if (!userId) {
          alert("ID do usuário não encontrado. Por favor, faça login novamente.");
          return;
      }

      console.log("userId capturado do Local Storage:", userId);

      // Captura os dados dos campos do formulário
      const dados = {
          nomeCliente: document.getElementById('nomeCliente').value,
          cpfCliente: document.getElementById('cpfCliente').value,
          nomeRestaurante: document.getElementById('nomeRestaurante').value,
          cnpjRestaurante: document.getElementById('cnpjRestaurante').value,
          cepRestaurante: document.getElementById('cepRestaurante').value,
          ruaRestaurante: document.getElementById('ruaRestaurante').value,
          numeroRestaurante: document.getElementById('numeroRestaurante').value,
          telefoneRestaurante: document.getElementById('telefoneRestaurante').value,
          precoRestaurante: document.getElementById('precoRestaurante').value,
          idBuffet: userId, // Inclui o ID do buffet (usuário logado)
          idEvento: eventId // Inclui o ID do evento capturado da URL
      };

      console.log("Dados a serem enviados ao backend:", dados);

      // Envia os dados para o backend usando Fetch API
      fetch('http://localhost:8080/api/EnviarOrcamentoRestaurante', {
          method: 'POST',
          headers: {
              'Content-Type': 'application/json'
          },
          body: JSON.stringify(dados)
      })
      .then(response => {
          if (!response.ok) {
              return response.text().then(text => { throw new Error(text) });
          }
          return response.text();
      })
      .then(data => {
          document.getElementById('message').style.display = 'block';
          document.getElementById('message').textContent = data;
          console.log(data);
      })
      .catch(error => {
          document.getElementById('message').style.display = 'block';
          document.getElementById('message').textContent = error.message;
          console.error('Erro:', error);
      });
  });
});
