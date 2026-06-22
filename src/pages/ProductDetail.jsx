import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FaStar, FaShoppingBag, FaArrowLeft, FaCheck } from 'react-icons/fa';
import { RiLeafLine, RiWaterFlashLine, RiFlaskLine } from 'react-icons/ri';

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedWeight, setSelectedWeight] = useState('');
  const [addedStatus, setAddedStatus] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const apiHost = window.location.hostname === 'localhost' ? 'http://localhost:5000' : '';
        const response = await fetch(`${apiHost}/api/products/${id}`);
        if (response.ok) {
          const data = await response.json();
          setProduct(data);
          // Default to the first weight option if available
          if (data.weightOptions && data.weightOptions.length > 0) {
            setSelectedWeight(data.weightOptions[0].weight);
          }
        }
      } catch (err) {
        console.error('Error fetching product detail:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center animate-pulse">
        <div className="h-9 bg-border-gray rounded w-1/4 mx-auto mb-10"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="h-80 bg-border-gray rounded"></div>
          <div className="space-y-4">
            <div className="h-6 bg-border-gray rounded w-3/4"></div>
            <div className="h-4 bg-border-gray rounded w-1/4"></div>
            <div className="h-20 bg-border-gray rounded w-full"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-4">
        <h2 className="text-xl font-bold text-text-charcoal font-serif">Product Not Found</h2>
        <p className="text-sm text-text-muted">The product you are trying to view does not exist in our catalog.</p>
        <Link to="/collection/all" className="inline-flex items-center text-xs font-bold text-primary-red uppercase hover:underline">
          <FaArrowLeft className="mr-1.5" /> Back to Shop
        </Link>
      </div>
    );
  }

  // Find price and stock for selected weight option
  const activeOption = product.weightOptions?.find(opt => opt.weight === selectedWeight) || {
    weight: selectedWeight,
    price: product.price,
    stock: product.stock
  };

  const isOutOfStock = activeOption.stock <= 0;

  const handleAddToBag = () => {
    addToCart(product, selectedWeight);
    setAddedStatus(true);
    setTimeout(() => setAddedStatus(false), 2000); // Reset status after 2 seconds
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Breadcrumb / Back button */}
      <div>
        <Link
          to={`/collection/${product.category === 'Pickles' ? 'pickles' : product.category === 'Masala Powders' ? 'masalas' : 'all'}`}
          className="inline-flex items-center text-xs font-bold text-text-charcoal hover:text-primary-red uppercase tracking-wider transition-colors"
        >
          <FaArrowLeft className="mr-2 text-3xs" />
          <span>Back to {product.category}</span>
        </Link>
      </div>

      {/* Main product detail grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white border border-border-gray rounded-2xl p-6 sm:p-10 shadow-3xs">
        
        {/* Left Side: Product Image */}
        <div className="rounded-xl overflow-hidden border border-border-gray bg-bg-cream flex items-center justify-center">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-[350px] md:h-[450px] object-cover"
          />
        </div>

        {/* Right Side: Specifications and Actions */}
        <div className="flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <span className="text-[10px] font-bold uppercase tracking-widest text-primary-red bg-primary-red/5 border border-primary-red/10 px-2.5 py-1 rounded">
              {product.category}
            </span>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-text-charcoal font-serif tracking-tight leading-tight">
              {product.name}
            </h1>

            {/* Ratings & Reviews */}
            <div className="flex items-center text-sm text-amber-500 space-x-1">
              {[...Array(5)].map((_, i) => (
                <FaStar
                  key={i}
                  className={`text-sm ${i < Math.round(product.rating) ? 'text-amber-500' : 'text-border-gray'}`}
                />
              ))}
              <span className="text-xs text-text-muted font-bold pl-1 font-sans">({product.rating} ★)</span>
            </div>

            <p className="text-sm text-text-charcoal font-light leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="space-y-6 pt-4 border-t border-border-gray">
            
            {/* Weight selector */}
            {product.weightOptions && product.weightOptions.length > 0 && (
              <div className="space-y-2.5">
                <label className="block text-2xs font-bold uppercase tracking-wider text-text-muted">Select Package Weight</label>
                <div className="flex flex-wrap gap-2">
                  {product.weightOptions.map((opt) => (
                    <button
                      key={opt.weight}
                      onClick={() => setSelectedWeight(opt.weight)}
                      className={`px-4 py-2.5 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer ${
                        selectedWeight === opt.weight
                          ? 'bg-primary-red text-white border-primary-red shadow-sm'
                          : 'bg-white text-text-charcoal border border-border-gray hover:border-primary-red'
                      }`}
                    >
                      {opt.weight} - ₹{opt.price}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Price & Stock info */}
            <div className="flex items-baseline justify-between">
              <div>
                <span className="block text-5xs text-text-muted font-bold tracking-widest uppercase mb-0.5">Price</span>
                <span className="text-3xl font-black text-text-charcoal">₹{activeOption.price.toFixed(2)}</span>
              </div>

              <div>
                {isOutOfStock ? (
                  <span className="text-xs font-bold text-red-500 uppercase tracking-wider bg-red-500/5 px-3 py-1.5 rounded border border-red-500/10">Sold Out</span>
                ) : activeOption.stock < 10 ? (
                  <span className="text-xs font-bold text-amber-500 uppercase tracking-wider bg-amber-500/5 px-3 py-1.5 rounded border border-amber-500/10">Only {activeOption.stock} left</span>
                ) : (
                  <span className="text-xs font-semibold text-text-muted bg-bg-cream px-3 py-1.5 rounded border border-border-gray/50 font-sans">{activeOption.stock} units in stock</span>
                )}
              </div>
            </div>

            {/* Add to Cart button */}
            <button
              onClick={handleAddToBag}
              disabled={isOutOfStock}
              className={`w-full py-4 rounded-xl font-bold uppercase tracking-wider text-xs transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer shadow-md shadow-primary-red/10 ${
                isOutOfStock
                  ? 'bg-border-gray text-text-muted border border-border-gray cursor-not-allowed shadow-none'
                  : addedStatus
                  ? 'bg-green-500 hover:bg-green-600 text-white shadow-green-500/15 shadow-md'
                  : 'button-red'
              }`}
            >
              {addedStatus ? (
                <>
                  <FaCheck className="text-sm" />
                  <span>Added to Bag!</span>
                </>
              ) : (
                <>
                  <FaShoppingBag className="text-sm" />
                  <span>Add to Bag</span>
                </>
              )}
            </button>

          </div>
        </div>

      </div>

      {/* Gourmet Details Poster */}
      <section className="bg-bg-cream border border-border-gray rounded-2xl p-6 sm:p-10 space-y-6">
        <h3 className="text-lg font-bold text-text-charcoal font-serif border-b border-border-gray pb-3">The PicklePalace Guarantee</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-1">
            <h4 className="text-xs font-bold text-primary-red flex items-center"><RiLeafLine className="mr-1.5 text-sm" /> Handcrafted Batches</h4>
            <p className="text-2xs text-text-muted leading-relaxed font-light">Every single jar is packed manually in our micro-kitchens. No automated mass processing.</p>
          </div>
          <div className="space-y-1">
            <h4 className="text-xs font-bold text-primary-red flex items-center"><RiWaterFlashLine className="mr-1.5 text-sm" /> Natural Brining</h4>
            <p className="text-2xs text-text-muted leading-relaxed font-light">Slow-brined in wood barrels to ferment naturally, bringing back the authentic crunch of ancient pickle methods.</p>
          </div>
          <div className="space-y-1">
            <h4 className="text-xs font-bold text-primary-red flex items-center"><RiFlaskLine className="mr-1.5 text-sm" /> Pure Ingredients</h4>
            <p className="text-2xs text-text-muted leading-relaxed font-light">Made only with local organic vegetables, cold-pressed seed oils, and premium quality rock salt.</p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default ProductDetail;
