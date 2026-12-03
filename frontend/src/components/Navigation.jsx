import { Link, useNavigate } from 'react-router-dom';
import {
  generalLabCategories,
  analyticalCategories,
  consumableCategories,
  brandNavItems,
  openProductLink,
} from '../data/siteData';
import './Navigation.css';

function MegaMenu({ categories }) {
  const navigate = useNavigate();

  const handleProductClick = (product, e) => {
    if (product.brochureUrl) {
      e.preventDefault();
      openProductLink(product);
    } else {
      navigate(`/product/${product.slug}`);
    }
  };

  return (
    <div className="mega-menu">
      <div className="mega-menu-inner page-container">
        {categories.map((category) => (
          <div key={category.name} className="mega-column">
            <span className="mega-category">{category.name}</span>
            <ul>
              {category.products.map((product) => (
                <li key={product.slug}>
                  <Link
                    to={`/product/${product.slug}`}
                    onClick={(e) => handleProductClick(product, e)}
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function NavItem({ label, to, children, simple }) {
  if (simple) {
    return (
      <li className="nav-item nav-item--simple">
        <Link to={to}>{label}</Link>
      </li>
    );
  }

  return (
    <li className="nav-item nav-item--dropdown">
      <span className="nav-link">{label}</span>
      {children}
    </li>
  );
}

export default function Navigation() {
  return (
    <nav className="main-nav" aria-label="Main navigation">
      <div className="page-container">
        <ul className="nav-list">
          <NavItem label="Home" to="/" simple />
          <NavItem label="About Us" to="/about" simple />

          <NavItem label="General Laboratory Equipment">
            <MegaMenu categories={generalLabCategories} />
          </NavItem>

          <NavItem label="Analytical Equipment">
            <MegaMenu categories={analyticalCategories} />
          </NavItem>

          <NavItem label="Brands">
            <div className="mega-menu mega-menu--brands">
              <div className="mega-menu-inner page-container">
                <ul className="brand-list">
                  {brandNavItems.map((brand) => (
                    <li key={brand.name}>
                      {brand.slug ? (
                        <Link to={`/brand/${brand.slug}`}>{brand.name}</Link>
                      ) : (
                        <span className="brand-placeholder">{brand.name}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </NavItem>

          <NavItem label="Consumables">
            <MegaMenu categories={consumableCategories} />
          </NavItem>

          <NavItem label="Downloads" to="/downloads" simple />
          <NavItem label="Enquiry" to="/enquiry" simple />
        </ul>
      </div>
    </nav>
  );
}
