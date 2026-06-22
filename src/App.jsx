import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppWidget from './components/WhatsAppWidget';
import Home from './pages/Home';
import Collection from './pages/Collection';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen bg-bg-cream text-text-charcoal flex flex-col justify-between selection:bg-primary-red/10 selection:text-primary-red">
          
          <div className="flex flex-col min-h-screen">
            {/* Header Sticky Navigation */}
            <Navbar />

            {/* Main Multi-Page Routed Area */}
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/collection/:category" element={<Collection />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/checkout" element={<Checkout />} />
              </Routes>
            </main>

            {/* Floating WhatsApp Widget */}
            <WhatsAppWidget />

            {/* Professional E-Commerce Footer */}
            <Footer />
          </div>

        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
