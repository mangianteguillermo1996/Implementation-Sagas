import { createAction, createSlice } from "@reduxjs/toolkit";

const initialState = { isLoading: false, page: 0, pokemons: [], error: null };

const pokemonSlice = createSlice({
  name: "pokemon",
  initialState,
  reducers: {
    startLoadingPokemons: (state) => { state.isLoading = true; state.error = null; },
    setPokemons: (state, action) => {
      state.isLoading = false;
      const { pokemons, page } = action.payload;
      state.pokemons = [...state.pokemons, ...pokemons];
      state.page = page;
    },
    setError: (state, action) => { state.isLoading = false; state.error = action.payload || "Error"; },
  },
});

export const { startLoadingPokemons, setPokemons, setError } = pokemonSlice.actions;
export default pokemonSlice; // usás .reducer en el store

// 👇 ESTA es la acción que escucha la saga
export const fetchPokemons = createAction("pokemon/getPokemons");
