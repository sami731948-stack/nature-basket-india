import React from 'react';
import { Tag, CheckCircle2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function OfferBanner() {
  const { totalItems } = useCart();
  
  // অফারের টার্গেট:
  // Buy 3 Get 1 = মোট ৪টি আইটেম লাগবে
  // Buy 5 Get 2 = মোট ৭টি আইটেম লাগবে
  const offer1Target = 4;
  const offer2Target = 7;

  // আর কয়টি আইটেম বাকি আছে তার হিসাব
  const offer1Remaining = Math.max(offer1Target - totalItems, 0);
  const offer2Remaining = Math.max(offer2Target - totalItems, 0);

  return (
    <div className="bg-premium-lightGold/10 border border-premium-gold/20 p-4 rounded-2xl shadow-sm mb-4">
      <div className="flex items-center gap-2 mb-3">
        <Tag className="w-5 h-5 text-premium-brown fill-premium-brown/20" />
        <h3 className="font-bold text-gray-800 text-sm">Available Offers</h3>
      </div>
      
      <div className="space-y-3">
        {/* Offer 1: Buy 3 Get 1 Free */}
        <div className={`p-3 rounded-xl border transition-colors ${offer1Remaining === 0 ? 'bg-green-50 border-green-200' : 'bg-white border-gray-100'} flex justify-between items-center shadow-sm`}>
          <div>
            <p className="text-xs font-bold text-premium-brown mb-0.5">BUY 3 GET 1 FREE</p>
            <p className="text-[10px] font-medium text-gray-500">
              {offer1Remaining === 0 
                ? '🎉 Offer applied to your order!' 
                : `Add ${offer1Remaining} more item${offer1Remaining > 1 ? 's' : ''} to avail this offer.`}
            </p>
          </div>
          <div>
            {offer1Remaining === 0 
              ? <CheckCircle2 className="w-5 h-5 text-green-500" />
              : <span className="text-[9px] font-bold text-gray-400 bg-gray-100 px-2 py-1 rounded tracking-wide">LOCKED</span>
            }
          </div>
        </div>

        {/* Offer 2: Buy 5 Get 2 Free */}
        <div className={`p-3 rounded-xl border transition-colors ${offer2Remaining === 0 ? 'bg-green-50 border-green-200' : 'bg-white border-gray-100'} flex justify-between items-center shadow-sm`}>
          <div>
            <p className="text-xs font-bold text-premium-brown mb-0.5">BUY 5 GET 2 FREE</p>
            <p className="text-[10px] font-medium text-gray-500">
              {offer2Remaining === 0 
                ? '🎉 Premium offer unlocked!' 
                : `Add ${offer2Remaining} more item${offer2Remaining > 1 ? 's' : ''} to avail this offer.`}
            </p>
          </div>
          <div>
            {offer2Remaining === 0 
              ? <CheckCircle2 className="w-5 h-5 text-green-500" />
              : <span className="text-[9px] font-bold text-gray-400 bg-gray-100 px-2 py-1 rounded tracking-wide">LOCKED</span>
            }
          </div>
        </div>
      </div>
    </div>
  );
}