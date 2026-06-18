import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Home as HomeIcon, Grid, ShoppingBag, HeadphonesIcon } from 'lucide-react';

// Context
import { CartProvider } from './context/CartContext';

// Components
import Header from './components/Header';

// Pages
import Home from './pages/Home';
import Cart from './pages/Cart';
import Categories from './pages/Categories';
import Support from './pages/Support';
import ProductDetails from './pages/ProductDetails';
import Checkout from './pages/Checkout';
import PaymentVerify from './pages/PaymentVerify';
import Admin from './pages/Admin';

// Bottom Navigation Component
function BottomNav() {
  const location = useLocation();
  const navItems = [
    { icon: HomeIcon, label: 'Home', path: '/' },
    { icon: Grid, label: 'Categories', path: '/categories' },
    { icon: ShoppingBag, label: 'Cart', path: '/cart' },
    { icon: HeadphonesIcon, label: 'Support', path: '/support' }
  ];

  // যেসব পেজে নিচের মেনু দেখাবে না (হাইড করা থাকবে)
  const hideNavPaths = ['/checkout', '/product', '/payment-verify', '/fashnoory-admin'];
  const shouldHideNav = hideNavPaths.some(path => location.pathname.includes(path));

  if (shouldHideNav) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-100 px-6 py-2.5 flex justify-between z-50 shadow-[0_-5px_15px_rgba(0,0,0,0.03)] pb-safe">
      {navItems.map((item, idx) => {
        const Icon = item.icon;
        const isActive = location.pathname === item.path;
        return (
          <Link key={idx} to={item.path} className={`flex flex-col items-center gap-1 ${isActive ? 'text-premium-brown' : 'text-gray-400'}`}>
            <Icon className={`w-5 h-5 ${isActive ? 'fill-premium-brown/10 stroke-[2.5px]' : ''}`} />
            <span className="text-[10px] font-bold">{item.label}</span>
          </Link>
        );
      })}
    </div>
  );
}

// Main App Layout
export default function App() {
  return (
    <CartProvider>
      <Router>
        {/* Mobile First App Wrapper (Max Width for Desktop view) */}
        <div className="max-w-md mx-auto bg-gray-50 min-h-screen relative shadow-2xl overflow-x-hidden font-sans scroll-smooth">
          <Routes>
            {/* Routes WITH Header */}
            <Route path="/" element={<><Header /><Home /></>} />
            <Route path="/cart" element={<><Header /><Cart /></>} />
            <Route path="/categories" element={<><Header /><Categories /></>} />
            <Route path="/support" element={<><Header /><Support /></>} />
            
            {/* Routes WITHOUT Header (They have their own Back buttons) */}
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/payment-verify" element={<PaymentVerify />} />
            
            {/* Hidden Admin Dashboard */}
            <Route path="/fashnoory-admin" element={<Admin />} />
          </Routes>
          
          <BottomNav />
        </div>
      </Router>
    </CartProvider>
  );
}