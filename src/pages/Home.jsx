
import React from 'react';
import SEO from '../components/SEO';
import Hero from '../components/Hero';
import FeatureCard from '../components/FeatureCard';
import { motion } from 'framer-motion';
import LiquidChrome from '../components/ui/LiquidChrome';
import {
  FileText, Zap, ShieldCheck, Image, Cpu,
  FileArchive
} from 'lucide-react';

// Features data
const features = [
  {
    icon: <FileText />,
    title: 'File Conversion',
    description: 'Effortlessly convert documents, videos, and audio files between various formats.',
  },
  {
    icon: <FileArchive />,
    title: 'Powerful Compression',
    description: 'Reduce file sizes without compromising quality for easier storage and sharing.',
  },
  {
    icon: <ShieldCheck />,
    title: 'Data Encryption',
    description: 'Secure your sensitive files with robust encryption before you share them.',
  },
  {
    icon: <Image />,
    title: 'Image Tools',
    description: 'Resize, crop, and optimize your images in bulk with our powerful toolset.',
  },
  {
    icon: <FileText />,
    title: 'PDF Utilities',
    description: 'Merge, split, and edit PDF documents with ease.',
  },
  {
    icon: <Cpu />,
    title: 'AI-Powered Features',
    description: 'Leverage AI to intelligently enhance your files and automate complex tasks.',
  },
];

const Home = () => {
  return (
    <SEO title="BadalRoop - The Ultimate File Toolkit" description="The ultimate toolkit for seamless file conversion, compression, and enhancement. Powerful, fast, and secure.">
      <div className="w-full bg-primary-deep-red text-white">
        <Hero />

        {/* Features Section */}
        <section id="features" className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-4xl font-extrabold">Powerful Features</h2>
              <p className="mt-4 text-lg text-text-muted">
                Everything you need to manage your digital files, all in one place.
              </p>
            </div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {features.map((feature, index) => (
                <FeatureCard key={feature.title} {...feature} index={index} />
              ))}
            </motion.div>
          </div>
        </section>

        {/* Screenshots Section */}
        <section id="screenshots" className="py-20 bg-card-bg/50">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <h2 className="text-4xl font-extrabold">See It In Action</h2>
                    <p className="mt-4 text-lg text-text-muted">
                        A glimpse into the clean and intuitive interface of BadalRoop.
                    </p>
                </div>
                <div className="flex justify-center">
                    <img 
                        src={'./src/assets/screenshot-1.png'} 
                        alt="Badalroop Screenshot" 
                        className="rounded-lg shadow-2xl border-4 border-border-faint max-w-4xl w-full"
                    />
                    {/* This is a placeholder. You can build a carousel here */}
                </div>
                 <p className='text-center text-text-muted mt-4'>PLACEHOLDER - REPLACE with actual screenshots or a carousel component.</p>
            </div>
        </section>

      </div>
    </SEO>
  );
};

export default Home;
