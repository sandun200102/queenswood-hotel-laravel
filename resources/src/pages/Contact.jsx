import React from 'react';
import { MapPin, ExternalLink } from 'lucide-react';
import { safeMapsEmbed, safeExternalUrl } from '../lib/links';

export default function Contact({site}) {
  const settings = site?.settings || {};
  const embed = safeMapsEmbed(settings.google_maps_embed_url);
  const mapsLink = safeExternalUrl(settings.google_maps_url);
  return (
    <section className="section inner-page">
      <div className="section-label">WE WOULD LOVE TO HEAR FROM YOU</div>
      <h1>Contact Queenswood Cottage</h1>
      <p>Connect with our team to plan your next Sri Lankan escape.</p>
      <div className="contact-luxury">
        <div>
          <h2>Personalised hospitality</h2>
          <p>For reservations and special requests, contact the hotel directly.</p>
          <p className="flex items-center gap-2"><MapPin size={18}/>{settings.contact_address || 'Sri Lanka'}</p>
          {mapsLink && <a className="inline-flex items-center gap-2 underline" href={mapsLink} target="_blank" rel="noopener noreferrer">Get directions <ExternalLink size={16}/></a>}
        </div>
        <div className="contact-image"><img src="https://queenswoodcottage.com/img/assets/117997196.jpg" alt="Luxury hotel exterior"/></div>
      </div>
      <div className="mt-12">
        <div className="section-label">FIND US</div>
        <h2 className="serif text-3xl mb-5">Our Location</h2>
        {embed ? <iframe title="Queenswood Cottage location on Google Maps" src={embed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen className="w-full rounded-xl border-0 shadow-lg" style={{height:'min(60vh,440px)'}}/> : <div className="rounded-xl bg-[#f8f5ef] p-10 text-center text-gray-600">Our map will appear here once the hotel administrator adds the Google Maps embed URL.</div>}
      </div>
    </section>
  );
}
