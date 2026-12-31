import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import ProductPage from './pages/ProductPage';
import BrandPage from './pages/BrandPage';
import CategoryOverview from './pages/CategoryOverview';
import Downloads from './pages/Downloads';
import Enquiry from './pages/Enquiry';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="general-laboratory-equipment" element={<CategoryOverview type="general" />} />
        <Route path="analytical-equipment" element={<CategoryOverview type="analytical" />} />
        <Route path="consumables" element={<CategoryOverview type="consumables" />} />
        <Route path="product/:slug" element={<ProductPage />} />
        <Route path="brand/:slug" element={<BrandPage />} />
        <Route path="downloads" element={<Downloads />} />
        <Route path="enquiry" element={<Enquiry />} />
      </Route>
    </Routes>
  );
}
