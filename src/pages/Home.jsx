import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { RiLeafLine, RiWaterFlashLine, RiFlaskLine, RiTrophyLine } from 'react-icons/ri';
import { HiArrowRight } from 'react-icons/hi';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: 'Redefining Taste, The Heritage Way',
      subtitle: 'Sun-ripened farm fresh cucumbers and mangoes brined in organic barrel woods.',
      bgImage: 'https://images.unsplash.com/photo-1622262614254-e01e148df7bd?auto=format&fit=crop&q=80&w=1200',
      link: '/collection/pickles',
      cta: 'Explore Pickles'
    },
    {
      title: 'Traditional Stone-Ground Masalas',
      subtitle: 'Charred, roasted whole spices slowly pulverized to retain natural aromatic oils.',
      bgImage: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&q=80&w=1200',
      link: '/collection/masalas',
      cta: 'Explore Spices'
    }
  ];

  const categories = [
    { name: 'Pickles', slug: 'pickles', image: 'https://images.unsplash.com/photo-1589135768479-711381bb798d?auto=format&fit=crop&q=80&w=150', count: '5 Items' },
    { name: 'Masala Powders', slug: 'masalas', image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&q=80&w=150', count: '3 Items' },
    { name: 'Instant Mixes', slug: 'mixes', image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&q=80&w=150', count: '2 Items' },
    { name: 'Quick Foods', slug: 'quick', image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&q=80&w=150', count: '2 Items' }
  ];

  // Auto-slide effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const apiHost = window.location.hostname === 'localhost' ? 'http://localhost:5000' : '';
        const response = await fetch(`${apiHost}/api/products`);
        if (response.ok) {
          const data = await response.json();
          // Filter only featured items
          setFeaturedProducts(data.filter(p => p.isFeatured).slice(0, 4));
        }
      } catch (err) {
        console.error('Error fetching featured products:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div className="space-y-16 pb-16">
      
      {/* 1. HERO SLIDER SCREEN */}
      <section className="relative w-full h-[65vh] md:h-[75vh] overflow-hidden bg-text-charcoal select-none">
        {slides.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 flex items-center justify-center ${
              idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            {/* Slide Background Image */}
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-10000 ease-out transform scale-103"
              style={{ backgroundImage: `url(${slide.bgImage})` }}
            >
              {/* Overlay shading */}
              <div className="absolute inset-0 bg-black/50"></div>
            </div>

            {/* Slide Content */}
            <div className="relative z-10 text-center max-w-4xl mx-auto px-4 space-y-6">
              <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-white leading-tight font-serif tracking-tight drop-shadow-md">
                {slide.title}
              </h2>
              <p className="text-md sm:text-lg text-white/90 max-w-2xl mx-auto font-light leading-relaxed">
                {slide.subtitle}
              </p>
              <div className="pt-4">
                <Link
                  to={slide.link}
                  className="inline-flex items-center px-7 py-3 rounded-full bg-primary-red hover:bg-primary-red-hover text-white font-bold text-xs uppercase tracking-widest shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
                >
                  {slide.cta}
                  <HiArrowRight className="ml-2 text-sm" />
                </Link>
              </div>
            </div>
          </div>
        ))}

        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex space-x-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === currentSlide ? 'bg-primary-red w-8' : 'bg-white/40 hover:bg-white'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. CATEGORY COLLECTION CIRCLES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-text-charcoal font-serif">Explore our Collections</h2>
          <div className="w-16 h-0.5 bg-primary-red mx-auto"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto pt-4">
          {categories.map((cat, idx) => (
            <Link
              key={idx}
              to={`/collection/${cat.slug}`}
              className="flex flex-col items-center group cursor-pointer"
            >
              {/* Circle container */}
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-border-gray/60 group-hover:border-primary-red shadow-sm group-hover:shadow-md transition-all duration-300 bg-white flex items-center justify-center">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              {/* Title & Count */}
              <span className="text-xs font-bold text-text-charcoal group-hover:text-primary-red transition-colors mt-3">
                {cat.name}
              </span>
              <span className="text-[10px] text-text-muted font-medium mt-0.5">
                {cat.count}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. POSTER 1: QUALITY BARS (Why our Pickles are superior) */}
      <section className="bg-white border-y border-border-gray py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          
          <div className="space-y-2">
            <div className="w-12 h-12 rounded-full bg-primary-red/5 text-primary-red flex items-center justify-center mx-auto text-xl border border-primary-red/10">
              <RiLeafLine />
            </div>
            <h4 className="text-sm font-bold text-text-charcoal">100% Organic Sourcing</h4>
            <p className="text-xs text-text-muted leading-relaxed font-light">Freshly plucked vegetables sourced directly from local, sustainable farms.</p>
          </div>

          <div className="space-y-2">
            <div className="w-12 h-12 rounded-full bg-primary-red/5 text-primary-red flex items-center justify-center mx-auto text-xl border border-primary-red/10">
              <RiWaterFlashLine />
            </div>
            <h4 className="text-sm font-bold text-text-charcoal">Cold-Brining Process</h4>
            <p className="text-xs text-text-muted leading-relaxed font-light">No heating/boiling. Cold curing locks in natural enzymes, crispness, and flavor depth.</p>
          </div>

          <div className="space-y-2">
            <div className="w-12 h-12 rounded-full bg-primary-red/5 text-primary-red flex items-center justify-center mx-auto text-xl border border-primary-red/10">
              <RiFlaskLine />
            </div>
            <h4 className="text-sm font-bold text-text-charcoal">Zero Preservatives</h4>
            <p className="text-xs text-text-muted leading-relaxed font-light">Free from synthetic acetic acids, artificial flavor enhancers, or coloring agents.</p>
          </div>

          <div className="space-y-2">
            <div className="w-12 h-12 rounded-full bg-primary-red/5 text-primary-red flex items-center justify-center mx-auto text-xl border border-primary-red/10">
              <RiTrophyLine />
            </div>
            <h4 className="text-sm font-bold text-text-charcoal">Heritage Spices</h4>
            <p className="text-xs text-text-muted leading-relaxed font-light">Brined in cold-pressed mustard oil, fenugreek, and hand-roasted spices.</p>
          </div>

        </div>
      </section>

      {/* 4. TASTE WHAT'S NEW SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-border-gray pb-4">
          <div className="space-y-1 text-center sm:text-left">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-text-charcoal font-serif">Taste What's New</h2>
            <p className="text-xs text-text-muted font-light">Hand-packed daily, our latest arrivals are bursting with gourmet freshness.</p>
          </div>
          <Link
            to="/collection/all"
            className="inline-flex items-center text-xs font-bold text-primary-red hover:text-primary-red-hover uppercase tracking-wider"
          >
            <span>View All Products</span>
            <HiArrowRight className="ml-1 text-sm" />
          </Link>
        </div>

        {/* Loading Spinner / Grid */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 animate-pulse">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white border border-border-gray rounded-xl p-4 space-y-4">
                <div className="w-full h-48 bg-bg-cream rounded"></div>
                <div className="h-4 bg-bg-cream rounded w-1/4"></div>
                <div className="h-5 bg-bg-cream rounded w-3/4"></div>
                <div className="h-8 bg-bg-cream rounded w-full"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* 5. POSTER 2: THE BRINING HERITAGE SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-border-gray rounded-2xl overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-10 relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary-red/2.5 rounded-bl-full pointer-events-none"></div>
          
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center space-x-2 px-2.5 py-1 rounded bg-bg-cream border border-border-gray text-[10px] font-bold uppercase tracking-wider text-primary-red">
              <span>🏺 Our Secret Heritage</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-text-charcoal font-serif leading-tight">
              Aged in Toasted Oak Barrels <br />
              <span className="text-primary-red">For An Unmatched Crunch</span>
            </h3>
            <p className="text-sm text-text-muted leading-relaxed font-light">
              Unlike industrial manufacturers who use quick chemical brines, we cure our cucumbers and mangoes in toasted oak wood barrels infused with barrel-aged Kentucky bourbon. This traditional process permits the pickles to develop complex woody tannins, rich dill aromatics, and a signature crisp crunch.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <div className="px-4 py-2 bg-bg-cream rounded-lg text-xs font-bold text-text-charcoal border border-border-gray/50">🌾 Stone Ground</div>
              <div className="px-4 py-2 bg-bg-cream rounded-lg text-xs font-bold text-text-charcoal border border-border-gray/50">🍯 Organic Honey Infused</div>
              <div className="px-4 py-2 bg-bg-cream rounded-lg text-xs font-bold text-text-charcoal border border-border-gray/50">🕰️ 30-Day Slow Brined</div>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[340px] rounded-xl overflow-hidden border border-border-gray shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1528751001211-134c307093c7?auto=format&fit=crop&q=80&w=500"
                alt="Pickling ingredients"
                className="w-full h-72 object-cover hover:scale-103 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. POSTER 3: STONE-GROUND SPICES (Masala Highlight Poster) */}
      <section className="bg-bg-cream py-10 px-4 sm:px-6 lg:px-8 border-y border-border-gray">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <div className="w-full max-w-[340px] rounded-xl overflow-hidden border border-border-gray shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1613292443284-8d10ef9383fe?auto=format&fit=crop&q=80&w=500"
                alt="Grinding Spices"
                className="w-full h-72 object-cover hover:scale-103 transition-transform duration-500"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center space-x-2 px-2.5 py-1 rounded bg-white border border-border-gray text-[10px] font-bold uppercase tracking-wider text-primary-red">
              <span>🌶️ The Masala Secret</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-text-charcoal font-serif leading-tight">
              Slow Roasted, Stone Ground <br />
              <span className="text-primary-red">Volatile Oils Locked In</span>
            </h3>
            <p className="text-sm text-text-muted leading-relaxed font-light">
              We roast our whole seeds, barks, and chilies at exact temperatures to activate their internal oil glands. They are then slowly pulverized on heavy stone-grinders. This prevents the heat build-up of high-speed mills, safeguarding the delicate flavor notes, vibrant natural coloring, and fresh aroma of spice.
            </p>
            <div className="pt-2">
              <Link
                to="/collection/masalas"
                className="inline-flex items-center text-xs font-bold text-primary-red hover:text-primary-red-hover uppercase tracking-wider hover:underline"
              >
                <span>Browse Masala Powders</span>
                <HiArrowRight className="ml-1 text-sm" />
              </Link>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Home;
