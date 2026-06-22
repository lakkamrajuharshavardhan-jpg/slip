import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { HiX } from 'react-icons/hi';
import { FaMinus, FaPlus, FaTrashAlt, FaShoppingBag, FaSpinner } from 'react-icons/fa';
import { loadStripe } from '@stripe/stripe-js';

// Load Stripe Promise using publishable key from environment variables
const stripePublishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;
let stripePromise = null;

if (stripePublishableKey) {
  try {
    stripePromise = loadStripe(stripePublishableKey);
    console.log('Stripe SDK successfully initialized on client.');
  } catch (err) {
    console.error('Failed to initialize Stripe client SDK:', err);
  }
}

const CartDrawer = () => {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    cartTotal,
    clearCart
  } = useCart();

  const [checkoutMode, setCheckoutMode] = useState(false);
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    shippingAddress: ''
  });
  
  const [cardData, setCardData] = useState({
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
    cardName: ''
  });

  const [loading, setLoading] = useState(false);
  const [successOrder, setSuccessOrder] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleCardInputChange = (e) => {
    const { name, value } = e.target;
    let formattedValue = value;

    if (name === 'cardNumber') {
      // Only digits, limit to 16 numbers, format as XXXX XXXX XXXX XXXX
      const digits = value.replace(/\D/g, '').substring(0, 16);
      formattedValue = digits.replace(/(\d{4})(?=\d)/g, '$1 ').trim();
    } else if (name === 'cardExpiry') {
      // Only digits, MM/YY format
      const digits = value.replace(/\D/g, '').substring(0, 4);
      if (digits.length >= 3) {
        formattedValue = `${digits.substring(0, 2)}/${digits.substring(2)}`;
      } else {
        formattedValue = digits;
      }
    } else if (name === 'cardCvc') {
      // Only digits, max 4
      formattedValue = value.replace(/\D/g, '').substring(0, 4);
    }

    setCardData({
      ...cardData,
      [name]: formattedValue
    });
  };

  const handleCheckoutSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);

    try {
      const apiHost = window.location.hostname === 'localhost' ? 'http://localhost:5000' : '';
      
      let checkoutPayload = {
        items: cartItems,
        ...formData
      };

      // If Stripe client SDK is loaded and we have card data, tokenize card
      if (stripePromise && cardData.cardNumber) {
        console.log('Stripe client loaded. Tokenizing card details...');
        const stripe = await stripePromise;
        
        const expiryParts = cardData.cardExpiry.split('/');
        if (expiryParts.length !== 2) {
          throw new Error('Please enter a valid expiry date (MM/YY)');
        }

        const expMonth = parseInt(expiryParts[0], 10);
        const expYear = parseInt('20' + expiryParts[1], 10);

        const { paymentMethod, error } = await stripe.createPaymentMethod({
          type: 'card',
          card: {
            number: cardData.cardNumber.replace(/\s+/g, ''),
            exp_month: expMonth,
            exp_year: expYear,
            cvc: cardData.cardCvc
          },
          billing_details: {
            name: cardData.cardName || formData.customerName,
            email: formData.customerEmail
          }
        });

        if (error) {
          throw new Error(`Card validation error: ${error.message}`);
        }

        checkoutPayload.paymentMethodId = paymentMethod.id;
        console.log('Card tokenized. PaymentMethod ID:', paymentMethod.id);
      } else {
        // Fallback Simulated Payment Gateway
        checkoutPayload.cardDetails = cardData;
      }

      // Send to backend
      const response = await fetch(`${apiHost}/api/checkout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(checkoutPayload)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Checkout failed');
      }

      setSuccessOrder(data.order);
      clearCart();
      setFormData({ customerName: '', customerEmail: '', shippingAddress: '' });
      setCardData({ cardNumber: '', cardExpiry: '', cardCvc: '', cardName: '' });
      setCheckoutMode(false);
    } catch (error) {
      console.error('Checkout error:', error);
      setErrorMsg(error.message || 'Something went wrong during checkout.');
    } finally {
      setLoading(false);
    }
  };

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Background Backdrop Overlay */}
      <div
        className="absolute inset-0 bg-primary-dark/80 backdrop-blur-xs transition-opacity duration-500"
        onClick={() => {
          if (!loading) {
            setIsCartOpen(false);
            setSuccessOrder(null);
            setErrorMsg(null);
            setCheckoutMode(false);
          }
        }}
      />

      <div className="absolute inset-y-0 right-0 pl-10 max-w-full flex">
        {/* Drawer Panel */}
        <div className="w-screen max-w-md bg-secondary-dark border-l border-white/5 flex flex-col shadow-2xl relative">
          
          {/* Header */}
          <div className="px-6 py-5 border-b border-white/5 flex items-center justify-between">
            <h2 className="text-lg font-bold text-text-light flex items-center space-x-2">
              <FaShoppingBag className="text-accent-green" />
              <span>Your Pickle Bag</span>
            </h2>
            <button
              onClick={() => {
                setIsCartOpen(false);
                setSuccessOrder(null);
                setErrorMsg(null);
                setCheckoutMode(false);
              }}
              disabled={loading}
              className="p-2 rounded-lg text-text-muted hover:text-text-light hover:bg-card-dark transition-colors cursor-pointer"
            >
              <HiX className="text-xl" />
            </button>
          </div>

          {/* Main Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            
            {/* Success Confirmation State */}
            {successOrder ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-8">
                <div className="w-16 h-16 rounded-full bg-accent-green/10 flex items-center justify-center border border-accent-green/30 mb-2">
                  <span className="text-accent-green text-3xl">✓</span>
                </div>
                <h3 className="text-xl font-bold text-text-light">Order Placed Successfully!</h3>
                <p className="text-sm text-text-muted leading-relaxed font-light">
                  Thank you for shopping at **PicklePalace**, <span className="text-text-light font-medium">{successOrder.customerName}</span>!
                </p>
                
                <div className="glass-card rounded-xl p-4 w-full text-left text-xs space-y-2 border-accent-green/10">
                  <p className="flex justify-between"><span className="text-text-muted">Order ID:</span> <span className="font-mono text-text-light">{successOrder._id}</span></p>
                  <p className="flex justify-between"><span className="text-text-muted">Total Paid:</span> <span className="font-semibold text-accent-green">${successOrder.totalAmount.toFixed(2)}</span></p>
                  <p className="flex justify-between"><span className="text-text-muted">Transaction ID:</span> <span className="font-mono text-text-light text-glow">{successOrder.transactionId}</span></p>
                  <p className="flex justify-between"><span className="text-text-muted">Ship to:</span> <span className="text-text-light truncate max-w-[200px]">{successOrder.shippingAddress}</span></p>
                </div>
                
                <p className="text-xs text-text-muted pt-4 font-light">
                  Your payment was authorized and card processed. Order details sent to **{successOrder.customerEmail}**.
                </p>
                
                <button
                  onClick={() => {
                    setSuccessOrder(null);
                    setIsCartOpen(false);
                  }}
                  className="w-full py-3 rounded-xl bg-accent-green hover:bg-accent-green-hover text-primary-dark font-semibold transition-all cursor-pointer neon-glow"
                >
                  Continue Shopping
                </button>
              </div>
            ) : checkoutMode ? (
              
              /* Checkout Form Panel */
              <form onSubmit={handleCheckoutSubmit} className="space-y-6">
                
                {errorMsg && (
                  <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-xs leading-normal">
                    ⚠️ {errorMsg}
                  </div>
                )}

                {/* Section A: Shipping */}
                <div className="space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-accent-green pb-1 border-b border-white/5">1. Delivery Info</h3>
                  
                  <div className="space-y-1.5">
                    <label htmlFor="customerName" className="block text-2xs font-semibold uppercase tracking-wider text-text-muted">Full Name</label>
                    <input
                      type="text"
                      id="customerName"
                      name="customerName"
                      required
                      disabled={loading}
                      value={formData.customerName}
                      onChange={handleInputChange}
                      placeholder="Enter your name"
                      className="w-full px-4 py-3 rounded-xl bg-primary-dark border border-white/5 focus:border-accent-green/40 focus:ring-1 focus:ring-accent-green/40 text-text-light outline-none text-sm transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="customerEmail" className="block text-2xs font-semibold uppercase tracking-wider text-text-muted">Email Address</label>
                    <input
                      type="email"
                      id="customerEmail"
                      name="customerEmail"
                      required
                      disabled={loading}
                      value={formData.customerEmail}
                      onChange={handleInputChange}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-primary-dark border border-white/5 focus:border-accent-green/40 focus:ring-1 focus:ring-accent-green/40 text-text-light outline-none text-sm transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="shippingAddress" className="block text-2xs font-semibold uppercase tracking-wider text-text-muted">Shipping Address</label>
                    <textarea
                      id="shippingAddress"
                      name="shippingAddress"
                      required
                      rows="2"
                      disabled={loading}
                      value={formData.shippingAddress}
                      onChange={handleInputChange}
                      placeholder="123 Dill Lane, Brine City"
                      className="w-full px-4 py-3 rounded-xl bg-primary-dark border border-white/5 focus:border-accent-green/40 focus:ring-1 focus:ring-accent-green/40 text-text-light outline-none text-sm transition-all resize-none"
                    />
                  </div>
                </div>

                {/* Section B: Payment with Visual Mock Card */}
                <div className="space-y-4 pt-4 border-t border-white/5">
                  <div className="flex items-center justify-between pb-1 border-b border-white/5">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-accent-green">2. Payment Info</h3>
                    <span className="text-4xs text-text-muted/60 uppercase tracking-widest">
                      {stripePromise ? 'Stripe Gateway' : 'Simulated Gateway'}
                    </span>
                  </div>

                  {/* Visual Glassmorphic Credit Card Preview */}
                  <div className="relative w-full h-44 rounded-2xl bg-gradient-to-br from-white/10 via-white/5 to-white/0 border border-white/10 backdrop-blur-md p-5 flex flex-col justify-between shadow-xl overflow-hidden transition-all duration-300">
                    <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-accent-green/10 blur-xl pointer-events-none"></div>
                    
                    <div className="flex justify-between items-start">
                      <div className="text-[9px] uppercase tracking-widest text-text-muted font-bold">PicklePalace Premium</div>
                      <div className="text-md font-bold italic text-accent-green tracking-wider">
                        {cardData.cardNumber.startsWith('4') ? 'Visa' : cardData.cardNumber.startsWith('5') ? 'Mastercard' : 'PayCard'}
                      </div>
                    </div>

                    <div className="w-9 h-6.5 rounded bg-amber-500/20 border border-amber-500/10 flex items-center justify-center">
                      <div className="w-5.5 h-3.5 border border-amber-500/15 rounded-xs"></div>
                    </div>

                    <div className="text-md font-mono tracking-widest text-text-light text-glow">
                      {cardData.cardNumber || '•••• •••• •••• ••••'}
                    </div>

                    <div className="flex justify-between items-end text-[8px] uppercase tracking-wider text-text-muted">
                      <div>
                        <span className="block text-[6px] text-text-muted/50 mb-0.5">Cardholder</span>
                        <span className="font-semibold text-text-light truncate max-w-[180px] block font-sans">
                          {cardData.cardName || formData.customerName || 'YOUR NAME'}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="block text-[6px] text-text-muted/50 mb-0.5">Expires</span>
                        <span className="font-semibold text-text-light font-mono block">
                          {cardData.cardExpiry || 'MM/YY'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Card Number Input */}
                  <div className="space-y-1.5">
                    <label className="block text-2xs font-semibold uppercase tracking-wider text-text-muted">Card Number</label>
                    <input
                      type="text"
                      name="cardNumber"
                      required
                      disabled={loading}
                      value={cardData.cardNumber}
                      onChange={handleCardInputChange}
                      placeholder="4242 4242 4242 4242"
                      className="w-full px-4 py-3 rounded-xl bg-primary-dark border border-white/5 focus:border-accent-green/40 focus:ring-1 focus:ring-accent-green/40 text-text-light outline-none text-sm font-mono transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {/* Expiry Input */}
                    <div className="space-y-1.5">
                      <label className="block text-2xs font-semibold uppercase tracking-wider text-text-muted">Expiration</label>
                      <input
                        type="text"
                        name="cardExpiry"
                        required
                        disabled={loading}
                        value={cardData.cardExpiry}
                        onChange={handleCardInputChange}
                        placeholder="MM/YY"
                        className="w-full px-4 py-3 rounded-xl bg-primary-dark border border-white/5 focus:border-accent-green/40 focus:ring-1 focus:ring-accent-green/40 text-text-light outline-none text-sm font-mono transition-all"
                      />
                    </div>

                    {/* CVC Input */}
                    <div className="space-y-1.5">
                      <label className="block text-2xs font-semibold uppercase tracking-wider text-text-muted">CVC</label>
                      <input
                        type="text"
                        name="cardCvc"
                        required
                        disabled={loading}
                        value={cardData.cardCvc}
                        onChange={handleCardInputChange}
                        placeholder="123"
                        className="w-full px-4 py-3 rounded-xl bg-primary-dark border border-white/5 focus:border-accent-green/40 focus:ring-1 focus:ring-accent-green/40 text-text-light outline-none text-sm font-mono transition-all"
                      />
                    </div>
                  </div>

                  {/* Card Name Input */}
                  <div className="space-y-1.5">
                    <label className="block text-2xs font-semibold uppercase tracking-wider text-text-muted">Cardholder Name</label>
                    <input
                      type="text"
                      name="cardName"
                      required
                      disabled={loading}
                      value={cardData.cardName}
                      onChange={handleCardInputChange}
                      placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-xl bg-primary-dark border border-white/5 focus:border-accent-green/40 focus:ring-1 focus:ring-accent-green/40 text-text-light outline-none text-sm transition-all"
                    />
                  </div>
                </div>

                <div className="pt-6 border-t border-white/5 space-y-3">
                  <div className="flex justify-between text-sm font-semibold">
                    <span className="text-text-muted">Total Due</span>
                    <span className="text-accent-green text-neon">${cartTotal.toFixed(2)}</span>
                  </div>
                  
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 rounded-xl bg-accent-green hover:bg-accent-green-hover text-primary-dark font-semibold text-sm transition-all flex items-center justify-center space-x-2 cursor-pointer neon-glow"
                  >
                    {loading ? (
                      <>
                        <FaSpinner className="animate-spin text-sm" />
                        <span>Authorizing Transaction...</span>
                      </>
                    ) : (
                      <span>Pay & Order (${cartTotal.toFixed(2)})</span>
                    )}
                  </button>
                  
                  <button
                    type="button"
                    disabled={loading}
                    onClick={() => setCheckoutMode(false)}
                    className="w-full py-3 rounded-xl bg-card-dark hover:bg-accent-navy/30 border border-white/5 text-text-light text-sm font-semibold transition-all cursor-pointer"
                  >
                    Back to Bag
                  </button>
                </div>
              </form>
            ) : (
              
              /* Cart Items List */
              <>
                {cartItems.length === 0 ? (
                  <div className="h-[50vh] flex flex-col items-center justify-center text-center space-y-4">
                    <FaShoppingBag className="text-text-muted/20 text-6xl" />
                    <p className="text-text-muted text-sm font-light">Your bag is looking a bit empty.</p>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="px-6 py-2.5 rounded-xl bg-card-dark border border-white/10 hover:border-accent-green/30 text-text-light text-xs font-semibold cursor-pointer"
                    >
                      Browse Catalog
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cartItems.map((item) => (
                      <div
                        key={item._id}
                        className="glass-card rounded-xl p-3 flex items-center space-x-4 border border-white/5 hover:border-accent-green/10"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded-lg bg-primary-dark"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-bold text-text-light truncate">
                            {item.name}
                          </h4>
                          <p className="text-xs text-accent-green font-semibold mt-0.5">
                            ${item.price.toFixed(2)}
                          </p>
                          <div className="flex items-center space-x-2 mt-2">
                            {/* Quantity decrementor */}
                            <button
                              onClick={() => updateQuantity(item._id, item.quantity - 1, item.stock)}
                              className="p-1 rounded bg-primary-dark border border-white/5 text-text-muted hover:text-text-light cursor-pointer"
                            >
                              <FaMinus className="text-[9px]" />
                            </button>
                            <span className="text-xs text-text-light font-medium px-1">
                              {item.quantity}
                            </span>
                            {/* Quantity incrementor */}
                            <button
                              onClick={() => updateQuantity(item._id, item.quantity + 1, item.stock)}
                              className="p-1 rounded bg-primary-dark border border-white/5 text-text-muted hover:text-text-light cursor-pointer"
                            >
                              <FaPlus className="text-[9px]" />
                            </button>
                          </div>
                        </div>
                        
                        {/* Remove item */}
                        <button
                          onClick={() => removeFromCart(item._id)}
                          className="p-2 text-text-muted hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors cursor-pointer"
                          title="Remove item"
                        >
                          <FaTrashAlt className="text-xs" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>

          {/* Footer (Total and CTA for Item List Mode) */}
          {!checkoutMode && !successOrder && cartItems.length > 0 && (
            <div className="p-6 border-t border-white/5 bg-primary-dark/40 space-y-4">
              <div className="flex justify-between items-center text-sm font-semibold">
                <span className="text-text-muted">Estimated Subtotal</span>
                <span className="text-xl font-bold text-text-light">${cartTotal.toFixed(2)}</span>
              </div>
              <p className="text-2xs text-text-muted leading-normal font-light">
                Shipping and taxes calculated at checkout. Secure transactions.
              </p>
              
              <button
                onClick={() => setCheckoutMode(true)}
                className="w-full py-4 rounded-xl bg-accent-green hover:bg-accent-green-hover text-primary-dark font-semibold text-sm transition-all flex items-center justify-center space-x-2 cursor-pointer neon-glow"
              >
                <span>Proceed to Checkout</span>
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default CartDrawer;
