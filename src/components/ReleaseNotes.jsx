
import React from 'react';

// PLACEHOLDER - REPLACE with actual release data
const releases = [
  {
    version: '1.0.0',
    date: '2025-10-29',
    notes: [
      'Initial release of BadalRoop.',
      'Features: File conversion, basic image compression.',
      'Supported Platforms: Windows, macOS.',
    ],
  },
  {
    version: '0.9.0-beta',
    date: '2025-10-15',
    notes: [
      'Added PDF tools and encryption features.',
      'Improved UI and performance.',
    ],
  },
  {
    version: '0.8.0-alpha',
    date: '2025-09-28',
    notes: [
      'Internal alpha testing.',
    ],
  },
];

const ReleaseNotes = () => {
  return (
    <div className="w-full max-w-4xl mx-auto mt-12">
      <h2 className="text-3xl font-bold text-center mb-8 text-white">Release Notes</h2>
      <div className="space-y-8">
        {releases.map((release) => (
          <div key={release.version} className="p-6 rounded-lg bg-card-bg border border-border-faint shadow-lg">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-xl font-semibold text-accent-gold">Version {release.version}</h3>
              <time className="text-sm text-text-muted">{release.date}</time>
            </div>
            <ul className="list-disc list-inside text-text-muted space-y-1">
              {release.notes.map((note, index) => (
                <li key={index}>{note}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReleaseNotes;
