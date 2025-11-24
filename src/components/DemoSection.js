import React, { useState } from 'react';
import { motion } from 'framer-motion';

const DemoSection = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && isValidEmail(email)) {
      // Store email (in real app, this would send to backend)
      localStorage.setItem('mindmic_notify_email', email);
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setEmail('');
      }, 3000);
    } else {
      alert('Please enter a valid email address.');
    }
  };

  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section id="demo" className="px-6 py-20 lg:px-8 overflow-hidden">
      <motion.div
        className="max-w-4xl mx-auto text-center"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.h2
          className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent"
          variants={itemVariants}
        >
          Full Demo Drops Nov 20
        </motion.h2>
        <motion.p
          className="text-xl text-gray-300 mb-12"
          variants={itemVariants}
        >
          Get ready for the complete walkthrough of Mindmic's features and capabilities.
        </motion.p>
        <motion.div
          className="bg-gray-900/50 backdrop-blur rounded-xl p-8 border border-gray-800 max-w-md mx-auto"
          variants={itemVariants}
        >
          <h3 className="text-2xl font-bold mb-4 text-blue-400">Be the First to Know</h3>
          <p className="text-gray-300 mb-6">
            {isSubmitted ? 'Thank you! We\'ll notify you when the demo goes live.' : 'Get notified when the demo goes live.'}
          </p>
          {!isSubmitted && (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-blue-500 text-white"
                required
              />
              <motion.button
                type="submit"
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Notify Me
              </motion.button>
            </form>
          )}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default DemoSection;