import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchPokemons } from "../reducers/pokemonSlice"; // 👈 acción que oye la saga

export const Pokemon = () => {
  const { isLoading, page, pokemons = [], error } = useSelector((s) => s.pokemon);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchPokemons({ page: 0 }));   // 👈 pasá un objeto
  }, [dispatch]);

  return (
    <>
      <h2>Pokemon</h2>

      {isLoading && <p>Cargando...</p>}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}

      <ul>
        {pokemons.map((name, i) => (
          <li key={`${name}-${i}`}>{name}</li>
        ))}
      </ul>

      <button
        disabled={isLoading}
        onClick={() => dispatch(fetchPokemons({ page }))}  // 👈 no uses getPokemons()
      >
        Cargar más
      </button>
    </>
  );
};