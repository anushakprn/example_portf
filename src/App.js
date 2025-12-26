import React from 'react';
import './App.css';
import { motion } from 'framer-motion';
import Header from './components/Header';
import Summary from './components/Summary';
import Education from './components/Education';
import TechnicalSkills from './components/TechnicalSkills';
import Workshops from './components/Workshops';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Extracurricular from './components/Extracurricular';
import Contact from './components/Contact';

function App() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.div 
      className="App"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <Header />
      <main>
        <motion.div variants={itemVariants}><Summary /></motion.div>
        <motion.div variants={itemVariants}><Education /></motion.div>
        <motion.div variants={itemVariants}><TechnicalSkills /></motion.div>
        <motion.div variants={itemVariants}><Workshops /></motion.div>
        <motion.div variants={itemVariants}><Projects /></motion.div>
        <motion.div variants={itemVariants}><Certificates /></motion.div>
        <motion.div variants={itemVariants}><Extracurricular /></motion.div>
        <motion.div variants={itemVariants}><Contact /></motion.div>
      </main>
    </motion.div>
  );
}

export default App;