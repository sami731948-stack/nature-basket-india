import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ChevronLeft, MapPin, CreditCard, Lock } from 'lucide-react';

export default function Checkout() {
  const navigate = useNavigate();
  const { totalValue, totalItems, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [settings, setSettings] = useState({ upiAvailable: true, codAvailable: true });
  
  const deliveryFee = totalValue > 999 ? 0 : 50;
  const grandTotal = totalValue + deliveryFee;

  useEffect(() => {
    const savedSettings = localStorage.getItem('fashnoory_settings');
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);

  const handleProceed = () => {
    if (paymentMethod === 'cod') {
      const existingOrders = JSON.parse(localStorage.getItem('fashnoory_orders') || '[]');
      const newOrder = { amount: grandTotal, method: 'COD', itemsCount: totalItems, date: new Date().toLocaleString(), status: 'Pending Verification (COD)' };
      localStorage.setItem('fashnoory_orders', JSON.stringify([...existingOrders, newOrder]));
      alert('Order placed successfully via Cash on Delivery!');
      clearCart();
      navigate('/');
    } else {
      navigate('/payment-verify');
    }
  };

  return (
    <div className="bg-premium-bg min-h-screen pb-24 font-sans">
      <div className="bg-white px-4 py-4 flex items-center gap-2 shadow-sm sticky top-0 z-40 border-b border-gray-100">
        <button onClick={() => navigate('/cart')} className="p-1 text-premium-brown"><ChevronLeft className="w-6 h-6" /></button>
        <h2 className="font-extrabold text-base text-gray-800">Checkout</h2>
      </div>

      <div className="p-4 space-y-4">
        <div className="bg-white p-4 rounded-2xl shadow-soft border border-gray-50">
          <div className="flex items-center gap-1.5 mb-2 text-gray-800 font-bold text-xs"><MapPin className="w-4 h-4 text-premium-brown"/> Delivery Address</div>
          <p className="text-xs text-gray-600 font-medium">Rohan Sharma, 12/A Park Street, Kolkata, West Bengal - 700016</p>
        </div>

        <div className="bg-white p-4 rounded-2xl shadow-soft border border-gray-50">
          <h3 className="font-bold text-xs text-gray-800 mb-2">Bill Details</h3>
          <div className="space-y-1.5 text-xs text-gray-600 border-b border-gray-100 pb-2.5">
            <div className="flex justify-between"><span>Item Total</span><span>₹{totalValue}</span></div>
            <div className="flex justify-between"><span>Delivery Fee</span><span>₹{deliveryFee}</span></div>
          </div>
          <div className="flex justify-between font-extrabold text-gray-800 text-sm pt-2.5"><span>To Pay</span><span>₹{grandTotal}</span></div>
        </div>

        <div className="bg-white p-4 rounded-2xl shadow-soft border border-gray-50 space-y-3">
          <div className="flex items-center gap-1.5 text-gray-800 font-bold text-xs mb-1"><CreditCard className="w-4 h-4 text-premium-brown"/> Payment Options</div>
          {settings.upiAvailable && (
            <label className={`flex items-center p-3 border rounded-xl cursor-pointer ${paymentMethod === 'upi' ? 'border-premium-brown bg-premium-brown/5' : 'border-gray-200'}`}>
              <input type="radio" name="payment" value="upi" checked={paymentMethod === 'upi'} onChange={() => setPaymentMethod('upi')} className="mr-2 accent-premium-brown" />
              <span className="text-xs font-bold text-gray-800">Pay Online (UPI Payments / Card)</span>
            </label>
          )}
          {settings.codAvailable && (
            <label className={`flex items-center p-3 border rounded-xl cursor-pointer ${paymentMethod === 'cod' ? 'border-premium-brown bg-premium-brown/5' : 'border-gray-200'}`}>
              <input type="radio" name="payment" value="cod" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} className="mr-2 accent-premium-brown" />
              <span className="text-xs font-bold text-gray-800">Cash on Delivery (COD)</span>
            </label>
          )}
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white p-3 border-t border-gray-100 z-50">
        <button onClick={handleProceed} className="w-full bg-premium-brown text-white py-3.5 rounded-xl font-bold flex items-center justify-center gap-1 text-sm shadow-md">
          <Lock className="w-4 h-4" /> Pay for buy ₹{grandTotal}
        </button>
      </div>
    </div>
  );
}