# Pokedex Vanilla JS

An interactive Pokedex and battle simulator built entirely with vanilla HTML, CSS, and JavaScript — no frameworks, no dependencies. Uses ES Modules for clean code organization and the [PokeAPI](https://pokeapi.co/) for real Pokemon data.

## Features

### Pokedex
- Loads 10 random Pokemon (Gen I) on each visit
- Official artwork, stats (HP, Attack, Defense), and color-coded type badges
- Real-time search filter by name
- Detailed view with all stats, weight, height, and abilities
- Skeleton loading animation while fetching data

### Battle Simulator
- 10 face-down cards with 3D flip animation
- Pick 2 Pokemon to battle
- Bidirectional combat — both attack and defend
- Damage formula: `max(1, Attacker_ATK - Defender_DEF)`
- Tiebreak by HP when damage is equal
- Reset button for new rounds

## Tech Stack

| Technology | Usage |
|---|---|
| HTML5 | Semantic structure |
| CSS3 | Grid, flexbox, 3D transforms, skeleton shimmer |
| JavaScript (ES Modules) | Modular architecture with `import`/`export` |
| PokeAPI v2 | Pokemon data source |
| Google Fonts | Press Start 2P + Roboto |

## Running Locally

ES Modules need a local server — opening `index.html` directly won't work due to CORS.

```bash
# Option 1 — Node.js (recommended)
npx serve .

# Option 2 — Python
python3 -m http.server 8080

# Option 3 — VS Code
# Use the "Live Server" extension
```

Then open http://localhost:3000 (or :8080 for Python).

## Project Structure

```
pokedex-vanilla-js/
├── css/
│   └── style.css          # All styles — variables, cards, flip animation, responsive
├── js/
│   ├── pokeService.js     # API layer — getPokemonData(), fetchMultiplePokemons()
│   ├── script.js          # Pokedex UI — cards, detail view, search
│   └── combat.js          # Battle logic — flip, damage calc, results
├── index.html             # Pokedex page
├── combat.html            # Battle page
└── package.json
```

## How It Works

The app follows a service-layer pattern even without a framework:

- **`pokeService.js`** handles all API calls, generates unique random IDs, and filters failed requests
- **`script.js`** builds the Pokedex UI — creates cards from data, manages the detail view via URL params (`?id=25`), and wires up the search filter
- **`combat.js`** manages the battle flow — flips cards with CSS 3D transforms, runs the damage calculation, and displays results with tiebreak logic

## Author

Alexandre Rocha

## License

MIT
