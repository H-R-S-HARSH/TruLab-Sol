import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteData';
import SearchBar from './SearchBar';
import Navigation from './Navigation';
import './Header.css';

export default function Header() {
  return (
    <header className="site-header">
      <div className="top-bar">
        <div className="page-container top-bar-inner">
          <div className="contact-strip">
            <a href={`tel:${siteConfig.phone.replace(/\s/g, '')}`} className="contact-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              {siteConfig.phone}
            </a>
            <a href={`mailto:${siteConfig.email}`} className="contact-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              {siteConfig.email}
            </a>
          </div>
        </div>
      </div>

      <div className="brand-bar">
        <div className="page-container brand-bar-inner">
          <Link to="/" className="brand-lockup">
            <div className="brand-logo">
              <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="48" height="48" rx="10" fill="#1a7a6d" />
                <path d="M12 32V16h6l4 10 4-10h6v16h-5V22l-4 10h-2l-4-10v10H12z" fill="white" />
                <circle cx="36" cy="14" r="4" fill="#c8922a" />
              </svg>
            </div>
            <div className="brand-text">
              <span className="brand-name">{siteConfig.companyName}</span>
              <span className="brand-tagline">{siteConfig.tagline}</span>
            </div>
          </Link>
          <SearchBar />
        </div>
      </div>

      <Navigation />
    </header>
  );
}
