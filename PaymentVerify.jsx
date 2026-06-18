import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ChevronLeft, Upload, Copy } from 'lucide-react';

export default function PaymentVerify() {
  const navigate = useNavigate();
  const { totalItems, totalValue, clearCart } = useCart();
  const [utr, setUtr] = useState('');
  const [screenshot, setScreenshot] = useState(null);
  const [upiId, setUpiId] = useState('naturebasket@ybl');

  const deliveryFee = totalValue > 999 ? 0 : 50;
  const grandTotal = totalValue + deliveryFee;

  useEffect(() => {
    const savedSettings = localStorage.getItem('fashnoory_settings');
    if (savedSettings) setUpiId(JSON.parse(savedSettings).upiId);
  }, []);

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setScreenshot(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleVerify = () => {
    if (!utr && !screenshot) {
      alert("Please fill entry box! (UTR number athoba screenshot input oboshshoi ditye hobe)");
      return;
    }

    const existingOrders = JSON.parse(localStorage.getItem('fashnoory_orders') || '[]');
    const newOrder = {
      amount: grandTotal, method: 'UPI (Manual Proof)', itemsCount: totalItems,
      date: new Date().toLocaleString(), utr: utr, screenshot: screenshot, status: 'Pending Verification'
    };

    localStorage.setItem('fashnoory_orders', JSON.stringify([...existingOrders, newOrder]));
    alert('Order placed successfully! Admin verify korar por order confirm hobe.');
    clearCart();
    navigate('/');
  };

  return (
    <div className="bg-premium-bg min-h-screen pb-24 font-sans">
      <div className="bg-white px-4 py-4 flex items-center gap-2 shadow-sm sticky top-0 z-40 border-b border-gray-100">
        <button onClick={() => navigate(-1)} className="p-1 text-premium-brown"><ChevronLeft className="w-6 h-6" /></button>
        <h2 className="font-extrabold text-base text-gray-800">Verify Payment</h2>
      </div>

      <div className="p-4 space-y-4">
        <div className="bg-white p-4 rounded-2xl shadow-soft text-center border border-gray-50">
          <p className="text-xs text-gray-500 mb-1">Pay Exactly</p>
          <h2 className="text-2xl font-black text-premium-brown mb-3">₹{grandTotal}</h2>
          <div className="flex items-center justify-between bg-gray-50 p-2.5 rounded-xl border border-gray-100 text-xs font-mono font-bold">
            <span>{upiId}</span>
            <button onClick={() => {navigator.clipboard.writeText(upiId); alert('Copied!');}} className="text-premium-brown flex items-center gap-1 bg-white px-2 py-1 rounded shadow-sm border"><Copy className="w-3 h-3"/>Copy</button>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl shadow-soft border border-gray-50 space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">12-Digit UTR Number</label>
            <input type="number" placeholder="Enter UTR Reference No." value={utr} onChange={e => setUtr(e.target.value)} className="w-full p-2.5 border border-gray-200 rounded-xl text-xs focus:outline-none focus:border-premium-brown" />
          </div>

          <div className="text-center text-[10px] font-bold text-gray-400">OR / AND</div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Upload Payment Screenshot</label>
            <label className="flex flex-col items-center justify-center w-full h-24 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50 cursor-pointer">
              <Upload className="w-5 h-5 text-gray-400 mb-1" />
              <span className="text-[11px] text-gray-500 font-medium">Click to select file</span>
              <input type="file" accept="image/*" onChange={handleImage} className="hidden" />
            </label>
            {screenshot && <p className="text-[10px] text-green-600 font-bold mt-1">✓ Screenshot Loaded Successfully!</p>}
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white p-3 border-t border-gray-100 z-50">
        <button onClick={handleVerify} className="w-full bg-premium-brown text-white py-3.5 rounded-xl font-bold text-sm shadow-md">Confirm Order</button>
      </div>
    </div>
  );
}