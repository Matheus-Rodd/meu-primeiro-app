import React, { useState } from 'react';

function CartaoPerfil() {
  const [curtidas, setCurtidas] = useState(0);

  return (
    <div style={{
      border: '1px solid #ccc',
      borderRadius: '8px',
      padding: '16px',
      width: '250px',
      textAlign: 'center',
      margin: '16px auto'
    }}>
      <img
        src="https://wallpapers.com/images/high/meme-profile-picture-2rhxt0ddudotto63.webp"
        alt="Perfil"
        style={{
          borderRadius: '50%',
          width: '80px',
          height: '80px',
          objectFit: 'cover'
        }}
      />
      <h3>Maria Silva</h3>
      <p>Desenvolvedora Front-end apaixonada por React!</p>
      <button onClick={() => setCurtidas(curtidas + 1)}>
        Curtir ({curtidas})
      </button>
    </div>
  );
}

export default CartaoPerfil;
