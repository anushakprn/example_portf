import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaDatabase, FaChartBar, FaBrain, FaTools } from 'react-icons/fa';

const TechnicalSkills = () => {
  const skills = [
    {
      title: "Programming & Data Handling",
      icon: <FaCode />,
      skills: ["Python", "SQL"],
      color: "#667eea"
    },
    {
      title: "Libraries & Visualization",
      icon: <FaChartBar />,
      skills: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Tableau", "Power BI"],
      color: "#764ba2"
    },
    {
      title: "Database Management",
      icon: <FaDatabase />,
      skills: ["SQL Queries", "ETL Processes"],
      color: "#48bb78"
    },
    {
      title: "Machine Learning",
      icon: <FaBrain />,
      skills: ["Scikit-learn", "TensorFlow", "OpenCV"],
      color: "#f56565"
    },
    {
      title: "Tools & Technologies",
      icon: <FaTools />,
      skills: ["Git", "Jupyter", "VS Code", "Excel"],
      color: "#ed8936"
    }
  ];

  const skillVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section className="section">
      <h2 className="section-title">
        <FaCode /> TECHNICAL SKILLS
      </h2>
      <div className="skills-container">
        {skills.map((category, index) => (
          <motion.div
            key={index}
            className="skill-category"
            variants={skillVariants}
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 10px 30px rgba(0,0,0,0.15)"
            }}
            style={{ borderColor: category.color }}
          >
            <div className="skill-header">
              <div className="skill-icon" style={{ color: category.color }}>
                {category.icon}
              </div>
              <h4>{category.title}</h4>
            </div>
            <ul>
              {category.skills.map((skill, i) => (
                <motion.li 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  {skill}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default TechnicalSkills;