import { fetchMultiplePokemons } from './pokeService.js';

const combatContainer = document.getElementById('combat-container');
const resultText = document.getElementById('combat-result');
const resetBtn = document.getElementById('reset-btn');

const TYPE_COLORS = {
    fire: '#F08030', water: '#6890F0', grass: '#78C850',
    electric: '#F8D030', psychic: '#F85888', ice: '#98D8D8',
    dragon: '#7038F8', dark: '#705848', fairy: '#EE99AC',
    normal: '#A8A878', fighting: '#C03028', flying: '#A890F0',
    poison: '#A040A0', ground: '#E0C068', rock: '#B8A038',
    bug: '#A8B820', ghost: '#705898', steel: '#B8B8D0',
};
const getTypeColor = (type) => TYPE_COLORS[type] || '#888';

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let currentPokemons = [];

/**
 * Lògica de combat bidireccional:
 * - Cada Pokémon ataca a l'altre.
 * - Dany = max(1, atac_atacant - defensa_defensor)
 * - El que causa més dany guanya. En cas d'empat, es comparen els HP.
 */
const calculateCombat = (p1, p2) => {
    const dmg1 = Math.max(1, parseInt(p1.attack) - parseInt(p2.defense));
    const dmg2 = Math.max(1, parseInt(p2.attack) - parseInt(p1.defense));

    if (dmg1 > dmg2) return { winner: p1.name, loser: p2.name, dmg1, dmg2, draw: false };
    if (dmg2 > dmg1) return { winner: p2.name, loser: p1.name, dmg1, dmg2, draw: false };

    // Empat: desempat per HP
    if (parseInt(p1.hp) > parseInt(p2.hp)) return { winner: p1.name, loser: p2.name, dmg1, dmg2, draw: false, tiebreak: true };
    if (parseInt(p2.hp) > parseInt(p1.hp)) return { winner: p2.name, loser: p1.name, dmg1, dmg2, draw: false, tiebreak: true };

    return { draw: true, dmg1, dmg2 };
};

const showResult = (result) => {
    if (result.draw) {
        resultText.innerHTML = `🤝 <span style="color:#e67e22">Empat! Ambdós fan ${result.dmg1} de dany!</span>`;
    } else if (result.tiebreak) {
        resultText.innerHTML = `🏆 <span style="color:#27ae60">${result.winner}</span> guanya per desempat de HP!<br>
            <small>Dany: ${result.winner.split(' ')[0]} ${result.dmg1} | ${result.loser.split(' ')[0]} ${result.dmg2}</small>`;
    } else {
        resultText.innerHTML = `🏆 <span style="color:#27ae60">${result.winner}</span> derrota a <span style="color:#e74c3c">${result.loser}</span>!<br>
            <small>Dany infligit: ${result.winner} → ${result.dmg1} | ${result.loser} → ${result.dmg2}</small>`;
    }
    resetBtn.style.display = 'block';
};

const createFlipCard = (pokemon) => {
    const { name, sprites, stats, types } = pokemon;
    const image = sprites.other['official-artwork'].front_default || sprites.front_default;
    const attack = stats[1].base_stat;
    const defense = stats[2].base_stat;
    const hp = stats[0].base_stat;
    const primaryType = types[0].type.name;
    const typeColor = getTypeColor(primaryType);

    const typeBadges = types
        .map(t => `<span class="type-badge" style="background:${getTypeColor(t.type.name)}">${t.type.name}</span>`)
        .join('');

    const scene = document.createElement('div');
    scene.classList.add('card-scene');

    scene.innerHTML = `
        <div class="card-inner"
            data-name="${name}"
            data-attack="${attack}"
            data-defense="${defense}"
            data-hp="${hp}"
            data-type="${primaryType}">
            <div class="card-face card-front" style="--type-color:${typeColor}">
                <div class="card-type-bg" style="background:${typeColor}22"></div>
                <img src="${image}" alt="${name}"
                    onerror="this.src='https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png'">
                <h3>${name}</h3>
                <div class="type-badges">${typeBadges}</div>
                <div class="card-stats">
                    <span>❤️ ${hp}</span>
                    <span>⚔️ ${attack}</span>
                    <span>🛡️ ${defense}</span>
                </div>
            </div>
            <div class="card-face card-back">
                <div class="pokeball-icon">⚪</div>
                <h2>?</h2>
                <p>Selecciona!</p>
            </div>
        </div>
    `;

    scene.addEventListener('click', function () {
        if (lockBoard) return;
        // Prevent clicking the same card twice
        if (this === firstCard) return;

        const cardInner = this.querySelector('.card-inner');
        cardInner.classList.add('is-flipped');
        this.classList.add('selected');

        if (!firstCard) {
            firstCard = this;
            return;
        }

        secondCard = this;
        lockBoard = true;

        const d1 = firstCard.querySelector('.card-inner').dataset;
        const d2 = secondCard.querySelector('.card-inner').dataset;
        const result = calculateCombat(d1, d2);

        setTimeout(() => showResult(result), 600);
    });

    combatContainer.appendChild(scene);
};

const showLoadingSkeletons = (count) => {
    combatContainer.innerHTML = '';
    for (let i = 0; i < count; i++) {
        const sk = document.createElement('div');
        sk.classList.add('card-scene', 'skeleton-card');
        sk.innerHTML = `<div class="card-inner"><div class="card-face card-back skeleton-pulse"><h2>...</h2></div></div>`;
        combatContainer.appendChild(sk);
    }
};

const startCombat = async () => {
    resultText.innerHTML = '';
    resetBtn.style.display = 'none';
    firstCard = null;
    secondCard = null;
    lockBoard = false;

    showLoadingSkeletons(10);
    const pokemons = await fetchMultiplePokemons(10);
    currentPokemons = pokemons;
    combatContainer.innerHTML = '';
    pokemons.forEach(createFlipCard);
};

resetBtn.addEventListener('click', startCombat);

startCombat();