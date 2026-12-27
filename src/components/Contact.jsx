import { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { info } from '../data/restaurant';
export default function Contact() {
  const [status, setStatus] = useState('');
  const send = e => {
    e.preventDefault();
    const body = [...new FormData(e.target)].map(([k, v]) => `${k}: ${v}`).join('\n');
    if (info.whatsapp) window.open(`https://wa.me/${info.whatsapp}?text=${encodeURIComponent(body)}`, '_blank', 'noopener');
    else if (info.email) window.location.href = `mailto:${info.email}?subject=Website enquiry&body=${encodeURIComponent(body)}`;
    else return setStatus('Message not sent. This form is not connected yet.');
    setStatus('Finish sending in the app that opened.');
  };
  return <section id="contact" className="bg-bark py-20"><div className="wrap grid md:grid-cols-2 gap-10">
    <div><h2>Visit or call us</h2><ul className="space-y-3">
      <li className="flex gap-3"><MapPin />{info.address}</li>
      <li className="flex gap-3"><Phone />{info.phone ? <a href={`tel:${info.phone}`}>{info.phone}</a> : '[Your phone number]'}</li>
      <li className="flex gap-3"><Mail />{info.email ? <a href={`mailto:${info.email}`}>{info.email}</a> : '[Your email address]'}</li>
      <li className="flex gap-3"><Clock />{info.hours}</li></ul>
      <a href={info.mapsUrl} target="_blank" rel="noreferrer" className="btn mt-5 !bg-chili !text-light">Get directions</a>
      {info.mapEmbedUrl ? <iframe title="Map" src={info.mapEmbedUrl} loading="lazy" className="w-full h-64 mt-6 rounded-xl" /> : <div className="mt-6 h-64 rounded-xl border-2 border-dashed border-cream/30 grid place-items-center">Google Map goes here</div>}
    </div>
    <form onSubmit={send} className="space-y-4 self-end">
      {[['Name', 'text'], ['Phone', 'tel'], ['Email', 'email']].map(([n, t]) => <label key={n} className="block">{n}<input name={n} type={t} required={n !== 'Email'} className="field" /></label>)}
      <label className="block">Message<textarea name="Message" rows="4" required className="field" /></label>
      <button className="btn !bg-chili !text-light">Send message</button><p role="status">{status}</p>
    </form></div></section>;
}
