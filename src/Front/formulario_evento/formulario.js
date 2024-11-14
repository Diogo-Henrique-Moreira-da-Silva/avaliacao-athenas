document.getElementById('eventForm').addEventListener('submit', async function(event) {
    event.preventDefault();

    // Captura o ID do buffet da URL
    const buffetId = new URLSearchParams(window.location.search).get("buffetId");
    if (!buffetId) {
        alert("ID do buffet não encontrado na URL. Verifique se o parâmetro 'buffetId' está presente.");
        return;
    }

    // Captura o ID do cliente do localStorage
    const userId = localStorage.getItem("userId");
    if (!userId) {
        alert("ID do cliente não encontrado no localStorage. Verifique se o usuário está logado.");
        return;
    }

    // Captura os valores do formulário
    const formData = new FormData(event.target);

    // Captura as opções múltiplas de "Outros Serviços" como um array
    const outrosServicosSelecionados = Array.from(document.querySelectorAll('input[name="outros_servicos"]:checked'))
                                            .map(checkbox => checkbox.value);

    // Monta o objeto de dados para enviar ao backend
    const data = {
        tipoEvento: formData.get("tipo"),
        data: formData.get("data"),
        horario: formData.get("horario"),
        duracao: parseInt(formData.get("duracao")),
        numeroConvidados: parseInt(formData.get("convidados")),
        cep: formData.get("cep"),
        logradouro: formData.get("logradouro"),
        numero: parseInt(formData.get("numero")),
        complemento: formData.get("complemento"),
        estado: formData.get("estado"),
        bairro: formData.get("bairro"),
        cidade: formData.get("cidade"),
        precisaOrcamentoMenu: formData.get("orcamento_menu") === "Sim",
        equipamento: formData.get("equipamento"),
        orcamentoMaximo: parseFloat(formData.get("orcamento_maximo")),
        outrosServicos: outrosServicosSelecionados,  // Agora é um array
        temaEvento: formData.get("tema_evento") === "true"
    };

    try {
        // Envia os dados para o backend usando fetch
        const response = await fetch(`http://127.0.0.1:8080/api/formularios/criar?idBuffet=${buffetId}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "userId": userId
            },
            body: JSON.stringify(data)
        });

        if (response.ok) {
            alert("Formulário enviado com sucesso!");
        } else {
            alert("Erro ao enviar o formulário");
        }
    } catch (error) {
        console.error("Erro ao enviar os dados:", error);
    }
});

// Função para buscar o endereço usando a API ViaCEP
function buscarEndereco() {
    const cep = document.getElementById('cep').value.replace(/\D/g, '');
    if (cep.length === 8) {
        fetch(`https://viacep.com.br/ws/${cep}/json/`)
            .then(response => response.json())
            .then(data => {
                if (!data.erro) {
                    document.getElementById('logradouro').value = data.logradouro;
                    document.getElementById('bairro').value = data.bairro;
                    document.getElementById('cidade').value = data.localidade;
                    document.getElementById('estado').value = data.uf;
                } else {
                    alert('CEP não encontrado.');
                }
            })
            .catch(() => alert('Erro ao buscar o CEP.'));
    } else {
        alert('CEP inválido.');
    }
}
