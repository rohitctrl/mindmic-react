import React from 'react';
import { motion } from 'framer-motion';

const FeatureSection = ({ title, description, features, image, imageFirst = false, gradientColors }) => {
  return (
    <section className="px-6 py-20 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className={`grid lg:grid-cols-2 gap-12 items-center ${imageFirst ? 'lg:grid-flow-col-dense' : ''}`}>
          <motion.div
            className={`${imageFirst ? 'lg:order-2' : ''}`}
            initial={{ opacity: 0, x: imageFirst ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className={`text-4xl font-bold mb-6 bg-gradient-to-r ${gradientColors} bg-clip-text text-transparent`}>
              {title}
            </h2>
            <p className="text-xl text-gray-300 mb-6">
              {description}
            </p>
            <ul className="space-y-3 text-gray-400">
              {features.map((feature, index) => (
                <motion.li
                  key={index}
                  className="flex items-center"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.3, duration: 0.5 }}
                >
                  <span className="text-blue-500 mr-3">✓</span> {feature}
                </motion.li>
              ))}
            </ul>
          </motion.div>
          <motion.div
            className={`${imageFirst ? 'lg:order-1' : ''}`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <img
              src={`/img/${image}`}
              alt={title}
              className="rounded-xl shadow-xl border border-white/10 w-full"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const FeaturesSection = () => {
  const features = [
    {
      title: "Offline Transcription",
      description: "Your voice data never leaves your Mac. Process everything locally with state-of-the-art AI models.",
      features: ["100% private & secure", "Real-time processing", "No internet required"],
      image: "Main Dashboard.webp",
      gradientColors: "from-blue-400 to-purple-600"
    },
    {
      title: "Complete History",
      description: "Access all your transcriptions instantly. Search, filter, and export your voice notes with ease.",
      features: ["Instant search", "Export to multiple formats", "Auto-save everything"],
      image: "History.webp",
      imageFirst: true,
      gradientColors: "from-purple-400 to-pink-600"
    },
    {
      title: "Model Performance",
      description: "Choose from multiple AI models optimized for different use cases. Balance speed vs accuracy based on your needs.",
      features: ["Multiple model options", "Performance metrics", "Customizable settings"],
      image: "Model Performace .webp",
      gradientColors: "from-green-400 to-blue-600"
    },
    {
      title: "AI Models",
      description: "Access cutting-edge AI models right on your Mac. No cloud dependencies, no subscription fees.",
      features: ["Latest Whisper models", "Regular updates", "Local processing"],
      image: "AI Models.webp",
      imageFirst: true,
      gradientColors: "from-indigo-400 to-purple-600"
    },
    {
      title: "Download Models",
      description: "Download and manage AI models directly within the app. Choose the perfect model for your needs.",
      features: ["One-click downloads", "Progress tracking", "Auto-update available"],
      image: "Download AI Model.webp",
      gradientColors: "from-cyan-400 to-blue-600"
    },
    {
      title: "Custom Dictionary",
      description: "Add custom words, names, and technical terms. Perfect for specialized vocabulary and industry jargon.",
      features: ["Custom vocabulary", "Improved accuracy", "Import/export support"],
      image: "Dictionary.webp",
      imageFirst: true,
      gradientColors: "from-pink-400 to-purple-600"
    },
    {
      title: "Keyboard Shortcuts",
      description: "Start and stop transcription with custom keyboard shortcuts. Works system-wide on your Mac.",
      features: ["Global shortcuts", "Customizable combos", "App-specific rules"],
      image: "Custom Shortcut.webp",
      gradientColors: "from-orange-400 to-red-600"
    },
    {
      title: "Power Modes",
      description: "Optimize for your specific needs. Choose between speed, accuracy, or balanced modes.",
      features: ["Speed mode", "Accuracy mode", "Balanced mode"],
      image: "Power Modes.webp",
      imageFirst: true,
      gradientColors: "from-yellow-400 to-orange-600"
    },
    {
      title: "Settings & Preferences",
      description: "Fine-tune every aspect of the app. From audio quality to file formats, you're in control.",
      features: ["Audio quality settings", "Export preferences", "Privacy controls"],
      image: "Settings.webp",
      gradientColors: "from-teal-400 to-blue-600"
    }
  ];

  return (
    <div id="features">
      {features.map((feature, index) => (
        <div key={index} className="">
          <FeatureSection {...feature} />
        </div>
      ))}
    </div>
  );
};

export default FeaturesSection;