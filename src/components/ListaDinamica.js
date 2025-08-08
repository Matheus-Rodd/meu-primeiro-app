import React, { useState } from 'react';

function ListaDinamica() {
  const [frutas, setFrutas] = useState(['Maçã', 'Banana', 'Uva']);

  function adicionarFruta() {
    setFrutas([...frutas, 'Jatobá']);
  }

  return (
    <div style={{ margin: '16px auto', width: '300px', textAlign: 'center' }}>
      <ul>
        {frutas.map((fruta, idx) => (
          <li key={idx}>{fruta}</li>
        ))}
      </ul>
      <button onClick={adicionarFruta}>Adicionar Fruta</button>
    </div>
  );
}

export default ListaDinamica;