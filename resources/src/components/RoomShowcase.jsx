import { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const images = [
  '/showcase/image1.png',
  '/showcase/image2.png',
  '/showcase/image3.png',
];

const lastIndex = images.length - 1;

export default function RoomShowcase() {
  const sectionRef = useRef(null);
  const frameRef = useRef(null);
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const frame = frameRef.current;
    const slides = Array.from(trackRef.current.children);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let pendingFrame = 0;

    function update() {
      pendingFrame = 0;

      const travel = section.offsetHeight - frame.offsetHeight;
      const distance = -section.getBoundingClientRect().top;
      const progress = travel > 0
        ? Math.max(0, Math.min(1, distance / travel))
        : 0;

      const position = progress * lastIndex;
      const currentIndex = Math.round(position);
      const visiblePosition = reducedMotion.matches ? currentIndex : position;

      slides.forEach((slide, index) => {
        const offset = Math.max(0, Math.min(1, index - visiblePosition));
        slide.style.transform = `translateY(${offset * 100}%)`;
      });

      setActiveIndex(currentIndex);
    }

    function scheduleUpdate() {
      if (!pendingFrame) {
        pendingFrame = requestAnimationFrame(update);
      }
    }

    update();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    reducedMotion.addEventListener('change', scheduleUpdate);

    return () => {
      cancelAnimationFrame(pendingFrame);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      reducedMotion.removeEventListener('change', scheduleUpdate);
    };
  }, []);

  function goToImage(index) {
    const section = sectionRef.current;
    const travel = section.offsetHeight - frameRef.current.offsetHeight;
    const start = window.scrollY + section.getBoundingClientRect().top;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    window.scrollTo({
      top: start + travel * index / lastIndex,
      behavior: reducedMotion.matches ? 'instant' : 'smooth',
    });
  }

  return (
    <section
      ref={sectionRef}
      className="room-showcase"
      aria-labelledby="room-showcase-title"
      style={{ '--showcase-count': images.length }}
    >
      <div ref={frameRef} className="room-showcase-frame">
        <div ref={trackRef} className="room-showcase-track" aria-hidden="true">
          {images.map((src) => (
            <img key={src} src={src} alt="" decoding="async" />
          ))}
        </div>

        <div className="room-showcase-copy">
          <h2 id="room-showcase-title">A Glimpse of Queenswood Cottage</h2>
          <a href="/gallery">Explore</a>
        </div>

        <div className="room-showcase-controls" role="group" aria-label="Showcase images">
          <button
            type="button"
            aria-label="Previous image"
            disabled={activeIndex === 0}
            onClick={() => goToImage(activeIndex - 1)}
          >
            <ChevronUp size={20} />
          </button>

          <div className="room-showcase-indicator" aria-hidden="true">
            <span
              style={{
                height: `${100 / images.length}%`,
                top: `${activeIndex * 100 / images.length}%`,
              }}
            />
          </div>

          <button
            type="button"
            aria-label="Next image"
            disabled={activeIndex === lastIndex}
            onClick={() => goToImage(activeIndex + 1)}
          >
            <ChevronDown size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}