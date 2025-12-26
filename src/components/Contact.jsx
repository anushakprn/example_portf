import React from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaLinkedin, FaMapMarkerAlt, FaPhone } from 'react-icons/fa';

const Contact = () => {
  const contactInfo = [
    {
      icon: <FaEnvelope />,
      label: "Email",
      value: "kandulastalinreddy@gmail.com",
      href: "mailto:kandulastalinreddy@gmail.com",
      color: "#667eea"
    },
    {
      icon: <FaLinkedin />,
      label: "LinkedIn",
      value: "linkedin.com/in/stalin-reddy-k-282189321",
      href: "https://www.linkedin.com/in/stalin-reddy-k-282189321/",
      color: "#0077b5"
    },
    {
      icon: <FaPhone />,
      label: "Phone",
      value: "+91 6301467373",
      href: "tel:+916301467373",
      color: "#48bb78"
    },
    {
      icon: <FaMapMarkerAlt />,
      label: "Location",
      value: "Guntur, India",
      color: "#f56565"
    }
  ];

  const contactVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section className="section">
      <h2 className="section-title">
        <FaEnvelope /> CONTACT
      </h2>
      <motion.div 
        className="contact-grid"
        variants={contactVariants}
        initial="hidden"
        animate="visible"
      >
        {contactInfo.map((contact, index) => (
          <motion.div
            key={index}
            className="contact-item"
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="contact-icon" style={{ color: contact.color }}>
              {contact.icon}
            </div>
            <div className="contact-details">
              <h4>{contact.label}</h4>
              {contact.href ? (
                <a href={contact.href} target="_blank" rel="noopener noreferrer">
                  {contact.value}
                </a>
              ) : (
                <span>{contact.value}</span>
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>
      <motion.div 
        className="copyright"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        <p>
          © {new Date().getFullYear()} Joseph Stalin Reddy Kandula. All rights reserved.
        </p>
      </motion.div>
    </section>
  );
};

export default Contact;