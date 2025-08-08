import React, { useState } from 'react';

function BotaoToggle() {
  const [ligado, setLigado] = useState(true);

  return (
    <button
      onClick={() => setLigado(!ligado)}
      style={{
        backgroundColor: ligado ? '#4caf50' : '#f44336',
        color: 'white',
        padding: '10px 24px',
        border: 'none',
        borderRadius: '4px',
        fontSize: '1.2rem',
        cursor: 'pointer'
      }}
    >
      {ligado ? 'ON' : 'OFF'}
    </button>
  );
}

export default BotaoToggle;