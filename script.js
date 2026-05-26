// ==========================================
// PEGANDO ELEMENTOS DO HTML
// ==========================================

// Input onde o usuário digita
const pokemonInput = document.getElementById("pokemonInput");

// Botão pesquisar
const searchBtn = document.getElementById("searchBtn");

// Botão listar pokemons
const listBtn = document.getElementById("listBtn");

// Div onde os pokemons aparecerão
const pokemonContainer = document.getElementById("pokemonContainer");


// ==========================================
// FUNÇÃO PARA BUSCAR UM POKEMON
// ==========================================

// async significa que a função trabalha com API
async function buscarPokemon() {

    // Pegando valor digitado
    const pokemonName = pokemonInput.value.toLowerCase();

    // Verifica se o input está vazio
    if (pokemonName === "") {

        pokemonContainer.innerHTML = `
            <p class="error">
                Digite o nome de um pokemon.
            </p>
        `;

        return;
    }

    try {

        // Fazendo requisição para API
        const resposta = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${pokemonName}`
        );

        // Se der erro na API
        if (!resposta.ok) {
            throw new Error("Pokemon não encontrado");
        }

        // Convertendo resposta para JSON
        const dados = await resposta.json();

        // Chamando função para mostrar pokemon
        mostrarPokemon(dados);

    } catch (erro) {

        // Tratamento de erro
        pokemonContainer.innerHTML = `
            <p class="error">
                ${erro.message}
            </p>
        `;
    }
}


// ==========================================
// FUNÇÃO PARA LISTAR POKEMONS
// ==========================================

async function listarPokemons() {

    try {

        // Limpando container
        pokemonContainer.innerHTML = "Carregando...";

        // Pegando primeiros 20 pokemons
        const resposta = await fetch(
            "https://pokeapi.co/api/v2/pokemon?limit=20"
        );

        // Convertendo para JSON
        const dados = await resposta.json();

        // Limpando container novamente
        pokemonContainer.innerHTML = "";

        // forEach percorre todos os itens do array
        dados.results.forEach(async (pokemon) => {

            // Busca detalhes do pokemon
            const respostaPokemon = await fetch(pokemon.url);

            // Converte para JSON
            const pokemonDados = await respostaPokemon.json();

            // Mostra pokemon na tela
            criarCard(pokemonDados);

        });

    } catch (erro) {

        // Caso aconteça algum erro
        pokemonContainer.innerHTML = `
            <p class="error">
                Erro ao listar pokemons.
            </p>
        `;
    }
}


// ==========================================
// FUNÇÃO PARA MOSTRAR UM POKEMON
// ==========================================

function mostrarPokemon(pokemon) {

    // Limpa container
    pokemonContainer.innerHTML = "";

    // Cria card
    criarCard(pokemon);
}


// ==========================================
// FUNÇÃO PARA CRIAR CARD
// ==========================================

function criarCard(pokemon) {

    // Criando div
    const card = document.createElement("div");

    // Adicionando classe
    card.classList.add("pokemon-card");

    // Inserindo conteúdo HTML
    card.innerHTML = `
    
        <h2>${pokemon.name}</h2>

        <img src="${pokemon.sprites.front_default}">

        <p>ID: ${pokemon.id}</p>

        <p>Altura: ${pokemon.height}</p>

        <p>Peso: ${pokemon.weight}</p>
    
    `;

    // Adicionando card na tela
    pokemonContainer.appendChild(card);
}


// ==========================================
// EVENTOS DOS BOTÕES
// ==========================================

// Quando clicar no botão pesquisar
searchBtn.addEventListener("click", buscarPokemon);

// Quando clicar no botão listar
listBtn.addEventListener("click", listarPokemons);


// ==========================================
// EXTRA
// PESQUISAR APERTANDO ENTER
// ==========================================

pokemonInput.addEventListener("keypress", function(event) {

    // Se tecla apertada for ENTER
    if (event.key === "Enter") {

        buscarPokemon();
    }
});