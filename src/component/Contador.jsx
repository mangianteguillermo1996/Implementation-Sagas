import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  incrementar_5,
  incrementar,
  decrementar,
  decrementar_5,
  reset,
} from '../reducers/contadorSlice'; // 

export const Contador = () => {
  const value = useSelector((state) => state.contador.contador);
  const dispatch = useDispatch();

  return (
    <>
      <h2>Contador</h2>
      <p>{value}</p>
      <button onClick={() => dispatch(incrementar_5(5))}>+5</button>
      <button onClick={() => dispatch(incrementar())}>+1</button>
      <button onClick={() => dispatch(reset())}>0</button>
      <button onClick={() => dispatch(decrementar())}>-1</button>
      <button onClick={() => dispatch(decrementar_5(5))}>-5</button>
    </>
  );
};
