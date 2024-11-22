document.addEventListener("DOMContentLoaded", async () => {
    const userId = localStorage.getItem("userId"); // Obtém o ID do buffet logado

    if (!userId) {
        console.error("ID do usuário não encontrado no localStorage.");
        return;
    }

    try {
        // Renderiza o gráfico de orçamentos aceitos vs outros
        await renderGraficoOrcamentos(userId);

        // Renderiza o gráfico de vagas com e sem candidaturas
        await renderGraficoCandidaturas(userId);
    } catch (error) {
        console.error("Erro ao renderizar gráficos:", error);
    }
});

async function renderGraficoOrcamentos(userId) {
    const graficoCanvas = document.getElementById("graficoOrcamentos");
    const porcentagensDiv = document.createElement("div"); // Div para exibir as porcentagens
    porcentagensDiv.id = "porcentagens-orcamentos";
    graficoCanvas.parentNode.appendChild(porcentagensDiv); // Insere abaixo do gráfico

    try {
        const response = await fetch(`http://localhost:8080/api/orcamentos/buffet?idBuffet=${userId}`);
        if (!response.ok) {
            throw new Error("Erro ao buscar dados de orçamentos do backend.");
        }
        const orcamentos = await response.json();

        // Conta orçamentos aceitos e outros
        let aceitos = 0;
        let outros = 0;

        orcamentos.forEach(orcamento => {
            if (orcamento.status === "Aceito") {
                aceitos++;
            } else {
                outros++;
            }
        });

        const totalOrcamentos = aceitos + outros;
        const porcentagemAceitos = ((aceitos / totalOrcamentos) * 100).toFixed(1);
        const porcentagemOutros = ((outros / totalOrcamentos) * 100).toFixed(1);

        // Atualiza as porcentagens no DOM
        porcentagensDiv.innerHTML = `
            <p>Orçamentos Aceitos: ${porcentagemAceitos}%</p>
            <p>Outros Orçamentos: ${porcentagemOutros}%</p>
        `;

        // Configuração do gráfico
        const ctx = graficoCanvas.getContext("2d");
        new Chart(ctx, {
            type: "pie",
            data: {
                labels: ["Aceitos", "Outros"],
                datasets: [{
                    data: [aceitos, outros],
                    backgroundColor: ["rgba(54, 162, 235, 0.5)", "rgba(255, 206, 86, 0.5)"],
                    borderColor: ["rgba(54, 162, 235, 1)", "rgba(255, 206, 86, 1)"],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: "top",
                    },
                    tooltip: {
                        enabled: true
                    }
                }
            }
        });
    } catch (error) {
        console.error("Erro ao renderizar gráfico de orçamentos:", error);
    }
}

async function renderGraficoCandidaturas(userId) {
    const graficoCanvas = document.getElementById("graficoCandidaturas");
    const porcentagensDiv = document.createElement("div"); // Div para exibir as porcentagens
    porcentagensDiv.id = "porcentagens-candidaturas";
    graficoCanvas.parentNode.appendChild(porcentagensDiv); // Insere abaixo do gráfico

    try {
        const response = await fetch(`http://localhost:8080/api/vagas/vagas-com-candidaturas?idBuffet=${userId}`);
        if (!response.ok) {
            throw new Error("Erro ao buscar dados de vagas do backend.");
        }
        const vagas = await response.json();

        // Conta vagas com e sem candidaturas
        let vagasComCandidatos = 0;
        let vagasSemCandidatos = 0;

        vagas.forEach(vaga => {
            if (vaga.numeroCandidaturas > 0) {
                vagasComCandidatos++;
            } else {
                vagasSemCandidatos++;
            }
        });

        const totalVagas = vagasComCandidatos + vagasSemCandidatos;
        const porcentagemCom = ((vagasComCandidatos / totalVagas) * 100).toFixed(1);
        const porcentagemSem = ((vagasSemCandidatos / totalVagas) * 100).toFixed(1);

        // Atualiza as porcentagens no DOM
        porcentagensDiv.innerHTML = `
            <p>Vagas com Candidatos: ${porcentagemCom}%</p>
            <p>Vagas sem Candidatos: ${porcentagemSem}%</p>
        `;

        // Configuração do gráfico
        const ctx = graficoCanvas.getContext("2d");
        new Chart(ctx, {
            type: "pie",
            data: {
                labels: ["Vagas com Candidatos", "Vagas sem Candidatos"],
                datasets: [{
                    data: [vagasComCandidatos, vagasSemCandidatos],
                    backgroundColor: ["rgba(75, 192, 192, 0.5)", "rgba(255, 99, 132, 0.5)"],
                    borderColor: ["rgba(75, 192, 192, 1)", "rgba(255, 99, 132, 1)"],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: "top",
                    },
                    tooltip: {
                        enabled: true
                    }
                }
            }
        });
    } catch (error) {
        console.error("Erro ao renderizar gráfico de candidaturas:", error);
    }
}
