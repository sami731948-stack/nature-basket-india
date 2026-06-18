import React, { useState, useEffect } from 'react';

export default function HomeHeroSlider() {
  const [banners, setBanners] = useState([
    { id: 1, image: 'https://via.placeholder.com/1600x900.png?text=Mega+Dryfruit+Sale' } // ডিফল্ট ব্যানার
  ]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // অ্যাডমিন প্যানেল (localStorage) থেকে ব্যানারগুলো নিয়ে আসা
  useEffect(() => {
    const savedBanners = localStorage.getItem('fashnoory_banners');
    if (savedBanners && JSON.parse(savedBanners).length > 0) {
      setBanners(JSON.parse(savedBanners));
    }
  }, []);

  // অটো-স্লাইড লজিক (৪ সেকেন্ড পর পর)
  useEffect(() => {
    if (banners.length <= 1) return; // ব্যানার ১টি থাকলে স্লাইড করার দরকার নেই
    
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === banners.length - 1 ? 0 : prev + 1));
    }, 4000); 
    
    return () => clearInterval(timer);
  }, [banners]);

  return (
    <div className="relative w-full aspect-[16/9] overflow-hidden bg-gray-100 shadow-sm">
      {/* স্লাইডগুলো */}
      <div 
        className="flex transition-transform duration-700 ease-in-out h-full" 
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {banners.map((banner, index) => (
          <div key={index} className="min-w-full h-full relative">
            <img 
              src={banner.image} 
              alt={`Offer Banner ${index + 1}`} 
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* স্লাইড ইন্ডিকেটর (নিচের ছোট ডটগুলো) */}
      {banners.length > 1 && (
        <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
          {banners.map((_, idx) => (
            <div 
              key={idx} 
              className={`h-1.5 rounded-full transition-all duration-300 ${currentIndex === idx ? 'w-5 bg-premium-brown' : 'w-1.5 bg-white/70'}`}
            ></div>
          ))}
        </div>
      )}
    </div>
  );
}