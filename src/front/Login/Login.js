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

// Função para enviar os dados de login
async function login(event) {
    event.preventDefault();

    const email = document.querySelector('.sign-in-container input[placeholder="Email"]').value;
    const password = document.querySelector('.sign-in-container input[placeholder="Senha"]').value;
    const identificador = document.querySelector('.sign-in-container input[name="identificador"]:checked').value;

    try {
        const response = await fetch('http://localhost:8080/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password, identificador })
        });

        const result = await response.json();

        if (response.ok) {
            alert(result.message);
            // Redirecionar para a página Home
            window.location.href = "/pmg-es-2024-2-ti2-3687100-atenasbuffet/src/Front/Home/Home.html"; // Verifique se o caminho está correto
        } else {
            alert(result.message);
        }
    } catch (error) {
        console.error("Erro ao fazer login:", error);
        alert('Erro ao tentar fazer login.');
    }
}


// Função para enviar os dados de cadastro
async function register(event) {
    event.preventDefault();

    const nome = nomeInput.value;
    const email = document.querySelector('.sign-up-container input[placeholder="Email"]').value;
    const senha = document.querySelector('.sign-up-container input[placeholder="Senha"]').value;
    const cpf = cpfInput.value;
    const cep = document.querySelector('.sign-up-container input[placeholder="CEP"]').value;
    const identificador = document.querySelector('.sign-up-container input[name="identificador"]:checked').value;

    try {
        const response = await fetch('http://localhost:8080/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nome, email, senha, cpf, cep, identificador })
        });

        const result = await response.json();

        if (response.ok) {
            alert(result.message);
            // Limpa o formulário de cadastro
            document.querySelector('.sign-up-container form').reset();
            // Redireciona para a tela de login
            container.classList.remove("right-panel-active");
        } else {
            alert(result.message);
        }
    } catch (error) {
        console.error("Erro ao cadastrar:", error);
        alert('Erro ao tentar fazer o cadastro.');
    }
}

// Adiciona eventos de submit aos formulários
document.querySelector('.sign-in-container form').addEventListener('submit', login);
document.querySelector('.sign-up-container form').addEventListener('submit', register);
