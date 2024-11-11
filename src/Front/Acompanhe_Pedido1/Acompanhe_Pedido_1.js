// Função para alternar entre os formulários de Evento, Menu e Candidatos a Vagas
function showForm(formType) {
    console.log("Mostrando formulário:", formType); 

    // Oculta todos os formulários
    document.getElementById("formEvent").classList.add("hidden");
    document.getElementById("formMenu").classList.add("hidden");
    document.getElementById("formCandidatos").classList.add("hidden");

    // Exibe o formulário selecionado
    if (formType === "event") {
        document.getElementById("formEvent").classList.remove("hidden");
        fetchEventos();
    } else if (formType === "menu") {
        document.getElementById("formMenu").classList.remove("hidden");
    } else if (formType === "candidatos") {
        document.getElementById("formCandidatos").classList.remove("hidden");
        fetchVagas(); 
    }
}

// Função para buscar e exibir vagas de garçom associadas ao buffet logado
function fetchVagas() {
    console.log("Chamando fetchVagas"); 

    const idBuffet = localStorage.getItem('userId'); 
    if (!idBuffet) {
        console.error("ID do buffet não encontrado no localStorage.");
        alert("Erro: ID do buffet não encontrado.");
        return;
    }

    fetch(`http://localhost:8080/api/vagas?idBuffet=${idBuffet}`)
        .then(response => {
            if (!response.ok) throw new Error(`Erro HTTP: ${response.status}`);
            return response.json();
        })
        .then(data => {
            console.log("Dados de vagas recebidos:", data); 
            renderVagas(data); 
        })
        .catch(error => console.error('Erro ao buscar vagas:', error));
}

// Função para renderizar as vagas na div correspondente
function renderVagas(vagas) {
    const container = document.getElementById('candidatosContainer');
    if (!container) {
        console.error("Elemento 'candidatosContainer' não encontrado.");
        return;
    }

    container.innerHTML = ''; 

    vagas.forEach(vaga => {
        const vagaDiv = document.createElement('div');
        vagaDiv.className = 'vaga';

        const vagaContent = `
            <h2>Cargo: ${vaga.cargo}</h2>
            <p><strong>Descrição:</strong> ${vaga.descricaoVaga}</p>
            <p><strong>Data e Jornada de Trabalho:</strong> ${vaga.jornadaTrabalho}</p>
            <p><strong>Endereço:</strong> ${vaga.rua}, ${vaga.numero} - ${vaga.bairro}, CEP: ${vaga.cep}</p>
        `;
        vagaDiv.innerHTML = vagaContent;

        if (vaga.status !== "fechado") {
            const fecharVagaButton = document.createElement('button');
            fecharVagaButton.textContent = 'Fechar Vaga';
            fecharVagaButton.className = 'close-vaga-button';
            fecharVagaButton.onclick = () => fecharVaga(vaga.idVaga, vagaDiv);

            vagaDiv.appendChild(fecharVagaButton);
        }

        const candidatosDiv = document.createElement('div');
        candidatosDiv.className = 'candidatos';
        candidatosDiv.innerHTML = `<p><strong>Candidatos para esta vaga:</strong></p>`;

        fetchCandidatosPorVaga(vaga.idVaga, candidatosDiv);

        vagaDiv.appendChild(candidatosDiv);
        container.appendChild(vagaDiv);
    });
}


// Função para fechar uma vaga e atualizar o status para "fechado"
function fecharVaga(idVaga) {
    fetch(`http://localhost:8080/api/vagas/${idVaga}/fechar`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        }
    })
    .then(response => {
        if (!response.ok) throw new Error(`Erro HTTP: ${response.status}`);
        return response.text(); 
    })
    .then(message => {
        alert(message);
        fetchVagas();
    })
    .catch(error => {
        console.error('Erro ao fechar a vaga:', error);
        alert(`Erro ao fechar a vaga: ${error.message}`);
    });
}


