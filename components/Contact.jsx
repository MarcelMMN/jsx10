import React from 'react';

function Contact() {
  const styles = {
    container: {
      padding: '40px 20px',
      backgroundColor: '#1a1a1a',
      color: '#ffffff',
      fontFamily: 'sans-serif',
      textAlign: 'center',
      margin: '0 auto',
      borderRadius: '8px'
    },
    title: {
      fontSize: '32px',
      marginBottom: '10px',
    },
    email: {
      color: '#aaa',
      fontSize: '16px',
      marginBottom: '30px',
    },
    form: {
      display: 'flex',
      flexDirection: 'column',
      gap: '15px',
    },
    input: {
      padding: '12px',
      borderRadius: '6px',
      border: '1px solid #333',
      backgroundColor: '#222',
      color: '#ffffff',
      fontSize: '16px',
    },
    textarea: {
      padding: '12px',
      borderRadius: '6px',
      border: '1px solid #333',
      backgroundColor: '#222',
      color: '#ffffff',
      fontSize: '16px',
      fontFamily: 'sans-serif',
    },
    button: {
      padding: '12px',
      borderRadius: '6px',
      border: 'none',
      backgroundColor: '#007bff',
      color: '#ffffff',
      fontSize: '16px',
      fontWeight: 'bold',
      cursor: 'pointer',
      transition: 'background-color 0.2s',
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Contact Me</h2>
      <p style={styles.email}>Email: random@gmail.com</p>
      
      <form 
        style={styles.form} 
        onSubmit={(e) => { e.preventDefault(); alert('Message sent!'); }}
      >
        <input 
          type="text" 
          placeholder="Your Name" 
          required 
          style={styles.input} 
        />
        <input 
          type="email" 
          placeholder="Your Email" 
          required 
          style={styles.input} 
        />
        <textarea 
          placeholder="Your Message" 
          required 
          style={styles.textarea} 
        ></textarea>
        <button 
          type="submit" 
          style={styles.button}
        >
          Send Message
        </button>
      </form>
    </div>
  );
}

export default Contact;