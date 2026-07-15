import React from 'react';

function Footer() {
  const styles = {
    footer: {
      padding: '20px',
      backgroundColor: '#111111',
      color: '#888888',
      fontFamily: 'sans-serif',
      textAlign: 'center',
      borderTop: '1px solid #222',
      fontSize: '14px',
      marginTop: '40px'
    },
    text: {
      margin: 0
    }
  };

  return (
    <footer style={styles.footer}>
      <p style={styles.text}>&copy; 2026 Marcel Matejak-Niemczuk. All rights reserved.</p>
    </footer>
  );
}

export default Footer;