import { Facebook, Instagram, Music2, MessageCircle, Phone } from 'lucide-react';
import { info } from '../data/restaurant';
import { orderLink } from './ui';
const icons = { Facebook, Instagram, TikTok: Music2 };
export default function Footer() {
  return <><footer className="wrap pt-12 pb-32 grid md:grid-cols-3 gap-8">
    <div><h3 className="text-2xl font-extrabold text-turmeric">{info.name}</h3><p>Pork specialties and Nepali food, cooked with care.</p></div>
    <nav className="flex flex-col">{['home','about','menu','gallery','contact'].map(i => <a key={i} href={`#${i}`} className="capitalize hover:text-turmeric">{i}</a>)}</nav>
    <div><p>{info.address}</p><p>{info.phone || '[Your phone number]'}</p><p>{info.email || '[Your email address]'}</p>
      <div className="flex gap-4 mt-3">{Object.entries(info.social).map(([n, url]) => { const I = icons[n]; return <a key={n} href={url || '#contact'} aria-label={n} className="hover:text-turmeric"><I/></a>; })}</div></div>
    <p className="md:col-span-3 text-sm opacity-60">© {new Date().getFullYear()} {info.name}. All rights reserved.</p>
  </footer>
  <div className="fixed bottom-4 right-4 z-20 flex flex-col gap-3">
    {info.phone && <a href={`tel:${info.phone}`} aria-label="Call us" className="btn !p-4"><Phone/></a>}
    <a href={orderLink()} aria-label="Order on WhatsApp" className="btn !p-4 !bg-green-700 !text-white"><MessageCircle/></a>
  </div></>;
}
