import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import FoodMenu from './components/FoodMenu';
import Gallery from './components/Gallery';
import Shop from './components/Shop';
import Contact from './components/Contact';
import Footer from './components/Footer';
createRoot(document.getElementById('root')).render(<>
  <Navbar/><main><Hero/><About/><Shop/><FoodMenu/><Gallery/><Contact/></main><Footer/>
</>);
