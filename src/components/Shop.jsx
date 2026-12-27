import { Photo } from './ui';
const shots = [['shop_front','Find our shop','A bamboo-walled shop with a tin roof, in Jamatoki.','md:col-span-2'],['cutting','Cut at the block','Pork being chopped at the shop.',''],['shop_side','Look for the bamboo fence','The side of the shop, under the bamboo trees.','md:col-span-3']];
export default function Shop() {
  return <section className="wrap py-20 reveal"><h2>Step inside our corner of Katahari</h2>
    <div className="grid md:grid-cols-3 gap-5">{shots.map(([f, t, text, span]) => <figure key={f} className={span}>
      <Photo src={`/images/${f}.jpg`} alt={t} className="w-full h-80 md:h-96 rounded-3xl" />
      <figcaption className="mt-3"><strong className="font-display text-xl">{t}</strong><p className="text-cream/70">{text}</p></figcaption></figure>)}</div></section>;
}
