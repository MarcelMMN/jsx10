import React from 'react';

function ProjectCard({ image, title, description }) {
  const cardStyles = {
    border: '1px solid #333',
    borderRadius: '8px',
    overflow: 'hidden',
    width: '250px',
    backgroundColor: '#222',
    textAlign: 'left',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between'
  };

  const imageStyles = {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
    display: 'block'
  };

  const contentStyles = {
    padding: '15px'
  };

  const titleStyles = {
    margin: '0 0 10px 0',
    fontSize: '20px',
    color: '#fff'
  };

  const textStyles = {
    color: '#aaa',
    fontSize: '14px',
    margin: '0 0 15px 0'
  };

  const buttonContainerStyles = {
    display: 'flex',
    justifyContent: 'flex-start',
    marginTop: '10px'
  };

  const buttonStyles = {
    padding: '8px 12px',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '12px',
    fontWeight: 'bold'
  };

  return (
    <div style={cardStyles}>
      <img 
        src={image} 
        alt={title} 
        style={imageStyles} 
      />
      <div style={contentStyles}>
        <h3 style={titleStyles}>{title}</h3>
        <p style={textStyles}>{description}</p>
        <div style={buttonContainerStyles}>
          <button style={buttonStyles}>View Project</button>
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;