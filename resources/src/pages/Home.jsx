import GoogleReviews from '../components/GoogleReviews';
import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowRight, ArrowUpRight, CalendarDays, Users, MapPin, Instagram, Facebook, LogOut, Plus, Trash2, Upload, BedDouble, Flower2, Waves, Leaf, Landmark, UtensilsCrossed, Star, Check, Mail, Phone } from 'lucide-react';
import Reveal from '../components/Reveal';
import RoomShowcase from '../components/RoomShowcase';
import About from './About';
import Rooms from './Rooms';
import Dining from './Dining';
import Experiences from './Experiences';
import Gallery from './Gallery';
import { img } from '../lib/data';

export default function Home({ site, dates, setDates, onBook, onLightbox }) {
const s=site.settings; const heroVideo=s.hero_video?.trim() || '/video1.mp4'; const rooms=site.rooms; const gallery=site.media.some(m=>m.type==='image')?site.media.filter(m=>m.type==='image').map(m=>m.url):[img.hero,img.exterior,img.about,img.garden,img.dining];
return <>
<section id="home" className="hero"><video
  key={heroVideo}
  className="hero-video"
  src={heroVideo}
  autoPlay
  muted
  loop
  playsInline
  aria-hidden="true"
  onPlaying={event => event.currentTarget.classList.add('is-playing')}
  onError={event => event.currentTarget.classList.remove('is-playing')}
/><div className="hero-shade"/><div className="hero-inner"><div className="hero-copy"><div className="eyebrow light"><span/> Welcome to <span/></div><h1>
  {s.hero_title?.trim() && s.hero_title.trim() !== 'Welcome to Queenswood Cottage'
    ? s.hero_title
    : <>Queenswood<br />Cottage</>}
</h1><p>{s.hero_subtitle||'Experience timeless Sri Lankan charm with modern comfort in a serene tropical setting.'}</p></div></div><div className="booking-bar booking-glass-card"><label><CalendarDays/><span><small>Check-in</small><input type="date" aria-label="Check-in date" min={new Date().toISOString().slice(0,10)} value={dates.check_in} onChange={e=>setDates({...dates,check_in:e.target.value})}/></span></label><label><CalendarDays/><span><small>Check-out</small><input type="date" aria-label="Check-out date" min={dates.check_in||new Date().toISOString().slice(0,10)} value={dates.check_out} onChange={e=>setDates({...dates,check_out:e.target.value})}/></span></label><label><Users/><span><small>Guests</small><select aria-label="Guests" value={dates.guests} onChange={e=>setDates({...dates,guests:e.target.value})}>{[1,2,3,4,5,6,7,8].map(n=><option value={n} key={n}>{n} {n===1?'Guest':'Guests'}</option>)}</select></span></label><button className="gold-btn check-btn" onClick={()=>onBook()}>Check Availability <ArrowRight size={17}/></button></div></section>
<section className="hotel-highlights" aria-label="Hotel highlights">
  <div className="amenities features-desktop">
    <div><Landmark/><span>Colonial Heritage<br/>Architecture</span></div>
    <div><UtensilsCrossed/><span>Authentic<br/>Sri Lankan Cuisine</span></div>
    <div><Leaf/><span>Tropical<br/>Gardens</span></div>
    <div><Waves/><span>Pool<br/>Table</span></div>
    <div><Flower2/><span>Ayurveda<br/>Wellness</span></div>
  </div>
  <div className="features-mobile" aria-label="Hotel highlights">
    <div className="features-track">
      {[0, 1].map(copy => (
        <div className="features-group" key={copy} aria-hidden={copy === 1 ? 'true' : undefined}>
          <div className="feature-item"><Landmark/><span>Colonial Heritage Architecture</span></div>
          <div className="feature-item"><UtensilsCrossed/><span>Authentic Sri Lankan Cuisine</span></div>
          <div className="feature-item"><Leaf/><span>Tropical Gardens</span></div>
          <div className="feature-item"><Waves/><span>Pool Table</span></div>
          <div className="feature-item"><Flower2/><span>Ayurveda Wellness</span></div>
        </div>
      ))}
    </div>
  </div>
</section>
<About />
<RoomShowcase />
<Rooms rooms={rooms} onBook={onBook} />
<Dining />
<Experiences />
<Gallery gallery={gallery} onLightbox={onLightbox} site={site} />
<GoogleReviews site={site} />
<section className="cta-section"><div className="section-label">YOUR NEXT CHAPTER</div><h2>Stay Somewhere Timeless</h2><p>A beautiful escape is waiting for you.</p><button className="gold-btn" onClick={()=>onBook()}>Reserve Your Stay <ArrowRight size={18}/></button></section>
</>;
}
