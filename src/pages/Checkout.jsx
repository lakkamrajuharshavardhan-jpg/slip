import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { FaMinus, FaPlus, FaTrashAlt, FaShoppingBag, FaSpinner, FaQrcode, FaCheck } from 'react-icons/fa';
import { SiGooglepay, SiPaytm, SiPhonepe } from 'react-icons/si';
import { HiX, HiTag } from 'react-icons/hi';

const Checkout = () => {
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    cartTotal,
    clearCart
  } = useCart();

  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    shippingAddress: '',
    apartment: '',
    city: '',
    state: 'Telangana',
    pincode: '',
    phone: ''
  });

  const [cardData, setCardData] = useState({
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
    cardName: ''
  });

  const [upiId, setUpiId] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Card'); // Card or UPI
  const [upiOption, setUpiOption] = useState('QR'); // QR or VPA
  const [discountCode, setDiscountCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [discountPercentage, setDiscountPercentage] = useState(0);
  const [loading, setLoading] = useState(false);
  const [successOrder, setSuccessOrder] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const [timerSeconds, setTimerSeconds] = useState(120);

  // UPI QR Code countdown timer simulation
  useEffect(() => {
    let timer;
    if (paymentMethod === 'UPI' && upiOption === 'QR' && timerSeconds > 0 && !successOrder) {
      timer = setInterval(() => {
        setTimerSeconds((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [paymentMethod, upiOption, timerSeconds, successOrder]);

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
      const digits = value.replace(/\D/g, '').substring(0, 16);
      formattedValue = digits.replace(/(\d{4})(?=\d)/g, '$1 ').trim();
    } else if (name === 'cardExpiry') {
      const digits = value.replace(/\D/g, '').substring(0, 4);
      if (digits.length >= 3) {
        formattedValue = `${digits.substring(0, 2)}/${digits.substring(2)}`;
      } else {
        formattedValue = digits;
      }
    } else if (name === 'cardCvc') {
      formattedValue = value.replace(/\D/g, '').substring(0, 4);
    }

    setCardData({
      ...cardData,
      [name]: formattedValue
    });
  };

  const applyDiscount = () => {
    if (discountCode.toUpperCase() === 'PICKLE10' || discountCode.toUpperCase() === 'PRIYA10') {
      setDiscountApplied(true);
      setDiscountPercentage(10);
      alert('Discount code applied: 10% Off!');
    } else {
      alert('Invalid discount code. Try: PICKLE10');
    }
  };

  // Pricing calculations
  const subtotal = cartTotal;
  const discountAmount = discountApplied ? subtotal * (discountPercentage / 100) : 0;
  // Free delivery above ₹750, else ₹60 standard shipping
  const shippingFee = subtotal > 750 ? 0 : subtotal > 0 ? 60 : 0;
  const finalTotal = subtotal - discountAmount + shippingFee;

  const handleCheckoutSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);

    try {
      const apiHost = window.location.hostname === 'localhost' ? 'http://localhost:5000' : '';
      
      const payload = {
        items: cartItems,
        customerName: formData.customerName,
        customerEmail: formData.customerEmail,
        shippingAddress: `${formData.shippingAddress}, Apt ${formData.apartment || 'N/A'}, ${formData.city}, ${formData.state} - ${formData.pincode} (Phone: ${formData.phone})`,
        paymentMethod
      };

      if (paymentMethod === 'Card') {
        payload.cardDetails = cardData;
      } else {
        payload.upiDetails = {
          upiId: upiOption === 'VPA' ? upiId : 'QR_SCAN_AUTO'
        };
      }

      const response = await fetch(`${apiHost}/api/checkout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Payment processing failed');
      }

      setSuccessOrder(data.order);
      clearCart();
      setFormData({
        customerName: '',
        customerEmail: '',
        shippingAddress: '',
        apartment: '',
        city: '',
        state: 'Telangana',
        pincode: '',
        phone: ''
      });
      setCardData({ cardNumber: '', cardExpiry: '', cardCvc: '', cardName: '' });
      setUpiId('');
    } catch (err) {
      console.error('Checkout error:', err);
      setErrorMsg(err.message || 'Something went wrong during checkout.');
    } finally {
      setLoading(false);
    }
  };

  const formatTimer = (sec) => {
    const min = Math.floor(sec / 60);
    const remainingSec = sec % 60;
    return `${min}:${remainingSec < 10 ? '0' : ''}${remainingSec}`;
  };

  // SUCCESS CONFIRMATION PANEL
  if (successOrder) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center border border-green-500/30 mx-auto">
          <FaCheck className="text-green-500 text-3xl animate-bounce" />
        </div>
        <h1 className="text-3xl font-extrabold text-text-charcoal font-serif">Order Confirmed!</h1>
        <p className="text-sm text-text-muted leading-relaxed font-light">
          Hi <span className="text-text-charcoal font-bold">{successOrder.customerName}</span>, your payment of <span className="text-primary-red font-bold">₹{successOrder.totalAmount.toFixed(2)}</span> has been authenticated and processed.
        </p>

        <div className="bg-white border border-border-gray rounded-xl p-6 text-left text-xs space-y-3 shadow-sm max-w-md mx-auto">
          <p className="flex justify-between"><span className="text-text-muted font-light">Order ID:</span> <span className="font-mono text-text-charcoal font-bold">{successOrder._id}</span></p>
          <p className="flex justify-between"><span className="text-text-muted font-light">Transaction Ref:</span> <span className="font-mono text-text-charcoal font-bold text-primary-red">{successOrder.transactionId}</span></p>
          <p className="flex justify-between"><span className="text-text-muted font-light">Payment Method:</span> <span className="font-bold text-text-charcoal">{paymentMethod === 'UPI' ? 'UPI Pay' : 'Credit Card'}</span></p>
          <p className="flex justify-between"><span className="text-text-muted font-light">Shipping To:</span> <span className="text-text-charcoal truncate max-w-[240px] font-semibold">{successOrder.shippingAddress}</span></p>
        </div>

        <p className="text-xs text-text-muted max-w-sm mx-auto font-light">
          A confirmation invoice and shipping updates have been dispatched to **{formData.customerEmail || 'your email'}**.
        </p>

        <div className="pt-4">
          <Link
            to="/"
            className="px-8 py-3.5 rounded-full bg-primary-red hover:bg-primary-red-hover text-white font-bold text-xs uppercase tracking-widest shadow-md transition-all duration-300"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  // EMPTY CART PANEL
  if (cartItems.length === 0) {
    return (
      <div className="max-w-md mx-auto px-4 py-24 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-primary-red/5 flex items-center justify-center mx-auto border border-primary-red/10">
          <FaShoppingBag className="text-primary-red text-xl" />
        </div>
        <h2 className="text-xl font-bold text-text-charcoal font-serif">Your cart is empty</h2>
        <p className="text-xs text-text-muted leading-relaxed font-light">
          Add some gourmet pickles, stone-ground masala blends, or quick foods to start checkout.
        </p>
        <div className="pt-4">
          <Link
            to="/collection/all"
            className="px-6 py-3 rounded-full bg-primary-red hover:bg-primary-red-hover text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-sm"
          >
            Browse Collections
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {errorMsg && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-600 p-4 rounded-xl text-xs mb-8">
          ⚠️ {errorMsg}
        </div>
      )}

      {/* Main Checkout layout: Two column split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* LEFT COLUMN: Billing/Shipping form */}
        <div className="lg:col-span-7 bg-white border border-border-gray rounded-2xl p-6 sm:p-8 shadow-3xs space-y-6">
          <form onSubmit={handleCheckoutSubmit} className="space-y-6">
            
            {/* Step 1: Customer details */}
            <div className="space-y-4">
              <div className="flex items-baseline justify-between border-b border-border-gray pb-2">
                <h2 className="text-md font-bold text-text-charcoal uppercase tracking-wider font-serif">1. Contact & Shipping</h2>
                <span className="text-3xs text-text-muted">Already have an account? <a href="#" className="text-primary-red hover:underline font-bold">Sign In</a></span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-text-muted">Full Name</label>
                  <input
                    type="text"
                    name="customerName"
                    required
                    disabled={loading}
                    value={formData.customerName}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 rounded-xl bg-bg-cream border border-border-gray text-xs outline-none focus:border-primary-red/40"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-text-muted">Email Address</label>
                  <input
                    type="email"
                    name="customerEmail"
                    required
                    disabled={loading}
                    value={formData.customerEmail}
                    onChange={handleInputChange}
                    placeholder="name@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-bg-cream border border-border-gray text-xs outline-none focus:border-primary-red/40"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-text-muted">Address</label>
                  <input
                    type="text"
                    name="shippingAddress"
                    required
                    disabled={loading}
                    value={formData.shippingAddress}
                    onChange={handleInputChange}
                    placeholder="Street Address, Area"
                    className="w-full px-4 py-3 rounded-xl bg-bg-cream border border-border-gray text-xs outline-none focus:border-primary-red/40"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-text-muted">Apartment, Suite (Optional)</label>
                  <input
                    type="text"
                    name="apartment"
                    disabled={loading}
                    value={formData.apartment}
                    onChange={handleInputChange}
                    placeholder="Flat No, Wing, Building"
                    className="w-full px-4 py-3 rounded-xl bg-bg-cream border border-border-gray text-xs outline-none focus:border-primary-red/40"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div className="sm:col-span-2 space-y-1.5">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-text-muted">City</label>
                  <input
                    type="text"
                    name="city"
                    required
                    disabled={loading}
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="Enter city"
                    className="w-full px-4 py-3 rounded-xl bg-bg-cream border border-border-gray text-xs outline-none focus:border-primary-red/40"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-text-muted">State</label>
                  <select
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    className="w-full px-3 py-3 rounded-xl bg-bg-cream border border-border-gray text-xs outline-none focus:border-primary-red/40"
                  >
                    <option value="Telangana">Telangana</option>
                    <option value="Andhra Pradesh">Andhra Pradesh</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-text-muted">PIN Code</label>
                  <input
                    type="text"
                    name="pincode"
                    required
                    maxLength="6"
                    disabled={loading}
                    value={formData.pincode}
                    onChange={handleInputChange}
                    placeholder="500081"
                    className="w-full px-4 py-3 rounded-xl bg-bg-cream border border-border-gray text-xs outline-none focus:border-primary-red/40"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-text-muted">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  disabled={loading}
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="98765 43210"
                  className="w-full px-4 py-3 rounded-xl bg-bg-cream border border-border-gray text-xs outline-none focus:border-primary-red/40"
                />
              </div>
            </div>

            {/* Step 2: Payment choice */}
            <div className="space-y-6 pt-4 border-t border-border-gray">
              <div className="border-b border-border-gray pb-2">
                <h2 className="text-md font-bold text-text-charcoal uppercase tracking-wider font-serif">2. Payment Method</h2>
              </div>

              {/* Selector caps */}
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('Card')}
                  className={`py-3.5 rounded-xl text-xs font-bold transition-all duration-200 border cursor-pointer ${
                    paymentMethod === 'Card'
                      ? 'bg-primary-red text-white border-primary-red shadow-sm'
                      : 'bg-white text-text-charcoal border-border-gray hover:border-primary-red'
                  }`}
                >
                  Credit / Debit Card
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('UPI')}
                  className={`py-3.5 rounded-xl text-xs font-bold transition-all duration-200 border cursor-pointer ${
                    paymentMethod === 'UPI'
                      ? 'bg-primary-red text-white border-primary-red shadow-sm'
                      : 'bg-white text-text-charcoal border-border-gray hover:border-primary-red'
                  }`}
                >
                  UPI Payment (GPay/Paytm)
                </button>
              </div>

              {/* PAYMENT OPTION A: Card Form */}
              {paymentMethod === 'Card' && (
                <div className="space-y-4 pt-2">
                  
                  {/* Dynamic card visual preview */}
                  <div className="relative w-full max-w-sm h-48 rounded-2xl bg-gradient-to-br from-primary-red to-rose-700 p-5 flex flex-col justify-between shadow-lg text-white mx-auto overflow-hidden">
                    <div className="absolute -top-10 -right-10 w-28 h-28 rounded-full bg-white/5 blur-2xl"></div>
                    <div className="flex justify-between items-start">
                      <span className="text-[10px] uppercase font-bold tracking-widest text-white/70">PicklePalace Pay</span>
                      <span className="text-sm font-extrabold italic uppercase">
                        {cardData.cardNumber.startsWith('4') ? 'Visa' : cardData.cardNumber.startsWith('5') ? 'Mastercard' : 'Premium'}
                      </span>
                    </div>

                    <div className="w-10 h-7 rounded bg-amber-400/30 border border-amber-400/20 flex items-center justify-center">
                      <div className="w-6.5 h-4 border border-amber-400/10 rounded-xs"></div>
                    </div>

                    <div className="text-md font-mono tracking-widest text-shadow">
                      {cardData.cardNumber || '•••• •••• •••• ••••'}
                    </div>

                    <div className="flex justify-between items-end text-[9px] uppercase tracking-wider text-white/80">
                      <div>
                        <span className="block text-[6px] text-white/50 mb-0.5">Cardholder</span>
                        <span className="font-bold truncate max-w-[170px] block">{cardData.cardName || formData.customerName || 'YOUR NAME'}</span>
                      </div>
                      <div className="text-right">
                        <span className="block text-[6px] text-white/50 mb-0.5">Expires</span>
                        <span className="font-bold font-mono block">{cardData.cardExpiry || 'MM/YY'}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-text-muted">Card Number</label>
                      <input
                        type="text"
                        name="cardNumber"
                        required={paymentMethod === 'Card'}
                        value={cardData.cardNumber}
                        onChange={handleCardInputChange}
                        placeholder="4242 4242 4242 4242"
                        className="w-full px-4 py-3 rounded-xl bg-bg-cream border border-border-gray text-xs outline-none focus:border-primary-red/40 font-mono"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-text-muted">Expiration Date</label>
                        <input
                          type="text"
                          name="cardExpiry"
                          required={paymentMethod === 'Card'}
                          value={cardData.cardExpiry}
                          onChange={handleCardInputChange}
                          placeholder="MM/YY"
                          className="w-full px-4 py-3 rounded-xl bg-bg-cream border border-border-gray text-xs outline-none focus:border-primary-red/40 font-mono"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-text-muted">CVC</label>
                        <input
                          type="text"
                          name="cardCvc"
                          required={paymentMethod === 'Card'}
                          value={cardData.cardCvc}
                          onChange={handleCardInputChange}
                          placeholder="123"
                          className="w-full px-4 py-3 rounded-xl bg-bg-cream border border-border-gray text-xs outline-none focus:border-primary-red/40 font-mono"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-text-muted">Cardholder Name</label>
                      <input
                        type="text"
                        name="cardName"
                        required={paymentMethod === 'Card'}
                        value={cardData.cardName}
                        onChange={handleCardInputChange}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl bg-bg-cream border border-border-gray text-xs outline-none focus:border-primary-red/40"
                      />
                    </div>
                  </div>

                </div>
              )}

              {/* PAYMENT OPTION B: UPI Options */}
              {paymentMethod === 'UPI' && (
                <div className="space-y-6 pt-2">
                  <div className="flex justify-center space-x-4 border-b border-border-gray pb-3">
                    <button
                      type="button"
                      onClick={() => setUpiOption('QR')}
                      className={`px-4 py-1.5 rounded-full text-2xs font-bold uppercase tracking-wider cursor-pointer ${
                        upiOption === 'QR'
                          ? 'bg-primary-red/10 text-primary-red'
                          : 'text-text-muted hover:text-text-charcoal'
                      }`}
                    >
                      Scan QR Code
                    </button>
                    <button
                      type="button"
                      onClick={() => setUpiOption('VPA')}
                      className={`px-4 py-1.5 rounded-full text-2xs font-bold uppercase tracking-wider cursor-pointer ${
                        upiOption === 'VPA'
                          ? 'bg-primary-red/10 text-primary-red'
                          : 'text-text-muted hover:text-text-charcoal'
                      }`}
                    >
                      Enter UPI ID
                    </button>
                  </div>

                  {/* UPI QR CODE INTERFACE */}
                  {upiOption === 'QR' && (
                    <div className="border border-border-gray rounded-xl p-5 flex flex-col items-center text-center space-y-4 max-w-sm mx-auto bg-bg-cream shadow-3xs">
                      <div className="text-2xs font-bold uppercase tracking-widest text-text-muted">UPI Instant Payment QR</div>
                      
                      {/* Fake QR code image container */}
                      <div className="w-40 h-40 bg-white border border-border-gray rounded-lg p-2.5 flex items-center justify-center relative">
                        <FaQrcode className="text-text-charcoal text-[130px] opacity-90" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-10 h-10 rounded bg-white border border-border-gray shadow-xs flex items-center justify-center font-bold text-primary-red text-2xs select-none">UPI</div>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <p className="text-xs text-text-charcoal font-semibold">Scan QR with GPay, PhonePe, Paytm, or BHIM</p>
                        <p className="text-[10px] text-text-muted font-light leading-normal">
                          Order will submit automatically once verified. Scan to process payment of <span className="font-bold text-primary-red">₹{finalTotal.toFixed(2)}</span>.
                        </p>
                      </div>

                      {/* Fake countdown timer */}
                      <div className="text-2xs font-mono text-primary-red bg-primary-red/5 px-3 py-1 rounded border border-primary-red/10 select-none">
                        Expires in: <span className="font-bold">{formatTimer(timerSeconds)}</span>
                      </div>

                      {/* Brand logos */}
                      <div className="flex items-center space-x-4 text-xl text-text-muted pt-2">
                        <SiGooglepay title="Google Pay" className="text-2xl text-blue-500" />
                        <SiPhonepe title="PhonePe" className="text-lg text-purple-600" />
                        <SiPaytm title="Paytm" className="text-3xl text-sky-500" />
                      </div>
                    </div>
                  )}

                  {/* UPI VPA (ID) INPUT */}
                  {upiOption === 'VPA' && (
                    <div className="space-y-3 max-w-sm mx-auto">
                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-text-muted">UPI Virtual Private Address (VPA)</label>
                        <input
                          type="text"
                          required={paymentMethod === 'UPI' && upiOption === 'VPA'}
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          placeholder="username@okaxis"
                          className="w-full px-4 py-3 rounded-xl bg-bg-cream border border-border-gray text-xs outline-none focus:border-primary-red/40 font-mono"
                        />
                      </div>
                      <p className="text-[9px] text-text-muted font-light leading-normal">
                        Example: **9876543210@paytm**, **name@okaxis**, or **name@ybl**. A payment request will be sent to your mobile app.
                      </p>
                    </div>
                  )}

                </div>
              )}

            </div>

            {/* Submission CTA */}
            <div className="pt-6 border-t border-border-gray">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-xl bg-primary-red hover:bg-primary-red-hover text-white font-bold uppercase tracking-wider text-xs transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer shadow-md shadow-primary-red/10"
              >
                {loading ? (
                  <>
                    <FaSpinner className="animate-spin text-sm" />
                    <span>Processing Transaction...</span>
                  </>
                ) : (
                  <span>Submit & Place Order (₹{finalTotal.toFixed(2)})</span>
                )}
              </button>
            </div>

          </form>
        </div>

        {/* RIGHT COLUMN: Order item summary */}
        <div className="lg:col-span-5 bg-white border border-border-gray rounded-2xl p-5 shadow-3xs space-y-6 h-fit">
          <h2 className="text-md font-bold text-text-charcoal uppercase tracking-wider border-b border-border-gray pb-2 font-serif">Order Summary</h2>

          {/* Cart items list */}
          <div className="space-y-4 max-h-[350px] overflow-y-auto pr-1">
            {cartItems.map((item) => (
              <div key={item.cartId} className="flex items-center space-x-4 border-b border-border-gray/30 pb-3">
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 h-14 object-cover rounded-lg border border-border-gray bg-bg-cream"
                />
                
                {/* Details */}
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-text-charcoal truncate">{item.name}</h4>
                  <p className="text-[10px] text-text-muted font-semibold mt-0.5 bg-bg-cream border border-border-gray/40 rounded px-1.5 py-0.5 w-fit">
                    Weight: {item.selectedWeight}
                  </p>
                  
                  {/* Quantity adjusts */}
                  <div className="flex items-center space-x-2 mt-2">
                    <button
                      onClick={() => updateQuantity(item.cartId, item.quantity - 1, item.stock)}
                      className="p-1 rounded bg-bg-cream border border-border-gray/50 hover:border-primary-red text-text-muted hover:text-primary-red cursor-pointer"
                    >
                      <FaMinus className="text-[8px]" />
                    </button>
                    <span className="text-xs font-bold text-text-charcoal px-1">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.cartId, item.quantity + 1, item.stock)}
                      className="p-1 rounded bg-bg-cream border border-border-gray/50 hover:border-primary-red text-text-muted hover:text-primary-red cursor-pointer"
                    >
                      <FaPlus className="text-[8px]" />
                    </button>
                  </div>
                </div>

                {/* Subtotal & trash */}
                <div className="text-right space-y-2 shrink-0">
                  <span className="text-xs font-bold text-text-charcoal block">₹{(item.price * item.quantity).toFixed(2)}</span>
                  <button
                    onClick={() => removeFromCart(item.cartId)}
                    className="text-text-muted hover:text-primary-red p-1 rounded-md hover:bg-primary-red/5 transition-colors cursor-pointer"
                    title="Remove item"
                  >
                    <FaTrashAlt className="text-3xs" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Discount code input */}
          <div className="space-y-2 pt-2">
            <label className="block text-[10px] font-bold uppercase tracking-wider text-text-muted">Discount Code</label>
            <div className="flex space-x-2">
              <input
                type="text"
                placeholder="Try: PICKLE10"
                value={discountCode}
                onChange={(e) => setDiscountCode(e.target.value)}
                className="flex-1 px-4 py-2 border border-border-gray rounded-lg text-xs outline-none focus:border-primary-red/40"
              />
              <button
                type="button"
                onClick={applyDiscount}
                className="px-4 py-2 bg-text-charcoal text-white hover:bg-primary-red text-2xs font-bold uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
              >
                Apply
              </button>
            </div>
            {discountApplied && (
              <p className="text-[10px] text-green-600 font-semibold flex items-center">
                <HiTag className="mr-1 text-xs" /> Promo Applied (10% Off)
              </p>
            )}
          </div>

          {/* Pricing breakdowns */}
          <div className="pt-4 border-t border-border-gray space-y-2.5 text-xs text-text-charcoal">
            <div className="flex justify-between font-light">
              <span className="text-text-muted">Subtotal</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>
            {discountApplied && (
              <div className="flex justify-between text-green-600 font-medium">
                <span>Discount (10%)</span>
                <span>-₹{discountAmount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between font-light">
              <span className="text-text-muted">Shipping Fee</span>
              <span>{shippingFee === 0 ? 'FREE' : `₹${shippingFee.toFixed(2)}`}</span>
            </div>
            
            <div className="flex justify-between items-baseline pt-4 border-t border-border-gray text-sm font-bold">
              <span>Total Due</span>
              <span className="text-lg font-black text-primary-red">₹{finalTotal.toFixed(2)}</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Checkout;
