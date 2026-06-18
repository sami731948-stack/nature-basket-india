import React, { useState, useEffect } from 'react';
import { Lock, Package, CreditCard, ShoppingBag, Plus, Trash2, Image } from 'lucide-react';

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState('orders');

  const ADMIN_PASSWORD = 'naturebasketadmin'; 

  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [banners, setBanners] = useState([]);
  const [paymentSettings, setPaymentSettings] = useState({ upiId: 'naturebasket@ybl', codAvailable: true, upiAvailable: true });
  const [newProduct, setNewProduct] = useState({ title: '', weight: '', originalPrice: '', salePrice: '', category: 'Dryfruit Combo' });

  useEffect(() => {
    const p = localStorage.getItem('fashnoory_products'); if (p) setProducts(JSON.parse(p));
    const o = localStorage.getItem('fashnoory_orders'); if (o) setOrders(JSON.parse(o));
    const s = localStorage.getItem('fashnoory_settings'); if (s) setPaymentSettings(JSON.parse(s));
    const b = localStorage.getItem('fashnoory_banners'); if (b) setBanners(JSON.parse(b));
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) setIsAuthenticated(true);
    else alert('Wrong Password!');
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    const updated = [...products, { ...newProduct, id: Date.now() }];
    setProducts(updated);
    localStorage.setItem('fashnoory_products', JSON.stringify(updated));
    setNewProduct({ title: '', weight: '', originalPrice: '', salePrice: '', category: 'Dryfruit Combo' });
    alert('Product added!');
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24 font-sans max-w-md mx-auto relative shadow-2xl">
      <div className="bg-premium-brown text-white p-4 shadow-sm">
        <h1 className="text-base font-bold">Nature Basket India Dashboard</h1>
        <p className="text-[9px] text-premium-gold font-bold uppercase tracking-wider">Hidden Admin Area</p>
      </div>

      {!isAuthenticated ? (
        <div className="p-6 mt-12 bg-white m-4 rounded-2xl border text-center">
          <Lock className="w-8 h-8 text-premium-brown mx-auto mb-2"/>
          <form onSubmit={handleLogin} className="space-y-3">
            <input type="password" placeholder="Dashboard Password" value={password} onChange={e=>setPassword(e.target.value)} className="w-full p-2.5 border rounded-xl text-xs focus:outline-none" />
            <button className="w-full bg-premium-brown text-white py-2 rounded-xl text-xs font-bold">Access Panel</button>
          </form>
        </div>
      ) : (
        <>
          <div className="flex bg-white border-b text-gray-500 text-[10px] font-bold uppercase tracking-wide">
            <button onClick={()=>setActiveTab('orders')} className={`flex-1 py-3 flex flex-col items-center gap-1 border-b-2 ${activeTab === 'orders' ? 'border-premium-brown text-premium-brown' : 'border-transparent'}`}><ShoppingBag className="w-4 h-4"/>Orders</button>
            <button onClick={()=>setActiveTab('products')} className={`flex-1 py-3 flex flex-col items-center gap-1 border-b-2 ${activeTab === 'products' ? 'border-premium-brown text-premium-brown' : 'border-transparent'}`}><Package className="w-4 h-4"/>Products</button>
            <button onClick={()=>setActiveTab('payment')} className={`flex-1 py-3 flex flex-col items-center gap-1 border-b-2 ${activeTab === 'payment' ? 'border-premium-brown text-premium-brown' : 'border-transparent'}`}><CreditCard className="w-4 h-4"/>Payments</button>
            <button onClick={()=>setActiveTab('banners')} className={`flex-1 py-3 flex flex-col items-center gap-1 border-b-2 ${activeTab === 'banners' ? 'border-premium-brown text-premium-brown' : 'border-transparent'}`}><Image className="w-4 h-4"/>Banners</button>
          </div>

          <div className="p-4 space-y-4">
            {activeTab === 'orders' && (
              <div className="space-y-3">
                {orders.length === 0 ? <p className="text-xs text-center text-gray-400">No orders received.</p> : 
                  orders.slice().reverse().map((o, i) => (
                    <div key={i} className="bg-white p-3 rounded-xl border text-xs space-y-1 shadow-sm">
                      <div className="flex justify-between font-bold text-gray-800"><span>Date: {o.date}</span><span className="text-premium-brown">₹{o.amount}</span></div>
                      <p>Method: <span className="font-bold text-blue-600">{o.method}</span></p>
                      {o.utr && <p>UTR: <span className="font-mono bg-gray-100 p-0.5 rounded font-bold">{o.utr}</span></p>}
                      {o.screenshot && <a href={o.screenshot} target="_blank" rel="noreferrer" className="text-premium-brown font-bold block underline mt-1">View ScreenShot Proof</a>}
                    </div>
                  ))
                }
              </div>
            )}

            {activeTab === 'products' && (
              <div className="space-y-4">
                <form onSubmit={handleAddProduct} className="bg-white p-3 rounded-xl border space-y-2 text-xs">
                  <input type="text" placeholder="Title" required value={newProduct.title} onChange={e=>setNewProduct({...newProduct, title: e.target.value})} className="w-full p-2 border rounded" />
                  <div className="grid grid-cols-2 gap-2">
                    <input type="text" placeholder="Weight" required value={newProduct.weight} onChange={e=>setNewProduct({...newProduct, weight: e.target.value})} className="w-full p-2 border rounded" />
                    <input type="number" placeholder="Sale Price" required value={newProduct.salePrice} onChange={e=>setNewProduct({...newProduct, salePrice: e.target.value})} className="w-full p-2 border rounded" />
                  </div>
                  <button className="w-full bg-premium-brown text-white py-2 rounded font-bold">Add Product</button>
                </form>
              </div>
            )}

            {activeTab === 'payment' && (
              <div className="bg-white p-3 rounded-xl border text-xs space-y-3">
                <div><label className="block font-bold text-gray-600 mb-1">Merchant UPI ID</label>
                <input type="text" value={paymentSettings.upiId} onChange={e=>setPaymentSettings({...paymentSettings, upiId: e.target.value})} className="w-full p-2 border rounded font-mono" /></div>
                <label className="flex items-center gap-2"><input type="checkbox" checked={paymentSettings.upiAvailable} onChange={e=>setPaymentSettings({...paymentSettings, upiAvailable: e.target.checked})} /> Enable UPI Pay Option</label>
                <label className="flex items-center gap-2"><input type="checkbox" checked={paymentSettings.codAvailable} onChange={e=>setPaymentSettings({...paymentSettings, codAvailable: e.target.checked})} /> Enable COD</label>
                <button onClick={()=>{localStorage.setItem('fashnoory_settings', JSON.stringify(paymentSettings)); alert('Saved!');}} className="w-full bg-premium-brown text-white py-2 rounded font-bold">Save Gateway Setup</button>
              </div>
            )}

            {activeTab === 'banners' && (
              <div className="bg-white p-3 rounded-xl border text-xs space-y-3">
                <form onSubmit={e=>{
                  e.preventDefault(); const url = e.target.url.value;
                  const updated = [...banners, { id: Date.now(), image: url }]; setBanners(updated);
                  localStorage.setItem('fashnoory_banners', JSON.stringify(updated)); e.target.reset(); alert('Banner added!');
                }} className="space-y-2">
                  <input name="url" type="text" placeholder="Paste 16:9 Image Link URL" className="w-full p-2 border rounded" required />
                  <button className="w-full bg-premium-brown text-white py-2 rounded font-bold">Upload Slide Image</button>
                </form>
                <div className="space-y-1">
                  {banners.map(b => (
                    <div key={b.id} className="flex justify-between items-center p-1 border rounded bg-gray-50">
                      <img src={b.image} className="w-16 h-9 object-cover rounded" />
                      <button onClick={()=>{const up = banners.filter(x=>x.id!==b.id); setBanners(up); localStorage.setItem('fashnoory_banners', JSON.stringify(up));}} className="text-red-500 font-bold"><Trash2 className="w-4 h-4"/></button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}