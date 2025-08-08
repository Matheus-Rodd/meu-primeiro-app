import React, { useState } from 'react';

function InputControlado() {
  const [texto, setTexto] = useState('');

  return (
    <div style={{ margin: '16px auto', width: '300px', textAlign: 'center' }}>
      <input
        type="text"
        value={texto}
        onChange={e => setTexto(e.target.value)}
        placeholder="Digite algo..."
        style={{ padding: '8px', width: '80%' }}
      />
      <p>{texto}</p>
    </div>
  );
}

export default InputControlado;