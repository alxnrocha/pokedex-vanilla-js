import { fetchMultiplePokemons, getPokemonData } from './pokeService.js';

const pokeContainer = document.getElementById('poke-container');
const searchInput = document.getElementById('search');
const POKEMON_COUNT = 10;

// Mapa de colors per tipus
const TYPE_COLORS = {
    fire: '#F08030',
    water: '#6890F0',
    grass: '#78C850',
    electric: '#F8D030',
    psychic: '#F85888',
    ice: '#98D8D8',
    dragon: '#7038F8',
    dark: '#705848',
    fairy: '#EE99AC',
    normal: '#A8A878',
    fighting: '#C03028',
    flying: '#A890F0',
    poison: '#A040A0',
    ground: '#E0C068',
    rock: '#B8A038',
    bug: '#A8B820',
    ghost: '#705898',
    steel: '#B8B8D0',
};

const getTypeColor = (type) => TYPE_COLORS[type] || '#888';

const showSkeletons = (count) => {
    pokeContainer.innerHTML = '';
    for (let i = 0; i < count; i++) {
        const skeleton = document.createElement('div');
        skeleton.classList.add('pokemon', 'skeleton');
        skeleton.innerHTML = `
            <div class="skeleton-img"></div>
            <div class="skeleton-line short"></div>
            <div class="skeleton-line"></div>
            <div class="skeleton-line medium"></div>
        `;
        pokeContainer.appendChild(skeleton);
    }
};

const createPokemonCard = (pokemon) => {
    const { name, id, sprites, stats, types } = pokemon;
    const image = sprites.other['official-artwork'].front_default || sprites.front_default;
    const attack = stats[1].base_stat;
    const defense = stats[2].base_stat;
    const hp = stats[0].base_stat;
    const primaryType = types[0].type.name;
    const typeColor = getTypeColor(primaryType);

    const typeBadges = types
        .map(t => `<span class="type-badge" style="background:${getTypeColor(t.type.name)}">${t.type.name}</span>`)
        .join('');

    const pokemonEl = document.createElement('div');
    pokemonEl.classList.add('pokemon');
    pokemonEl.style.setProperty('--type-color', typeColor);

    pokemonEl.innerHTML = `
        <div class="img-container">
            <img src="${image}" alt="${name}"
                onerror="this.src='https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png'">
        </div>
        <div class="info">
            <span class="number">#${String(id).padStart(3, '0')}</span>
            <h3 class="name">${name}</h3>
            <div class="type-badges">${typeBadges}</div>
            <div class="stats">
                <div class="stat-row"><span>HP</span><div class="stat-bar"><div style="width:${(hp/255)*100}%; background:${typeColor}"></div></div></div>
                <div class="stat-row"><span>ATQ</span><div class="stat-bar"><div style="width:${(attack/255)*100}%; background:${typeColor}"></div></div></div>
                <div class="stat-row"><span>DEF</span><div class="stat-bar"><div style="width:${(defense/255)*100}%; background:${typeColor}"></div></div></div>
            </div>
            <a href="index.html?id=${id}" class="detail-btn">+ Info</a>
        </div>
    `;
    pokeContainer.appendChild(pokemonEl);
};

const getPokemonDetail = async (id) => {
    showSkeletons(1);
    const data = await getPokemonData(id);
    if (!data) return;

    pokeContainer.innerHTML = '';
    const { name, sprites, stats, types, weight, height, abilities } = data;
    const image = sprites.other['official-artwork'].front_default || sprites.front_default;
    const primaryType = types[0].type.name;
    const typeColor = getTypeColor(primaryType);

    const typeBadges = types
        .map(t => `<span class="type-badge" style="background:${getTypeColor(t.type.name)}">${t.type.name}</span>`)
        .join('');

    const statNames = ['HP', 'Atac', 'Defensa', 'Atac Esp.', 'Def. Esp.', 'Velocitat'];
    const statBars = stats.map((s, i) => `
        <div class="stat-row">
            <span>${statNames[i]}</span>
            <strong>${s.base_stat}</strong>
            <div class="stat-bar"><div style="width:${(s.base_stat/255)*100}%; background:${typeColor}"></div></div>
        </div>
    `).join('');

    const pokemonEl = document.createElement('div');
    pokemonEl.classList.add('pokemon', 'pokemon-detail');
    pokemonEl.style.setProperty('--type-color', typeColor);

    pokemonEl.innerHTML = `
        <div class="img-container detail-img">
            <img src="${image}" alt="${name}"
                onerror="this.src='https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png'">
        </div>
        <div class="info">
            <h2 class="name">${name}</h2>
            <div class="type-badges">${typeBadges}</div>
            <div class="meta">
                <span>⚖️ ${weight / 10} kg</span>
                <span>📏 ${height / 10} m</span>
            </div>
            <div class="stats">${statBars}</div>
            <a href="index.html" class="detail-btn back-btn">← Tornar</a>
        </div>
    `;
    pokeContainer.appendChild(pokemonEl);
};

const init = async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const pokeID = urlParams.get('id');

    if (pokeID) {
        const searchContainer = document.querySelector('.search-container');
        if (searchContainer) searchContainer.style.display = 'none';
        await getPokemonDetail(pokeID);
    } else {
        showSkeletons(POKEMON_COUNT);
        const pokemons = await fetchMultiplePokemons(POKEMON_COUNT);
        pokeContainer.innerHTML = '';
        pokemons.forEach(createPokemonCard);
    }
};

if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        document.querySelectorAll('.pokemon').forEach(card => {
            const nameEl = card.querySelector('.name');
            if (!nameEl) return;
            card.style.display = nameEl.innerText.toLowerCase().includes(term) ? '' : 'none';
        });
    });
}

init();