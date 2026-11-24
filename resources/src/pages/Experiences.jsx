import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowRight, ArrowUpRight, CalendarDays, Users, MapPin, Instagram, Facebook, LogOut, Plus, Trash2, Upload, Play, ChevronLeft, ChevronRight, BedDouble, Flower2, Waves, Leaf, Landmark, UtensilsCrossed, Star, Check, Mail, Phone } from 'lucide-react';
import Reveal from '../components/Reveal';
import { img } from '../lib/data';

export default function Experiences({}) {
  return (
    <section id="experiences" className="section experience-section"><Reveal><div className="section-heading"><div className="section-label">BEYOND YOUR STAY</div><h2>Extraordinary Experiences</h2><p>Embrace the culture, nature, and serenity of Sri Lanka.</p></div></Reveal><div className="experience-grid">{[{name:'Tropical Escapes',url:img.garden,desc:'Discover lush gardens and peaceful hideaways.'},{name:'Cottage Gardens',url:img.exterior,desc:'Enjoy the cottage grounds and the cool highland air.'},{name:'Cultural Discovery',url:img.about,desc:'Experience the beauty of timeless island heritage.'}].map((x,i)=><Reveal delay={i*100} key={x.name}><div className="experience-card"><img src={x.url} alt={x.name} loading="lazy"/><div><h3>{x.name}</h3><p>{x.desc}</p></div></div></Reveal>)}</div></section>
  );
}
