import React from 'react';

const Footer = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="px-6 py-12 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <p className="text-gray-400 mb-4">
            Made with ❤️ by an indie maker
          </p>
          <div className="flex justify-center space-x-6 text-gray-400">
            <button
              onClick={() => scrollToSection('features')}
              className="hover:text-white transition-colors"
            >
              Features
            </button>
            <button
              onClick={() => scrollToSection('pricing')}
              className="hover:text-white transition-colors"
            >
              Pricing
            </button>
            <button className="hover:text-white transition-colors">
              Support
            </button>
            <button className="hover:text-white transition-colors">
              Contact
            </button>
          </div>
          <p className="text-gray-500 text-sm mt-6">
            © 2025 Mindmic. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;