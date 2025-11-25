let cardContainer = document.querySelector(".card-container")
let dados = [];

async function carregarDados() {
    // Se os dados já foram carregados, não faz nada.
    if (dados.length > 0) return;

    try {
        let resposta = await fetch("data.json");
        dados = await resposta.json();
    } catch (error) {
        console.error("Erro ao carregar os dados:", error);
    }
}

async function iniciarBusca() {
    await carregarDados(); // Garante que os dados foram carregados

    const termoBusca = document.getElementById("campo-busca").value.toLowerCase();
    const resultados = dados.filter(dado => 
        String(dado.titulo).toLowerCase().includes(termoBusca) ||
        dado.subtitulo.toLowerCase().includes(termoBusca) ||
        dado.descricao.toLowerCase().includes(termoBusca)
    );
    renderizarCards(resultados);    
}

function renderizarCards(cardsParaRenderizar) {
    cardContainer.innerHTML = ""; // Limpa os resultados anteriores
    for (let dado of cardsParaRenderizar) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.titulo}</h2>
        <p>${dado.subtitulo}</p>
        <p>${dado.descricao}</p>
        <a href="${dado.link}">Saiba mais</a>
        `
        cardContainer.appendChild(article);
    }
}

// Carrega os dados assim que a página é aberta para otimizar a busca
carregarDados();