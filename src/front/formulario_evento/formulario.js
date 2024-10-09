function toggleOutroEvento() {
    var tipo = document.getElementById("tipo").value;
    var outroTipo = document.getElementById("outroTipo");
    outroTipo.style.display = (tipo === "outro") ? "block" : "none";
}

function toggleOutroServico() {
    var outros = document.getElementById("outros").value;
    var outroServico = document.getElementById("outroServico");
    outroServico.style.display = (outros === "outros") ? "block" : "none";
}

function validateForm() {
    var data = new Date(document.getElementById("data").value);
    var hoje = new Date();

    if (data < hoje) {
        alert("A data deve ser futura.");
        return false;
    }

    return true;
}

function buscarEndereco() {
    var cep = document.getElementById("cep").value.replace(/\D/g, ''); // Remove non-digit characters
    if (cep.length === 8) { // Valid length for CEP
        fetch(`https://viacep.com.br/ws/${cep}/json/`)
            .then(response => response.json())
            .then(data => {
                if (!data.erro) {
                    document.getElementById("logradouro").value = data.logradouro;
                    document.getElementById("bairro").value = data.bairro;
                    document.getElementById("uf").value = data.uf;
                    document.getElementById("city").value = data.localidade;
                } else {
                    alert("CEP não encontrado.");
                }
            })
            .catch(() => alert("Erro ao buscar o endereço."));
    } else {
        alert("CEP inválido. Certifique-se de que ele tem 8 dígitos.");
    }
}

function formatarOrcamento() {
    var orcamento = document.getElementById("orcamento");
    var valor = parseFloat(orcamento.value.replace("R$", "").replace(",", "."));
    if (!isNaN(valor)) {
        orcamento.value = "R$ " + valor.toFixed(2).replace(".", ",");
    } else {
        alert("Digite um valor válido para o orçamento.");
    }
}
