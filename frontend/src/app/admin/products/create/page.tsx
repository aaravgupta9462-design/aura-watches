"use client";

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export default function CreateProductPage() {
  const { user, token, loading } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({
    title: '',
    brand: '',
    description: '',
    price: '',
    discount_price: '',
    stock_count: '',
    sku: '',
    category: '',
    movement: '',
    case_material: '',
    strap_material: '',
    water_resistance: '',
    gender: '',
    warranty_years: '',
  });
  const [files, setFiles] = useState<FileList | null>(null);

  useEffect(() => {
    if (!loading && (!user || user.role !== 'admin')) {
      router.replace('/login');
    }
  }, [user, loading]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      if (value) formData.append(key, value);
    });
    if (files) {
      Array.from(files).forEach((file) => formData.append('images', file));
    }
    try {
      await axios.post('/api/products', formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
        },
      });
      router.push('/admin/products');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white">
      <h1 className="text-2xl font-bold mb-4 text-primary">Add New Product</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="title" placeholder="Title" required className="w-full p-2 border rounded" onChange={handleChange} />
        <input name="brand" placeholder="Brand" required className="w-full p-2 border rounded" onChange={handleChange} />
        <textarea name="description" placeholder="Description" required className="w-full p-2 border rounded" onChange={handleChange} />
        <input name="price" placeholder="Price" type="number" required className="w-full p-2 border rounded" onChange={handleChange} />
        <input name="discount_price" placeholder="Discount Price" type="number" className="w-full p-2 border rounded" onChange={handleChange} />
        <input name="stock_count" placeholder="Stock Count" type="number" required className="w-full p-2 border rounded" onChange={handleChange} />
        <input name="sku" placeholder="SKU" className="w-full p-2 border rounded" onChange={handleChange} />
        <input name="category" placeholder="Category" className="w-full p-2 border rounded" onChange={handleChange} />
        {/* Specification fields */}
        <input name="movement" placeholder="Movement" className="w-full p-2 border rounded" onChange={handleChange} />
        <input name="case_material" placeholder="Case Material" className="w-full p-2 border rounded" onChange={handleChange} />
        <input name="strap_material" placeholder="Strap Material" className="w-full p-2 border rounded" onChange={handleChange} />
        <input name="water_resistance" placeholder="Water Resistance" className="w-full p-2 border rounded" onChange={handleChange} />
        <input name="gender" placeholder="Gender" className="w-full p-2 border rounded" onChange={handleChange} />
        <input name="warranty_years" placeholder="Warranty Years" type="number" className="w-full p-2 border rounded" onChange={handleChange} />
        <label className="block">
          <span className="text-gray-700">Product Images</span>
          <input type="file" multiple onChange={(e) => setFiles(e.target.files)} className="mt-1 block w-full" />
        </label>
        <button type="submit" className="px-4 py-2 bg-primary text-white rounded hover:bg-primary-dark transition-colors">
          Create Product
        </button>
      </form>
    </div>
  );
}
