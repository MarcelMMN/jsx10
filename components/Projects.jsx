import React from 'react';
import ProjectCard from './ProjectCard';

import shopphoto from './shop.png'; 
import studentListPhoto from './studentlist.png';

function Projects() {
  const projects = [
    { 
      title: "Shop", 
      description: "Buy fruits and other products", 
      image: shopphoto, 
    },
    { 
      title: "List", 
      description: "Students List", 
      image: studentListPhoto, 
    },
    { 
      title: "Index&Map", 
      description: "First use of Map (I lost photo to it XD)", 
      image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=500",
    }
  ];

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
      marginBottom: '30px',
    },
    grid: {
      display: 'flex',
      justifyContent: 'center',
      flexWrap: 'wrap',
      gap: '20px',
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>My projects</h2>
      <div style={styles.grid}>
        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            image={project.image}
            title={project.title}
            description={project.description}
          />
        ))}
      </div>
    </div>
  );
}

export default Projects;