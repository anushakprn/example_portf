import React from 'react';
import { motion } from 'framer-motion';
import { FaUser } from 'react-icons/fa';

const Summary = () => {
  return (
    <motion.section 
      className="section"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <h2 className="section-title">
        <FaUser /> SUMMARY
      </h2>
      <div className="section-content">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          Detail-oriented data science student with hands-on experience in statistical modeling, 
          machine learning, and data visualization. Skilled in Python, SQL, and data manipulation 
          tools. Seeking opportunities to contribute to impactful projects in a data-driven environment.
        </motion.p>
        <motion.div 
          className="summary-highlights"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <div className="highlight-item">
            <span className="highlight-icon">🎯</span>
            <span>Data Science Enthusiast</span>
          </div>
          <div className="highlight-item">
            <span className="highlight-icon">📊</span>
            <span>Analytical Thinker</span>
          </div>
          <div className="highlight-item">
            <span className="highlight-icon">🚀</span>
            <span>Problem Solver</span>
          </div>
          <div className="highlight-item">
            <span className="highlight-icon">💡</span>
            <span>Innovative Mind</span>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Summary;