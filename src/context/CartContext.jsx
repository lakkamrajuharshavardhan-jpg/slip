import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('pickle_palace_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });
  
  const [searchQuery, setSearchQuery] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('pickle_palace_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, selectedWeight = '300g') => {
    // Find the pricing and stock options for selected weight
    // Fallback if weightOptions doesn't exist
    const weightOpt = product.weightOptions?.find((o) => o.weight === selectedWeight) || {
      weight: selectedWeight,
      price: product.price,
      stock: product.stock
    };

    const cartId = `${product._id}-${selectedWeight}`;

    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.cartId === cartId);
      
      if (existingItem) {
        const newQty = existingItem.quantity + 1;
        if (newQty > weightOpt.stock) {
          alert(`Cannot add more. Only ${weightOpt.stock} units available in stock for the ${selectedWeight} package.`);
          return prevItems;
        }
        return prevItems.map((item) =>
          item.cartId === cartId ? { ...item, quantity: newQty } : item
        );
      }
      
      if (weightOpt.stock < 1) {
        alert(`Sorry, this product is currently out of stock in the ${selectedWeight} package.`);
        return prevItems;
      }

      return [
        ...prevItems,
        {
          ...product,
          cartId,
          selectedWeight,
          price: weightOpt.price,
          stock: weightOpt.stock,
          quantity: 1
        }
      ];
    });
  };

  const removeFromCart = (cartId) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.cartId !== cartId));
  };

  const updateQuantity = (cartId, quantity, stockLimit) => {
    if (quantity <= 0) {
      removeFromCart(cartId);
      return;
    }
    
    if (quantity > stockLimit) {
      alert(`Only ${stockLimit} units available in stock for this package size.`);
      return;
    }

    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.cartId === cartId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartTotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        cartCount,
        isCartOpen,
        setIsCartOpen,
        searchQuery,
        setSearchQuery
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
