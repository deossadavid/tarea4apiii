const pokedex = document.getElementById("pokedex");
const filtersContainer = document.getElementById("filters");

const totalPokemons = 151;

let allPokemons = [];
let selectedTypes = [];

// Lista oficial de tipos
const typesList = [
    "normal","fire","water","grass","electric","ice","fighting",
    "poison","ground","flying","psychic","bug","rock",
    "ghost","dark","dragon","steel","fairy"
];

// 🔥 Crear botones de filtro
function createFilterButtons() {

    // Botón ver todos
    const allBtn = document.createElement("button");
    allBtn.textContent = "VER TODOS";
    allBtn.addEventListener("click", () => {
        selectedTypes = [];
        updateButtons();
        renderPokemons();
    });
    filtersContainer.appendChild(allBtn);

    // Botones por tipo
    typesList.forEach(type => {
        const button = document.createElement("button");
        button.textContent = type.toUpperCase();
        button.classList.add(`type-${type}`);

        button.addEventListener("click", () => {
            toggleType(type);
            updateButtons();
            renderPokemons();
        });

        button.dataset.type = type;
        filtersContainer.appendChild(button);
    });
}

// 🔥 Activar / desactivar tipo
function toggleType(type) {
    if (selectedTypes.includes(type)) {
        selectedTypes = selectedTypes.filter(t => t !== type);
    } else {
        selectedTypes.push(type);
    }
}

// 🔥 Actualizar estilos activos
function updateButtons() {
    const buttons = filtersContainer.querySelectorAll("button");

    buttons.forEach(btn => {
        const type = btn.dataset.type;

        if (selectedTypes.includes(type)) {
            btn.style.opacity = "1";
            btn.style.transform = "scale(1.1)";
        } else {
            btn.style.opacity = "0.6";
            btn.style.transform = "scale(1)";
        }
    });
}

// 🔥 Fetch individual
async function fetchPokemon(id) {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    return await response.json();
}

// 🔥 Cargar todos
async function loadPokemons() {
    for (let i = 1; i <= totalPokemons; i++) {
        const pokemon = await fetchPokemon(i);
        allPokemons.push(pokemon);
    }

    renderPokemons();
}

// 🔥 Render dinámico con filtro
function renderPokemons() {
    pokedex.innerHTML = "";

    let filtered = allPokemons;

    if (selectedTypes.length > 0) {
        filtered = allPokemons.filter(pokemon =>
            pokemon.types.some(t =>
                selectedTypes.includes(t.type.name)
            )
        );
    }

    filtered.forEach(createCard);
}

// 🔥 Crear tarjeta
function createCard(pokemon) {
    const card = document.createElement("div");
    card.classList.add("card");

    const types = pokemon.types.map(t =>
        `<span class="type type-${t.type.name}">
            ${t.type.name}
        </span>`
    ).join("");

    card.innerHTML = `
        <div class="number">#${pokemon.id.toString().padStart(3, "0")}</div>
        <img src="${pokemon.sprites.other["official-artwork"].front_default}" />
        <div class="name">${pokemon.name.toUpperCase()}</div>
        <div class="types">${types}</div>
    `;

    pokedex.appendChild(card);
}

let lastScroll = 0;
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > lastScroll && currentScroll > 100) {
        // Bajando
        header.classList.add("hide");
    } else {
        // Subiendo
        header.classList.remove("hide");
    }

    lastScroll = currentScroll;
});

createFilterButtons();
loadPokemons();