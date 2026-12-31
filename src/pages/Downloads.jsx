import { Link } from 'react-router-dom';

export default function Downloads() {
  return (
    <div className="page-container">
      <nav className="breadcrumb">
        <Link to="/">Home</Link>
        <span className="separator">/</span>
        <span>Downloads</span>
      </nav>

      <h1 className="page-title">Downloads</h1>
      <p className="page-subtitle">
        Product brochures, catalogs, and technical documentation will be available here soon.
      </p>

      <div className="section-card empty-state" style={{ marginTop: 24 }}>
        <p>Our download section is being prepared. Please check back later or contact us for specific documentation.</p>
        <Link to="/enquiry" className="btn btn-primary" style={{ marginTop: 20 }}>
          Contact Us
        </Link>
      </div>
    </div>
  );
}
