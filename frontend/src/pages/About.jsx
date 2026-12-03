import { siteConfig } from '../data/siteData';
import './About.css';

export default function About() {
  return (
    <div className="page-container about-page">
      <h1 className="page-title">About Us</h1>
      <p className="page-subtitle">
        Your trusted partner for laboratory instrumentation and scientific solutions across India.
      </p>

      <div className="about-grid">
        <section className="section-card about-intro">
          <h2>Who We Are</h2>
          <p>
            <strong>{siteConfig.companyName}</strong> is a leading distributor of general laboratory
            equipment, analytical instruments, and consumables serving research institutions,
            pharmaceutical companies, universities, and quality control laboratories throughout India.
          </p>
          <p>
            With partnerships spanning over 20 internationally recognized manufacturers, we provide
            end-to-end solutions — from equipment selection and installation to after-sales service
            and application support.
          </p>
        </section>

        <section className="section-card about-mission">
          <h2>Our Mission</h2>
          <p>
            To empower scientists and researchers with reliable, cutting-edge laboratory technology
            that accelerates discovery and ensures reproducible results — delivered with integrity,
            expertise, and responsive customer care.
          </p>
        </section>

        <section className="section-card about-values">
          <h2>Why Choose TruLab</h2>
          <ul>
            <li>Authorized representative for 22+ global laboratory brands</li>
            <li>Comprehensive portfolio covering general lab, analytical, and consumables</li>
            <li>Technical consultation tailored to your application requirements</li>
            <li>Pan-India sales, installation, and service support</li>
            <li>Competitive pricing with genuine manufacturer warranties</li>
          </ul>
        </section>

        <section className="section-card about-sectors">
          <h2>Industries We Serve</h2>
          <div className="sector-tags">
            {['Pharmaceutical', 'Biotechnology', 'Academic Research', 'Food & Beverage', 'Environmental Testing', 'Material Science', 'Clinical Diagnostics', 'Chemical Manufacturing'].map((s) => (
              <span key={s} className="sector-tag">{s}</span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
