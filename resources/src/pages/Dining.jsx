import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowRight, ArrowUpRight, CalendarDays, Users, MapPin, Instagram, Facebook, LogOut, Plus, Trash2, Upload, Play, ChevronLeft, ChevronRight, BedDouble, Flower2, Waves, Leaf, Landmark, UtensilsCrossed, Star, Check, Mail, Phone } from 'lucide-react';
import Reveal from '../components/Reveal';
import { img } from '../lib/data';

export default function Dining({}) {
  return (
    <section id="dining" className="dining-section"><Reveal className="dining-image"><img src={img.dining} alt="Elegant restaurant dining" loading="lazy"/></Reveal><Reveal className="dining-content"><div className="section-label">TASTE THE ISLAND</div><h2>Flavours of<br/>Sri Lanka</h2><p>Discover fresh local ingredients, aromatic spices, and beautifully prepared cuisine in an atmosphere of understated elegance.</p><a className="outline-btn outline-light" href="/contact">Explore Dining <ArrowUpRight size={17}/></a></Reveal></section>
  );
}
