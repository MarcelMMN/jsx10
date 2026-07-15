import React from 'react';

function About({ name, age, city, university }) {
  const styles = {
    container: {
      padding: '40px 20px',
      backgroundColor: '#1a1a1a',
      color: '#ffffff',
      fontFamily: 'sans-serif',
      textAlign: 'center',
    },
    title: {
      fontSize: '32px',
      marginBottom: '20px',
    },
    text: {
      fontSize: '18px',
      margin: '10px 0',
      color: '#cccccc',
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>About Me</h2>
      <p style={styles.text}>My name is {name}.</p>
      <p style={styles.text}>I'm {age} years old.</p>
      <p style={styles.text}>I live in {city}.</p>
      <p style={styles.text}>I study in {university} university.</p>
    </div>
  );
}

export default About;