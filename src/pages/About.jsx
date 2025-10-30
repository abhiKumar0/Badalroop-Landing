
import React from 'react';
import SEO from '../components/SEO';
import TeamCard from '../components/TeamCard';

// PLACEHOLDER - REPLACE with your team's information
const teamMembers = [
  {
    avatar: 'https://cdn-icons-png.flaticon.com/128/12492/12492587.png',
    name: 'Abhishek',
    role: 'Frontend + Backend Developer',
    responsibilities: 'API & Image Processing',
    github: 'https://github.com/example',
    linkedin: 'https://linkedin.com/in/example',
  },
  {
    avatar: 'https://cdn-icons-png.flaticon.com/128/12492/12492587.png',
    name: 'Ronit',
    role: 'Frontend + UI/UX Developer',
    responsibilities: 'UI Design & Frontend Development & File Encryption',
    github: 'https://github.com/ronit-086',
    linkedin: 'https://linkedin.com/in/ronitkhanuja',
  },
    {
    avatar: 'https://cdn-icons-png.flaticon.com/128/12492/12492587.png',
    name: 'Aaditya',
    role: 'Backend Developer',
    responsibilities: 'File conversion & Compression',
    github: 'https://github.com/Aaditya01Sehgal',
    linkedin: 'https://linkedin.com/in/aaditya01sehgal',
  },
];

const About = () => {
  return (
    <SEO title="About the BadalRoop Team" description="Learn more about the team behind BadalRoop and our mission.">
      <div className="w-full bg-primary-deep-red text-white pt-24">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl font-extrabold">About Us</h1>
            <p className="mt-4 text-lg text-text-muted">
              We are a passionate team of developers and designers dedicated to creating high-quality software that makes a difference.
            </p>
          </div>

          <div className="mt-16">
            <h2 className="text-3xl font-bold text-center mb-8 text-accent-gold">Our Team</h2>
            <div className="flex flex-wrap justify-center gap-8">
              {teamMembers.map((member) => (
                <TeamCard key={member.name} {...member} />
              ))}
            </div>
          </div>

          <div className="mt-16 max-w-4xl mx-auto bg-card-bg border border-border-faint rounded-lg p-8">
            <h2 className="text-3xl font-bold text-center mb-8 text-accent-gold">Our Story</h2>
            <p className="text-text-muted text-center">
              BadalRoop started as a small project to solve a simple problem: file management is often a hassle. We wanted to build a single, powerful tool to handle all the common tasks we face daily. From converting video files for a presentation, to compressing images for a website, to securing documents before sharing them. Our goal is to create an intuitive, fast, and reliable application for everyone.
            </p>
          </div>

        </div>
      </div>
    </SEO>
  );
};

export default About;