// Função para buscar candidatos para uma vaga específica
function fetchCandidatosPorVaga(idVaga, candidatosDiv, vagaStatus) {
    console.log("Buscando candidatos para a vaga com id:", idVaga);

    fetch(`http://localhost:8080/api/candidaturas/vaga/${idVaga}`)
        .then(response => {
            if (response.status === 404) {
                console.log(`Nenhuma candidatura encontrada para a vaga ${idVaga}`);
                renderCandidatos([], candidatosDiv); 
                return [];
            }
            if (!response.ok) throw new Error(`Erro HTTP: ${response.status}`);
            return response.json();
        })
        .then(candidatos => {
            console.log(`Candidatos para a vaga ${idVaga}:`, candidatos);

            const candidatosFiltrados = vagaStatus === "fechado"
                ? candidatos.filter(candidato => candidato.status === "Aceito")
                : candidatos;

            renderCandidatos(candidatosFiltrados, candidatosDiv);
        })
        .catch(error => {
            console.error(`Erro ao buscar candidatos para a vaga ${idVaga}:`, error);
        });
}

// Função para renderizar os candidatos dentro da div de uma vaga
function renderCandidatos(candidatos, container) {
    if (candidatos.length === 0) {
        container.innerHTML += "<p>Nenhum candidato aprovado para esta vaga.</p>";
        return;
    }

    candidatos.forEach(candidato => {
        const candidatoDiv = document.createElement('div');
        candidatoDiv.className = 'candidato-card';

        const candidatoContent = `
            <p><strong>Nome:</strong> ${candidato.nome}</p>
            <p><strong>Telefone:</strong> ${candidato.telefone}</p>
            <p><strong>Status:</strong> <span id="status-${candidato.idCandidatura}">${candidato.status}</span></p>
        `;
        candidatoDiv.innerHTML = candidatoContent;

        if (candidato.status === "Pendente" && container.closest('.vaga').status !== "fechado") {
            const aceitarButton = document.createElement('button');
            aceitarButton.textContent = "Aceitar";
            aceitarButton.className = 'accept-button';
            aceitarButton.onclick = () => atualizarStatus(candidato.idCandidatura, "Aceito");

            const recusarButton = document.createElement('button');
            recusarButton.textContent = "Recusar";
            recusarButton.className = 'decline-button';
            recusarButton.onclick = () => atualizarStatus(candidato.idCandidatura, "Recusado");

            candidatoDiv.appendChild(aceitarButton);
            candidatoDiv.appendChild(recusarButton);
        }

        container.appendChild(candidatoDiv);
    });
}

// Função para atualizar o status do candidato no banco de dados
function atualizarStatus(idCandidatura, novoStatus) {
    fetch(`http://localhost:8080/api/candidaturas/${idCandidatura}/atualizar-status`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: novoStatus })
    })
    .then(response => {
        if (!response.ok) throw new Error(`Erro HTTP: ${response.status}`);
        return response.json();
    })
    .then(() => {
        document.getElementById(`status-${idCandidatura}`).textContent = novoStatus;

        const candidatoCard = document.getElementById(`status-${idCandidatura}`).parentElement.parentElement;
        candidatoCard.querySelectorAll('.accept-button, .decline-button').forEach(button => button.remove());
        alert(`Status atualizado para ${novoStatus}`);
    })
    .catch(error => {
        console.error('Erro ao atualizar o status:', error);
        alert(`Erro ao atualizar o status: ${error.message}`);
    });
}

// Função de exemplo para buscar eventos
function fetchEventos() {
    console.log("fetchEventos foi chamada");
}

// Função para buscar e destacar a palavra na tela
function search() {
    const query = document.getElementById("searchBar").value.trim().toLowerCase(); 

    if (!query) {
        alert("Por favor, insira um termo para busca.");
        return;
    }

    // Remove destaques anteriores
    document.querySelectorAll('.highlight').forEach(element => {
        element.outerHTML = element.innerHTML; 
    });

    const elements = document.querySelectorAll('body *:not(script):not(style)'); 
    let found = false;

    elements.forEach(element => {
        // Verifica se o elemento possui texto e se contém o termo buscado
        if (element.innerText && element.innerText.toLowerCase().includes(query)) {
            const regex = new RegExp(`(${query})`, 'gi'); 

            element.innerHTML = element.innerHTML.replace(regex, '<span class="highlight">$1</span>');

            if (!found) {
                document.querySelector('.highlight').scrollIntoView({ behavior: 'smooth', block: 'center' });
                found = true;
            }
        }
    });

    if (!found) {
        alert("Nenhum item correspondente encontrado.");
    }
}

// Evento de busca
document.getElementById("searchButton").addEventListener("click", searchAndHighlight);

const style = document.createElement('style');
style.innerHTML = `
    .highlight {
        background-color: yellow;
        font-weight: bold;
        color: red;
    }
`;
document.head.appendChild(style);
