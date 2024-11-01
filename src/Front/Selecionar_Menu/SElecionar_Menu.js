const menuData = {
    entradas: [
        { nome: "Entrada 1", descricao: "Descrição da Entrada 1", imagem: "entrada1.jpg" },
        { nome: "Entrada 2", descricao: "Descrição da Entrada 2", imagem: "entrada2.jpg" }
        // Adicione mais entradas conforme necessário
    ],
    pratosPrincipais: [
        { nome: "Prato Principal 1", descricao: "Descrição do Prato Principal 1", imagem: "prato1.jpg" },
        { nome: "Prato Principal 2", descricao: "Descrição do Prato Principal 2", imagem: "prato2.jpg" }
        // Adicione mais pratos principais conforme necessário
    ],
    acompanhamentos: [
        { nome: "Acompanhamento 1", descricao: "Descrição do Acompanhamento 1", imagem: "acompanhamento1.jpg" }
        // Adicione mais acompanhamentos conforme necessário
    ],
    bebidas: [
        { nome: "Bebida 1", descricao: "Descrição da Bebida 1", imagem: "bebida1.jpg" }
        // Adicione mais bebidas conforme necessário
    ],
    sobremesas: [
        { nome: "Sobremesa 1", descricao: "Descrição da Sobremesa 1", imagem: "sobremesa1.jpg" }
        // Adicione mais sobremesas conforme necessário
    ]
};

// Função para carregar uma seção do menu
function loadMenuSection(sectionId, items) {
    const section = document.getElementById(sectionId);
    items.forEach(item => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.onclick = () => toggleSelection(card);

        const img = document.createElement("img");
        img.src = item.imagem;
        img.alt = item.nome;

        const name = document.createElement("p");
        name.textContent = item.nome;

        const description = document.createElement("p");
        description.textContent = item.descricao;

        card.appendChild(img);
        card.appendChild(name);
        card.appendChild(description);
        section.appendChild(card);
    });
}

// Carregar todas as seções do menu
window.onload = () => {
    loadMenuSection("entradas", menuData.entradas);
    loadMenuSection("pratos-principais", menuData.pratosPrincipais);
    loadMenuSection("acompanhamentos", menuData.acompanhamentos);
    loadMenuSection("bebidas", menuData.bebidas);
    loadMenuSection("sobremesas", menuData.sobremesas);
};

// Função para alternar o estado selecionado
function toggleSelection(card) {
    card.classList.toggle("selected");
}