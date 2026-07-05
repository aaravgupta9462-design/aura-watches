'use client';

import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Gift, Heart, User, ShoppingBag, Search, ShieldCheck, Truck, RotateCcw, Lock } from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { formatINR } from '@/lib/currency';
import { MostLovedBrands } from '@/components/MostLovedBrands';

interface Product {
  _id: string;
  title: string;
  brand: string;
  price: number;
  discount_price?: number;
  image_urls: string[];
  description: string;
  category: string;
  specifications?: any;
}

export default function Home() {
  const { user, logout } = useAuth();
  const { items } = useCart();
  const router = useRouter();

  const [products, setProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [trendingProducts, setTrendingProducts] = useState<Product[]>([]);

  useEffect(() => {
    // Fetch products
    axios.get('/api/products')
      .then(res => {
        setProducts(res.data);
        setFilteredProducts(res.data);
        // Extract 12 items for trending carousel
        setTrendingProducts(res.data.slice(0, 12));
      })
      .catch(err => console.error("Error fetching products for home:", err));
  }, []);

  // Filter products dynamically by search query
  useEffect(() => {
    if (!searchQuery) {
      setFilteredProducts(products);
    } else {
      const q = searchQuery.toLowerCase();
      const filtered = products.filter(
        p => p.title.toLowerCase().includes(q) || 
             p.brand.toLowerCase().includes(q) || 
             p.category.toLowerCase().includes(q)
      );
      setFilteredProducts(filtered);
    }
  }, [searchQuery, products]);

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const handleBrandClick = (brandName: string) => {
    router.push(`/products?brand=${encodeURIComponent(brandName)}`);
  };

  const featuredBrands = [
    { name: 'Seiko',   badge: 'HERITAGE' },
    { name: 'Citizen', badge: 'SOLAR'    },
    { name: 'Tissot',  badge: 'SWISS'    },
    { name: 'Casio',   badge: 'CLASSIC'  },
    { name: 'Rado',    badge: 'CERAMIC'  },
    { name: 'Titan',   badge: 'INDIAN'   },
    { name: 'Guess',   badge: 'FASHION'  },
    { name: 'Fossil',  badge: 'AMERICAN' },
  ];


  const cartCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="min-h-screen bg-[#F9F6F0] font-sans text-slate-800 pb-24">
      
      {/* 1. Header Navigation */}
      <header className="flex justify-between items-center px-10 py-5 bg-white border-b border-gray-150 shadow-xs sticky top-0 z-50">
        {/* Left: Brand Logo */}
        <Link href="/" className="text-xl sm:text-2xl font-serif tracking-[0.2em] font-black text-slate-900 hover:text-[#D4AF37] transition-colors duration-300">
          AURA WATCHES
        </Link>

        {/* Center: Search Bar */}
        <div className="relative w-96 hidden md:block">
          <input
            type="text"
            placeholder="Search collections, brands, categories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-[#D4AF37] focus:border-[#D4AF37] focus:bg-white transition-all duration-200"
          />
          <Search className="w-4.5 h-4.5 text-gray-400 absolute left-4 top-3" />
        </div>

        {/* Right: Action Icons */}
        <div className="flex gap-6 items-center">
          
          {/* User Session Trigger */}
          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-[10px] font-bold tracking-widest text-[#D4AF37] uppercase">
                Namaste, {user.name.split(' ')[0]}
              </span>
              <button 
                onClick={handleLogout}
                className="text-[9px] font-bold tracking-widest text-slate-500 hover:text-red-600 transition-colors uppercase cursor-pointer"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link 
              href="/login" 
              className="text-gray-700 hover:text-[#D4AF37] transition-colors duration-300"
              title="User Account"
            >
              <User className="w-5 h-5" />
            </Link>
          )}

          {/* Cart Icon */}
          <Link href="/cart" className="text-gray-700 hover:text-[#D4AF37] transition-colors relative duration-300" title="Shopping Bag">
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-slate-900 text-white text-[8px] font-black w-4.5 h-4.5 rounded-full flex items-center justify-center border border-white">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </header>

      {/* 2. Hero Video / Animated Craftsmanship Showcase Section */}
      <section className="relative w-full h-[450px] overflow-hidden bg-slate-950 flex items-center justify-center">
        {/* Animated CSS Craftsmanship Gradient Backdrop */}
        <div className="absolute inset-0 bg-radial-[circle_at_center,_var(--tw-gradient-stops)] from-slate-900 via-slate-950 to-black opacity-80 z-10" />
        
        {/* Animated Moving Gear Gears Vector Overlay (Pure CSS Luxury Feel) */}
        <div className="absolute inset-0 z-0 flex items-center justify-center opacity-15 overflow-hidden">
          <div className="w-[600px] h-[600px] rounded-full border-[8px] border-dashed border-[#D4AF37] animate-spin [animation-duration:90s] absolute" />
          <div className="w-[450px] h-[450px] rounded-full border-[4px] border-dashed border-[#D4AF37] -animate-spin [animation-duration:60s] absolute" />
          <div className="w-[300px] h-[300px] rounded-full border-[2px] border-dashed border-[#D4AF37] animate-spin [animation-duration:35s] absolute" />
        </div>

        {/* Hero Content */}
        <div className="relative text-center max-w-2xl px-6 z-20 text-white">
          <span className="text-[#D4AF37] text-[10px] font-black tracking-[0.3em] uppercase block mb-3 animate-pulse">
            ESTABLISHED IN INDIA
          </span>
          <h1 className="text-4xl md:text-5xl font-serif font-black uppercase tracking-wider mb-5 leading-tight">
            TEMPLE OF HOROLOGY
          </h1>
          <p className="text-xs md:text-sm font-light text-slate-300 leading-relaxed mb-8 max-w-lg mx-auto">
            Experience the precision of high-end mechanical craftsmanship. Browse 500+ masterfully calibrated watches across the world's most prestigious horological houses.
          </p>
          <div className="flex gap-4 justify-center">
            <Link 
              href="/products" 
              className="px-8 py-3 bg-[#D4AF37] hover:bg-[#BCA02C] text-white text-xs font-bold tracking-widest uppercase transition-colors"
            >
              Explore Collection
            </Link>
            {!user && (
              <Link 
                href="/login" 
                className="px-8 py-3 border border-white hover:bg-white hover:text-slate-950 text-white text-xs font-bold tracking-widest uppercase transition-all duration-300"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* 3. Replicated Video Carousel */}
      <MostLovedBrands />

      {/* 4. Featured Brand Rings Section */}
      <section className="py-12 bg-[#F9F6F0] border-b border-gray-150">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="text-[#D4AF37] text-[9px] font-black tracking-widest uppercase">
            SHOP BY PRESTIGE
          </span>
          <h2 className="text-xl font-serif uppercase tracking-widest text-slate-900 mt-1 font-bold mb-10">
            Featured Watchmaking Houses
          </h2>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-6 justify-center">
            {featuredBrands.map((brand) => (
              <button
                key={brand.name}
                onClick={() => handleBrandClick(brand.name)}
                className="flex flex-col items-center group cursor-pointer"
              >
                <div className="relative w-20 h-20 rounded-full bg-white border border-gray-200 flex items-center justify-center shadow-xs transition-all duration-300 group-hover:border-[#D4AF37] group-hover:shadow-md">
                  {/* Nested Drafting Rings */}
                  <div className="absolute inset-1.5 rounded-full border border-dashed border-gray-200 group-hover:border-[#D4AF37]/50 transition-colors" />
                  <span className="font-serif text-[10px] font-black tracking-wider text-slate-800 uppercase">
                    {brand.name === 'ARMANI EXCHANGE' ? 'ARMANI' : brand.name}
                  </span>
                </div>
                {brand.badge && (
                  <span className="mt-2 text-[8px] font-black bg-[#D4AF37] text-white px-2 py-0.5 rounded-none tracking-widest uppercase shadow-xs">
                    {brand.badge}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Main Watch Catalog Block / Login Wall */}
      <section className="py-16 max-w-7xl mx-auto px-6">
        {user ? (
          <div>
            {/* Search, Filter Summary */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 border-b border-gray-200 pb-5 gap-4">
              <div>
                <h3 className="text-2xl font-serif font-bold uppercase tracking-wider text-slate-900">
                  Full Curated Collection
                </h3>
                <p className="text-xs text-gray-500 font-light mt-1">
                  Browse through all available 500+ premium watches
                </p>
              </div>
              <div className="relative w-80">
                <input
                  type="text"
                  placeholder="Filter by brand or style..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 border border-gray-200 text-xs tracking-wide bg-white focus:outline-none focus:border-[#D4AF37] uppercase"
                />
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
              </div>
            </div>

            {/* Catalog Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {filteredProducts.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white border border-gray-200 rounded-none max-w-md mx-auto px-8">
                <Search className="w-10 h-10 text-[#D4AF37] mx-auto mb-4" />
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-widest">
                  No Matching Timepieces
                </h4>
                <p className="text-gray-500 text-xs font-light mt-2 leading-relaxed">
                  No watches match your search criteria. Try typing a different brand name (e.g. Titan, Rolex, Seiko).
                </p>
                <button
                  onClick={() => setSearchQuery('')}
                  className="mt-6 px-5 py-2 bg-slate-900 text-white text-[9px] font-bold tracking-widest uppercase hover:bg-[#D4AF37] transition-colors cursor-pointer"
                >
                  Reset Filter
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Private Catalog Login Wall */
          <div className="max-w-2xl mx-auto text-center bg-white border border-gray-200 p-8 md:p-12 shadow-sm rounded-none">
            <Lock className="w-12 h-12 text-[#D4AF37] mx-auto mb-4" />
            <span className="text-[#D4AF37] text-[10px] font-black tracking-[0.2em] uppercase block mb-1">
              EXCLUSIVE VISIBILITY
            </span>
            <h3 className="text-xl md:text-2xl font-serif font-black text-slate-900 uppercase tracking-widest">
              Access Private Collection
            </h3>
            <p className="text-xs text-gray-500 font-light mt-3 leading-relaxed max-w-md mx-auto">
              To view our full 500+ Indian Luxury watch catalog, check inventory levels, and proceed with orders, please sign in to your Aura account.
            </p>
            <div className="mt-8 flex gap-4 justify-center">
              <Link
                href="/login"
                className="px-8 py-3 bg-slate-900 hover:bg-[#D4AF37] text-white text-xs font-bold tracking-widest uppercase transition-all duration-300"
              >
                Sign In Now
              </Link>
              <Link
                href="/register"
                className="px-8 py-3 border border-gray-300 hover:border-[#D4AF37] text-slate-700 hover:text-[#D4AF37] text-xs font-bold tracking-widest uppercase transition-colors"
              >
                Create Account
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* 6. Shopping Trust Indicators */}
      <section className="bg-white border-t border-b border-gray-150 py-12">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center">
            <ShieldCheck className="w-8 h-8 text-[#D4AF37] mb-2" />
            <h4 className="font-serif text-sm font-bold text-slate-900 uppercase tracking-wider">100% Genuine Certified</h4>
            <p className="text-[10px] text-gray-500 font-light mt-1 max-w-xs">Direct brand warranties, certified authentification, and complimentary repair certificates.</p>
          </div>
          <div className="flex flex-col items-center">
            <Truck className="w-8 h-8 text-[#D4AF37] mb-2" />
            <h4 className="font-serif text-sm font-bold text-slate-900 uppercase tracking-wider">Complimentary Express Shipping</h4>
            <p className="text-[10px] text-gray-500 font-light mt-1 max-w-xs">Insured hand-delivered shipping to all metropolitan cities across India.</p>
          </div>
          <div className="flex flex-col items-center">
            <RotateCcw className="w-8 h-8 text-[#D4AF37] mb-2" />
            <h4 className="font-serif text-sm font-bold text-slate-900 uppercase tracking-wider">Complimentary Return Care</h4>
            <p className="text-[10px] text-gray-500 font-light mt-1 max-w-xs">Enjoy 10-day exchange and returns with no questions asked for unworn watches.</p>
          </div>
        </div>
      </section>

    </div>
  );
}
