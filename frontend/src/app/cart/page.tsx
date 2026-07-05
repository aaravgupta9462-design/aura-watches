'use client';

import React from 'react';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation';
import { formatINR } from '@/lib/currency';
import { Trash2, ArrowLeft, ShoppingBag } from 'lucide-react';
import Link from 'next/link';

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart } = useCart();
  const router = useRouter();

  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const handleCheckout = () => {
    router.push('/checkout');
  };

  if (items.length === 0) {
    return (
      <div className="w-full min-h-[70vh] bg-[#F9F6F0] py-16 px-4 flex items-center justify-center">
        <div className="bg-white p-8 border border-gray-150 shadow-sm text-center max-w-md w-full">
          <ShoppingBag className="w-12 h-12 text-[#D4AF37] mx-auto mb-4" />
          <h1 className="text-xl font-serif font-bold text-slate-900 uppercase tracking-widest mb-2">
            Your Bag is Empty
          </h1>
          <p className="text-xs text-gray-500 font-light mb-6">
            Explore our curated collections of luxury Indian timepieces and find your perfect watch.
          </p>
          <Link 
            href="/products" 
            className="inline-block px-6 py-2.5 bg-slate-900 hover:bg-[#D4AF37] text-white text-xs font-bold tracking-widest uppercase transition-colors"
          >
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-[70vh] bg-[#F9F6F0] py-12 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="flex justify-between items-end border-b border-gray-200 pb-4 mb-8">
          <div>
            <span className="text-[#D4AF37] text-[10px] font-bold tracking-widest uppercase">
              YOUR SELECTED PIECES
            </span>
            <h1 className="text-2xl font-serif font-semibold text-slate-900 uppercase tracking-wider mt-1">
              Shopping Bag
            </h1>
          </div>
          <Link 
            href="/products" 
            className="flex items-center gap-1 text-[10px] font-bold text-slate-700 hover:text-[#D4AF37] uppercase tracking-wider transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Continue shopping
          </Link>
        </div>

        {/* Cart Container */}
        <div className="bg-white border border-gray-150 p-6 shadow-sm">
          <div className="overflow-x-auto">
            <table className="min-w-full text-left">
              <thead>
                <tr className="border-b border-gray-200 text-[10px] font-bold text-slate-700 uppercase tracking-wider">
                  <th className="py-3 pr-4">Product Detail</th>
                  <th className="py-3 px-4">Price</th>
                  <th className="py-3 px-4 text-center">Quantity</th>
                  <th className="py-3 px-4 text-right">Subtotal</th>
                  <th className="py-3 pl-4 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {items.map((item) => (
                  <tr key={item.productId} className="text-xs text-slate-900 font-light">
                    <td className="py-4 pr-4">
                      <div className="flex items-center gap-4">
                        {item.imageUrl ? (
                          <img src={item.imageUrl} alt={item.title} className="w-12 h-12 object-cover border border-gray-100" />
                        ) : (
                          <div className="w-12 h-12 bg-gray-50 flex items-center justify-center text-[8px] text-gray-400">No Img</div>
                        )}
                        <span className="font-medium text-slate-800 line-clamp-2 max-w-xs">{item.title}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 font-sans font-semibold">{formatINR(item.price)}</td>
                    <td className="py-4 px-4">
                      <div className="flex items-center justify-center border border-gray-200 max-w-[80px] mx-auto">
                        <button 
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          className="px-2 py-1 text-xs text-gray-500 hover:text-slate-900 cursor-pointer"
                        >
                          -
                        </button>
                        <span className="px-2 font-bold text-slate-900">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          className="px-2 py-1 text-xs text-gray-500 hover:text-slate-900 cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-right font-sans font-semibold">{formatINR(item.price * item.quantity)}</td>
                    <td className="py-4 pl-4 text-center">
                      <button 
                        onClick={() => removeItem(item.productId)} 
                        className="text-red-500 hover:text-red-700 transition-colors p-1.5 cursor-pointer"
                        title="Remove timepiece"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer Total */}
          <div className="flex flex-col sm:flex-row justify-between items-center border-t border-gray-200 pt-6 mt-6 gap-4">
            <button 
              onClick={clearCart} 
              className="text-[10px] font-bold text-gray-400 hover:text-red-600 uppercase tracking-widest transition-colors cursor-pointer"
            >
              Clear Entire Bag
            </button>

            <div className="text-right">
              <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Estimated Total</div>
              <div className="text-xl font-sans font-black text-slate-900 mb-4">{formatINR(total)}</div>
              
              <button 
                onClick={handleCheckout} 
                className="px-8 py-3 bg-slate-900 hover:bg-[#D4AF37] text-white text-xs font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer shadow-xs border border-slate-900 hover:border-[#D4AF37]"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
