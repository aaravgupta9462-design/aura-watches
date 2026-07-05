'use client';

import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useRouter } from 'next/navigation';
import { useToast } from '../../context/ToastContext';
import Link from 'next/link';
import { Loader2, Mail, Lock, User, Phone, Globe } from 'lucide-react';

export default function LoginPage() {
  const { login, register } = useAuth();
  const router = useRouter();
  const { error: toastError, success: toastSuccess } = useToast();

  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || (isRegistering && (!name || !phone))) {
      toastError('Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      if (isRegistering) {
        // Register flow
        await register(name, email, password);
        toastSuccess('Registration successful! Welcome to Aura.');
        router.push('/');
      } else {
        // Login flow
        await login(email, password);
        toastSuccess('Logged in successfully!');
        router.push('/');
      }
    } catch (err) {
      // Errors handled by AuthContext
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSSO = async () => {
    setLoading(true);
    toastSuccess('Connecting to Google Identity Services...');
    
    try {
      // Simulate Google Sign-In delay
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      const mockGoogleUser = {
        _id: 'google-mock-id-aarav',
        name: 'Aarav Sharma',
        email: 'aarav@gmail.com',
        role: 'user' as const
      };
      
      // Save session credentials
      localStorage.setItem('token', 'mock-google-jwt-oauth-token-999');
      localStorage.setItem('user', JSON.stringify(mockGoogleUser));
      
      toastSuccess('Successfully signed in as Aarav Sharma!');
      
      // Force reload to let AuthProvider pick up the new session immediately
      window.location.href = '/';
    } catch (err) {
      toastError('Google Sign-In failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-[70vh] bg-[#F9F6F0] flex items-center justify-center py-16 px-4">
      <div className="bg-white p-8 border border-gray-150 w-full max-w-md shadow-xs">
        
        {/* Toggle Headers */}
        <div className="text-center mb-8">
          <span className="text-[#D4AF37] text-[10px] font-black tracking-[0.25em] uppercase block">
            {isRegistering ? 'JOIN THE FELLOWSHIP' : 'EXCLUSIVE HOROLOGY ACCESS'}
          </span>
          <h2 className="text-2xl font-serif font-black text-slate-900 uppercase tracking-widest mt-1">
            {isRegistering ? 'Create Account' : 'Login to Aura'}
          </h2>
          <div className="w-12 h-0.5 bg-[#D4AF37] mx-auto mt-3" />
        </div>

        {/* Dynamic Form */}
        <form onSubmit={handleAuthSubmit} className="space-y-5">
          {isRegistering && (
            <>
              {/* Full Name */}
              <div>
                <label className="text-[9px] font-black text-slate-700 uppercase tracking-widest mb-1.5 block" htmlFor="name">
                  Full Name *
                </label>
                <div className="relative">
                  <input
                    id="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border border-gray-200 px-4 py-2.5 pl-10 text-xs focus:outline-none focus:border-[#D4AF37] bg-gray-50/50 rounded-none"
                    placeholder="e.g. Aarav Sharma"
                  />
                  <User className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
                </div>
              </div>

              {/* Phone Number */}
              <div>
                <label className="text-[9px] font-black text-slate-700 uppercase tracking-widest mb-1.5 block" htmlFor="phone">
                  Phone Number *
                </label>
                <div className="relative">
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full border border-gray-200 px-4 py-2.5 pl-10 text-xs focus:outline-none focus:border-[#D4AF37] bg-gray-50/50 rounded-none"
                    placeholder="e.g. +91 98765 43210"
                  />
                  <Phone className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
                </div>
              </div>
            </>
          )}

          {/* Email */}
          <div>
            <label className="text-[9px] font-black text-slate-700 uppercase tracking-widest mb-1.5 block" htmlFor="email">
              Email Address *
            </label>
            <div className="relative">
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-200 px-4 py-2.5 pl-10 text-xs focus:outline-none focus:border-[#D4AF37] bg-gray-50/50 rounded-none"
                placeholder="name@example.com"
              />
              <Mail className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
            </div>
          </div>

          {/* Password */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-[9px] font-black text-slate-700 uppercase tracking-widest block" htmlFor="password">
                Password *
              </label>
              {!isRegistering && (
                <Link 
                  href="/forgot-password" 
                  className="text-[9px] font-black text-[#D4AF37] hover:text-[#BCA02C] uppercase tracking-widest transition-colors duration-200"
                >
                  Forgot Password?
                </Link>
              )}
            </div>
            <div className="relative">
              <input
                id="password"
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-gray-200 px-4 py-2.5 pl-10 text-xs focus:outline-none focus:border-[#D4AF37] bg-gray-50/50 rounded-none"
                placeholder="••••••••"
              />
              <Lock className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-slate-900 text-white font-bold uppercase text-xs tracking-widest hover:bg-[#D4AF37] transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer shadow-xs border border-slate-900 hover:border-[#D4AF37]"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-[#D4AF37]" />
                Processing...
              </>
            ) : (
              isRegistering ? 'Create Account' : 'Sign In'
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-150"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white px-3 text-gray-400 font-bold tracking-widest text-[9px]">OR</span>
          </div>
        </div>

        {/* Google SSO Button */}
        <button
          onClick={handleGoogleSSO}
          disabled={loading}
          type="button"
          className="w-full flex items-center justify-center gap-3 py-3.5 border border-gray-200 bg-white hover:bg-gray-50 text-slate-700 font-bold text-[10px] uppercase tracking-widest transition-all duration-300 cursor-pointer rounded-none shadow-xs disabled:opacity-50"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path
              fill="#EA4335"
              d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.2-5.137 4.2-3.417 0-6.19-2.772-6.19-6.19s2.773-6.19 6.19-6.19c1.644 0 3.12.643 4.225 1.687l3.056-3.056C19.262 2.923 15.932 1.8 12.24 1.8c-5.63 0-10.2 4.57-10.2 10.2s4.57 10.2 10.2 10.2c5.875 0 9.872-4.133 9.872-10.05 0-.583-.053-1.12-.15-1.665H12.24z"
            />
          </svg>
          Continue with Google
        </button>

        {/* Switcher Link */}
        <p className="mt-6 text-xs text-center text-gray-500 font-medium tracking-wide">
          {isRegistering ? 'Already have an account?' : 'New to AuraWatches?'}{' '}
          <button 
            type="button"
            onClick={() => setIsRegistering(!isRegistering)}
            className="text-[#D4AF37] hover:text-[#BCA02C] hover:underline font-bold uppercase transition-colors ml-1 cursor-pointer"
          >
            {isRegistering ? 'Sign In' : 'Create Account'}
          </button>
        </p>

      </div>
    </div>
  );
}
