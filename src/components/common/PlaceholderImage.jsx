import { useState } from 'react';

export default function PlaceholderImage({ src, alt, className = '', fallback = '/images/projects/project-placeholder.svg', ...props }) {
  const [failedSrc, setFailedSrc] = useState('');
  const resolved = !src || failedSrc === src ? fallback : src;
  return <img src={resolved} alt={alt} className={className} onError={() => setFailedSrc(src)} loading="lazy" {...props} />;
}
