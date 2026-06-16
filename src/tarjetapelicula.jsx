const TarjetaPelicula = ({ cantidadEntradas }) => {
  const precioPorEntrada = 4500;
  const totalAPagar = precioPorEntrada * (parseInt(cantidadEntradas) || 0);

  return (
    <div style={{ 
      border: '1px solid #ddd', 
      borderRadius: '8px', 
      padding: '20px', 
      maxWidth: '400px', 
      margin: '0 auto', 
      textAlign: 'center', 
      boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
      backgroundColor: '#fff'
    }}>
      <img 
        src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500&auto=format&fit=crop&q=60" 
        alt="Toy Story" 
        style={{ width: '100%', borderRadius: '8px', height: '250px', objectFit: 'cover' }}
      />
      
      <h2 style={{ margin: '15px 0 10px 0', color: '#333' }}>Toy Story</h2>
      
      <p style={{ fontSize: '1.1em', margin: '5px 0' }}>
        <strong>Precio por entrada:</strong> ${precioPorEntrada.toLocaleString('es-CL')}
      </p>
      
      <p style={{ fontSize: '1.1em', margin: '5px 0' }}>
        <strong>Entradas:</strong> {cantidadEntradas || 0}
      </p>
      
      <h3 style={{ 
        color: '#e50914', 
        borderTop: '1px solid #eee', 
        paddingTop: '15px', 
        marginTop: '15px',
        fontSize: '1.4em'
      }}>
        Total a pagar: ${totalAPagar.toLocaleString('es-CL')}
      </h3>
    </div>
  );
};

export default TarjetaPelicula;


