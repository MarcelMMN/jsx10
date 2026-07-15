import React from 'react';

function Skills({ skillsList }) {
  const styles = {
    container: {
      padding: '40px 20px',
      backgroundColor: '#1e1e1e',
      color: '#ffffff',
      fontFamily: 'sans-serif',
      textAlign: 'center',
    },
    title: {
      fontSize: '32px',
      marginBottom: '20px',
    },
    list: {
      display: 'flex',
      justifyContent: 'center',
      flexWrap: 'wrap',
      gap: '15px',
      listStyleType: 'none',
      padding: 0,
      margin: 0,
    },
    item: {
      backgroundColor: '#2d2d2d',
      padding: '10px 20px',
      borderRadius: '20px',
      fontSize: '16px',
      border: '1px solid #444',
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Skills</h2>
      <ul style={styles.list}>
        {skillsList.map((skill, index) => (
          <li key={index} style={styles.item}>
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Skills;