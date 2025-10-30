
import React, { useEffect } from 'react';

/**
 * A component to manage SEO-related head tags.
 * It updates the document title and meta tags.
 * @param {{ title: string, description: string, children?: React.ReactNode }} props
 */
const SEO = ({ title, description, children }) => {
  useEffect(() => {
    document.title = title;

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', description);
    } else {
      const newMeta = document.createElement('meta');
      newMeta.name = 'description';
      newMeta.content = description;
      document.head.appendChild(newMeta);
    }

    // You can add more tags here (e.g., Open Graph)

  }, [title, description]);

  return <>{children}</>;
};

export default SEO;
