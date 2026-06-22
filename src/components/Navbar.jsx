import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { HiOutlineShoppingBag, HiSearch, HiMenu, HiX } from 'react-icons/hi';
import { RiLeafLine } from 'react-icons/ri';

const Navbar = () => {
  const { cartCount, searchQuery, setSearchQuery } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchValue, setSearchValue] = useState(searchQuery);
  const navigate = useNavigate();
  const location = useLocation();

  // Sync search input value with global search query (e.g. if cleared from other components)
  useEffect(() => {
    setSearchValue(searchQuery);
  }, [searchQuery]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchQuery(searchValue);
    if (!location.pathname.startsWith('/collection/')) {
      navigate(`/collection/all`);
    }
  };

  const handleSearchChange = (e) => {
    setSearchValue(e.target.value);
    setSearchQuery(e.target.value);
  };

  const resetSearch = () => {
    setSearchQuery('');
    setSearchValue('');
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Red Announcement Top Bar */}
      <div className="bg-primary-red text-white text-center py-2 px-4 text-xs font-semibold tracking-wider flex items-center justify-center space-x-2">
        <span>🚚 Free shipping across India on orders above ₹750!</span>
        <Link to="/collection/all" onClick={resetSearch} className="underline hover:text-white/80 transition-colors ml-1 font-bold">Shop Now ↗</Link>
      </div>

      {/* Main Sticky Glassmorphic Header */}
      <nav className="light-nav bg-white shadow-sm border-b border-border-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 gap-4">
            
            {/* Logo */}
            <Link to="/" onClick={resetSearch} className="flex items-center space-x-2 shrink-0 group cursor-pointer">
              <div className="w-9 h-9 rounded-lg bg-primary-red/5 flex items-center justify-center border border-primary-red/10 group-hover:border-primary-red group-hover:bg-primary-red/10 transition-all duration-300">
                <RiLeafLine className="text-primary-red text-lg transition-transform duration-500 group-hover:rotate-12" />
              </div>
              <span className="text-lg font-black tracking-tight text-text-charcoal group-hover:text-primary-red transition-all duration-300">
                PICKLE<span className="text-primary-red">PALACE</span>
              </span>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-6 text-sm font-semibold text-text-charcoal shrink-0">
              <Link to="/" onClick={resetSearch} className="hover:text-primary-red transition-colors cursor-pointer">Home</Link>
              <Link to="/collection/pickles" onClick={resetSearch} className="hover:text-primary-red transition-colors cursor-pointer">Pickles</Link>
              <Link to="/collection/masalas" onClick={resetSearch} className="hover:text-primary-red transition-colors cursor-pointer">Masala Powders</Link>
              <Link to="/collection/mixes" onClick={resetSearch} className="hover:text-primary-red transition-colors cursor-pointer">Instant Mixes</Link>
              <Link to="/collection/quick" onClick={resetSearch} className="hover:text-primary-red transition-colors cursor-pointer">Quick Foods</Link>
            </div>

            {/* Search Input Box */}
            <form onSubmit={handleSearchSubmit} className="hidden md:flex items-center relative max-w-xs w-full z-10">
              <input
                type="text"
                placeholder="Search pickles, masalas..."
                value={searchValue}
                onChange={handleSearchChange}
                className="w-full px-4 py-2 pl-10 rounded-full bg-bg-cream border border-border-gray focus:border-primary-red/40 focus:ring-1 focus:ring-primary-red/40 outline-none text-xs text-text-charcoal transition-all placeholder:text-text-muted/65"
              />
              <button 
                type="submit" 
                className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted text-sm cursor-pointer hover:text-primary-red z-20 pointer-events-auto flex items-center justify-center p-1"
                aria-label="Submit Search"
              >
                <HiSearch />
              </button>
            </form>

            {/* Actions: Shopping Bag & Mobile Toggle */}
            <div className="flex items-center space-x-3 shrink-0">
              
              {/* Checkout Bag Link */}
              <Link
                to="/checkout"
                className="relative p-2.5 rounded-xl hover:bg-bg-cream border border-transparent hover:border-border-gray transition-all duration-200 group"
                aria-label="View Checkout"
              >
                <HiOutlineShoppingBag className="text-text-charcoal text-xl group-hover:text-primary-red transition-colors duration-200" />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-primary-red text-white text-[9px] font-bold shadow-md shadow-primary-red/20">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-xl text-text-charcoal hover:bg-bg-cream border border-transparent hover:border-border-gray transition-all cursor-pointer"
              >
                {mobileMenuOpen ? <HiX className="text-xl" /> : <HiMenu className="text-xl" />}
              </button>

            </div>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-border-gray bg-white transition-all duration-300">
            <div className="px-4 py-4 space-y-3">
              {/* Mobile Search input */}
              <form onSubmit={handleSearchSubmit} className="relative w-full mb-4">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchValue}
                  onChange={handleSearchChange}
                  className="w-full px-4 py-2.5 pl-10 rounded-full bg-bg-cream border border-border-gray text-xs outline-none focus:border-primary-red/40"
                />
                <button 
                  type="submit" 
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted cursor-pointer z-20 pointer-events-auto p-1 flex items-center justify-center"
                  aria-label="Submit Mobile Search"
                >
                  <HiSearch />
                </button>
              </form>

              <div className="space-y-1 text-sm font-semibold">
                <Link
                  to="/"
                  onClick={resetSearch}
                  className="block px-3 py-2 rounded-lg hover:bg-bg-cream hover:text-primary-red transition-all cursor-pointer"
                >
                  Home
                </Link>
                <Link
                  to="/collection/pickles"
                  onClick={resetSearch}
                  className="block px-3 py-2 rounded-lg hover:bg-bg-cream hover:text-primary-red transition-all cursor-pointer"
                >
                  Pickles
                </Link>
                <Link
                  to="/collection/masalas"
                  onClick={resetSearch}
                  className="block px-3 py-2 rounded-lg hover:bg-bg-cream hover:text-primary-red transition-all cursor-pointer"
                >
                  Masala Powders
                </Link>
                <Link
                  to="/collection/mixes"
                  onClick={resetSearch}
                  className="block px-3 py-2 rounded-lg hover:bg-bg-cream hover:text-primary-red transition-all cursor-pointer"
                >
                  Instant Mixes
                </Link>
                <Link
                  to="/collection/quick"
                  onClick={resetSearch}
                  className="block px-3 py-2 rounded-lg hover:bg-bg-cream hover:text-primary-red transition-all cursor-pointer"
                >
                  Quick Foods
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
