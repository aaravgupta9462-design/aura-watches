'use client';

import React, { useEffect, useState, Suspense } from 'react';
import axios from 'axios';
import { useRouter, useSearchParams } from 'next/navigation';
import { ProductCard } from '@/components/ProductCard';
import { Search, Loader2 } from 'lucide-react';

function ProductsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeBrandParam = searchParams.get('brand');

  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeBrand, setActiveBrand] = useState<string>('ALL');

  const brands = [
    'ALL', 'Seiko', 'Citizen', 'Titan', 'Tissot',
    'Rado', 'Casio', 'Guess', 'Fossil'
  ];


  useEffect(() => {
    // Sync URL search parameters with state (keep original casing from URL)
    if (activeBrandParam) {
      setActiveBrand(decodeURIComponent(activeBrandParam));
    } else {
      setActiveBrand('ALL');
    }
  }, [activeBrandParam]);


  useEffect(() => {
    setLoading(true);
    // Fetch products based on brand filter parameter
    const brandQuery = activeBrand !== 'ALL' ? `?brand=${encodeURIComponent(activeBrand)}` : '';
    axios.get(`/api/products${brandQuery}`)
      .then(res => {
        setProducts(res.data);
      })
      .catch(err => {
        console.error("Error fetching filtered products:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [activeBrand]);

  const handleBrandClick = (brandName: string) => {
    if (brandName === 'ALL') {
      router.push('/products');
    } else {
      router.push(`/products?brand=${encodeURIComponent(brandName)}`);
    }
  };

  return (
    <div className="w-full min-h-[70vh] bg-background py-12">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-gray-200 pb-6 mb-8 gap-4">
          <div>
            <span className="text-[#D4AF37] font-bold tracking-widest text-[9px] uppercase">
              EXPLORE TIMEPIECES
            </span>
            <h1 className="text-3xl font-serif uppercase tracking-widest text-slate-900 mt-1 font-semibold">
              Our Collections
            </h1>
          </div>
          <p className="text-xs text-gray-500 font-light">
            Showing {products.length} luxury watches
          </p>
        </div>

        {/* Brand Horizontal Filter Pills */}
        <div className="flex flex-wrap gap-2.5 mb-10 pb-2 overflow-x-auto">
          {brands.map((brandName) => (
            <button
              key={brandName}
              onClick={() => handleBrandClick(brandName)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-350 cursor-pointer shadow-xs border ${
                activeBrand === brandName
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-[#D4AF37] hover:text-[#D4AF37]'
              }`}
            >
              {brandName}
            </button>
          ))}
        </div>

        {/* Product Catalog Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 space-y-4">
            <Loader2 className="w-10 h-10 text-[#D4AF37] animate-spin" />
            <p className="text-sm text-gray-500 font-medium tracking-wide uppercase">
              Loading watch collections...
            </p>
          </div>
        ) : products.length > 0 ? (
          <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <div key={product._id} className="block transform hover:-translate-y-1 transition-all duration-300">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white border border-gray-200 rounded-lg shadow-sm max-w-xl mx-auto px-8">
            <Search className="w-12 h-12 text-[#D4AF37] mx-auto mb-4" />
            <h3 className="text-lg font-serif font-bold text-slate-900 uppercase tracking-wide">
              No Matches Found
            </h3>
            <p className="text-gray-500 text-sm font-light mt-2 leading-relaxed">
              No timepieces currently available for this brand. Explore our other collections.
            </p>
            <button
              onClick={() => handleBrandClick('ALL')}
              className="mt-6 px-6 py-2.5 bg-slate-900 text-white text-xs font-bold tracking-widest uppercase hover:bg-[#D4AF37] transition-colors"
            >
              Clear Filter
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={
      <div className="flex flex-col items-center justify-center min-h-[70vh] py-24 space-y-4">
        <Loader2 className="w-10 h-10 text-[#D4AF37] animate-spin" />
        <p className="text-sm text-gray-500 font-medium tracking-wide uppercase">
          Loading...
        </p>
      </div>
    }>
      <ProductsContent />
    </Suspense>
  );
}
