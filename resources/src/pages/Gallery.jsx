import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowRight, ArrowUpRight, CalendarDays, Users, MapPin, Instagram, Facebook, LogOut, Plus, Trash2, Upload, Play, ChevronLeft, ChevronRight, BedDouble, Flower2, Waves, Leaf, Landmark, UtensilsCrossed, Star, Check, Mail, Phone } from 'lucide-react';
import Reveal from '../components/Reveal';
import { img } from '../lib/data';

export default function Gallery({gallery, onLightbox, site}) {
  const preview = gallery.slice(0, 6);
  const roomPhoto = '/hotel-gallery/queenswood-cottage-room.jpg';
  if (preview.length === 5 && !preview.includes(roomPhoto)) {
    preview.push(roomPhoto);
  }

  return (
    <section id="gallery" className="section gallery-section"><Reveal><div className="section-heading"><div className="section-label">CAPTURED MOMENTS</div><h2>Discover Our Gallery</h2></div></Reveal><div className="gallery-grid">{preview.map((url,i)=><button className={'gallery-item gallery-'+i} onClick={()=>onLightbox(url)} key={url+i} aria-label={'View gallery image '+(i+1)}><img src={url} alt={url === roomPhoto ? 'Wood-paneled guest room at Queenswood Cottage' : 'Queenswood Cottage gallery '+(i+1)} loading="lazy"/><span><ArrowUpRight size={25}/></span></button>)}</div>{site.media.filter(m=>m.type==='video').map(m=><video key={m.id} src={m.url} controls className="gallery-video"/>)}</section>
  );
}
