import React from 'react';
import { motion } from 'framer-motion';

// Reusable PricingCard Component
const PricingCard = ({ title, price, period, description, features, checkoutLink, isPopular, variants }) => {
  const handleClick = () => {
    if (checkoutLink) {
      window.open(checkoutLink, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <motion.a
      href={checkoutLink}
      target="_blank"
      rel="noopener noreferrer"
      className="block bg-gray-900/50 backdrop-blur rounded-xl p-8 border border-gray-800 relative cursor-pointer transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_25px_rgba(99,102,241,0.6)] hover:border-indigo-500/50 no-underline"
      variants={variants}
      whileHover={{ y: -5 }}
      onClick={(e) => {
        e.preventDefault();
        handleClick();
      }}
    >
      {isPopular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
          Most Popular
        </div>
      )}

      <h3 className="text-2xl font-bold mb-4 text-white">
        {title}
      </h3>

      <div className="text-4xl font-bold mb-4 text-white">
        {price}
        <span className="text-lg text-gray-400">{period}</span>
      </div>

      <p className="text-gray-400 mb-6">{description}</p>

      <ul className="space-y-3 text-gray-300 text-left">
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-center">
            <span className="text-green-500 mr-3">✓</span> {feature}
          </li>
        ))}
      </ul>
    </motion.a>
  );
};

const PricingSection = () => {
  const plans = [
    {
      id: 'solo',
      title: 'Solo',
      price: '$25',
      period: '/lifetime',
      description: 'Perfect for individuals',
      features: ['1 device', 'All features', 'Free updates'],
      checkoutLink: 'https://buy.polar.sh/polar_cl_vU7etW8WI1XJL1WHg1DULj93uZZudJ1XTrgtc2fAA7M',
      isPopular: false
    },
    {
      id: 'personal',
      title: 'Personal',
      price: '$39',
      period: '/lifetime',
      description: 'Great for power users',
      features: ['2 devices', 'All features', 'Priority support'],
      checkoutLink: 'https://buy.polar.sh/polar_cl_401xIWxpmgizQiVbdopV4rgKfOGt4bckq8eaC2bCnCL',
      isPopular: true
    },
    {
      id: 'extended',
      title: 'Extended',
      price: '$49',
      period: '/lifetime',
      description: 'For professionals',
      features: ['3 devices', 'All features', 'Premium support'],
      checkoutLink: 'https://buy.polar.sh/polar_cl_fbrvtu3rH81qp8K2SWvKcm7eWf97w8bhFajOL3M5xrd',
      isPopular: false
    }
  ];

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
    <section id="pricing" className="px-6 py-20 lg:px-8 overflow-hidden">
      <motion.div
        className="max-w-7xl mx-auto text-center"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.h2
          className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent"
          variants={itemVariants}
        >
          Simple, Transparent Pricing
        </motion.h2>
        <motion.p
          className="text-xl text-gray-300 mb-16 max-w-3xl mx-auto"
          variants={itemVariants}
        >
          One-time payment, lifetime access. No subscriptions, no hidden fees.
        </motion.p>

        <motion.div
          className="grid md:grid-cols-3 gap-8 mb-12"
          variants={containerVariants}
        >
          {plans.map((plan) => (
            <PricingCard
              key={plan.id}
              title={plan.title}
              price={plan.price}
              period={plan.period}
              description={plan.description}
              features={plan.features}
              checkoutLink={plan.checkoutLink}
              isPopular={plan.isPopular}
              variants={itemVariants}
            />
          ))}
        </motion.div>

        <motion.div className="mb-8" variants={itemVariants}>
          <p className="text-gray-400 text-lg">
            🛡️ 14-day money-back guarantee
          </p>
        </motion.div>

        <motion.div
          className="mt-12 max-w-4xl mx-auto"
          variants={itemVariants}
        >
          <img
            src="/img/Pro Upgrade.webp"
            alt="Pro Upgrade"
            className="rounded-xl shadow-xl border border-white/10 w-full"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default PricingSection;