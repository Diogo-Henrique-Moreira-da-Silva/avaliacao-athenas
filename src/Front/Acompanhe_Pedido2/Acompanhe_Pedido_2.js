document.addEventListener("DOMContentLoaded", function () {
    const idCliente = localStorage.getItem('userId');

    if (!idCliente) {
        alert("ID do cliente não encontrado. Por favor, faça login novamente.");
        return;
    }

    function fetchOrcamentos() {
        console.log("Buscando orçamentos para o cliente com ID:", idCliente);

        fetch(`http://localhost:8080/api/orcamentos/cliente?idCliente=${idCliente}`)
            .then(response => {
                console.log("Resposta do servidor:", response);
                if (!response.ok) {
                    throw new Error('Erro ao buscar orçamentos');
                }
                return response.json();
            })
            .then(data => {
                console.log("Dados recebidos:", data);
                displayOrcamentos(data);
            })
            .catch(error => {
                console.error('Erro:', error);
                document.getElementById('result').textContent = "Erro ao carregar os orçamentos.";
            });
    }

    function displayOrcamentos(orcamentos) {
        const resultDiv = document.getElementById('result');
        resultDiv.innerHTML = ''; // Limpa o conteúdo anterior
        console.log("Orçamentos recebidos para exibir:", orcamentos);

        if (orcamentos.length === 0) {
            resultDiv.textContent = "Nenhum orçamento encontrado.";
            resultDiv.style.display = 'block';
            return;
        }

        resultDiv.style.display = 'block';

        orcamentos.forEach(orcamento => {
            const orcamentoDiv = document.createElement('div');
            orcamentoDiv.classList.add('orcamento-container');

            orcamentoDiv.innerHTML = `
                <h3>Restaurante: ${orcamento.nomeRestaurante}</h3>
                <p><strong>CNPJ:</strong> ${orcamento.cnpjRestaurante}</p>
                <p><strong>Endereço:</strong> ${orcamento.ruaRestaurante}, ${orcamento.numeroRestaurante} - CEP: ${orcamento.cepRestaurante}</p>
                <p><strong>Telefone do Restaurante:</strong> ${orcamento.telefoneRestaurante}</p>
                <p class="price"><strong>Preço:</strong> R$ ${orcamento.precoRestaurante}</p>
            `;
            resultDiv.appendChild(orcamentoDiv);
        });
    }

    fetchOrcamentos();
});
