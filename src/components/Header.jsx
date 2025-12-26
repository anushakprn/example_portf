import React from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaLinkedin, FaPhone } from 'react-icons/fa';

const Header = () => {
  return (
    <motion.header 
      className="header"
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <motion.div 
        className="profile-container"
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        <img 
          src="/images/profile.jpg" 
          alt="Joseph Stalin Reddy Kandula" 
          className="profile-image"
          onError={(e) => {
            e.target.style.display = 'none';
          }}
        />
        <div className="profile-info">
          <h1 className="name">JOSEPH STALIN REDDY KANDULA</h1>
          <p className="subtitle">Data Science Student | Analytical Thinker | Aspiring Data Professional</p>
        </div>
      </motion.div>
      <div className="contact-links">
        <motion.a 
          href="mailto:kandulastalinreddy@gmail.com"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <FaEnvelope /> kandulastalinreddy@gmail.com
        </motion.a>
        <motion.a 
          href="https://www.linkedin.com/in/stalin-reddy-k-282189321/" 
          target="_blank" 
          rel="noopener noreferrer"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <FaLinkedin /> LinkedIn Profile
        </motion.a>
        <motion.a 
          href="tel:+916301467373"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <FaPhone /> +91 6301467373
        </motion.a>
      </div>
    </motion.header>
  );
};

export default Header;