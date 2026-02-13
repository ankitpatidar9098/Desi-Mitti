import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';

// Placeholder pages
const Home = () => (
  <div>
    <Hero />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h2 className="text-3xl font-bold font-serif text-gray-900 mb-8 text-center">Featured Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { id: 1, name: 'Ashwagandha Powder', price: 499, description: 'Stress relief & vitality.', imageUrl: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=2070&auto=format&fit=crop' },
          { id: 2, name: 'Moringa Powder', price: 399, description: 'Superfood for energy.', imageUrl: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=2070&auto=format&fit=crop' },
          { id: 3, name: 'Turmeric Powder', price: 299, description: 'Anti-inflammatory gold.', imageUrl: 'https://images.unsplash.com/photo-1615485925763-867862f80993?q=80&w=2069&auto=format&fit=crop' },
          { id: 4, name: 'Triphala Powder', price: 349, description: 'Digestive health.', imageUrl: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?q=80&w=2070&auto=format&fit=crop' }
        ].map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  </div>
);

const Shop = () => <div className="p-8 text-center text-xl text-gray-600">Shop Page Coming Soon</div>;
const About = () => <div className="p-8 text-center text-xl text-gray-600">About Page Coming Soon</div>;
const Contact = () => <div className="p-8 text-center text-xl text-gray-600">Contact Page Coming Soon</div>;
const Cart = () => <div className="p-8 text-center text-xl text-gray-600">Cart Page Coming Soon</div>;

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
