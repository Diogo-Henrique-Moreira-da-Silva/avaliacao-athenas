const menuData = {
    entradas: [{ name: "Salada", ingredients: "Tomate, Alface", price: 10 }],
    pratoPrincipal: [{ name: "Feijoada", ingredients: "Feijão, Carne", price: 30 }],
    acompanhamentos: [{ name: "Arroz", ingredients: "Arroz Branco", price: 5 }],
    bebidas: [{ name: "Suco", ingredients: "Laranja", price: 8 }],
    sobremesas: [{ name: "Bolo", ingredients: "Chocolate", price: 12 }]
};

function renderMenu() {
    Object.keys(menuData).forEach(section => {
        const menuSection = document.getElementById(`${section}-menu`);
        menuData[section].forEach((item, index) => {
            const menuItem = document.createElement("div");
            menuItem.classList.add("menu-item");
            menuItem.innerHTML = `
                <img src="placeholder.png" alt="${item.name}">
                <p><strong>${item.name}</strong></p>
                <p>Ingredientes: ${item.ingredients}</p>
                <p>Preço: R$ ${item.price}</p>
                <div class="aciona-qtde">
                    <button onclick="alterarQuantidade('${section}', ${index}, -1)">-</button>
                    <input type="text" id="${section}-qty-${index}" value="0" readonly>
                    <button onclick="alterarQuantidade('${section}', ${index}, 1)">+</button>
                </div>
            `;
            menuSection.appendChild(menuItem);
        });
    });
}

function alterarQuantidade(section, index, change) {
    const input = document.getElementById(`${section}-qty-${index}`);
    let qty = parseInt(input.value);
    qty = Math.max(0, qty + change);
    input.value = qty;
}

function enviarPedido() {
    const restricao = document.getElementById("restricao").value;
    const comentarios = document.getElementById("comentarios").value;
    
    let pedido = [];
    Object.keys(menuData).forEach(section => {
        menuData[section].forEach((item, index) => {
            const qty = parseInt(document.getElementById(`${section}-qty-${index}`).value);
            if (qty > 0) {
                pedido.push({
                    nome: item.name,
                    quantidade: qty,
                    preco: item.price * qty
                });
            }
        });
    });

    let mensagem = "Resumo do Pedido:\n";
    pedido.forEach(item => {
        mensagem += `${item.nome} - Quantidade: ${item.quantidade} - Preço: R$ ${item.preco}\n`;
    });
    mensagem += `\nTotal: R$ ${pedido.reduce((acc, item) => acc + item.preco, 0)}`;
    mensagem += `\n\nRestrições Alimentares: ${restricao}`;
    mensagem += `\nComentários Adicionais: ${comentarios}`;

    alert(mensagem);
}

document.addEventListener("DOMContentLoaded", renderMenu);
