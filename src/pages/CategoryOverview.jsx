import { Link } from 'react-router-dom';
import {
  generalLabCategories,
  analyticalCategories,
  consumableCategories,
} from '../data/siteData';
import './CategoryOverview.css';

const config = {
  general: {
    title: 'General Laboratory Equipment',
    subtitle: 'Complete solutions for everyday laboratory operations — from sample preparation to storage and safety.',
    categories: generalLabCategories,
  },
  analytical: {
    title: 'Analytical Equipment',
    subtitle: 'Advanced instrumentation for spectroscopy, chromatography, elemental analysis, and material characterization.',
    categories: analyticalCategories,
  },
  consumables: {
    title: 'Consumables',
    subtitle: 'High-quality laboratory consumables, glassware, plasticware, and accessories for every application.',
    categories: consumableCategories,
  },
};

export default function CategoryOverview({ type }) {
  const page = config[type];

  return (
    <div className="page-container category-overview">
      <nav className="breadcrumb">
        <Link to="/">Home</Link>
        <span className="separator">/</span>
        <span>{page.title}</span>
      </nav>

      <h1 className="page-title">{page.title}</h1>
      <p className="page-subtitle">{page.subtitle}</p>

      <div className="category-sections">
        {page.categories.map((category) => (
          <section key={category.name} className="section-card category-section">
            <h2>{category.name}</h2>
            <ul className="equipment-list">
              {category.products.map((product) => (
                <li key={product.slug}>
                  <Link to={`/product/${product.slug}`}>{product.name}</Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
