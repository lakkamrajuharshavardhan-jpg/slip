import React from 'react';
import { Link } from 'react-router-dom';
import { FaInstagram, FaTwitter, FaFacebookF, FaCcVisa, FaCcMastercard } from 'react-icons/fa';
import { SiGooglepay, SiPaytm } from 'react-icons/si';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-border-gray text-text-charcoal py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand Block */}
        <div className="space-y-4">
          <Link to="/" className="text-xl font-black tracking-tight uppercase">
            PICKLE<span className="text-primary-red">PALACE</span>
          </Link>
          <p className="text-sm text-text-muted leading-relaxed font-light">
            Bringing you the traditional craft of micro-batched pickling and authentic stone-ground spices. Hand-packed with love.
          </p>
          <div className="flex space-x-3 text-text-muted pt-2">
            <a href="#" className="w-8 h-8 rounded-full bg-bg-cream flex items-center justify-center hover:bg-primary-red hover:text-white transition-colors duration-200"><FaInstagram className="text-sm" /></a>
            <a href="#" className="w-8 h-8 rounded-full bg-bg-cream flex items-center justify-center hover:bg-primary-red hover:text-white transition-colors duration-200"><FaTwitter className="text-sm" /></a>
            <a href="#" className="w-8 h-8 rounded-full bg-bg-cream flex items-center justify-center hover:bg-primary-red hover:text-white transition-colors duration-200"><FaFacebookF className="text-sm" /></a>
          </div>
        </div>
        
        {/* Collections links */}
        <div>
          <h6 className="text-xs font-bold uppercase tracking-wider text-primary-red mb-4">Shop Collections</h6>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/collection/pickles" className="text-text-muted hover:text-primary-red transition-colors font-light">Gourmet Pickles</Link></li>
            <li><Link to="/collection/masalas" className="text-text-muted hover:text-primary-red transition-colors font-light">Masala Powders</Link></li>
            <li><Link to="/collection/mixes" className="text-text-muted hover:text-primary-red transition-colors font-light">Instant Mixes</Link></li>
            <li><Link to="/collection/quick" className="text-text-muted hover:text-primary-red transition-colors font-light">Quick Foods</Link></li>
          </ul>
        </div>

        {/* Customer Support */}
        <div>
          <h6 className="text-xs font-bold uppercase tracking-wider text-primary-red mb-4">Help & Info</h6>
          <ul className="space-y-2.5 text-sm">
            <li><a href="#" className="text-text-muted hover:text-primary-red transition-colors font-light">Track Your Order</a></li>
            <li><a href="#" className="text-text-muted hover:text-primary-red transition-colors font-light">Shipping Policy</a></li>
            <li><a href="#" className="text-text-muted hover:text-primary-red transition-colors font-light">Return & Refund Policy</a></li>
            <li><a href="#" className="text-text-muted hover:text-primary-red transition-colors font-light">Contact Support</a></li>
          </ul>
        </div>

        {/* Contact info & Payment */}
        <div className="space-y-4">
          <h6 className="text-xs font-bold uppercase tracking-wider text-primary-red mb-2">Palace Office</h6>
          <p className="text-sm text-text-muted leading-relaxed font-light">
            124 Brine Barrel Blvd, New York, NY 10001 <br />
            Email: <span className="text-primary-red hover:underline cursor-pointer">support@picklepalace.com</span> <br />
            Phone: +1 (555) 345-5327
          </p>
          
          {/* Payment Methods */}
          <div className="pt-2">
            <p className="text-3xs uppercase tracking-widest text-text-muted font-bold mb-2">Secured Payments</p>
            <div className="flex items-center space-x-2 text-text-muted text-2xl">
              <FaCcVisa className="hover:text-primary-red transition-colors" title="Visa" />
              <FaCcMastercard className="hover:text-primary-red transition-colors" title="Mastercard" />
              <span className="text-xs font-bold tracking-widest bg-bg-cream px-1.5 py-0.5 rounded border border-border-gray/40 text-[8px] leading-none uppercase select-none cursor-default font-mono" title="UPI">UPI</span>
              <SiGooglepay className="hover:text-primary-red transition-colors text-3xl" title="GPay" />
              <SiPaytm className="hover:text-primary-red transition-colors text-3xl" title="Paytm" />
            </div>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto border-t border-border-gray mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-text-muted font-light">
        <p>&copy; {new Date().getFullYear()} PicklePalace. All rights reserved.</p>
        <p className="flex space-x-4 mt-4 sm:mt-0">
          <a href="#" className="hover:underline">Privacy Policy</a>
          <a href="#" className="hover:underline">Terms of Service</a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
