'use client';

import React, { useState } from 'react';
import { useToast } from '../../context/ToastContext';
import Link from 'next/link';

export default function ForgotPasswordPage() {
  const { success: toastSuccess, error: toastError } = useToast();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toastError('Please enter your email address');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toastSuccess('Password reset link sent to your email!');
      setEmail('');
    }, 1200);
  };

  return (
    <div className="w-full min-h-[70vh] bg-background flex items-center justify-center py-16 px-4">
      <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 w-full max-w-md">
        
        <div className="text-center mb-8">
          <span className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-widest block">
            ACCOUNT RECOVERY
          </span>
          <h2 className="text-2xl font-serif font-bold text-slate-900 uppercase tracking-widest mt-1">
            Reset Password
          </h2>
          <div className="w-12 h-0.5 bg-[#D4AF37] mx-auto mt-3" />
        </div>

        <p className="text-xs text-gray-500 font-light text-center mb-6 leading-relaxed">
          Enter your registered email address below, and we will send you a secure link to reset your account password.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1.5 block" htmlFor="email">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-200 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-[#D4AF37] focus:border-[#D4AF37] bg-gray-50/50"
              placeholder="name@example.com"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-slate-900 text-white font-bold uppercase text-xs tracking-widest hover:bg-[#D4AF37] transition-all duration-300 disabled:opacity-50 cursor-pointer shadow-xs border border-slate-900 hover:border-[#D4AF37]"
          >
            {loading ? 'Sending Link...' : 'Send Reset Link'}
          </button>
        </form>

        <p className="mt-6 text-xs text-center text-gray-500 font-medium tracking-wide">
          Remembered your password?{' '}
          <Link href="/login" className="text-[#D4AF37] hover:text-[#BCA02C] hover:underline font-bold uppercase transition-colors">
            Sign In
          </Link>
        </p>

      </div>
    </div>
  );
}
