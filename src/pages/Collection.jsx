import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

const Collection = () => {
  const { category } = useParams();
  const { searchQuery } = useCart();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Map route slugs to database categories
  const categoryMap = {
    'pickles': 'Pickles',
    'masalas': 'Masala Powders',
    'mixes': 'Instant Mixes',
    'quick': 'Quick Foods'
  };

  const currentCategoryName = categoryMap[category] || 'All Products';

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const apiHost = window.location.hostname === 'localhost' ? 'http://localhost:5000' : '';
        const response = await fetch(`${apiHost}/api/products`);
        if (response.ok) {
          const data = await response.json();
          
          // 1. Filter by category slug if not 'all'
          let items = data;
          if (category !== 'all' && categoryMap[category]) {
            items = data.filter(p => p.category === categoryMap[category]);
          }
          
          setProducts(items);
        }
      } catch (err) {
        console.error('Error loading catalog:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [category]);

  // Apply search filtering live
  useEffect(() => {
    if (!searchQuery) {
      setFilteredProducts(products);
    } else {
      const query = searchQuery.toLowerCase();
      setFilteredProducts(
        products.filter(
          p => p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query)
        )
      );
    }
  }, [searchQuery, products]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Category Banner Header */}
      <div className="bg-white border border-border-gray rounded-xl p-8 text-center space-y-2 relative overflow-hidden shadow-2xs">
        <div className="absolute top-0 right-0 w-24 h-24 bg-primary-red/2 rounded-bl-full pointer-events-none"></div>
        <h1 className="text-3xl font-extrabold text-text-charcoal font-serif">{currentCategoryName}</h1>
        <p className="text-xs text-text-muted max-w-md mx-auto font-light leading-relaxed">
          {category === 'pickles' && 'Discover our signature oak-barrel aged pickles, brined with mustard oil and fresh garden herbs.'}
          {category === 'masalas' && 'Explore stone-ground spice powders slowly ground to locking in volatile organic oils.'}
          {category === 'mixes' && 'Quick, healthy tiffin mixes and traditional pongal options ready in 10 minutes.'}
          {category === 'quick' && 'Breakfast solutions prepared with organic red millet flakes and semolina.'}
          {!categoryMap[category] && 'Browse our complete collection of pickles, roasted spices, and instant tiffins.'}
        </p>
      </div>

      {/* Main Grid Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Sidebar Filters */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white border border-border-gray rounded-xl p-5 space-y-4 shadow-3xs">
            <h3 className="text-xs font-bold uppercase tracking-wider text-text-charcoal border-b border-border-gray pb-2">Collections</h3>
            <ul className="space-y-2.5 text-xs font-semibold">
              <li>
                <Link
                  to="/collection/all"
                  className={`block px-3 py-2 rounded-lg hover:bg-bg-cream transition-colors ${
                    category === 'all' ? 'bg-primary-red/5 text-primary-red' : 'text-text-muted hover:text-text-charcoal'
                  }`}
                >
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  to="/collection/pickles"
                  className={`block px-3 py-2 rounded-lg hover:bg-bg-cream transition-colors ${
                    category === 'pickles' ? 'bg-primary-red/5 text-primary-red' : 'text-text-muted hover:text-text-charcoal'
                  }`}
                >
                  Gourmet Pickles
                </Link>
              </li>
              <li>
                <Link
                  to="/collection/masalas"
                  className={`block px-3 py-2 rounded-lg hover:bg-bg-cream transition-colors ${
                    category === 'masalas' ? 'bg-primary-red/5 text-primary-red' : 'text-text-muted hover:text-text-charcoal'
                  }`}
                >
                  Masala Powders
                </Link>
              </li>
              <li>
                <Link
                  to="/collection/mixes"
                  className={`block px-3 py-2 rounded-lg hover:bg-bg-cream transition-colors ${
                    category === 'mixes' ? 'bg-primary-red/5 text-primary-red' : 'text-text-muted hover:text-text-charcoal'
                  }`}
                >
                  Instant Mixes
                </Link>
              </li>
              <li>
                <Link
                  to="/collection/quick"
                  className={`block px-3 py-2 rounded-lg hover:bg-bg-cream transition-colors ${
                    category === 'quick' ? 'bg-primary-red/5 text-primary-red' : 'text-text-muted hover:text-text-charcoal'
                  }`}
                >
                  Quick Foods
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Column: Products Display */}
        <div className="lg:col-span-9 space-y-6">
          
          {/* Search indicator */}
          {searchQuery && (
            <div className="bg-white border border-border-gray px-4 py-3 rounded-lg flex items-center justify-between text-xs shadow-3xs">
              <span className="text-text-muted font-light">
                Showing results for "<strong className="text-text-charcoal font-semibold">{searchQuery}</strong>"
              </span>
              <button
                onClick={() => window.location.reload()}
                className="text-primary-red hover:underline font-bold uppercase tracking-wider text-4xs"
              >
                Clear Search
              </button>
            </div>
          )}

          {/* Catalog grid */}
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 animate-pulse">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white border border-border-gray rounded-xl p-4 space-y-3">
                  <div className="w-full h-44 bg-bg-cream rounded"></div>
                  <div className="h-4 bg-bg-cream rounded w-1/3"></div>
                  <div className="h-5 bg-bg-cream rounded w-3/4"></div>
                  <div className="h-8 bg-bg-cream rounded w-full"></div>
                </div>
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="bg-white border border-border-gray rounded-xl py-20 text-center text-text-muted font-light shadow-3xs">
              No products found matching your criteria.
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}

        </div>

      </div>

    </div>
  );
};

export default Collection;
