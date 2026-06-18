import React, { createContext, useState, useEffect, useContext } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  // LocalStorage থেকে কার্টের আগের ডেটা নিয়ে আসা
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('fashnoory_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // কার্টে কোনো পরিবর্তন হলে তা LocalStorage এ সেভ করা
  useEffect(() => {
    localStorage.setItem('fashnoory_cart', JSON.stringify(cart));
  }, [cart]);

  // ১. কার্টে নতুন প্রোডাক্ট অ্যাড করা
  const addToCart = (product) => {
    setCart(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        // প্রোডাক্ট আগে থেকেই থাকলে শুধু পরিমাণ (quantity) ১ বাড়বে
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      // নতুন প্রোডাক্ট হলে লিস্টে যুক্ত হবে
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  // ২. কার্ট থেকে প্রোডাক্ট ডিলিট করা
  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };
  
  // ৩. কার্টে প্রোডাক্টের পরিমাণ (Quantity + / -) কমানো বা বাড়ানো
  const updateQuantity = (id, amount) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQuantity = item.quantity + amount;
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
      }
      return item;
    }));
  };

  // ৪. অর্ডার কনফার্ম হওয়ার পর পুরো কার্ট খালি (Empty) করে দেওয়া
  const clearCart = () => {
    setCart([]);
    localStorage.removeItem('fashnoory_cart');
  };

  // মোট আইটেম এবং মোট দামের হিসাব
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalValue = cart.reduce((sum, item) => sum + (item.salePrice * item.quantity), 0);

  return (
    <CartContext.Provider 
      value={{ 
        cart, 
        addToCart, 
        removeFromCart, 
        updateQuantity, 
        clearCart, 
        totalItems, 
        totalValue 
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// যেকোনো জায়গা থেকে কার্ট ব্যবহার করার জন্য কাস্টম হুক
export const useCart = () => useContext(CartContext);