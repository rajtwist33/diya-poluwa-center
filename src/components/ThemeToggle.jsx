import { useState } from 'react';
import { Sun, Moon } from 'lucide-react';
export default function ThemeToggle() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme);
  const next = theme === 'dark' ? 'light' : 'dark';
  const flip = () => {
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch {}
    setTheme(next);
  };
  return <button onClick={flip} aria-label={`Switch to ${next} mode`} className="p-3 rounded-full ring-1 ring-cream/20">{next === 'light' ? <Sun size={20}/> : <Moon size={20}/>}</button>;
}
