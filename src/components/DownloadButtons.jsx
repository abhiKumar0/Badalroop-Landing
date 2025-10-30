
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
// import { Linux, Apple, Windows } from '../assets';
import Linux from '../assets/linux.png';
import Apple from '../assets/apple.png';
import Windows from '../assets/windows.png';
import { detectPlatform } from '../utils/platform';

// PLACEHOLDER - REPLACE with your actual download links
const platforms = [
  {
    id: 'windows',
    name: 'Windows',
    icon: Windows,
    link: 'https://example.com/downloads/badalroop-setup-1.0.0-win.exe',
  },
  {
    id: 'mac',
    name: 'macOS',
    icon: Apple,
    link: 'https://example.com/downloads/badalroop-1.0.0-mac.dmg',
  },
  {
    id: 'linux',
    name: 'Linux',
    icon: Linux,
    link: 'https://example.com/downloads/badalroop-1.0.0-linux.AppImage',
  },
];

const DownloadButtons = () => {
  const [currentPlatform, setCurrentPlatform] = useState('unknown');

  useEffect(() => {
    setCurrentPlatform(detectPlatform());
  }, []);

  const handleDownload = (url) => {
    console.log(`Downloading from: ${url}`);
    window.open(url, '_blank');
  };

  return (
    <div className="flex  gap-3 w-full max-w-2xl mx-auto px-4">
      {platforms.map((platform, index) => {
        const isCurrentPlatform = currentPlatform === platform.id;
        return (
          <motion.div
            key={platform.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            whileHover={{ 
              scale: 1.02,
              transition: { duration: 0.2 }
            }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleDownload(platform.link)}
            className={`
              relative overflow-hidden rounded-xl cursor-pointer
              ${isCurrentPlatform 
                ? 'bg-linear-to-r from-accent-gold/20 to-yellow-600/20 border-2 border-accent-gold/50 shadow-md shadow-accent-gold/20' 
                : 'bg-white/5 border border-white/10 hover:border-white/30'}
              backdrop-blur-md transform transition-all duration-300
            `}
          >
            <div className="flex items-center p-4 gap-4">
              {/* Platform Logo */}
              <div className={`
                p-2 rounded-xl shrink-0 transition-all duration-300
                ${isCurrentPlatform 
                  ? 'bg-accent-gold/10' 
                  : 'bg-white/5'}
              `}>
                <img 
                  src={platform.icon} 
                  alt={platform.name} 
                  className={`
                    w-10 h-10 object-contain transition-transform duration-300
                    ${isCurrentPlatform ? 'brightness-110' : 'brightness-90 hover:brightness-110'}
                  `}
                />
              </div>

              {/* Content */}
              <div className="grow">
                <div className="flex items-center gap-3">
                  <h3 className="text-lg font-bold text-white">{platform.name}</h3>
                  {isCurrentPlatform && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-xs px-2 py-0.5 rounded-full bg-accent-gold/20 text-accent-gold font-medium"
                    >
                      Recommended
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}


export default DownloadButtons;
