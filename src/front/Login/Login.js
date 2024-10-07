const signUpButton = document.getElementById('signUp');
const signInButton = document.getElementById('signIn');
const container = document.getElementById('container');
const radioButtons = document.querySelectorAll('input[name="identificador"]');
const nomeInput = document.getElementById('nome');
const cpfInput = document.getElementById('cpf');

// Função para alterar os campos dinamicamente
function updateFields() {
    const selectedType = document.querySelector('input[name="identificador"]:checked').value;

    if (selectedType === "Buffet" || selectedType === "Restaurante") {
        nomeInput.placeholder = "Nome Estabelecimento";
        cpfInput.placeholder = "CNPJ";
    } else {
        nomeInput.placeholder = "Nome Completo";
        cpfInput.placeholder = "CPF";
    }
}

// Evento para mudar o painel de login/cadastro
signUpButton.addEventListener('click', () => {
    container.classList.add("right-panel-active");
});

signInButton.addEventListener('click', () => {
    container.classList.remove("right-panel-active");
});

// Evento para atualizar os placeholders ao mudar o tipo de usuário
radioButtons.forEach(radio => {
    radio.addEventListener('change', updateFields);
});
