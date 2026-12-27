import { useRef, useState } from 'react';
import { X } from 'lucide-react';
import { gallery } from '../data/restaurant';
import { Photo } from './ui';
export default function Gallery() {
  const box = useRef(null);
  const [item, setItem] = useState(gallery[0]);
  return <section id="gallery" className="wrap py-20 reveal"><h2>From our kitchen and tables</h2>
    <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[12rem] gap-3">
      {gallery.map((g, i) => <button key={g.title} onClick={() => { setItem(g); box.current.showModal(); }} className={`overflow-hidden rounded-xl ${i === 7 ? 'col-span-2' : ''} ${i === 0 ? 'col-span-2 row-span-2' : ''}`}>
        <Photo src={g.image} alt={g.title} className="w-full h-full hover:scale-105 transition duration-500"/></button>)}
    </div>
    <dialog ref={box} onClick={() => box.current.close()} className="w-[92vw] max-w-3xl bg-char text-cream rounded-xl p-3 backdrop:bg-black/80">
      <button aria-label="Close" className="block ml-auto mb-2"><X/></button>
      <Photo key={item.title} src={item.image} alt={item.title} className="w-full h-[60vh]"/></dialog>
  </section>;
}
