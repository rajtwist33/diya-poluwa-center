import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { info } from '../data/restaurant';
const links = [['Home','home'],['About Us','about'],['Our Menu','menu'],['Gallery','gallery'],['Contact','contact']];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-30 bg-char/80 backdrop-blur-lg border-b border-cream/10">
    <nav className="wrap flex flex-wrap items-center justify-between py-3">
      <a href="#home" className="font-display font-extrabold text-base sm:text-xl text-turmeric">{info.name}</a>
      <div className="order-2 ml-auto mr-2 lg:order-3 lg:ml-4 lg:mr-0"><ThemeToggle/></div>
      <button className="order-3 p-3 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
      <div className={`${open ? 'flex' : 'hidden'} order-4 w-full flex-col gap-4 py-4 lg:order-2 lg:ml-auto lg:flex lg:w-auto lg:flex-row lg:items-center lg:py-0`}>
        {links.map(([l, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="hover:text-turmeric">{l}</a>)}
        <a href="#contact" onClick={() => setOpen(false)} className="btn">Contact Us</a>
      </div>
    </nav></header>;
}
