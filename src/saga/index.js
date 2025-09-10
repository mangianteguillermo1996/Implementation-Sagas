// ../saga/index.js (o como lo tengas)
import { all } from 'redux-saga/effects'
import { pokemonSaga } from './saga' // tus watchers

export default function* rootSaga() {
  yield all([pokemonSaga()])
}
