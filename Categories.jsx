import React from 'react';

const categoryList = [
  { id: 1, name: 'Dryfruit Combo', count: '12 Items' },
  { id: 2, name: 'Almonds', count: '8 Items' },
  { id: 3, name: 'Cashew Nuts', count: '15 Items' },
  { id: 4, name: 'Walnuts', count: '6 Items' },
  { id: 5, name: 'Pistachio', count: '9 Items' },
  { id: 6, name: 'Raisins', count: '11 Items' },
  { id: 7, name: 'Dates', count: '14 Items' },
  { id: 8, name: 'Figs (Anjeer)', count: '5 Items' },
];

export default function Categories() {
  return (
    <div className="bg-premium-bg min-h-screen pb-24 font-sans">
      <div className="bg-white px-4 py-4 shadow-sm sticky top-0 z-40 border-b border-gray-100">
        <h2 className="font-extrabold text-base text-gray-800 tracking-wide">All Categories</h2>
      </div>

      <div className="p-4 grid grid-cols-2 gap-3">
        {categoryList.map(cat => (
          <div key={cat.id} className="bg-white rounded-2xl p-4 shadow-soft border border-gray-50 flex flex-col items-center justify-center text-center active:scale-95 transition-transform cursor-pointer">
            <div className="w-12 h-12 bg-premium-brown/5 rounded-full mb-2 flex items-center justify-center text-xs font-bold text-premium-brown">
              {cat.name.charAt(0)}
            </div>
            <h3 className="text-xs font-bold text-gray-800">{cat.name}</h3>
            <p className="text-[10px] text-gray-400 mt-0.5">{cat.count}</p>
          </div>
        ))}
      </div>
    </div>
  );
}