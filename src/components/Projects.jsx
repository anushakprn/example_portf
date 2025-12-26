import React from 'react';
import { motion } from 'framer-motion';
import { FaProjectDiagram, FaRobot, FaChartBar } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: "Age & Gender Prediction using OpenCV",
      description: "Implemented a CNN to detect gender and age from a single picture of a face using Python and OpenCV.",
      icon: <FaRobot />,
      image: "/images/project1.jpg",
      tech: ["Python", "OpenCV", "CNN"]
    },
    {
      title: "Maharashtra Election Data Analysis",
      description: "Analyzed Maharashtra election dataset to provide data-driven insights about States and constituencies in phase 4 of the Lok Sabha elections.",
      icon: <FaChartBar />,
      image: "/images/project2.jpg",
      tech: ["Python", "Pandas", "Data Analysis"]
    }
  ];

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section className="section">
      <h2 className="section-title">
        <FaProjectDiagram /> PROJECTS
      </h2>
      <div className="section-content">
        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="project-item"
              variants={cardVariants}
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="project-header">
                <div className="project-icon">{project.icon}</div>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="project-image"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>
              <h3 className="project-title">{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tech">
                {project.tech.map((tech, i) => (
                  <span key={i} className="tech-tag">{tech}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;