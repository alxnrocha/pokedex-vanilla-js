const BASE_URL = 'https://pokeapi.co/api/v2/pokemon';

/**
 * Busca os dados de um Pokémon pelo ID ou nome.
 * @param {number|string} id
 * @returns {Promise<Object|null>}
 */
export const getPokemonData = async (id) => {
    try {
        const res = await fetch(`${BASE_URL}/${id}`);
        if (!res.ok) throw new Error(`Pokémon ${id} não encontrado`);
        return await res.json();
    } catch (error) {
        console.error(`Erro ao buscar Pokémon ${id}:`, error);
        return null;
    }
};

/**
 * Busca múltiplos Pokémon com IDs aleatórios únics (entre 1 i 150).
 * @param {number} count
 * @returns {Promise<Object[]>}
 */
export const fetchMultiplePokemons = async (count) => {
    try {
        const ids = new Set();
        while (ids.size < count) {
            ids.add(Math.floor(Math.random() * 150) + 1);
        }
        const promises = Array.from(ids).map(id => getPokemonData(id));
        const results = await Promise.all(promises);
        return results.filter(Boolean);
    } catch (error) {
        console.error('Erro ao carregar Pokémon em lote:', error);
        return [];
    }
};