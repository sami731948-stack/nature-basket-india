import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import HomeHeroSlider from '../components/HomeHeroSlider';

const defaultProducts = [
  { id: 1, title: 'Dry Fruits Combo Pack 4Kg', weight: '4Kg', originalPrice: 7895, salePrice: 349, category: 'Dryfruit Combo' },
  { id: 2, title: 'Badam Giri Regular (Top Quality)', weight: '1Kg', originalPrice: 1600, salePrice: 240, category: 'Almonds' },
  { id: 3, title: 'Cashew Premium W320', weight: '500g', originalPrice: 900, salePrice: 450, category: 'Cashews' },
  { id: 4, title: 'Walnut Premium Akhrot', weight: '500g', originalPrice: 1200, salePrice: 650, category: 'Walnuts' },
];

const categories = ['Dryfruit Combo', 'Almonds', 'Cashews', 'Walnuts', 'Pistachio', 'Raisins', 'Dates', 'Figs'];

export default function Home() {
  const [products, setProducts] = useState(defaultProducts);

  useEffect(() => {
    const savedProducts = localStorage.getItem('fashnoory_products');
    if (savedProducts) {
      setProducts([...defaultProducts, ...JSON.parse(savedProducts)]);
    }
  }, []);

  return (
    <div className="pb-24 bg-premium-bg min-h-screen font-sans">
      <HomeHeroSlider />

      {/* Categories Section */}
      <div className="px-4 my-6">
        <h3 className="text-sm font-extrabold text-gray-800 mb-3 tracking-wide">Shop by Category</h3>
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat, idx) => (
            <div key={idx} className="flex flex-col items-center gap-2 min-w-[75px] cursor-pointer active:scale-95 transition-transform">
              <div className="w-14 h-14 rounded-full bg-white shadow-soft border border-gray-100 flex items-center justify-center font-bold text-[10px] text-premium-brown">
                {cat.split(' ')[0]}
              </div>
              <span className="text-[11px] text-gray-600 font-bold text-center truncate w-full">{cat}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <div className="px-4">
        <h3 className="text-sm font-extrabold text-gray-800 mb-3 tracking-wide">Trending Products</h3>
        <div className="grid grid-cols-2 gap-3">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}