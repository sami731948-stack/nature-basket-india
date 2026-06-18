import React from 'react';
import { Menu, ShoppingCart, Search, ChevronRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function Header() {
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm pb-3 font-sans border-b border-gray-100">
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <button className="p-1 hover:bg-gray-50 rounded-full transition-colors">
            <Menu className="text-premium-brown w-6 h-6" />
          </button>
          <div>
            <Link to="/" className="text-xl font-extrabold text-premium-brown tracking-wide">
              NATURE BASKET INDIA
            </Link>
            <p className="text-[10px] text-premium-gold font-bold uppercase tracking-widest">
              Online Dryfruit Store
            </p>
          </div>
        </div>
        
        {/* Cart Icon with Dynamic Badge */}
        <Link to="/cart" className="relative p-1 hover:bg-gray-50 rounded-full transition-colors">
          <ShoppingCart className="text-premium-brown w-6 h-6" />
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-white shadow-sm">
              {totalItems}
            </span>
          )}
        </Link>
      </div>
      
      {/* Search Bar Section */}
      <div className="px-4 relative mt-1">
        <input 
          type="text" 
          placeholder="Search products..." 
          className="w-full bg-gray-50 border border-gray-200 rounded-full py-2.5 pl-10 pr-12 text-sm font-medium text-gray-700 focus:outline-none focus:border-premium-brown focus:bg-white transition-all shadow-inner"
        />
        <Search className="absolute left-7 top-3 text-gray-400 w-4 h-4" />
        <button className="absolute right-5 top-1.5 p-1.5 bg-premium-brown text-white rounded-full hover:bg-premium-lightBrown transition-colors shadow-sm active:scale-95">
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}