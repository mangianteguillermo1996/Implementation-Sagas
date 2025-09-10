import { Provider } from "react-redux"
import { store } from "./store/index"
import { Contador } from "./component/Contador"
import { Pokemon } from "./component/Pokemon"


export const App = () => {
  

  return (
    <Provider store={store}>
      <h1>Redux</h1>
      {/*<Contador />*/}
      <Pokemon />
    </Provider>
  )
}

