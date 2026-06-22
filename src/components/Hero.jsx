import React from 'react';
import { HiOutlineArrowNarrowRight } from 'react-icons/hi';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-[85vh] flex items-center justify-center overflow-hidden py-20 px-4 sm:px-6 lg:px-8">
      
      {/* Background Glow Orbs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-accent-green/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[400px] h-[400px] rounded-full bg-accent-navy/30 blur-[130px] pointer-events-none"></div>

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Side: Call to Action */}
        <div className="lg:col-span-7 text-center lg:text-left space-y-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-accent-green/10 border border-accent-green/20 text-xs font-semibold tracking-wider text-accent-green uppercase neon-glow">
            <span>✨ The Reserve Batch Is Live</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-text-light leading-[1.1] text-glow">
            The New Era of <br />
            <span className="text-accent-green text-neon">Gourmet Pickling</span>
          </h1>

          <p className="text-lg sm:text-xl text-text-muted max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
            Hand-crafted in micro-batches. Organic English cucumbers slow-brined with premium botanicals, toasted woods, and aged spirits to deliver a legendary crunch.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
            <a
              href="#shop"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl bg-accent-green hover:bg-accent-green-hover text-primary-dark font-semibold tracking-wide shadow-lg hover:shadow-accent-green/20 shadow-accent-green/5 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer neon-glow"
            >
              Shop Collection
              <HiOutlineArrowNarrowRight className="ml-2 text-lg" />
            </a>
            <a
              href="#about"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl bg-card-dark/60 hover:bg-accent-navy/35 border border-white/5 hover:border-white/15 text-text-light font-semibold tracking-wide transition-all duration-300 cursor-pointer"
            >
              Our Craft Process
            </a>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-3 gap-6 pt-10 border-t border-white/5 max-w-md mx-auto lg:mx-0">
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-accent-green text-neon">100%</p>
              <p className="text-xs text-text-muted tracking-wider uppercase mt-1">Organic Produce</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-text-light">6</p>
              <p className="text-xs text-text-muted tracking-wider uppercase mt-1">Master Batches</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-text-light">5.0 ★</p>
              <p className="text-xs text-text-muted tracking-wider uppercase mt-1">Average Rating</p>
            </div>
          </div>
        </div>

        {/* Right Side: Featured Product Display card */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative group w-full max-w-[380px]">
            {/* Soft decorative background shadow */}
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-accent-green to-accent-navy opacity-30 blur-2xl group-hover:opacity-40 transition duration-1000"></div>
            
            <div className="relative glass-card rounded-2xl p-6 overflow-hidden flex flex-col items-center">
              <div className="absolute top-4 right-4 bg-accent-green/20 border border-accent-green/30 text-accent-green text-xs font-bold px-2.5 py-1 rounded-full uppercase">
                Featured Reserve
              </div>

              <div className="w-full h-64 rounded-xl overflow-hidden mb-6 relative">
                <img
                  src="https://images.unsplash.com/photo-1622262614254-e01e148df7bd?auto=format&fit=crop&q=80&w=600"
                  alt="Black Truffle Reserve Spears"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 via-transparent to-transparent"></div>
              </div>

              <div className="w-full text-left space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent-green">Reserve Collection</p>
                <h3 className="text-xl font-bold text-text-light group-hover:text-accent-green transition-colors duration-300">
                  Black Truffle Reserve Spears
                </h3>
                <p className="text-sm text-text-muted line-clamp-2">
                  Slow-brined English cucumbers infused with rich Italian black truffle oil and gray sea salt.
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <span className="text-2xl font-black text-text-light">$24.99</span>
                  <a
                    href="#shop"
                    className="inline-flex items-center text-sm font-semibold text-accent-green hover:text-accent-green-hover transition-colors"
                  >
                    Buy Reserve
                    <HiOutlineArrowNarrowRight className="ml-1 text-base" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
