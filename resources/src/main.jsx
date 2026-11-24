import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { X } from 'lucide-react';
import { request } from './lib/api';
import { fallbackRooms, img, replaceLegacyPhoto } from './lib/data';
import Header from './components/Header';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import Home from './pages/Home';
import About from './pages/About';
import Rooms from './pages/Rooms';
import Dining from './pages/Dining';
import Experiences from './pages/Experiences';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import RoomDetails from './pages/RoomDetails';
import Admin from './pages/Admin';
import './index.css';

function App() {
  const [site, setSite] = useState({ rooms: fallbackRooms, media: [], reviews: [], settings: {} });
  const [menu, setMenu] = useState(false);
  const [book, setBook] = useState(false);
  const [notice, setNotice] = useState('');
  const [lightbox, setLightbox] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [dates, setDates] = useState({ check_in: '', check_out: '', guests: 2 });

  useEffect(() => {
    request('/api/public').then(data => setSite({ ...data, rooms: Array.isArray(data.rooms) && data.rooms.length ? data.rooms.map(room => ({ ...room, image_url: replaceLegacyPhoto(room.image_url) })) : fallbackRooms, media: Array.isArray(data.media) ? data.media : [], reviews: Array.isArray(data.reviews) ? data.reviews : [], settings: { ...data.settings, hero_image: replaceLegacyPhoto(data.settings?.hero_image) } })).catch(() => {});
  }, []);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    handler();
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const submit = async event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    if (data.check_out <= data.check_in) return setNotice('Check-out must be after check-in.');
    if (String(data.room_id).startsWith('sample')) return setNotice('Bookings are temporarily unavailable. Please contact the hotel.');
    try {
      await request('/api/bookings', { method: 'POST', body: JSON.stringify(data) });
      setNotice('Your reservation request has been sent. The hotel will confirm availability.');
      setBook(false);
    } catch (error) {
      setNotice(error.message);
    }
  };

  if (location.pathname.startsWith('/admin')) return <Admin refresh={() => request('/api/public').then(setSite).catch(() => {})} />;
  const path = location.pathname.replace(/\/$/, '') || '/';
  const onBook = () => setBook(true);
  const gallery = site.media.some(m => m.type === 'image')
    ? site.media.filter(m => m.type === 'image').map(m => m.url)
    : [img.hero, img.exterior, img.about, img.garden, img.dining, ...fallbackRooms.map(r => r.image_url)];
  const pages = {
    '/': <Home site={site} dates={dates} setDates={setDates} onBook={onBook} onLightbox={setLightbox} />,
    '/about': <About />,
    '/rooms': <Rooms rooms={site.rooms} onBook={onBook} />,
    '/dining': <Dining />,
    '/experiences': <Experiences />,
    '/gallery': <Gallery gallery={gallery} onLightbox={setLightbox} site={site} />,
    '/contact': <Contact site={site} />,
  };
  const page = path.startsWith('/rooms/') ? <RoomDetails rooms={site.rooms} onBook={onBook} /> : pages[path] || <Contact site={site} />;
  return <>
    <Header scrolled={scrolled} isHome={path === '/'} menu={menu} setMenu={setMenu} onBook={onBook} />
    <main className={path === '/' ? '' : 'subpage-main'}>{page}</main>
    <Footer />
    {notice && <div className="toast" role="status">{notice}<button onClick={() => setNotice('')} aria-label="Dismiss">×</button></div>}
    {lightbox && <div className="lightbox" onClick={() => setLightbox(null)}><button aria-label="Close image"><X /></button><img src={lightbox} alt="Expanded hotel gallery" /></div>}
    {book && <BookingModal onClose={() => setBook(false)} onSubmit={submit} rooms={site.rooms} dates={dates} />}
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
