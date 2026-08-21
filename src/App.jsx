import React, { useState, useEffect } from 'react';

function App() {
  const [pokemons, setPokemons] = useState([]);
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://pokeapi.co/api/v2/pokemon?limit=100')
      .then((res) => res.json())
      .then(async (data) => {
        const detailed = await Promise.all(
          data.results.map(async (p) => {
            const res = await fetch(p.url);
            return await res.json();
          })
        );
        setPokemons(detailed);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div>Chargement...</div>;
  }

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h1 style={{ textAlign: 'center' }}>pokemon top 100</h1>

      {}
      <div>
        {pokemons.map((p) => (
          <div 
            key={p.id}
            onClick={() => setSelectedPokemon(p)}
            style={{ 
              border: '2px solid #ccc', 
              borderRadius: '8px', 
              padding: '15px', 
              margin: '15px 0', 
              textAlign: 'center', 
              cursor: 'pointer',
              backgroundColor: '#2a3b4c'
            }}
          >
            <div style={{ fontSize: '0.9rem', color: '#aaa' }}>#{p.id}</div>
            <img src={p.sprites.front_default} alt={p.name} style={{ display: 'block', margin: '0 auto', width: '96px', height: '96px' }} />
            <h2 style={{ textTransform: 'capitalize', margin: '10px 0 5px 0', color: '#fff' }}>{p.name}</h2>
            <p style={{ margin: '0', color: '#ddd' }}>{p.types.map(t => t.type.name).join(', ')}</p>
          </div>
        ))}
      </div>

      {}
      {selectedPokemon && (
        <div 
          onClick={() => setSelectedPokemon(null)}
          style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.6)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            style={{ background: 'white', padding: '30px', borderRadius: '10px', textAlign: 'center', color: '#000' }}
          >
            <button onClick={() => setSelectedPokemon(null)} style={{ float: 'right', cursor: 'pointer' }}>X</button>
            <img src={selectedPokemon.sprites.front_default} alt={selectedPokemon.name} style={{ width: '120px', height: '120px' }} />
            <h2 style={{ textTransform: 'capitalize' }}>{selectedPokemon.name}</h2>
            <p><strong>Type :</strong> {selectedPokemon.types.map(t => t.type.name).join(', ')}</p>
            <p><strong>Taille :</strong> {selectedPokemon.height / 10} m</p>
            <p><strong>Poids :</strong> {selectedPokemon.weight / 10} kg</p>
            <p><strong>Expérience :</strong> {selectedPokemon.base_experience} XP</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;