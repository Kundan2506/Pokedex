const pokemonListEl = document.getElementById('pokemon-list');
const detailContainerEl = document.getElementById('pokemon-detail-container');
const searchInput = document.getElementById('search-input');
const typeFilterEl = document.getElementById('type-filter'); 

let allPokemonData = [];
const POKEMON_COUNT = 151; 

const fetchPokemonData = async (id) => {
    const url = `https://pokeapi.co/api/v2/pokemon/${id}`;
    const response = await fetch(url);
    const data = await response.json();
    return data;
};

const fetchAllPokemon = async () => {
    const promises = [];
    for (let i = 1; i <= POKEMON_COUNT; i++) {
        promises.push(fetchPokemonData(i));
    }
    allPokemonData = await Promise.all(promises);
    displayPokemonList(allPokemonData);
};

const displayPokemonList = (pokemonData) => {
    pokemonListEl.innerHTML = ''; 
    pokemonData.forEach(pokemon => {
        const listItem = document.createElement('div');
        listItem.classList.add('list-item');
        listItem.dataset.id = pokemon.id;
        listItem.innerHTML = `
            <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}">
            <span>${pokemon.name}</span>
        `;
        listItem.addEventListener('click', () => {
            document.querySelectorAll('.list-item').forEach(item => item.classList.remove('active'));
            listItem.classList.add('active');
            displayPokemonDetails(pokemon);
        });
        pokemonListEl.appendChild(listItem);
    });
};

const displayPokemonDetails = (pokemon) => {
    const primaryType = pokemon.types[0].type.name;
    detailContainerEl.className = 'pokemon-detail-container'; 
    detailContainerEl.classList.add(primaryType); 

    detailContainerEl.innerHTML = `
        <div id="detail-content">
            <img id="pokemon-img" src="${pokemon.sprites.other['official-artwork'].front_default}" alt="${pokemon.name}">
            <h2 id="pokemon-name">${pokemon.name} <span id="pokemon-id">#${pokemon.id.toString().padStart(3, '0')}</span></h2>
            <div id="pokemon-types">
                ${pokemon.types.map(typeInfo => `<span class="type-badge badge ${typeInfo.type.name}">${typeInfo.type.name}</span>`).join('')}
            </div>
            <div class="stats-grid">
                <strong>HP</strong>
                <div class="stat-bar"><div class="stat-bar-fill" style="width: ${pokemon.stats[0].base_stat / 2.55}%"></div></div>
                <strong>Attack</strong>
                <div class="stat-bar"><div class="stat-bar-fill" style="width: ${pokemon.stats[1].base_stat / 2.55}%"></div></div>
                <strong>Defense</strong>
                <div class="stat-bar"><div class="stat-bar-fill" style="width: ${pokemon.stats[2].base_stat / 2.55}%"></div></div>
                <strong>Speed</strong>
                <div class="stat-bar"><div class="stat-bar-fill" style="width: ${pokemon.stats[5].base_stat / 2.55}%"></div></div>
            </div>
        </div>
    `;
};

const applyFilters = () => {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedType = typeFilterEl.value;

    let filteredPokemon = allPokemonData;

    if (selectedType !== 'all') {
        filteredPokemon = filteredPokemon.filter(pokemon =>
            pokemon.types.some(typeInfo => typeInfo.type.name === selectedType)
        );
    }

    if (searchTerm) {
        filteredPokemon = filteredPokemon.filter(pokemon =>
            pokemon.name.includes(searchTerm) || pokemon.id.toString().includes(searchTerm)
        );
    }

    displayPokemonList(filteredPokemon);
};

searchInput.addEventListener('input', applyFilters);
typeFilterEl.addEventListener('change', applyFilters);

fetchAllPokemon();