document.addEventListener('DOMContentLoaded', () => {
    checkLoginStatus();
    expandImage(); // Expande imagens ao clicar
});

// Função para verificar o estado de login e configurar o botão
function checkLoginStatus() {
    const isLoggedIn = localStorage.getItem('userLoggedIn'); // Verifica se está logado
    const clientAreaButton = document.getElementById('clientAreaButton');

    if (isLoggedIn === 'true') {
        // Se logado, o botão faz logout
        clientAreaButton.onclick = logout;
    } else {
        // Se não logado, redireciona para a página de login
        clientAreaButton.onclick = () => {
            window.location.href = "/pmg-es-2024-2-ti2-3687100-atenasbuffet/src/Front/Login/Login.html";
        };
    }
}

// Função de logout
function logout() {
    localStorage.removeItem('userLoggedIn'); // Remove o estado de login
    console.log('Usuário deslogado'); // Debug
    alert('Você saiu da sua conta.');

    // Recarrega a página atual
    location.reload();
}

// Função para expandir imagens ao clicar
function expandImage() {
    const images = document.querySelectorAll(".image");
    images.forEach((image) => {
        image.addEventListener("click", () => {
            const active = document.querySelector(".active");
            active.classList.remove("active");
            image.classList.add("active");
        });
    });
}
