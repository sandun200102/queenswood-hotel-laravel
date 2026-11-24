import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowRight, ArrowUpRight, CalendarDays, Users, MapPin, Instagram, Facebook, LogOut, Plus, Trash2, Upload, Play, ChevronLeft, ChevronRight, BedDouble, Flower2, Waves, Leaf, UtensilsCrossed, Star, Check, Mail, Phone } from 'lucide-react';
export default function Header({ scrolled, isHome, menu, setMenu, onBook }) {
// Keep the page stationary while the glass menu is open, so its blur stays consistent.
useEffect(() => {
  if (!menu || window.matchMedia('(min-width: 801px)').matches) return;
  const scrollY = window.scrollY;
  const body = document.body;
  const previous = { position: body.style.position, top: body.style.top, left: body.style.left, right: body.style.right, width: body.style.width };
  Object.assign(body.style, { position: 'fixed', top: `-${scrollY}px`, left: '0', right: '0', width: '100%' });
  return () => {
    Object.assign(body.style, previous);
    window.scrollTo(0, scrollY);
  };
}, [menu]);
return <><header className={'site-header '+((scrolled || !isHome) ? 'solid-header' : '') + (scrolled ? ' scrolled' : '')+(menu?' mobile-menu-open':'')}><div className="nav-inner"><a href="/" className="brand"><img className="brand-logo" src="/queenswood-cottage-logo.png" alt="Queenswood Cottage"/></a><nav className="desktop-nav">{['Home','About','Rooms','Dining','Experiences','Gallery','Contact'].map(x=><a key={x} href={x==='Home'?'/':'/'+x.toLowerCase()}>{x}</a>)}</nav><button className="gold-btn nav-book" onClick={()=>onBook()}><CalendarDays size={16}/> Book Now</button><button className="mobile-toggle" aria-label="Toggle menu" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></div>{menu&&<div className="mobile-menu mobile-liquid-menu">{['Home','About','Rooms','Dining','Experiences','Gallery','Contact'].map(x=><a key={x} onClick={()=>setMenu(false)} href={x==='Home'?'/':'/'+x.toLowerCase()}>{x}</a>)}<button onClick={()=>{onBook();setMenu(false)}}>Book Now</button></div>}</header>
</>;
}
