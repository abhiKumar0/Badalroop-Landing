
import React from 'react';
import { Github, Linkedin } from 'lucide-react';

const TeamCard = ({ avatar, name, role, responsibilities, github, linkedin }) => {
  return (
    <div className="bg-card-bg border border-border-faint rounded-lg p-6 text-center transform hover:scale-105 transition-transform duration-300">
      <img
        src={avatar} // PLACEHOLDER - REPLACE with actual avatar
        alt={`${name}'s avatar`}
        className="w-24 h-24 rounded-full mx-auto mb-4 bg-gray-700 object-cover"
      />
      <h3 className="text-xl font-bold text-accent-gold">{name}</h3>
      <p className="text-text-muted mb-2">{role}</p>
      <p className="text-sm text-white/80 mb-4">{responsibilities}</p>
      <div className="flex justify-center space-x-4">
        {github && (
          <a href={github} target="_blank" rel="noopener noreferrer" aria-label={`${name}'s GitHub`}>
            <Github className="text-text-muted hover:text-accent-gold transition-colors" />
          </a>
        )}
        {linkedin && (
          <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${name}'s LinkedIn`}>
            <Linkedin className="text-text-muted hover:text-accent-gold transition-colors" />
          </a>
        )}
      </div>
    </div>
  );
};

export default TeamCard;
