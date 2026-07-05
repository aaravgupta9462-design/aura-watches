'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useParams } from 'next/navigation';
import axios from 'axios';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { formatINR } from '@/lib/currency';
import { ChevronLeft, ShoppingBag, ShieldCheck, Truck, RefreshCw, Loader2 } from 'lucide-react';
import Link from 'next/link';

interface Product {
  _id: string;
  title: string;
  brand: string;
  description: string;
  price: number;
  discount_price?: number;
  image_urls?: string[];
  specifications?: any;
}

export default function ProductDetailPage() {
  const { user } = useAuth();
  const { addItem } = useCart();
  const router = useRouter();
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(true);
  const [imgSrc, setImgSrc] = useState<string>('');

  // Private Catalog / Details Wall: Redirect if not logged in
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token && !user) {
      router.push('/login');
    }
  }, [user, router]);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    axios.get(`/api/products/${id}`)
      .then(res => {
        setProduct(res.data);
        setImgSrc(res.data.image_urls?.[0] || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop');
      })
      .catch(err => {
        console.error("Error fetching watch details:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    const finalPrice = product.discount_price ?? product.price;
    addItem({
      productId: product._id,
      title: product.title,
      price: finalPrice,
      imageUrl: imgSrc || ''
    }, quantity);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] py-24 space-y-4">
        <Loader2 className="w-10 h-10 text-[#D4AF37] animate-spin" />
        <p className="text-sm text-gray-500 font-medium tracking-wide uppercase">
          Loading Timepiece Details...
        </p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-24 bg-[#FAFAFA] min-h-[70vh]">
        <h2 className="text-xl font-serif font-bold text-gray-800">Timepiece Not Found</h2>
        <Link href="/products" className="mt-4 inline-block text-xs font-bold text-[#D4AF37] uppercase tracking-widest hover:underline">
          Return to collections
        </Link>
      </div>
    );
  }

  const finalPrice = product.discount_price ?? product.price;
  const hasDiscount = !!product.discount_price && product.discount_price < product.price;

  return (
    <div className="w-full min-h-[70vh] bg-[#F9F6F0] py-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Back Link */}
        <Link 
          href="/products" 
          className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-widest text-slate-800 hover:text-[#D4AF37] uppercase transition-colors mb-8"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to collections
        </Link>

        {/* Product Details Grid */}
        <div className="bg-white border border-gray-150 shadow-sm grid md:grid-cols-2 gap-10 p-6 md:p-12">
          
          {/* Left Column: Image Box */}
          <div className="flex flex-col justify-center">
            {imgSrc ? (
              <img 
                src={imgSrc} 
                alt={product.title} 
                onError={() => setImgSrc('https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop')}
                className="w-full h-auto object-cover max-h-[480px] border border-gray-100 shadow-xs" 
              />
            ) : (
              <div className="bg-gray-50 h-[360px] flex items-center justify-center text-xs text-gray-400 font-light">No Image</div>
            )}
          </div>

          {/* Right Column: Spec Details */}
          <div className="flex flex-col justify-between space-y-6">
            <div>
              <span className="text-[#D4AF37] text-[10px] font-black tracking-widest uppercase block mb-1">
                {product.brand}
              </span>
              <h1 className="text-2xl md:text-3xl font-serif font-bold text-slate-900 uppercase tracking-wide leading-tight">
                {product.title}
              </h1>
              
              {/* Rupee Price */}
              <div className="flex items-baseline gap-3 mt-4">
                <span className="text-xl font-bold font-sans text-slate-900">
                  {formatINR(finalPrice)}
                </span>
                {hasDiscount && (
                  <span className="text-sm line-through text-gray-400 font-medium">
                    {formatINR(product.price)}
                  </span>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="border-t border-b border-gray-100 py-6">
              <h3 className="text-[10px] font-bold text-slate-800 uppercase tracking-widest mb-2.5">
                The Craftsmanship
              </h3>
              <p className="text-xs text-gray-600 font-light leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Technical Specs */}
            <div>
              <h3 className="text-[10px] font-bold text-slate-800 uppercase tracking-widest mb-3">
                Technical Specifications
              </h3>
              <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-xs font-light text-gray-600 bg-gray-50/50 p-4 border border-gray-100">
                <div>
                  <span className="font-bold text-slate-900 block text-[9px] uppercase tracking-wider">Movement</span>
                  {product.specifications?.movement || 'Precision Automatic'}
                </div>
                <div>
                  <span className="font-bold text-slate-900 block text-[9px] uppercase tracking-wider">Case Details</span>
                  {product.specifications?.case_material || 'Stainless Steel'}
                </div>
                <div>
                  <span className="font-bold text-slate-900 block text-[9px] uppercase tracking-wider">Strap Detail</span>
                  {product.specifications?.strap_material || 'Oyster Metal Link'}
                </div>
                <div>
                  <span className="font-bold text-slate-900 block text-[9px] uppercase tracking-wider">Gender Profile</span>
                  {product.specifications?.gender || 'Men'}
                </div>
              </div>
            </div>

            {/* Qty Selector & Add to Cart */}
            <div className="flex items-center gap-4 pt-4">
              <div className="flex items-center border border-gray-200">
                <button 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="px-3.5 py-2.5 text-xs text-gray-500 hover:text-slate-900 cursor-pointer"
                >
                  -
                </button>
                <span className="px-3 py-1 text-xs text-slate-900 font-bold">{quantity}</span>
                <button 
                  onClick={() => setQuantity(q => q + 1)}
                  className="px-3.5 py-2.5 text-xs text-gray-500 hover:text-slate-900 cursor-pointer"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className="flex-grow flex items-center justify-center gap-2 py-3.5 bg-slate-900 hover:bg-[#D4AF37] text-white font-bold uppercase text-xs tracking-widest transition-all duration-300 cursor-pointer shadow-xs border border-slate-900 hover:border-[#D4AF37]"
              >
                <ShoppingBag className="w-4 h-4" />
                Add to Bag
              </button>
            </div>

            {/* Shopping Trust badges */}
            <div className="grid grid-cols-3 gap-3 pt-6 border-t border-gray-100 text-center">
              <div className="flex flex-col items-center">
                <ShieldCheck className="w-5 h-5 text-[#D4AF37] mb-1" />
                <span className="text-[9px] font-bold text-slate-900 uppercase tracking-widest">2 Year Warranty</span>
              </div>
              <div className="flex flex-col items-center">
                <Truck className="w-5 h-5 text-[#D4AF37] mb-1" />
                <span className="text-[9px] font-bold text-slate-900 uppercase tracking-widest">Free Shipping</span>
              </div>
              <div className="flex flex-col items-center">
                <RefreshCw className="w-5 h-5 text-[#D4AF37] mb-1" />
                <span className="text-[9px] font-bold text-slate-900 uppercase tracking-widest">10-Day Exchange</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
