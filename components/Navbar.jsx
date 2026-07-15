import React from 'react';

function Navbar() {
  const styles = {
    navbar: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '15px 30px',
      backgroundColor: '#928787ce',
      fontFamily: 'sans-serif',
    },
    logo: {
      height: '200px',
      width: '200px',
      borderRadius: '8px',
    },
    linksContainer: {
      display: 'flex',
      gap: '20px',
    },
    link: {
      color: '#ffffff',
      textDecoration: 'none',
      fontSize: '30px',
    }
  };

  return (
    <nav style={styles.navbar}>
      <div>
        <img 
          style={styles.logo} 
          src="https://img.freepik.com/premium-photo/creative-professional-logo-design-services-elevate-your-brand-identity-recognition_947814-97383.jpg" 
          alt="PortfolioLogo" 
        />
      </div>
      <div style={styles.linksContainer}>
        <a style={styles.link} href="#home">Home</a>
        <a style={styles.link} href="#about">About</a>
        <a style={styles.link} href="#skills">Skills</a>
        <a style={styles.link} href="#projects">Projects</a>
        <a style={styles.link} href="#contact">Contact</a>
      </div>
    </nav>
  );
}

export default Navbar;