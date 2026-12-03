import { useEffect, useState } from 'react';

const fallback = 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80';
export default function Photo({ src, alt = '', className = '', loading = 'lazy', ...props }) {
  const [current, setCurrent] = useState(src);
  useEffect(() => setCurrent(src), [src]);
  return <img src={current || fallback} alt={alt} className={className} loading={loading} onError={() => { if (current !== fallback) setCurrent(fallback); }} {...props} />;
}
