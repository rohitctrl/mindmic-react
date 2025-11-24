import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import FeaturesSection from './components/FeaturesSection';
import PricingSection from './components/PricingSection';
// DemoSection removed on 2025-11-24
import Footer from './components/Footer';
import useInteractiveEffects from './hooks/useInteractiveEffects';
import './index.css';

function App() {
  useInteractiveEffects();

  return (
    <div className="bg-gray-950 text-white min-h-screen">
      <Navigation />
      <Hero />
      <FeaturesSection />
      <PricingSection />
      {/* DemoSection removed on 2025-11-24 */}
      <Footer />
    </div>
  );
}

export default App;