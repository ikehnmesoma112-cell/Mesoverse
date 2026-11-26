import { useState } from 'react';

export default function PlaceholderImage({ src, alt, className = '', fallback = '/images/projects/project-placeholder.svg', ...props }) {
  const [error, setError] = useState(false);
  const resolved = !src || error ? fallback : src;
  return <img src={resolved} alt={alt} className={className} onError={() => setError(true)} loading="lazy" {...props} />;
}
