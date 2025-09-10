import { configureStore } from '@reduxjs/toolkit'
import contadorSlice from '../reducers/contadorSlice'
import pokemonSlice from '../reducers/pokemonSlice'
import createSagaMiddleware from 'redux-saga'
import rootSaga from '../saga'

const sagaMiddleware = createSagaMiddleware()

export const store = configureStore({
  reducer: {
    contador: contadorSlice.reducer,
    pokemon: pokemonSlice.reducer,
  },
  // ✅ Monta saga y (opcional) desactiva thunk si no lo usás
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ thunk: false }).concat(sagaMiddleware),
})

sagaMiddleware.run(rootSaga)

