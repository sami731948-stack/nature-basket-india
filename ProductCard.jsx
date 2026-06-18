import React from 'react';
import { Star, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  
  // ডিসকাউন্ট পার্সেন্টেজ হিসাব করা
  const discount = Math.round(((product.originalPrice - product.salePrice) / product.originalPrice) * 100);

  return (
    <div className="bg-white rounded-2xl shadow-soft p-3 flex flex-col relative border border-gray-100 transition-transform active:scale-[0.98]">
      
      {/* Top Badges (Free Delivery & Discount) */}
      <div className="flex justify-between items-start mb-2 absolute top-3 left-3 right-3 z-10">
        <div className="flex items-center gap-1 bg-white/90 backdrop-blur-sm px-1.5 py-0.5 rounded text-[9px] font-bold text-gray-800 shadow-sm border border-gray-100">
          <Truck className="w-3 h-3 text-premium-brown" /> FREE DELIVERY
        </div>
        <div className="bg-red-50 text-red-600 text-[10px] font-bold px-1.5 py-0.5 rounded shadow-sm border border-red-100">
          {discount}% OFF
        </div>
      </div>
      
      {/* Product Image Area (Clickable) */}
      <Link to={`/product/${product.id}`} className="h-32 bg-gray-50 rounded-xl mb-3 flex items-center justify-center overflow-hidden mt-6 relative group">
        {/* ডেমো ইমেজ (বাস্তবে product.image ব্যবহার করবেন) */}
        <img 
          src={`https://via.placeholder.com/200x200.png?text=${product.title.split(' ').join('+')}`} 
          alt={product.title} 
          className="w-full h-full object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-300" 
        />
        
        {/* Rating Badge */}
        <div className="absolute bottom-2 left-2 bg-premium-brown text-white text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center gap-1 shadow-sm">
          4.5 <Star className="w-2.5 h-2.5 fill-white" />
        </div>
      </Link>

      {/* Product Details (Clickable) */}
      <Link to={`/product/${product.id}`} className="flex-1">
        <h3 className="text-sm font-bold text-gray-800 line-clamp-2 leading-tight mb-1">
          {product.title}
        </h3>
        <span className="text-xs text-gray-500 mb-2 block">{product.weight}</span>
      </Link>

      {/* Price & Add to Cart Button */}
      <div className="mt-auto">
        <div className="flex items-end gap-1.5 mb-3">
          <p className="text-lg font-extrabold text-gray-900 leading-none">₹{product.salePrice}</p>
          <p className="text-xs text-gray-400 line-through mb-0.5">₹{product.originalPrice}</p>
        </div>
        
        <button 
          onClick={() => addToCart(product)}
          className="w-full bg-white border border-premium-brown text-premium-brown py-2 rounded-lg text-xs font-bold hover:bg-premium-brown hover:text-white transition-colors tracking-wide"
        >
          ADD TO CART +
        </button>
      </div>
    </div>
  );
}