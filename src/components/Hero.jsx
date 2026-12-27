import { MapPin, Clock, Phone } from 'lucide-react';
import { info } from '../data/restaurant';
import { Photo } from './ui';
export default function Hero() {
  return <section id="home" className="wrap grid lg:grid-cols-2 gap-14 items-center py-12 lg:py-20">
    <div className="rise">
      <p lang="ne" className="font-extrabold text-turmeric leading-[1.3] text-[clamp(2.8rem,7vw,5.5rem)]">दिया पोलवा सेन्टर</p>
      <h1 className="text-3xl md:text-4xl font-extrabold">Welcome to Diya Poluwa Center</h1>
      <p className="my-5 text-xl text-cream/75 max-w-lg">Pork khaja made to order at our bamboo shop in Jamatoki, Katahari.</p>
      <div className="flex flex-wrap gap-3"><a className="btn" href={`tel:${info.phone}`}><Phone size={18}/>Call to order</a><a className="btn !bg-transparent !text-cream border border-cream/40" href="#menu">Explore our menu</a></div>
      <div className="flex flex-wrap gap-6 mt-8 text-base"><span className="flex gap-2"><Clock className="text-turmeric"/>{info.hours}</span><a className="flex gap-2 underline" href={info.mapsUrl}><MapPin className="text-turmeric"/>Get directions</a></div>
    </div>
    <div className="relative rise pb-10 sm:pl-12">
      <Photo src={info.heroImage} alt="Fried pork with achar" className="w-full aspect-[4/5] max-h-[40rem] rounded-[2.5rem]" />
      <img src="/images/signboard.jpg" alt="Diya Poluwa Center roadside signboard" className="absolute bottom-0 left-0 w-36 sm:w-48 aspect-square object-cover object-bottom rounded-3xl border-8 border-char -rotate-3" />
    </div></section>;
}
