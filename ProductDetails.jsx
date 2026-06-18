import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ChevronLeft, Star, ShoppingCart, ShieldCheck, UserCircle } from 'lucide-react';

const RenderStars = ({ rating, size = "w-3.5 h-3.5" }) => (
  <div className="flex items-center gap-0.5">
    {[...Array(5)].map((_, i) => (
      <Star key={i} className={`${size} ${i < rating ? 'fill-premium-gold text-premium-gold' : 'text-gray-200'}`} />
    ))}
  </div>
);

const names = ['Rohan S.', 'Priya D.', 'Amit K.', 'Sneha P.', 'Vikram R.', 'Anjali M.', 'Dipak C.', 'Rina T.'];
const comments = ['Excellent quality, very fresh and crunchy!', 'Value for money. The packing was outstanding.', 'Highly recommend Fashnoory. Best dry fruits online.', 'Satisfied with the purchase. Tastes amazing.', 'Perfect combo for gifting. Everyone loved it.'];
const dates = ['June 15, 2026', 'June 10, 2026', 'June 05, 2026', 'May 28, 2026'];

const demoReviews = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  name: names[i % names.length],
  date: dates[i % dates.length],
  rating: Math.random() > 0.2 ? 5 : 4, 
  comment: comments[i % comments.length]
}));

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product = {
    id: Number(id) || 1,
    title: 'Dry Fruits Combo Pack 4Kg',
    weight: '4Kg',
    originalPrice: 7895,
    salePrice: 349,
    description: 'Enjoy the perfect balance of taste, nutrition, and quality with our Premium Dry Fruits Combo Pack 4kg, carefully curated to include Cashews, Almonds, Salted Pistachios, and Kismis.',
  };

  return (
    <div className="bg-white min-h-screen pb-24 font-sans">
      <div className="sticky top-0 z-40 bg-white/90 backdrop-blur-md px-4 py-3 flex items-center justify-between border-b border-gray-100">
        <button onClick={() => navigate(-1)} className="p-1.5 bg-gray-50 rounded-full text-premium-brown"><ChevronLeft className="w-5 h-5" /></button>
        <h2 className="font-bold text-gray-800 text-sm">Product Details</h2>
        <div className="w-8"></div>
      </div>

      <div className="w-full aspect-[4/3] bg-gray-50 flex items-center justify-center relative border-b border-gray-50">
        <span className="text-xs text-gray-400 font-bold">Premium Product Preview Image</span>
      </div>

      <div className="p-4 border-b border-gray-100">
        <div className="flex items-center gap-1.5 mb-1.5"><RenderStars rating={5} /><span className="text-xs font-bold text-gray-600">4.9 (50 reviews)</span></div>
        <h1 className="text-lg font-extrabold text-gray-900 leading-tight mb-1">{product.title}</h1>
        <p className="text-xs text-gray-400 font-bold mb-4">Pack Weight: {product.weight}</p>
        <div className="flex items-end gap-2 mb-4"><span className="text-2xl font-black text-premium-brown">₹{product.salePrice}</span><span className="text-sm text-gray-400 line-through mb-0.5">₹{product.originalPrice}</span></div>
        <p className="text-xs text-gray-600 leading-relaxed">{product.description}</p>
      </div>

      {/* Review Container */}
      <div className="p-4 bg-premium-bg">
        <h3 className="text-xs font-extrabold text-gray-800 uppercase tracking-wider mb-3">Customer Reviews (50)</h3>
        <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
          {demoReviews.map(r => (
            <div key={r.id} className="bg-white p-3 rounded-xl border border-gray-100 text-xs shadow-sm">
              <div className="flex justify-between font-bold text-gray-800 mb-1"><span>{r.name}</span><span className="text-gray-400 text-[10px]">{r.date}</span></div>
              <RenderStars rating={r.rating} size="w-3 h-3" />
              <p className="text-gray-600 mt-1.5">{r.comment}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white p-3 border-t border-gray-100 z-50">
        <button onClick={() => addToCart(product)} className="w-full bg-premium-brown text-white py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-md">
          <ShoppingCart className="w-4 h-4" /> ADD TO CART
        </button>
      </div>
    </div>
  );
}