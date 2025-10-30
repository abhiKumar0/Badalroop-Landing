
import React from 'react';
import { Link } from 'react-router-dom';

// Use the SVG as an image source to avoid rendering it as a React component
import logoUrl from '../assets/logo.svg';
import { X } from 'lucide-react';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary-deep-red/50 border-t border-border-faint py-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-center gap-2 mb-4">
              <img src={logoUrl} alt="BadalRoop logo" className="h-8 w-8" />
              <span className="text-xl font-bold text-white">BadalRoop</span>
            </div>
            <p className="text-text-muted text-sm text-center md:text-left">
              © {year} BadalRoop. All rights reserved.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4 text-center md:text-left">Quick Links</h3>
            <ul className="text-text-muted flex space-x-6 text-center md:text-left">
              <li>
                <Link to="/" className="hover:text-accent-gold transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-accent-gold transition-colors">About</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
