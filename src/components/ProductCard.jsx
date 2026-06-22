import React from 'react';
import { Link } from 'react-router-dom';
import { FaStar, FaEye } from 'react-icons/fa';

const ProductCard = ({ product }) => {
  // Find base price (defaulting to the first weightOption or root price)
  const basePrice = product.weightOptions?.[0]?.price || product.price;
  const isOutOfStock = product.weightOptions?.every(opt => opt.stock <= 0) ?? (product.stock <= 0);

  return (
    <div className="premium-card rounded-xl p-4 flex flex-col justify-between group h-full bg-white relative">
      <div>
        {/* Product Image Container */}
        <Link to={`/product/${product._id}`} className="block w-full h-52 rounded-lg overflow-hidden mb-4 relative bg-bg-cream cursor-pointer">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transform group-hover:scale-103 transition-transform duration-500"
            loading="lazy"
          />
          {/* Category Badge */}
          <span className="absolute top-2 left-2 bg-white/90 backdrop-blur-xs text-text-charcoal text-4xs font-bold uppercase tracking-wider px-2 py-0.5 rounded border border-border-gray/30">
            {product.category}
          </span>
          {/* Out of Stock Overlay */}
          {isOutOfStock && (
            <div className="absolute inset-0 bg-white/75 flex items-center justify-center">
              <span className="text-primary-red font-bold text-4xs uppercase tracking-widest px-3 py-1.5 border border-primary-red/20 rounded bg-white">
                Sold Out
              </span>
            </div>
          )}
        </Link>

        {/* Rating */}
        <div className="flex items-center text-xs text-amber-500 space-x-0.5 mb-1.5">
          {[...Array(5)].map((_, i) => (
            <FaStar
              key={i}
              className={`text-2xs ${i < Math.round(product.rating) ? 'text-amber-500' : 'text-border-gray'}`}
            />
          ))}
          <span className="text-3xs text-text-muted font-bold pl-1 font-sans">({product.rating})</span>
        </div>

        {/* Title */}
        <Link
          to={`/product/${product._id}`}
          className="block text-sm font-bold text-text-charcoal hover:text-primary-red transition-colors duration-250 mb-1 leading-snug cursor-pointer"
        >
          {product.name}
        </Link>

        {/* Short description */}
        <p className="text-xs text-text-muted line-clamp-2 mb-3 leading-relaxed font-light">
          {product.description}
        </p>
      </div>

      {/* Pricing & CTA */}
      <div className="flex items-center justify-between pt-3 border-t border-border-gray mt-auto">
        <div>
          <p className="text-5xs text-text-muted font-bold tracking-widest uppercase">Price from</p>
          <span className="text-md font-extrabold text-text-charcoal">₹{basePrice.toFixed(2)}</span>
        </div>

        <Link
          to={`/product/${product._id}`}
          className="flex items-center justify-center px-4 py-2 rounded-lg font-bold text-[10px] uppercase tracking-wider transition-all duration-200 button-outline cursor-pointer"
        >
          <FaEye className="mr-1.5 text-xs" />
          <span>View Details</span>
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
