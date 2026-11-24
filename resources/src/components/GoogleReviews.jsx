import React from 'react';
import { Star, ExternalLink } from 'lucide-react';
import { safeExternalUrl } from '../lib/links';

export default function GoogleReviews({site}) {
  const reviews = site?.reviews || [];
  const settings = site?.settings || {};
  const profile = safeExternalUrl(settings.google_reviews_url);
  if (!reviews.length && !settings.google_rating) return null;
  return <section className="section reviews-section" aria-label="Guest reviews">
    <div className="section-label">GUEST EXPERIENCES</div>
    <h2 className="serif text-4xl md:text-5xl">Words From Our Guests</h2>
    <p className="mt-3 text-gray-600">Selected guest reviews shared from Google.</p>
    {settings.google_rating && <div className="mt-5 flex items-center gap-3 flex-wrap"><span className="text-3xl font-semibold">{settings.google_rating} / 5</span><span className="text-[#b38b43]">★★★★★</span><span className="text-sm text-gray-600">{settings.google_review_count ? `${settings.google_review_count} Google reviews` : 'Google rating (admin-provided)'}</span></div>}
    <div className="reviews-grid">{reviews.map(r => <article className="review-card" key={r.id}>
      <div className="flex items-center gap-1 text-[#b38b43]" aria-label={`${r.rating} out of 5 stars`}>{Array.from({length:Number(r.rating)||0},(_,i)=><Star key={i} size={17} fill="currentColor"/>)}</div>
      <blockquote className="mt-4 leading-relaxed">“{r.comment}”</blockquote>
      <div className="mt-5 flex items-center justify-between gap-3"><span className="font-semibold">{r.author}</span>{safeExternalUrl(r.review_url) && <a href={safeExternalUrl(r.review_url)} target="_blank" rel="noopener noreferrer" className="text-sm underline inline-flex gap-1 items-center">Google <ExternalLink size={13}/></a>}</div>
    </article>)}</div>
    {profile && <a className="inline-flex items-center gap-2 mt-7 underline" href={profile} target="_blank" rel="noopener noreferrer">See reviews on Google <ExternalLink size={16}/></a>}
  </section>;
}
