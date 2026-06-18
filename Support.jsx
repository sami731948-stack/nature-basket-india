import React from 'react';
import { Mail, MapPin, Clock, ChevronRight, MessageCircle } from 'lucide-react';

const policies = ['About Us', 'Privacy Policy', 'Terms & Conditions', 'Refund & Return Policy', 'Shipping Policy', 'FAQ'];

export default function Support() {
  return (
    <div className="bg-premium-bg min-h-screen pb-24 font-sans">
      <div className="bg-white px-4 py-4 shadow-sm sticky top-0 z-40 border-b border-gray-100">
        <h2 className="font-extrabold text-base text-gray-800 tracking-wide">Help & Support</h2>
      </div>

      <div className="p-4 space-y-4">
        <div className="bg-gradient-to-br from-premium-brown to-premium-lightBrown p-5 rounded-2xl text-white shadow-md">
          <h3 className="font-bold text-sm mb-3">nature basket Care</h3>
          <div className="space-y-2 text-xs">
            <div className="flex items-center gap-2"><Mail className="w-4 h-4" /> <span>support@naturebasket.shop</span></div>
            <div className="flex items-center gap-2"><MapPin className="w-4 h-4" /> <span>India Head Office</span></div>
            <div className="flex items-center gap-2"><Clock className="w-4 h-4" /> <span>9:00 AM to 9:00 PM Support</span></div>
          </div>
        </div>

        <button onClick={() => window.open('https://wa.me/919876543210', '_blank')} className="w-full bg-white border border-gray-200 text-gray-800 py-3 rounded-xl font-bold flex items-center justify-center gap-1.5 shadow-sm text-xs">
          <MessageCircle className="w-4 h-4 text-green-500 fill-green-500/20" /> Chat with Us on WhatsApp
        </button>

        <div className="bg-white rounded-2xl shadow-soft border border-gray-50 overflow-hidden">
          {policies.map((p, idx) => (
            <div key={idx} className="flex items-center justify-between p-3.5 text-xs font-semibold text-gray-700 border-b border-gray-50 cursor-pointer hover:bg-gray-50 last:border-0">
              <span>{p}</span><ChevronRight className="w-4 h-4 text-gray-400" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}