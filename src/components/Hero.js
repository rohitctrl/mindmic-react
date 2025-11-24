import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  const scrollToPricing = () => {
    const element = document.getElementById('pricing');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <section id="hero" className="relative px-6 pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden min-h-screen flex flex-col justify-center">
      {/* Background */}
      <div className="absolute inset-0 bg-black"></div>

      <motion.div
        className="relative max-w-5xl mx-auto text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Hero text blocks removed on 2025-11-24 */}

        {/* Video Section - Now at Top */}
        <motion.div
          className="mb-8"
          variants={itemVariants}
        >
          <img
            src="/output_ultimate.gif"
            alt="Mindmic Demo"
            className="rounded-xl shadow-xl border border-white/10 w-full"
          />
        </motion.div>

        {/* CTA Buttons - Under Video */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          variants={itemVariants}
        >
          <motion.a
            href="/MindMic.dmg"
            download
            className="px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold inline-block text-center"
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(59, 130, 246, 0.5)" }}
            whileTap={{ scale: 0.95 }}
          >
            Download Free Trial
          </motion.a>
          <motion.button
            onClick={scrollToPricing}
            className="px-8 py-4 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg font-semibold"
            whileHover={{ scale: 1.05, backgroundColor: "rgba(55, 65, 81, 1)" }}
            whileTap={{ scale: 0.95 }}
          >
            Buy Lifetime Access
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;