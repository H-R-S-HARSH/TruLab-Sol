import { useState, useEffect, useCallback } from 'react';
import { partnerLogos } from '../data/siteData';
import './PartnerCarousel.css';

/**
 * Reusable rotating partner logo carousel.
 * Add more partners by extending the `partnerLogos` array in siteData.js
 * and placing images in /public/partners/
 */
export default function PartnerCarousel({
  logos = partnerLogos,
  visibleCount = 5,
  autoRotateMs = 4000,
}) {
  const [startIndex, setStartIndex] = useState(0);
  const total = logos.length;

  const next = useCallback(() => {
    setStartIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    setStartIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (total <= visibleCount) return undefined;
    const timer = setInterval(next, autoRotateMs);
    return () => clearInterval(timer);
  }, [next, autoRotateMs, total, visibleCount]);

  const visible = [];
  for (let i = 0; i < Math.min(visibleCount, total); i += 1) {
    visible.push(logos[(startIndex + i) % total]);
  }

  return (
    <section className="partner-carousel" aria-label="Partner companies">
      <div className="page-container">
        <div className="carousel-header">
          <h2>Trusted Global Partners</h2>
          <p>Representing world-class laboratory brands across India</p>
        </div>

        <div className="carousel-frame">
          <button type="button" className="carousel-arrow carousel-arrow--prev" onClick={prev} aria-label="Previous partners">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <div className="carousel-track">
            {visible.map((partner) => (
              <div key={partner.name} className="partner-card" title={partner.name}>
                <img
                  src={partner.image}
                  alt={partner.name}
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <span className="partner-fallback">{partner.name}</span>
              </div>
            ))}
          </div>

          <button type="button" className="carousel-arrow carousel-arrow--next" onClick={next} aria-label="Next partners">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
