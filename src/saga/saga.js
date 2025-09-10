import { call, put, takeLatest } from "redux-saga/effects";
import { setPokemons, setError, startLoadingPokemons } from "../reducers/pokemonSlice";

const fetchPokemon = async (page = 0) => {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=10&offset=${page * 10}`);
  return res.json();
};

function* getPokemons(action) {
  const p = action.payload;
  const page = typeof p === "number" ? p : (p?.page ?? 0); // 👈 soporta ambas
  try {
    yield put(startLoadingPokemons());
    const data = yield call(fetchPokemon, page);
    const names = data.results.map((x) => x.name);
    yield put(setPokemons({ pokemons: names, page: page + 1 }));
  } catch (e) {
    yield put(setError(e.message || "Error cargando pokemons"));
  }
}

export function* pokemonSaga() {
  yield takeLatest("pokemon/getPokemons", getPokemons);
}
