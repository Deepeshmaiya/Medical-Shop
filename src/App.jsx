import React, { useState } from 'react';
import { 
  ShoppingCart, Search, Menu, X, Pill, Upload, 
  ShieldCheck, Truck, Clock, Heart, Activity, 
  Stethoscope, ChevronRight, Phone, Mail, MapPin,
  Trash2, Plus, Minus, CheckCircle, Sun, Moon
} from 'lucide-react';

// --- MOCK DATA ---
const CATEGORIES = [
  { id: 1, name: 'Medicines', icon: <Pill className="w-6 h-6" /> },
  { id: 2, name: 'Vitamins & Supplements', icon: <Activity className="w-6 h-6" /> },
  { id: 3, name: 'Personal Care', icon: <Heart className="w-6 h-6" /> },
  { id: 4, name: 'Medical Devices', icon: <Stethoscope className="w-6 h-6" /> },
];

const PRODUCTS = [
  { id: 1, name: 'Paracetamol 500mg (Strip of 15)', price: 45, category: 'Medicines', rating: 4.8, type: 'pill' },
  { id: 2, name: 'Vitamin C + Zinc (20 Effervescent Tabs)', price: 120, category: 'Vitamins & Supplements', rating: 4.5, type: 'activity' },
  { id: 3, name: 'Cough Relief Syrup (100ml)', price: 85, category: 'Medicines', rating: 4.2, type: 'heart' },
  { id: 4, name: 'Digital Thermometer', price: 250, category: 'Medical Devices', rating: 4.6, type: 'stethoscope' },
  { id: 5, name: 'Pain Relief Gel (30g)', price: 95, category: 'Personal Care', rating: 4.4, type: 'heart' },
  { id: 6, name: 'Multivitamin Complete (60 Capsules)', price: 350, category: 'Vitamins & Supplements', rating: 4.9, type: 'activity' },
  { id: 7, name: 'Antiseptic Liquid (250ml)', price: 110, category: 'Personal Care', rating: 4.7, type: 'shield' },
  { id: 8, name: 'Blood Pressure Monitor', price: 1450, category: 'Medical Devices', rating: 4.5, type: 'stethoscope' },
];

