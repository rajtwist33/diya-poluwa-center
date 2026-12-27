import { menu } from '../data/restaurant';
import { Photo, orderLink } from './ui';
function FoodCard({ name, price, text, image }) {
  return <article className="group flex flex-col rounded-2xl overflow-hidden bg-bark ring-1 ring-cream/10 hover:ring-turmeric transition">
    <div className="overflow-hidden"><Photo src={image} alt={name} className="w-full h-52 group-hover:scale-105 transition duration-500" /></div>
    <div className="p-5 flex flex-col flex-1"><h3 className="text-2xl font-extrabold">{name}</h3><p className="flex-1 my-2">{text}</p>
      <div className="flex justify-between items-center"><strong className="text-turmeric text-xl">{price ? `NPR ${price}` : 'Ask for price'}</strong><a className="btn" href={orderLink(name)}>Order Now</a></div></div>
  </article>;
}
export default function FoodMenu() {
  return <section id="menu" className="bg-char py-20"><div className="wrap"><h2>Our special menu</h2>
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">{menu.map(d => <FoodCard key={d.name} {...d}/>)}</div></div></section>;
}
