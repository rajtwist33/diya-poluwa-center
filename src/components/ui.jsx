import { useState } from 'react';
import { Flame } from 'lucide-react';
import { info } from '../data/restaurant';
export function Photo({ src, alt, className = '' }) {
  const [bad, setBad] = useState(false);
  return src && !bad
    ? <img src={src} alt={alt} loading="lazy" onError={() => setBad(true)} className={`object-cover ${className}`} />
    : <div role="img" aria-label={`${alt} (photo coming soon)`} className={`bg-bark text-turmeric flex flex-col items-center justify-center text-center p-4 ${className}`}><Flame /><span>{alt}</span></div>;
}
export const orderLink = item => info.whatsapp
  ? `https://wa.me/${info.whatsapp}?text=${encodeURIComponent(item ? `I would like to order ${item}` : 'Hello!')}`
  : '#contact';
