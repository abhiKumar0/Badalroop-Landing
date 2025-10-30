
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FileText, Zap, ShieldCheck } from 'lucide-react';
import DownloadButtons from './DownloadButtons';
import LiquidChrome from './ui/LiquidChrome';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  const features = [
    { icon: FileText, text: 'Smart File Conversion' },
    { icon: Zap, text: 'Lightning Fast' },
    { icon: ShieldCheck, text: 'Secure Processing' },
  ];

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden py-40">
      
      {/* Animated background elements */}
      <div className="absolute inset-0 z-0">
        <LiquidChrome

          baseColor={[0.3, 0.1, 0]}

          speed={0.3}

          amplitude={0.3}

          interactive={true}

        />
        <div className="absolute inset-0 " />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-0 left-0 w-96 h-96 bg-accent-gold/10 rounded-full filter blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute bottom-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full filter blur-3xl"
        />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 container mx-auto px-4"
      >
        <motion.div
          variants={itemVariants}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <motion.h1 
            className="text-7xl md:text-8xl font-black text-white leading-tight mb-8"
            animate={{ 
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{ 
              duration: 5,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundImage: "linear-gradient(90deg, #ffffff, #facc15, #ffffff)",
              backgroundSize: "200% auto",
            }}
          >
            BadalRoop
          </motion.h1>
          
          <motion.p
            variants={itemVariants} 
            className="mt-6 text-xl md:text-2xl text-text-muted max-w-2xl mx-auto leading-relaxed"
          >
            Transform your files with unmatched power and precision.
            Experience seamless conversion, compression, and enhancement
            in one secure toolkit.
          </motion.p>

          <motion.div 
            variants={itemVariants}
            className="mt-12"
          >
            <h2 className="text-3xl text-accent-gold font-bold mb-8 text-center">Download</h2>
            <DownloadButtons />
            <div className="mt-8 flex justify-center">
              <Link to="/about">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="py-3 px-8 rounded-md bg-white/10 border border-white/20 text-white font-bold backdrop-blur-sm"
                >
                  Learn More
                </motion.button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="flex flex-col items-center space-y-3"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="p-4 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/10"
                >
                  <feature.icon size={24} className="text-accent-gold" />
                </motion.div>
                <p className="text-white/80 font-medium">{feature.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
