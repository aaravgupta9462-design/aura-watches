'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { formatINR } from '@/lib/currency';

// ─── Fallback image shown if any Unsplash URL fails to load ─────────────────
const FALLBACK_WATCH_IMAGE = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800';

// ─── Shimmer Skeleton shown while image is loading ───────────────────────────
const ImageSkeleton = () => (
  <div className="w-full h-full animate-pulse bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 bg-[length:200%_100%]"
    style={{ animation: 'shimmer 1.5s infinite', backgroundSize: '200% 100%' }}
  />
);

interface ProductCardProps {
  product: {
    _id: string;
    title: string;
    brand: string;
    price: number;
    discount_price?: number;
    image_urls: string[];
    specifications?: {
      movement?: string;
      case_material?: string;
      strap_material?: string;
    };
  };
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addItem } = useCart();

  // Use first image from array, fallback if missing
  const rawSrc = product.image_urls?.[0] || FALLBACK_WATCH_IMAGE;
  const [imgSrc, setImgSrc]     = useState<string>(rawSrc);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [hasError, setHasError]   = useState<boolean>(false);

  const displayPrice  = product.discount_price ?? product.price;
  const hasDiscount   = !!product.discount_price && product.discount_price < product.price;
  const discountPct   = hasDiscount
    ? Math.round(((product.price - product.discount_price!) / product.price) * 100)
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      productId: product._id,
      title: product.title,
      price: displayPrice,
      imageUrl: imgSrc,
    });
  };

  const handleImageLoad = () => {
    setIsLoading(false);
    setHasError(false);
  };

  const handleImageError = () => {
    setIsLoading(false);
    setHasError(true);
    // Try fallback only if we're not already showing it
    if (imgSrc !== FALLBACK_WATCH_IMAGE) {
      setImgSrc(FALLBACK_WATCH_IMAGE);
      setIsLoading(true); // let fallback load fresh
    }
  };

  return (
    <>
      {/* Inject shimmer keyframe once via style tag */}
      <style>{`
        @keyframes shimmer {
          0%   { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>

      <div className="bg-white border border-gray-150 rounded-none overflow-hidden relative group flex flex-col h-full hover:border-[#D4AF37] transition-all duration-300 shadow-sm">
        <Link href={`/products/${product._id}`} className="block">

          {/* ── Image Box ─────────────────────────────────────────────── */}
          <div className="relative h-72 w-full bg-gray-50 border-b border-gray-100 overflow-hidden">

            {/* Shimmer skeleton – visible while loading */}
            {isLoading && (
              <div className="absolute inset-0 z-10">
                <div
                  className="w-full h-full"
                  style={{
                    background: 'linear-gradient(90deg, #f0f0f0 25%, #e8e8e8 50%, #f0f0f0 75%)',
                    backgroundSize: '200% 100%',
                    animation: 'shimmer 1.5s infinite',
                  }}
                />
                {/* Skeleton watch icon hint */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="1" opacity="0.4">
                    <circle cx="12" cy="12" r="9"/>
                    <polyline points="12 7 12 12 15 15"/>
                  </svg>
                </div>
              </div>
            )}

            {/* Actual image */}
            {!hasError ? (
              <img
                src={imgSrc}
                alt={product.title}
                onLoad={handleImageLoad}
                onError={handleImageError}
                className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${
                  isLoading ? 'opacity-0' : 'opacity-100'
                }`}
              />
            ) : (
              /* Final fallback – clean placeholder if even fallback URL fails */
              <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
                <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="1.2">
                  <circle cx="12" cy="12" r="9"/>
                  <polyline points="12 7 12 12 15 15"/>
                  <rect x="9" y="1" width="6" height="3" rx="1"/>
                  <rect x="9" y="20" width="6" height="3" rx="1"/>
                </svg>
                <p className="text-[9px] text-gray-400 uppercase tracking-widest mt-2 font-medium">
                  {product.brand}
                </p>
              </div>
            )}

            {/* Sale Badge */}
            {hasDiscount && (
              <span className="absolute top-4 left-4 bg-[#D4AF37] text-white text-[9px] font-black px-2.5 py-1 tracking-widest uppercase rounded-none shadow-md z-20">
                SALE {discountPct}% OFF
              </span>
            )}
          </div>
        </Link>

        {/* ── Details Box ─────────────────────────────────────────────── */}
        <div className="p-6 flex flex-col justify-between flex-grow bg-white">
          <Link href={`/products/${product._id}`} className="space-y-1.5 block group">
            <span className="text-[9px] font-black tracking-widest text-[#D4AF37] uppercase block">
              {product.brand}
            </span>
            <h3 className="font-serif text-sm font-bold text-[#212529] uppercase tracking-wide group-hover:text-[#D4AF37] transition-colors line-clamp-1">
              {product.title}
            </h3>
            {product.specifications?.movement && (
              <span className="text-[10px] text-gray-400 font-light tracking-wide block uppercase">
                {product.specifications.movement} • {product.specifications.case_material || 'STEEL'}
              </span>
            )}
          </Link>

          <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-5">
            <div className="flex items-center space-x-2">
              {hasDiscount && (
                <span className="text-xs line-through text-gray-400 font-medium">
                  {formatINR(product.price)}
                </span>
              )}
              <span className="font-sans text-sm font-black text-[#212529]">
                {formatINR(displayPrice)}
              </span>
            </div>

            <button
              onClick={handleAddToCart}
              className="px-4 py-2 bg-slate-900 text-white text-[9px] font-bold tracking-widest uppercase hover:bg-[#D4AF37] transition-all cursor-pointer shadow-xs border border-slate-900 hover:border-[#D4AF37]"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
