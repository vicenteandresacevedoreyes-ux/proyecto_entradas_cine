import { useState } from 'react'; 
import Encabezado from './Encabezado';
import TarjetaPelicula from './TarjetaPelicula';

function App() {
  const [entradas, setEntradas] = useState(0);

  const handleInputChange = (e) => {
    const valor = e.target.value;
    if (valor >= 0) {
      setEntradas(valor);
    }
  };

  return (
    <div style={{ 
      fontFamily: 'Arial, sans-serif', 
      padding: '20px', 
      maxWidth: '600px', 
      margin: '40px auto',
      backgroundColor: '#f4f4f9',
      borderRadius: '10px',
      boxShadow: '0 2px 5px rgba(0,0,0,0.05)'
    }}>
      <Encabezado />

      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        gap: '10px', 
        marginBottom: '30px', 
        background: '#e9e9f0', 
        padding: '15px', 
        borderRadius: '8px' 
      }}>
        <label htmlFor="entradas" style={{ fontWeight: 'bold', fontSize: '1.1em' }}>
          N° de entradas:
        </label>
        <input
          id="entradas"
          type="number"
          value={entradas}
          onChange={handleInputChange}
          min="0"
          style={{ 
            padding: '8px', 
            width: '70px', 
            borderRadius: '4px', 
            border: '1px solid #ccc', 
            textAlign: 'center', 
            fontSize: '1.1em',
            fontWeight: 'bold'
          }}
        />
      </div>

      <TarjetaPelicula cantidadEntradas={entradas} />
    </div>
  );
}

export default App;

