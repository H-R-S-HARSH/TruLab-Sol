import { Link } from 'react-router-dom';
import PartnerCarousel from '../components/PartnerCarousel';
import { siteConfig } from '../data/siteData';
import './Home.css';

export default function Home() {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="page-container hero-inner">
          <div className="hero-content">
            <span className="hero-eyebrow">Laboratory Excellence Since 2010</span>
            <h1>
              Advancing Research with
              <em> Precision Instrumentation</em>
            </h1>
            <p>
              {siteConfig.companyName} delivers premium general laboratory and analytical
              equipment from globally trusted manufacturers — backed by expert consultation
              and responsive support across India.
            </p>
            <div className="hero-actions">
              <Link to="/general-laboratory-equipment" className="btn btn-primary">
                Explore Equipment
              </Link>
              <Link to="/enquiry" className="btn btn-outline">
                Request a Quote
              </Link>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-card hero-card--1">
              <span className="stat-number">22+</span>
              <span className="stat-label">Global Brand Partners</span>
            </div>
            <div className="hero-card hero-card--2">
              <span className="stat-number">500+</span>
              <span className="stat-label">Products & Consumables</span>
            </div>
            <div className="hero-card hero-card--3">
              <span className="stat-number">Pan-India</span>
              <span className="stat-label">Sales & Service Network</span>
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="page-container">
          <div className="features-grid">
            <article className="feature-card">
              <div className="feature-icon">⚗</div>
              <h3>General Laboratory</h3>
              <p>Centrifuges, autoclaves, cold storage, liquid handling, and complete bench-top solutions.</p>
              <Link to="/general-laboratory-equipment">Browse catalog →</Link>
            </article>
            <article className="feature-card">
              <div className="feature-icon">◈</div>
              <h3>Analytical Instruments</h3>
              <p>Spectroscopy, chromatography, thermal analysis, weighing, and material characterization systems.</p>
              <Link to="/analytical-equipment">Browse catalog →</Link>
            </article>
            <article className="feature-card">
              <div className="feature-icon">◉</div>
              <h3>Consumables & Accessories</h3>
              <p>Glassware, plasticware, filtration media, cell culture supplies, and lab safety products.</p>
              <Link to="/consumables">Browse catalog →</Link>
            </article>
          </div>
        </div>
      </section>

      <PartnerCarousel />
    </div>
  );
}
