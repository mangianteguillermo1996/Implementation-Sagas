import { DECREMENT, DECREMENT_5, INCREMENT, INCREMENT_5, RESET } from "../types"

export const incrementar     = () => ({ type: INCREMENT })
export const incrementar_5   = (cantidad = 5) => ({ type: INCREMENT_5, payload: cantidad })
export const decrementar     = () => ({ type: DECREMENT })
export const decrementar_5   = (cantidad = 5) => ({ type: DECREMENT_5, payload: cantidad })
export const reset           = () => ({ type: RESET })