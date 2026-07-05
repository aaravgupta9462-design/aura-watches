"use client";

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface Product {
  _id: string;
  title: string;
  brand: string;
  price: number;
  discount_price?: number;
  stock_count: number;
  category: string;
  image_urls?: string[];
}

export default function AdminProductsPage() {
  const { user, token, loading } = useAuth();
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    if (!loading && (!user || user.role !== 'admin')) {
      router.replace('/login');
    } else if (user && token) {
      fetchProducts();
    }
  }, [user, token, loading]);

  const fetchProducts = async () => {
    try {
      const res = await axios.get('/api/products', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteProduct = async (id: string) => {
    if (!confirm('Delete this product?')) return;
    try {
      await axios.delete(`/api/products/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6 bg-white min-h-screen">
      <h1 className="text-2xl font-bold mb-4 text-primary">Manage Products</h1>
      <Link href="/admin/products/create" className="inline-block mb-4 px-4 py-2 bg-primary text-white rounded hover:bg-primary-dark transition-colors">
        + Add New Product
      </Link>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-gray-50 border border-gray-200 rounded-lg">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Title</th>
              <th className="p-3 text-left">Brand</th>
              <th className="p-3 text-left">Price</th>
              <th className="p-3 text-left">Stock</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p._id} className="border-t border-gray-200">
                <td className="p-3">{p.title}</td>
                <td className="p-3">{p.brand}</td>
                <td className="p-3">${p.price}</td>
                <td className="p-3">{p.stock_count}</td>
                <td className="p-3 space-x-2">
                  <Link href={`/admin/products/${p._id}/edit`} className="text-primary hover:underline">
                    Edit
                  </Link>
                  <button onClick={() => deleteProduct(p._id)} className="text-red-600 hover:underline">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
