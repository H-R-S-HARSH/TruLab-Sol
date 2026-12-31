import { siteConfig } from '../data/siteData';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-container footer-inner">
        <div className="footer-brand">
          <div className="footer-brand-lockup">
            <img src="/trulab-logo.jpg" alt={siteConfig.companyName} className="footer-logo" />
            <span className="footer-logo-text">{siteConfig.companyName}</span>
          </div>
          <p className="footer-address">{siteConfig.address}</p>
        </div>
        <div className="footer-contact">
          <span>Contact Number -</span>
          {siteConfig.phones.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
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
