const Encabezado = () => {
  return (
    <header style={{ 
      textAlign: 'center', 
      backgroundColor: '#1a1a1a', 
      color: 'white', 
      padding: '20px', 
      borderRadius: '8px', 
      marginBottom: '20px' 
    }}>
      <h1 style={{ margin: '0 0 5px 0', color: '#ffcc00' }}>CineChue</h1>
      <p style={{ margin: 0, fontStyle: 'italic', fontSize: '1.2em' }}>¡La mejor cartelera!</p>
    </header>
  );
};

export default Encabezado;

