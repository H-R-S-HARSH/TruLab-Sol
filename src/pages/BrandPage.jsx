import { useParams, Link, useNavigate } from 'react-router-dom';
import { getBrand, openProductLink } from '../data/siteData';

export default function BrandPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const brand = getBrand(slug);

  if (!brand) {
    return (
      <div className="page-container empty-state">
        <h1 className="page-title">Brand Not Found</h1>
        <Link to="/" className="btn btn-primary">Return Home</Link>
      </div>
    );
  }

  return (
    <div className="page-container">
      <nav className="breadcrumb">
        <Link to="/">Home</Link>
        <span className="separator">/</span>
        <Link to="/">Brands</Link>
        <span className="separator">/</span>
        <span>{brand.name}</span>
      </nav>

      <h1 className="page-title">{brand.name}</h1>
      <p className="page-subtitle">
        Complete product portfolio from {brand.name}. Click any product to view brochure and specifications.
      </p>

      <div className="product-grid">
        {brand.products.map((product) => (
          <article
            key={product.slug}
            className="product-card"
            onClick={() => {
              if (product.brochureUrl) {
                openProductLink(product);
              } else {
                navigate(`/product/${product.slug}`);
              }
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                if (product.brochureUrl) openProductLink(product);
                else navigate(`/product/${product.slug}`);
              }
            }}
          >
            <h3>{product.name}</h3>
            {product.brochureUrl ? (
              <p className="link-hint">View brochure & details →</p>
            ) : (
              <p className="link-hint">View product information →</p>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
