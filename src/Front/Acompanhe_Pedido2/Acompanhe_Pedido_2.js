function search() {
    const searchTerm = document.getElementById("search").value.toLowerCase();
    const resultContainer = document.getElementById("result");

    if (searchTerm === "tokyo") {
        resultContainer.innerHTML = `
            <p><strong>Tokyo Restaurante</strong></p>
            <p>00.625.904/0001-75</p>
            <p>Rua das Flores Brancas, 51 - Belo Horizonte</p>
            <p class="price">R$1200,00</p>
        `;
        resultContainer.style.display = "block";
    } else {
        resultContainer.innerHTML = "<p>Restaurante não encontrado</p>";
        resultContainer.style.display = "block";
    }
}