import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowRight, ArrowUpRight, CalendarDays, Users, MapPin, Instagram, Facebook, LogOut, Plus, Trash2, Upload, Play, ChevronLeft, ChevronRight, BedDouble, Flower2, Waves, Leaf, Landmark, UtensilsCrossed, Star, Check, Mail, Phone } from 'lucide-react';
import Reveal from '../components/Reveal';
import { img } from '../lib/data';

export default function Rooms({rooms, onBook}) {
  return (
    <section id="rooms" className="section rooms-section"><Reveal><div className="section-heading"><div className="section-label">YOUR PRIVATE SANCTUARY</div><h2>Rooms &amp; Suites</h2><p>Rest, unwind, and feel at home in thoughtfully designed spaces.</p></div></Reveal><div className="room-grid">{rooms.map((r,i)=><Reveal delay={i*90} key={r.id}><article className="room-card"><div className="room-image"><img src={r.image_url||img.about} alt={r.name} loading="lazy"/><span className="room-chip">Queenswood Cottage</span></div><div className="room-info"><h3>{r.name}</h3><p>{r.description}</p><div className="room-meta"><span><Users size={15}/> Up to {r.capacity} Guests</span><span><Leaf size={15}/> Relax & Unwind</span></div><div className="room-bottom"><span>From <b>LKR {Number(r.price).toLocaleString()}</b> <small>/ night</small></span><a aria-label={'View '+r.name} href={'/rooms/'+encodeURIComponent(r.id)}><ArrowRight size={19}/></a></div></div></article></Reveal>)}</div></section>
  );
}
