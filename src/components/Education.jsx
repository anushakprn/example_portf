import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaSchool, FaCalendarAlt } from 'react-icons/fa';

const Education = () => {
  const educationData = [
    {
      institution: "Mohan Babu University (MBU) – Tirupati, A.P",
      degree: "Bachelor of Technology (B.Tech.) in Data Science",
      date: "Expected: May 2026",
      gpa: "GPA: 8.5/10.0",
      icon: <FaGraduationCap />,
      color: "#667eea"
    },
    {
      institution: "Sree Gudibandi Somireddy Junior College – Guntur, A.P",
      degree: "MPC (Mathematics, Physics, Chemistry)",
      date: "May 2022",
      gpa: "Score: 750/1000",
      icon: <FaSchool />,
      color: "#48bb78"
    }
  ];

  const educationVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section className="section">
      <h2 className="section-title">
        <FaGraduationCap /> EDUCATION
      </h2>
      <motion.div 
        className="section-content"
        variants={educationVariants}
        initial="hidden"
        animate="visible"
      >
        {educationData.map((edu, index) => (
          <motion.div 
            key={index}
            className="education-item"
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
          >
            <div className="education-header">
              <div className="education-icon" style={{ color: edu.color }}>
                {edu.icon}
              </div>
              <div className="education-details">
                <h3 className="institution">{edu.institution}</h3>
                <p>{edu.degree}</p>
                <div className="education-meta">
                  <span className="date">
                    <FaCalendarAlt /> {edu.date}
                  </span>
                  <span className="gpa">{edu.gpa}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Education;