import { createSlice } from '@reduxjs/toolkit';

const initialState = { contador: 0 };

export const contadorSlice = createSlice({
  name: 'contador',
  initialState,
  reducers: {
    incrementar: (state) => { state.contador += 1; },
    incrementar_5: (state, action) => { state.contador += action.payload; },
    decrementar: (state) => { state.contador -= 1; },
    decrementar_5: (state, action) => { state.contador -= action.payload; },
    reset: (state) => { state.contador = 0; },
  },
});

// Action creators
export const {
  incrementar,
  incrementar_5,
  decrementar,
  decrementar_5,
  reset,
} = contadorSlice.actions;

// Exportás el slice para usar `.reducer` en el store
export default contadorSlice;
