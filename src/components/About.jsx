import { Leaf, Utensils, Clock, CupSoda } from 'lucide-react';
import { info } from '../data/restaurant';
import { Photo } from './ui';
const why = [[Utensils,'Khaja made to order'],[Leaf,'Pork, chicken and fish'],[Clock,'Open daily, 7 AM to 8 PM'],[CupSoda,'Cold drinks']];
export default function About() {
  return <>
    <section id="about" className="wrap py-20 grid md:grid-cols-2 gap-10 items-center reveal">
      <div><h2>A local pork stop in Jamatoki</h2>
        <p>Diya Poluwa Center, listed on Google Maps as {info.listingName}, is at Katahari-1, Jamatoki. Khaja is prepared to your order.</p>
        <p className="mt-4">Call ahead to ask what is fresh today.</p>
        <div className="flex items-center gap-4 mt-6"><Photo src="/images/owner.jpg" alt="Proprietor" className="w-20 h-24 rounded-lg"/><p lang="ne">प्रो. {info.owner}</p></div></div>
      <Photo src={info.aboutImage} alt="Our restaurant" className="w-full h-96 rounded-t-full" />
    </section>
    <section className="bg-chili text-white py-16"><div className="wrap"><h2>At the shop</h2>
      <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8">
        {why.map(([Icon, t]) => <li key={t} className="flex items-center gap-4 border-t border-white/30 py-5 text-xl font-semibold"><Icon className="text-amber-300 shrink-0"/>{t}</li>)}
      </ul></div></section>
  </>;
}
