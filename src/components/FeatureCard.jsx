
import React from 'react';
import { motion } from 'framer-motion';
import LiquidEther from './ui/LiquidEther';

const FeatureCard = ({ icon, title, description, index }) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: index * 0.1,
        duration: 0.5,
      },
    },
  };

  return (
    <motion.div
      variants={cardVariants}
      className="bg-card-bg border  border-border-faint rounded-lg  text-center relative p-6"
    >
      {/* <LiquidEther

        colors={['#5227FF', '#FF9FFC', '#B19EEF']}

        mouseForce={20}

        cursorSize={100}

        isViscous={true}

        viscous={30}

        iterationsViscous={32}

        iterationsPoisson={32}

        resolution={0.5}

        isBounce={false}

        autoDemo={true}

        autoSpeed={0.5}

        autoIntensity={2.2}

        takeoverDuration={0.25}

        autoResumeDelay={3000}

        autoRampDuration={0.6}

      /> */}
      <div className="inline-block p-4 bg-gradient-to-r from-accent-gold/20 to-red-900/30 rounded-full mb-4">
        {React.cloneElement(icon, { size: 32, className: 'text-accent-gold' })}
      </div>
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-text-muted">{description}</p>
    </motion.div>
  );
};

export default FeatureCard;
