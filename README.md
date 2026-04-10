# Pokédex JS

Interactive Pokédex and battle simulator built with vanilla HTML, CSS, and JavaScript using ES Modules.

## Features

### Pokédex (`index.html`)
- Loads 10 random Pokémon from the [PokéAPI](https://pokeapi.co/) on each visit
- Displays official artwork, number, name, types (color-coded), and stat bars (HP, Attack, Defense)
- **Real-time search** by name
- **Detail view** via the `+ Info` button: shows all stats, weight, height, and abilities
- **Skeleton loading** animation while fetching data from the API

### Battle (`combat.html`)
- Generates 10 random Pokémon cards face-down
- Click to flip cards and select 2 Pokémon
- **Bidirectional battle system**: both Pokémon attack and defend
  - Damage = max(1, Attacker_Attack − Defender_Defense)
  - Winner is determined by highest damage dealt
  - Tie-breaker by HP
- Detailed result showing damage from each side
- **New Game** button to reset the battle

## Project Structure

```
pokedex-js/
├── index.html          # Main page — Pokédex
├── combat.html         # Battle page
├── css/
│   └── style.css       # All styles (organized by section)
└── js/
    ├── pokeService.js  # PokéAPI service (fetchMultiplePokemons, getPokemonData)
    ├── script.js       # Pokédex logic (cards, detail view, search)
    └── combat.js       # Battle logic (flip cards, damage calculation, result)
```

## Tech Stack

| Technology | Usage |
|---|---|
| HTML5 | Semantic page structure |
| CSS3 | Layout, animations, 3D flip cards, skeleton loading |
| JavaScript ES Modules | Modular architecture with `import/export` |
| PokéAPI (REST) | Pokémon data |
| Google Fonts | `Press Start 2P` (headings), `Roboto` (body) |

## Running Locally

ES Modules require a local server to work correctly (direct `file://` won't work due to CORS restrictions):

```bash
# Option 1: Python
python3 -m http.server 8080

# Option 2: Node.js
npx serve .

# Option 3: VS Code
# Install the "Live Server" extension and click "Go Live"
```

Then open `http://localhost:8080` in your browser.

## Academic Project

Built as part of a Frontend Development course (UOC — Universitat Oberta de Catalunya).
