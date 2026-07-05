'use client';

import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useToast } from '@/context/ToastContext';
import { ShieldCheck, Truck, CreditCard } from 'lucide-react';
import api from '@/utils/api';
import { formatINR } from '@/lib/currency';

export default function CheckoutPage() {
  const { items, totalAmount, clearCart } = useCart();
  const { user } = useAuth();
  const router = useRouter();
  const { success: toastSuccess, error: toastError } = useToast();

  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    address: '',
    city: '',
    state: '',
    zip: '',
    cardNumber: '4111 1111 1111 1111',
    expiry: '12/28',
    cvv: '123'
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.address || !form.city || !form.state || !form.zip) {
      toastError('Please fill in all shipping details');
      return;
    }

    setLoading(true);
    try {
      await api.post('/orders', {
        items,
        totalAmount,
        shippingDetails: {
          name: form.name,
          email: form.email,
          address: `${form.address}, ${form.city}, ${form.state} - ${form.zip}`
        }
      });
      toastSuccess('Order placed successfully! Thank you for your purchase.');
      clearCart();
      router.push('/');
    } catch (err: any) {
      console.error('Error placing order:', err);
      toastError(err.response?.data?.message || 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-md mx-auto my-20 p-10 bg-white rounded-lg border border-gray-100 shadow-sm text-center">
        <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4 uppercase tracking-wider">Your Cart is Empty</h2>
        <p className="text-gray-600 mb-8 text-sm font-light">Add some premium timepieces before checking out.</p>
        <Link href="/products" className="inline-block px-8 py-3.5 bg-slate-900 text-white rounded-md hover:bg-slate-800 transition-colors font-bold uppercase text-xs tracking-widest">
          View Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50/50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-primary font-bold tracking-widest uppercase text-xs">Secure Checkout</span>
          <h1 className="text-3xl sm:text-4xl font-serif font-black text-gray-900 mt-2 uppercase tracking-widest">
            Aura Checkout
          </h1>
          <div className="w-12 h-0.5 bg-primary mx-auto mt-3" />
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
          
          {/* Left Column (Shipping & Payment) */}
          <div className="lg:col-span-3 space-y-8">
            
            {/* Form Container */}
            <form onSubmit={handleSubmit} className="space-y-8">
              
              {/* Shipping Information Card */}
              <div className="bg-white p-8 rounded-lg border border-gray-200 shadow-sm space-y-6">
                <div className="flex items-center space-x-3 border-b border-gray-100 pb-4">
                  <Truck className="w-5 h-5 text-gray-800" />
                  <h2 className="text-lg font-serif font-bold text-gray-900 uppercase tracking-wider">
                    Shipping Details
                  </h2>
                </div>
                
                <div className="grid grid-cols-2 gap-5">
                  <div className="col-span-2">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 block">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-800 transition-colors bg-white text-gray-900 text-sm"
                      placeholder="John Doe"
                      required
                    />
                  </div>

                  <div className="col-span-2">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 block">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-800 transition-colors bg-white text-gray-900 text-sm"
                      placeholder="john@example.com"
                      required
                    />
                  </div>

                  <div className="col-span-2">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 block">
                      Street Address
                    </label>
                    <input
                      type="text"
                      name="address"
                      value={form.address}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-800 transition-colors bg-white text-gray-900 text-sm"
                      placeholder="Suite, apartment, street name and number"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 block">
                      City
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={form.city}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-800 transition-colors bg-white text-gray-900 text-sm"
                      placeholder="New York"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 block">
                      State / Province
                    </label>
                    <input
                      type="text"
                      name="state"
                      value={form.state}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-800 transition-colors bg-white text-gray-900 text-sm"
                      placeholder="NY"
                      required
                    />
                  </div>

                  <div className="col-span-2 sm:col-span-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 block">
                      ZIP / Postal Code
                    </label>
                    <input
                      type="text"
                      name="zip"
                      value={form.zip}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-800 transition-colors bg-white text-gray-900 text-sm"
                      placeholder="10001"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Payment Details Card */}
              <div className="bg-white p-8 rounded-lg border border-gray-200 shadow-sm space-y-6">
                <div className="flex justify-between items-center border-b border-gray-100 pb-4">
                  <div className="flex items-center space-x-3">
                    <CreditCard className="w-5 h-5 text-gray-800" />
                    <h2 className="text-lg font-serif font-bold text-gray-900 uppercase tracking-wider">
                      Payment Details
                    </h2>
                  </div>
                  <span className="text-[9px] bg-amber-50 text-amber-700 px-2 py-0.5 border border-amber-200 font-bold uppercase tracking-widest">
                    Demo Mode
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-5">
                  <div className="col-span-3">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 block">
                      Card Number
                    </label>
                    <input
                      type="text"
                      name="cardNumber"
                      value={form.cardNumber}
                      disabled
                      className="w-full px-4 py-3 border border-gray-200 rounded-md bg-gray-50/80 text-gray-400 text-sm cursor-not-allowed font-mono"
                    />
                  </div>

                  <div className="col-span-2">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 block">
                      Expiration Date
                    </label>
                    <input
                      type="text"
                      name="expiry"
                      value={form.expiry}
                      disabled
                      className="w-full px-4 py-3 border border-gray-200 rounded-md bg-gray-50/80 text-gray-400 text-sm cursor-not-allowed font-mono"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 block">
                      CVV
                    </label>
                    <input
                      type="password"
                      name="cvv"
                      value={form.cvv}
                      disabled
                      className="w-full px-4 py-3 border border-gray-200 rounded-md bg-gray-50/80 text-gray-400 text-sm cursor-not-allowed font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Order Security Disclaimer */}
              <div className="flex items-center space-x-3 text-gray-500 text-xs px-2">
                <ShieldCheck className="w-5 h-5 text-green-600 flex-shrink-0" />
                <span>Your order data is transmitted securely and stored in compliant database instances.</span>
              </div>
            </form>

          </div>

          {/* Right Column (Order Summary Card) */}
          <div className="lg:col-span-2 lg:sticky lg:top-28 space-y-6">
            
            <div className="bg-white p-8 rounded-lg border border-gray-200 shadow-sm space-y-6">
              <h2 className="text-lg font-serif font-bold text-gray-900 uppercase tracking-wider border-b border-gray-150 pb-4">
                Order Summary
              </h2>

              {/* Product Listing */}
              <div className="space-y-4 max-h-[340px] overflow-y-auto pr-1 divide-y divide-gray-100">
                {items.map((item) => (
                  <div key={item.productId} className="flex space-x-4 pt-4 first:pt-0">
                    <div className="relative w-16 h-16 border border-gray-200 bg-gray-50 flex-shrink-0">
                      {item.imageUrl ? (
                        <Image
                          src={item.imageUrl}
                          alt={item.title}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="bg-gray-100 flex items-center justify-center h-full text-[9px] text-gray-400 uppercase font-bold">No Img</div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-gray-900 uppercase truncate font-serif tracking-wide">
                        {item.title}
                      </h4>
                      <p className="text-xs text-gray-500 mt-0.5">Quantity: {item.quantity}</p>
                      <p className="text-xs font-bold text-gray-900 mt-2">{formatINR(item.price)} each</p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-bold text-gray-900">
                        {formatINR(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Calculations Block */}
              <div className="border-t border-gray-150 pt-5 space-y-3">
                <div className="flex justify-between text-xs text-gray-500 font-semibold uppercase tracking-wider">
                  <span>Subtotal</span>
                  <span>{formatINR(totalAmount)}</span>
                </div>
                <div className="flex justify-between text-xs text-gray-500 font-semibold uppercase tracking-wider">
                  <span>Shipping</span>
                  <span className="text-green-600 font-bold">Complimentary</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-gray-900 border-t border-gray-150 pt-4 mt-2 uppercase tracking-widest font-serif">
                  <span>Total Due</span>
                  <span className="text-lg font-sans font-black text-gray-900">
                    {formatINR(totalAmount)}
                  </span>
                </div>
              </div>

              {/* Submit Action */}
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="w-full py-4 bg-slate-900 hover:bg-slate-800 text-white font-extrabold rounded-md transition-colors shadow-md uppercase text-xs tracking-widest disabled:opacity-50"
              >
                {loading ? 'Processing Transaction...' : `Place Secure Order`}
              </button>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
