import React, { useState } from 'react';
import './Contador.css';

function Contador() {
  const [contador, setContador] = useState(0);

  return (
    <div className="contador-demo">
      <h2>Contador: {contador}</h2>
      <button onClick={() => setContador(contador + 1)}>+</button>
      <button onClick={() => setContador(contador > 0 ? contador - 1 : 0)}>-</button>
      <button onClick={() => setContador(0)}>Resetar</button>
      {contador > 10 && <p>O contador passou de 10!</p>}
    </div>
  );
}

export default Contador;