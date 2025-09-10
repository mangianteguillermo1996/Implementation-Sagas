import { setPokemons, setError, startLoadingPokemons } from "../reducers/pokemonSlice";

export const getPokemons = (page = 0) => {
    return async (dispatch) => {
        dispatch(startLoadingPokemons());
        try {
            const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=10&offset=${page * 10}`);
            const data = await res.json();
            // normalizo payload
            const names = data.results.map(p => p.name);
            dispatch(setPokemons({ pokemons: names, page: page + 1 }));
        } catch (error) {
            dispatch(setError(error.message || "Error cargando pokemons"));
        }
    };
};