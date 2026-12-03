import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Enquiry.css';

const initialForm = {
  name: '',
  institutionName: '',
  email: '',
  phone: '',
  department: '',
  instrumentName: '',
  application: '',
  equipmentName: '',
};

export default function Enquiry() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const apiBase = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
      const response = await fetch(`${apiBase}/api/enquiry`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (response.ok) {
        setStatus({ type: 'success', message: 'Thank you! Our team will contact you shortly.' });
        setForm(initialForm);
      } else {
        setStatus({ type: 'error', message: 'Something went wrong. Please try again or call us directly.' });
      }
    } catch {
      setStatus({
        type: 'error',
        message: 'Could not reach the server. Please try again later or call us directly.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container enquiry-page">
      <nav className="breadcrumb">
        <Link to="/">Home</Link>
        <span className="separator">/</span>
        <span>Enquiry</span>
      </nav>

      <h1 className="page-title">Product Enquiry</h1>
      <p className="page-subtitle">
        Tell us about your requirements and our specialists will respond with tailored recommendations.
      </p>

      <form className="enquiry-form section-card" onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <input id="name" name="name" value={form.name} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label htmlFor="institutionName">Institution Name *</label>
            <input id="institutionName" name="institutionName" value={form.institutionName} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input id="email" name="email" type="email" value={form.email} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label htmlFor="phone">Phone *</label>
            <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label htmlFor="department">Department</label>
            <input id="department" name="department" value={form.department} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="instrumentName">Instrument Name</label>
            <input id="instrumentName" name="instrumentName" value={form.instrumentName} onChange={handleChange} />
          </div>
          <div className="form-group form-group--full">
            <label htmlFor="application">Application (Working Area)</label>
            <input id="application" name="application" value={form.application} onChange={handleChange} placeholder="e.g. Pharmaceutical QC, Environmental testing" />
          </div>
          <div className="form-group form-group--full">
            <label htmlFor="equipmentName">Equipment Name (What are you looking for?)</label>
            <textarea id="equipmentName" name="equipmentName" rows={4} value={form.equipmentName} onChange={handleChange} placeholder="Describe the equipment or specifications you need..." />
          </div>
        </div>

        {status && (
          <div className={`form-status form-status--${status.type}`}>{status.message}</div>
        )}

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Submitting...' : 'Submit Enquiry'}
        </button>
      </form>
    </div>
  );
}
