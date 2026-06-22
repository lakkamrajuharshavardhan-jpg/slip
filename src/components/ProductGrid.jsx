import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard';

const ProductGrid = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Signature Dills', 'Spicy & Sweet', 'Mixed Garden', 'Relish & Sweet'];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        // Fallback to localhost if window hostname is empty
        const apiHost = window.location.hostname === 'localhost' ? 'http://localhost:5000' : '';
        const response = await fetch(`${apiHost}/api/products`);
        
        if (!response.ok) {
          throw new Error('Failed to fetch product catalog');
        }
        
        const data = await response.json();
        setProducts(data);
        setFilteredProducts(data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching products:', err);
        setError(err.message || 'Could not connect to API server.');
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    if (activeCategory === 'All') {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter(p => p.category === activeCategory));
    }
  }, [activeCategory, products]);

  return (
    <section id="shop" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/5">
      <div className="text-center space-y-4 mb-16">
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-text-light text-glow">
          Gourmet Shop Collection
        </h2>
        <p className="text-text-muted max-w-md mx-auto font-light">
          Browse our hand-packed, micro-batched jars of premium pickles and relishes.
        </p>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                activeCategory === cat
                  ? 'bg-accent-green text-primary-dark font-bold shadow-md shadow-accent-green/10 neon-glow'
                  : 'bg-card-dark/40 hover:bg-accent-navy/40 border border-white/5 text-text-muted hover:text-text-light'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Loading Skeleton */}
      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="glass-card rounded-2xl p-5 animate-pulse flex flex-col space-y-4">
              <div className="w-full h-56 bg-accent-navy/20 rounded-xl"></div>
              <div className="h-4 bg-accent-navy/20 rounded w-1/4"></div>
              <div className="h-6 bg-accent-navy/20 rounded w-3/4"></div>
              <div className="h-4 bg-accent-navy/20 rounded w-full"></div>
              <div className="h-4 bg-accent-navy/20 rounded w-full"></div>
              <div className="h-10 bg-accent-navy/20 rounded w-full pt-4"></div>
            </div>
          ))}
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="glass-card rounded-2xl p-12 text-center border-red-500/20 max-w-md mx-auto space-y-4">
          <p className="text-red-400 font-semibold text-lg">⚠️ Catalog Offline</p>
          <p className="text-text-muted text-sm leading-relaxed">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-6 py-2.5 rounded-xl bg-card-dark border border-white/10 hover:border-accent-green/30 text-text-light text-xs font-semibold cursor-pointer"
          >
            Retry Connection
          </button>
        </div>
      )}

      {/* Product Grid */}
      {!loading && !error && (
        <>
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 text-text-muted">
              No products found in this category.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <div key={product._id} className="transition-all duration-300">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
};

export default ProductGrid;
