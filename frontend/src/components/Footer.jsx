import { siteConfig } from '../data/siteData';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-container footer-inner">
        <div className="footer-brand">
          <span className="footer-logo-text">{siteConfig.companyName}</span>
          <p className="footer-address">{siteConfig.address}</p>
        </div>
        <div className="footer-contact">
          <a href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}>{siteConfig.phone}</a>
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="page-container">
          <p>{siteConfig.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
