import React from 'react';
import { motion } from 'framer-motion';
import { FaGamepad, FaPodcast, FaChess, FaFilm, FaTrophy, FaMusic } from 'react-icons/fa';

const Extracurricular = () => {
  const activities = [
    { name: 'Playing Kabaddi', icon: <FaTrophy />, color: '#f56565' },
    { name: 'Watching Telugu Podcasts', icon: <FaPodcast />, color: '#48bb78' },
    { name: 'Playing Chess', icon: <FaChess />, color: '#ed8936' },
    { name: 'Watching Movies', icon: <FaFilm />, color: '#667eea' },
    { name: 'Gaming', icon: <FaGamepad />, color: '#9f7aea' },
    { name: 'Music Listening', icon: <FaMusic />, color: '#f687b3' }
  ];

  const activityVariants = {
    hidden: { opacity: 0, scale: 0.8, rotate: -10 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: {
        duration: 0.5,
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <section className="section">
      <h2 className="section-title">
        <FaGamepad /> EXTRACURRICULAR ACTIVITIES
      </h2>
      <div className="activities-grid">
        {activities.map((activity, index) => (
          <motion.div
            key={index}
            className="activity-card"
            variants={activityVariants}
            whileHover={{ 
              scale: 1.1,
              rotate: 5,
              boxShadow: "0 15px 35px rgba(0,0,0,0.2)"
            }}
            whileTap={{ scale: 0.95 }}
            style={{ borderColor: activity.color }}
          >
            <div className="activity-icon" style={{ color: activity.color }}>
              {activity.icon}
            </div>
            <span>{activity.name}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Extracurricular;