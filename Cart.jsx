import React from 'react';
import { useCart } from '../context/CartContext';
import { Minus, Plus, Trash2, ShieldCheck, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import OfferBanner from '../components/OfferBanner';

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, totalValue } = useCart();
  const deliveryFee = totalValue > 999 ? 0 : 50;

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] bg-premium-bg px-4 font-sans">
        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-soft mb-4">
          <Trash2 className="text-gray-300 w-8 h-8" />
        </div>
        <h2 className="text-base font-bold text-gray-800">Your cart is empty</h2>
        <Link to="/" className="mt-4 bg-premium-brown text-white text-sm px-6 py-2.5 rounded-xl font-bold shadow-md">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="bg-premium-bg min-h-screen pb-44 font-sans">
      <div className="p-3 bg-white mb-3 shadow-sm flex items-center gap-2 text-green-600 text-xs font-bold border-b border-gray-50">
        <ShieldCheck className="w-4 h-4" /> 100% Secure Checkout & Freshness Guaranteed
      </div>

      <div className="px-4">
        <OfferBanner />
      </div>

      <div className="px-4 space-y-3">
        {cart.map(item => (
          <div key={item.id} className="bg-white p-3 rounded-2xl shadow-soft flex gap-3 border border-gray-50">
            <div className="w-16 h-16 bg-gray-50 rounded-xl flex-shrink-0 flex items-center justify-center text-xs text-gray-400 font-bold">Pack</div>
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <h4 className="text-xs font-bold text-gray-800 line-clamp-1">{item.title}</h4>
                <p className="text-[10px] text-gray-400 mt-0.5">{item.weight}</p>
                <p className="text-xs font-extrabold text-premium-brown mt-1">₹{item.salePrice}</p>
              </div>
              <div className="flex items-center justify-between mt-2">
                <div className="flex items-center bg-gray-100 rounded-lg">
                  <button onClick={() => updateQuantity(item.id, -1)} className="p-1 text-gray-600"><Minus className="w-3 h-3" /></button>
                  <span className="w-6 text-center text-xs font-bold">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)} className="p-1 text-gray-600"><Plus className="w-3 h-3" /></button>
                </div>
                <button onClick={() => removeFromCart(item.id)} className="text-red-500 p-1.5"><Trash2 className="w-3.5 h-3.5" /></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Sticky Bottom Bar */}
      <div className="fixed bottom-[60px] left-0 right-0 max-w-md mx-auto bg-white shadow-[0_-8px_24px_rgba(0,0,0,0.06)] rounded-t-3xl p-4 z-40 border-t border-gray-100">
        <div className="space-y-1.5 text-xs text-gray-600 mb-3 pb-3 border-b border-gray-100">
          <div className="flex justify-between"><span>Subtotal</span><span className="font-bold">₹{totalValue}</span></div>
          <div className="flex justify-between"><span>Delivery</span><span className={deliveryFee === 0 ? "text-green-600 font-bold" : "font-bold"}>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span></div>
          <div className="flex justify-between font-extrabold text-gray-800 text-base pt-1"><span>Grand Total</span><span className="text-premium-brown">₹{totalValue + deliveryFee}</span></div>
        </div>
        <Link to="/checkout" className="w-full bg-premium-brown text-white py-3 rounded-xl font-bold flex justify-center items-center gap-1.5 shadow-md text-sm">
          Proceed to Checkout <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}