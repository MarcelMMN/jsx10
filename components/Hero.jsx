import React from 'react';

function Hero() {
  const styles = {
    container: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '60px 20px',
      backgroundColor: '#1a1a1a',
      color: '#ffffff',
      fontFamily: 'sans-serif',
      textAlign: 'center',
    },
    image: {
      width: '150px',
      height: '150px',
      borderRadius: '50%',
      objectFit: 'cover',
      marginBottom: '20px',
      backgroundColor: '#333', 
    },
    title: {
      fontSize: '40px',
      margin: '0 0 10px 0',
    },
    subtitle: {
      fontSize: '24px',
      color: '#00adb5',
      margin: '0 0 15px 0',
    },
    description: {
      color: '#cccccc',
      maxWidth: '600px',
      fontSize: '16px'
    }
  };

  return (
    <div style={styles.container}>
      <img 
        style={styles.image} 
        src="https://media.cnn.com/api/v1/images/stellar/prod/200531140156-10-george-floyd-art.jpg?q=w_1110,c_fill" 
        alt="Avatar" 
      />
      <h1 style={styles.title}>Marcel Matejak-Niemczuk</h1>
      <h2 style={styles.subtitle}>React developer</h2>
      <p style={styles.description}>I love creating fun websites</p>
    </div>
  );
}

export default Hero;