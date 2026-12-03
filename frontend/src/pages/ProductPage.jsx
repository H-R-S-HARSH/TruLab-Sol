import { useParams, Link, useNavigate } from 'react-router-dom';
import { getProduct, getBrandsForProduct, openProductLink } from '../data/siteData';

export default function ProductPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const product = getProduct(slug);
  const brands = getBrandsForProduct(slug);

  if (!product) {
    return (
      <div className="page-container empty-state">
        <h1 className="page-title">Product Not Found</h1>
        <Link to="/" className="btn btn-primary">Return Home</Link>
      </div>
    );
  }

  const handleBrandClick = (brandSlug) => {
    if (product.brochureUrl) {
      openProductLink(product);
    } else {
      navigate(`/brand/${brandSlug}`);
    }
  };

  return (
    <div className="page-container">
      <nav className="breadcrumb">
        <Link to="/">Home</Link>
        <span className="separator">/</span>
        <span>{product.name}</span>
      </nav>

      <h1 className="page-title">{product.name}</h1>
      <p className="page-subtitle">
        Available from the following authorized brand partners. Click a supplier to view brochure and product details.
      </p>

      <div className="product-grid">
        {brands.map((brand) => (
          <article
            key={brand.slug}
            className="product-card"
            onClick={() => handleBrandClick(brand.slug)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && handleBrandClick(brand.slug)}
          >
            <h3>{brand.name}</h3>
            <span className="brand-tag">Authorized Supplier</span>
            {product.brochureUrl && (
              <p className="link-hint">Click to view brochure & details →</p>
            )}
          </article>
        ))}
      </div>

      {brands.length === 0 && (
        <div className="section-card">
          <p>Contact us for availability and pricing information.</p>
          <Link to="/enquiry" className="btn btn-primary" style={{ marginTop: 16 }}>
            Send Enquiry
          </Link>
        </div>
      )}
    </div>
  );
}