const FEATURES = [
  { icon: <ShieldCheck className="w-8 h-8 text-teal-600 dark:text-teal-400" />, title: 'Genuine Medicines', desc: '100% authentic products sourced directly.' },
  { icon: <Truck className="w-8 h-8 text-teal-600 dark:text-teal-400" />, title: 'Fast Delivery', desc: 'Get your orders delivered within 2-4 hours.' },
  { icon: <Clock className="w-8 h-8 text-teal-600 dark:text-teal-400" />, title: '24/7 Support', desc: 'Our pharmacists are available round the clock.' },
];

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // --- CART LOGIC ---
  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    triggerToast(`Added ${product.name} to cart`);
  };

  const updateQuantity = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQuantity = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQuantity };
      }
      return item;
    }));
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
    triggerToast('Item removed from cart');
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartItemCount = cart.reduce((count, item) => count + item.quantity, 0);

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  // --- HELPER TO RENDER PRODUCT IMAGE PLACEHOLDER ---
  const renderProductIcon = (type) => {
    switch(type) {
      case 'pill': return <Pill className="w-12 h-12 text-teal-500" />;
      case 'activity': return <Activity className="w-12 h-12 text-orange-400" />;
      case 'stethoscope': return <Stethoscope className="w-12 h-12 text-blue-500" />;
      case 'shield': return <ShieldCheck className="w-12 h-12 text-green-500" />;
      default: return <Heart className="w-12 h-12 text-red-400" />;
    }
  };

  // --- VIEWS ---
  const renderHome = () => (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="bg-teal-50 dark:bg-slate-800/80 rounded-3xl p-8 md:p-12 mx-4 md:mx-8 mt-6 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden transition-colors duration-300">
        <div className="md:w-1/2 z-10 space-y-6">
          <span className="inline-block py-1 px-3 rounded-full bg-teal-100 dark:bg-teal-900/40 text-teal-700 dark:text-teal-300 text-sm font-semibold tracking-wide">
            Your Health, Our Priority
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight">
            Order Medicines <br className="hidden md:block"/> Delivered to Your Door
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-lg md:text-xl max-w-lg">
            Upload your prescription or browse our extensive catalog of genuine medicines and healthcare products.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button 
              onClick={() => setActiveTab('upload')}
              className="flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-8 py-4 rounded-xl font-semibold transition-all shadow-lg shadow-teal-200 dark:shadow-teal-900/20"
            >
              <Upload className="w-5 h-5" />
              Upload Prescription
            </button>
            <button 
              onClick={() => setActiveTab('shop')}
              className="flex items-center justify-center gap-2 bg-white dark:bg-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-600 px-8 py-4 rounded-xl font-semibold transition-all shadow-sm"
            >
              Browse Shop
            </button>
          </div>
        </div>

        <div className="md:w-1/2 flex justify-center z-10">
          <div className="relative w-72 h-72 md:w-96 md:h-96 bg-teal-100 dark:bg-slate-700/50 rounded-full flex items-center justify-center transition-colors duration-300">
            {/* Abstract representation of medical items */}
            <div className="absolute top-10 left-10 bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-xl dark:shadow-slate-900/50 animate-bounce transition-colors duration-300" style={{ animationDuration: '3s' }}>
              <Pill className="w-10 h-10 text-teal-500" />
            </div>
            <div className="absolute bottom-10 right-10 bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-xl dark:shadow-slate-900/50 animate-bounce transition-colors duration-300" style={{ animationDuration: '4s' }}>
              <Heart className="w-10 h-10 text-rose-500" />
            </div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <ShieldCheck className="w-32 h-32 text-teal-600 dark:text-teal-500 opacity-90" />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-4 md:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        {FEATURES.map((feat, idx) => (
          <div key={idx} className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm flex items-start gap-4 hover:shadow-md transition-all duration-300">
            <div className="bg-teal-50 dark:bg-teal-900/30 p-3 rounded-xl">
              {feat.icon}
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-1">{feat.title}</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{feat.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Shop by Category */}
      <section className="px-4 md:px-8">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">Shop by Category</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-2">Find what you need from our wide range of categories.</p>
          </div>
          <button onClick={() => setActiveTab('shop')} className="hidden md:flex items-center text-teal-600 dark:text-teal-400 font-semibold hover:text-teal-700 dark:hover:text-teal-300">
            View All <ChevronRight className="w-4 h-4 ml-1" />
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {CATEGORIES.map(cat => (
            <div key={cat.id} onClick={() => { setSearchQuery(cat.name); setActiveTab('shop'); }} className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:border-teal-500 dark:hover:border-teal-500 hover:shadow-md transition-all duration-300 group">
              <div className="bg-slate-50 dark:bg-slate-700/50 group-hover:bg-teal-50 dark:group-hover:bg-teal-900/30 p-4 rounded-full mb-4 transition-colors">
                {React.cloneElement(cat.icon, { className: 'w-8 h-8 text-teal-600 dark:text-teal-400' })}
              </div>
              <h3 className="font-semibold text-slate-800 dark:text-slate-200">{cat.name}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Trending Products */}
      <section className="px-4 md:px-8 bg-slate-50 dark:bg-slate-800/40 py-12 rounded-3xl mx-4 md:mx-8 transition-colors duration-300">
        <div className="flex justify-between items-end mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">Trending Now</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCTS.slice(0, 4).map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );

  const renderShop = () => {
    const filteredProducts = PRODUCTS.filter(p => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
      <div className="px-4 md:px-8 py-8">
        <div className="mb-8 bg-teal-600 dark:bg-teal-800 rounded-2xl p-8 text-white text-center transition-colors duration-300">
          <h1 className="text-3xl font-bold mb-4">Complete Medical Store</h1>
          <p className="text-teal-100 dark:text-teal-200 max-w-2xl mx-auto">Browse our complete catalog of medicines, supplements, and healthcare devices.</p>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Filters Sidebar (Mock) */}
          <div className="w-full md:w-64 space-y-6">
            <div>
              <h3 className="font-bold text-lg mb-4 text-slate-800 dark:text-slate-200">Categories</h3>
              <ul className="space-y-2">
                <li onClick={() => setSearchQuery('')} className={`cursor-pointer ${searchQuery === '' ? 'text-teal-600 dark:text-teal-400 font-semibold' : 'text-slate-500 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400'}`}>All Products</li>
                {CATEGORIES.map(cat => (
                  <li 
                    key={cat.id} 
                    onClick={() => setSearchQuery(cat.name)}
                    className={`cursor-pointer ${searchQuery === cat.name ? 'text-teal-600 dark:text-teal-400 font-semibold' : 'text-slate-500 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400'}`}
                  >
                    {cat.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200">
                {searchQuery ? `Showing results for "${searchQuery}"` : 'All Products'}
              </h2>
              <p className="text-slate-500 dark:text-slate-400 text-sm">{filteredProducts.length} items found</p>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-slate-50 dark:bg-slate-800/50 rounded-2xl transition-colors duration-300">
                <Search className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300">No products found</h3>
                <p className="text-slate-500 dark:text-slate-400">Try adjusting your search or category filter.</p>
                <button 
                  onClick={() => setSearchQuery('')}
                  className="mt-4 text-teal-600 dark:text-teal-400 font-semibold hover:underline"
                >
                  Clear search
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderUpload = () => (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden transition-colors duration-300">
        <div className="bg-teal-600 dark:bg-teal-800 p-8 text-white text-center transition-colors duration-300">
          <h1 className="text-3xl font-bold mb-2">Upload Prescription</h1>
          <p className="text-teal-100 dark:text-teal-200">Please upload a clear image of your valid prescription.</p>
        </div>
        
        <div className="p-8">
          <div className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-2xl p-12 text-center hover:border-teal-500 dark:hover:border-teal-500 transition-colors bg-slate-50 dark:bg-slate-700/30 cursor-pointer mb-8">
            <Upload className="w-16 h-16 text-teal-500 dark:text-teal-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200 mb-2">Drag & Drop or Click to Upload</h3>
            <p className="text-slate-500 dark:text-slate-400 mb-6">Supported formats: JPG, PNG, PDF (Max 5MB)</p>
            <button className="bg-white dark:bg-slate-800 border-2 border-teal-600 dark:border-teal-500 text-teal-600 dark:text-teal-400 px-6 py-2 rounded-lg font-semibold hover:bg-teal-50 dark:hover:bg-slate-700 transition-colors">
              Select File
            </button>
          </div>

          <div className="bg-amber-50 dark:bg-amber-900/20 rounded-xl p-4 border border-amber-100 dark:border-amber-800/50 flex items-start gap-3 transition-colors duration-300">
            <ShieldCheck className="w-6 h-6 text-amber-600 dark:text-amber-500 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-amber-900 dark:text-amber-200">Important Guidelines</h4>
              <ul className="text-amber-800 dark:text-amber-300/80 text-sm mt-2 space-y-1 list-disc list-inside">
                <li>Ensure the doctor's name and registration number are visible.</li>
                <li>Patient name and date of prescription must be clearly legible.</li>
                <li>We only dispense scheduled medicines against a valid prescription.</li>
              </ul>
            </div>
          </div>

          <button 
            onClick={() => {
              triggerToast("Prescription uploaded successfully. Our pharmacist will review it.");
              setTimeout(() => setActiveTab('home'), 2000);
            }}
            className="w-full mt-8 bg-teal-600 hover:bg-teal-700 dark:bg-teal-600 dark:hover:bg-teal-500 text-white font-bold py-4 rounded-xl transition-colors shadow-lg shadow-teal-200 dark:shadow-teal-900/20"
          >
            Submit Prescription
          </button>
        </div>
      </div>
    </div>
  );

  const renderCart = () => (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">Your Cart</h1>

      {cart.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm transition-colors duration-300">
          <ShoppingCart className="w-16 h-16 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-slate-700 dark:text-slate-300 mb-2">Your cart is empty</h2>
          <p className="text-slate-500 dark:text-slate-400 mb-6">Looks like you haven't added any medicines yet.</p>
          <button 
            onClick={() => setActiveTab('shop')}
            className="bg-teal-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-teal-700 transition-colors"
          >
            Start Shopping
          </button>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1 space-y-4">
            {cart.map(item => (
              <div key={item.id} className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm flex items-center gap-4 transition-colors duration-300">
                <div className="w-20 h-20 bg-slate-50 dark:bg-slate-700/50 rounded-xl flex items-center justify-center shrink-0">
                  {renderProductIcon(item.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-slate-800 dark:text-slate-200 truncate">{item.name}</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm">{item.category}</p>
                  <div className="mt-2 font-bold text-teal-600 dark:text-teal-400">₹{item.price.toFixed(2)}</div>
                </div>
                <div className="flex flex-col items-end gap-3 shrink-0">
                  <button onClick={() => removeFromCart(item.id)} className="text-rose-500 hover:text-rose-700 dark:text-rose-400 dark:hover:text-rose-300 p-1">
                    <Trash2 className="w-5 h-5" />
                  </button>
                  <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-700 rounded-lg p-1 border border-slate-200 dark:border-slate-600">
                    <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:bg-white dark:hover:bg-slate-600 rounded text-slate-600 dark:text-slate-300">
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-6 text-center font-semibold text-slate-800 dark:text-slate-200">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:bg-white dark:hover:bg-slate-600 rounded text-slate-600 dark:text-slate-300">
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="w-full lg:w-80 shrink-0">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm sticky top-24 transition-colors duration-300">
              <h3 className="font-bold text-lg text-slate-800 dark:text-slate-200 mb-4">Order Summary</h3>
              <div className="space-y-3 text-sm text-slate-600 dark:text-slate-400 mb-4 border-b border-slate-100 dark:border-slate-700 pb-4">
                <div className="flex justify-between">
                  <span>Subtotal ({cartItemCount} items)</span>
                  <span>₹{cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-green-600 dark:text-green-400">
                  <span>Discount</span>
                  <span>-₹0.00</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Charges</span>
                  <span className="text-teal-600 dark:text-teal-400 font-semibold">FREE</span>
                </div>
              </div>
              <div className="flex justify-between items-center mb-6">
                <span className="font-bold text-slate-800 dark:text-slate-200">Total Amount</span>
                <span className="font-bold text-2xl text-teal-600 dark:text-teal-400">₹{cartTotal.toFixed(2)}</span>
              </div>
              <button 
                onClick={() => {
                  triggerToast("Order placed successfully! Redirecting...");
                  setTimeout(() => {
                    setCart([]);
                    setActiveTab('home');
                  }, 2000);
                }}
                className="w-full bg-teal-600 hover:bg-teal-700 dark:bg-teal-600 dark:hover:bg-teal-500 text-white font-bold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                Proceed to Checkout
              </button>
              
              <div className="mt-4 flex items-center justify-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                <ShieldCheck className="w-4 h-4 text-green-500" /> Safe and Secure Payments
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  // --- REUSABLE PRODUCT CARD ---
  const ProductCard = ({ product }) => (
    <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl p-4 flex flex-col hover:shadow-lg dark:hover:shadow-slate-900/50 transition-all duration-300 group relative">
      <div className="aspect-square bg-slate-50 dark:bg-slate-700/50 rounded-xl mb-4 flex items-center justify-center overflow-hidden transition-colors duration-300">
        <div className="transform group-hover:scale-110 transition-transform duration-300">
          {renderProductIcon(product.type)}
        </div>
      </div>
      <div className="flex-1 flex flex-col">
        <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">{product.category}</div>
        <h3 className="font-semibold text-slate-800 dark:text-slate-200 leading-tight mb-2 flex-1">{product.name}</h3>
        <div className="flex items-center gap-1 mb-3">
          <div className="bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400 text-xs font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5">
            {product.rating} ★
          </div>
        </div>
        <div className="flex items-center justify-between mt-auto">
          <span className="font-bold text-lg text-slate-900 dark:text-white">₹{product.price.toFixed(2)}</span>
          <button 
            onClick={() => addToCart(product)}
            className="bg-teal-50 dark:bg-teal-900/30 hover:bg-teal-600 dark:hover:bg-teal-600 text-teal-600 dark:text-teal-400 hover:text-white p-2 rounded-lg transition-colors"
            aria-label="Add to cart"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className={`${isDarkMode ? 'dark' : ''}`}>
      <div className="min-h-screen bg-white dark:bg-slate-900 font-sans text-slate-800 dark:text-slate-200 flex flex-col transition-colors duration-300">
        
        {/* --- TOAST NOTIFICATION --- */}
        {showToast && (
          <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 bg-slate-800 dark:bg-slate-700 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-2 animate-bounce">
            <CheckCircle className="w-5 h-5 text-teal-400" />
            <span className="font-medium">{toastMessage}</span>
          </div>
        )}

        {/* --- TOP BANNER --- */}
        <div className="bg-teal-700 dark:bg-teal-900 text-teal-50 text-xs py-2 px-4 text-center hidden sm:block transition-colors duration-300">
          Free delivery on all orders above ₹500. Upload prescription for 10% off!
        </div>

        {/* --- NAVBAR --- */}
        <header className="sticky top-0 z-40 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 shadow-sm transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-20">
              {/* Logo */}
              <div 
                className="flex items-center gap-2 cursor-pointer" 
                onClick={() => setActiveTab('home')}
              >
                <div className="bg-teal-600 p-2 rounded-lg">
                  <Activity className="h-6 w-6 text-white" />
                </div>
                <span className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Medi<span className="text-teal-600 dark:text-teal-400">Care</span></span>
              </div>

              {/* Desktop Search */}
              <div className="hidden md:flex flex-1 max-w-lg mx-8">
                <div className="relative w-full">
                  <input
                    type="text"
                    placeholder="Search for medicines, health products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => { if(e.key === 'Enter') setActiveTab('shop') }}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full py-2.5 pl-5 pr-12 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:bg-white dark:focus:bg-slate-900 transition-all"
                  />
                  <button 
                    onClick={() => setActiveTab('shop')}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 dark:text-slate-500 hover:text-teal-600 dark:hover:text-teal-400"
                  >
                    <Search className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Desktop Navigation */}
              <nav className="hidden md:flex items-center gap-8">
                <button 
                  onClick={() => setActiveTab('home')} 
                  className={`font-semibold transition-colors ${activeTab === 'home' ? 'text-teal-600 dark:text-teal-400' : 'text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400'}`}
                >
                  Home
                </button>
                <button 
                  onClick={() => setActiveTab('shop')} 
                  className={`font-semibold transition-colors ${activeTab === 'shop' ? 'text-teal-600 dark:text-teal-400' : 'text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400'}`}
                >
                  Shop
                </button>
                <button 
                  onClick={() => setActiveTab('upload')} 
                  className="bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 px-4 py-2 rounded-lg font-semibold hover:bg-teal-100 dark:hover:bg-teal-900/50 transition-colors flex items-center gap-2"
                >
                  <Upload className="w-4 h-4" /> Rx Upload
                </button>

                <div className="flex items-center gap-2 border-l border-slate-200 dark:border-slate-700 pl-4 ml-2">
                  {/* Theme Toggle Button */}
                  <button 
                    onClick={() => setIsDarkMode(!isDarkMode)}
                    className="p-2 text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
                  >
                    {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                  </button>

                  <button 
                    onClick={() => setActiveTab('cart')}
                    className="relative p-2 text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
                  >
                    <ShoppingCart className="h-6 w-6" />
                    {cartItemCount > 0 && (
                      <span className="absolute top-0 right-0 -mt-1 -mr-1 bg-rose-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white dark:border-slate-900">
                        {cartItemCount}
                      </span>
                    )}
                  </button>
                </div>
              </nav>

              {/* Mobile Menu Buttons */}
              <div className="flex md:hidden items-center gap-2">
                <button 
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  className="p-2 text-slate-600 dark:text-slate-300"
                >
                  {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                </button>
                <button 
                  onClick={() => setActiveTab('cart')}
                  className="relative p-2 text-slate-600 dark:text-slate-300"
                >
                  <ShoppingCart className="h-6 w-6" />
                  {cartItemCount > 0 && (
                    <span className="absolute top-0 right-0 -mt-1 -mr-1 bg-rose-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white dark:border-slate-900">
                      {cartItemCount}
                    </span>
                  )}
                </button>
                <button 
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="text-slate-600 dark:text-slate-300 p-2"
                >
                  {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
              </div>
            </div>

            {/* Mobile Search Bar */}
            <div className="md:hidden pb-4">
              <div className="relative w-full">
                  <input
                    type="text"
                    placeholder="Search medicines..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => { if(e.key === 'Enter') setActiveTab('shop') }}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full py-2 pl-4 pr-10 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500"
                  />
                  <button 
                    onClick={() => setActiveTab('shop')}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 dark:text-slate-500"
                  >
                    <Search className="h-5 w-5" />
                  </button>
              </div>
            </div>
          </div>

          {/* Mobile Navigation Dropdown */}
          {isMobileMenuOpen && (
            <div className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 px-4 pt-2 pb-4 space-y-2 shadow-lg absolute w-full z-50">
              <button 
                onClick={() => { setActiveTab('home'); setIsMobileMenuOpen(false); }} 
                className="block w-full text-left px-4 py-3 text-slate-700 dark:text-slate-200 font-medium hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg"
              >
                Home
              </button>
              <button 
                onClick={() => { setActiveTab('shop'); setIsMobileMenuOpen(false); }} 
                className="block w-full text-left px-4 py-3 text-slate-700 dark:text-slate-200 font-medium hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg"
              >
                Shop Medicines
              </button>
              <button 
                onClick={() => { setActiveTab('upload'); setIsMobileMenuOpen(false); }} 
                className="block w-full text-left px-4 py-3 text-teal-600 dark:text-teal-400 font-semibold bg-teal-50 dark:bg-teal-900/30 rounded-lg flex items-center gap-2"
              >
                <Upload className="w-5 h-5" /> Upload Prescription
              </button>
            </div>
          )}
        </header>

        {/* --- MAIN CONTENT AREA --- */}
        <main className="flex-1 max-w-7xl mx-auto w-full">
          {activeTab === 'home' && renderHome()}
          {activeTab === 'shop' && renderShop()}
          {activeTab === 'upload' && renderUpload()}
          {activeTab === 'cart' && renderCart()}
        </main>

        {/* --- FOOTER --- */}
        <footer className="bg-slate-900 dark:bg-slate-950 text-slate-300 dark:text-slate-400 pt-16 pb-8 mt-auto transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Activity className="h-6 w-6 text-teal-500 dark:text-teal-400" />
                <span className="text-2xl font-extrabold text-white tracking-tight">Medi<span className="text-teal-500 dark:text-teal-400">Care</span></span>
              </div>
              <p className="text-sm leading-relaxed text-slate-400 dark:text-slate-500">
                Your trusted neighborhood pharmacy, now online. Get genuine medicines delivered to your doorstep quickly and safely.
              </p>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4 text-lg">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => setActiveTab('home')} className="hover:text-teal-400 transition-colors">Home</button></li>
                <li><button onClick={() => setActiveTab('shop')} className="hover:text-teal-400 transition-colors">Shop All</button></li>
                <li><button onClick={() => setActiveTab('upload')} className="hover:text-teal-400 transition-colors">Upload Prescription</button></li>
                <li><button className="hover:text-teal-400 transition-colors">About Us</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4 text-lg">Categories</h4>
              <ul className="space-y-2 text-sm">
                {CATEGORIES.map(cat => (
                  <li key={cat.id}>
                    <button 
                      onClick={() => { setSearchQuery(cat.name); setActiveTab('shop'); }}
                      className="hover:text-teal-400 transition-colors"
                    >
                      {cat.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4 text-lg">Contact Us</h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-teal-500 dark:text-teal-400 shrink-0" />
                  <span>123 Health Avenue, Wellness District, City, 10001</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-teal-500 dark:text-teal-400 shrink-0" />
                  <span>+1 (800) 123-4567</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-teal-500 dark:text-teal-400 shrink-0" />
                  <span>support@medicare.com</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 md:px-8 mt-12 pt-8 border-t border-slate-800 dark:border-slate-800/50 text-sm text-center md:text-left flex flex-col md:flex-row justify-between items-center text-slate-500">
            <p>&copy; 2026 MediCare Online Pharmacy. All rights reserved.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <button className="hover:text-white transition-colors">Privacy Policy</button>
              <button className="hover:text-white transition-colors">Terms of Service</button>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}