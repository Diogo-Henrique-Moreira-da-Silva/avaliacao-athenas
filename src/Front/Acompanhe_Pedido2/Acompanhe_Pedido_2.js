document.addEventListener("DOMContentLoaded", function () {
    const idCliente = localStorage.getItem('userId');

    if (!idCliente) {
        alert("ID do cliente não encontrado. Por favor, faça login novamente.");
        return;
    }

    console.log("ID do cliente logado:", idCliente);

    // Função para buscar os orçamentos do cliente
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

    // Função para exibir os orçamentos na página
    function displayOrcamentos(orcamentos) {
        const resultDiv = document.getElementById('result');
        resultDiv.innerHTML = ''; 

        console.log("Orçamentos recebidos para exibir:", orcamentos);

        if (orcamentos.length === 0) {
            resultDiv.textContent = "Nenhum orçamento encontrado.";
            resultDiv.style.display = "block"; 
            return;
        }

        orcamentos.forEach(orcamento => {
            const orcamentoDiv = document.createElement('div');
            orcamentoDiv.classList.add('orcamento');
            orcamentoDiv.innerHTML = `
                <h3>Nome do Restaurante: ${orcamento.nomeRestaurante}</h3>
                <p><strong>CNPJ do Restaurante:</strong> ${orcamento.cnpjRestaurante}</p>
                <p><strong>Endereço do Restaurante:</strong> ${orcamento.ruaRestaurante}, ${orcamento.numeroRestaurante} - CEP: ${orcamento.cepRestaurante}</p>
                <p><strong>Telefone do Restaurante:</strong> ${orcamento.telefoneRestaurante}</p>
                <p><strong>Preço:</strong> R$ ${orcamento.precoRestaurante}</p>
                <p><strong>Status:</strong> ${orcamento.status || "Pendente"}</p>
                <button class="aceitar" onclick="atualizarStatus(${orcamento.idorcamentoRestaurante}, 'Aceito')">Aceitar</button>
                <button class="recusar" onclick="atualizarStatus(${orcamento.idorcamentoRestaurante}, 'Recusado')">Recusar</button>
            `;
            resultDiv.appendChild(orcamentoDiv);
        });

        resultDiv.style.display = "block"; 
    }

    // Função para atualizar o status do orçamento
    window.atualizarStatus = function (idOrcamento, novoStatus) {
        fetch(`http://localhost:8080/api/orcamentos/${idOrcamento}/atualizarStatus?status=${novoStatus}`, {
            method: 'POST'
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Erro ao atualizar o status');
                }
                return response.text();
            })
            .then(message => {
                alert(message);
                fetchOrcamentos(); // Recarrega os orçamentos após atualizar o status
            })
            .catch(error => {
                console.error('Erro ao atualizar o status:', error);
                alert("Erro ao atualizar o status.");
            });
    };

    // Chama a função para buscar os orçamentos
    fetchOrcamentos();
});
