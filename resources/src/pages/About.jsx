import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowRight, ArrowUpRight, CalendarDays, Users, MapPin, Instagram, Facebook, LogOut, Plus, Trash2, Upload, Play, ChevronLeft, ChevronRight, BedDouble, Flower2, Waves, Leaf, Landmark, UtensilsCrossed, Star, Check, Mail, Phone } from 'lucide-react';
import Reveal from '../components/Reveal';
import { img } from '../lib/data';

export default function About({}) {
  return (
    <section id="about" className="section about-section"><Reveal className="about-photo"><img src={img.about} alt="Elegant heritage-inspired hotel interior" loading="lazy"/><div className="photo-caption">Timeless Elegance</div></Reveal><Reveal className="about-copy" delay={130}><div className="section-label">OUR STORY <span>→</span></div><h2>Queenswood Cottage</h2><p>Step into a world where the charm of traditional Sri Lankan architecture meets contemporary luxury. Discover quiet courtyards, thoughtful hospitality, and unforgettable moments inspired by the island's rich culture.</p><a className="outline-btn" href="/experiences">Discover Our Heritage <ArrowRight size={17}/></a><div className="about-decor">✦ &nbsp; Queenswood Cottage &nbsp; ✦</div></Reveal></section>
  );
}
