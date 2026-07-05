"use client";

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useRouter, useParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export default function EditProductPage() {
  const { user, token, loading } = useAuth();
  const router = useRouter();
  const { id } = useParams(); // product ID from URL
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
    existing_image_urls: [] as string[],
  });
  const [files, setFiles] = useState<FileList | null>(null);

  useEffect(() => {
    if (!loading && (!user || user.role !== 'admin')) {
      router.replace('/login');
    } else if (user && token && id) {
      // fetch product data
      axios
        .get(`/api/products/${id}`, { headers: { Authorization: `Bearer ${token}` } })
        .then((res) => {
          const p = res.data;
          setForm({
            title: p.title || '',
            brand: p.brand || '',
            description: p.description || '',
            price: p.price?.toString() || '',
            discount_price: p.discount_price?.toString() || '',
            stock_count: p.stock_count?.toString() || '',
            sku: p.sku || '',
            category: p.category || '',
            movement: p.specifications?.movement || '',
            case_material: p.specifications?.case_material || '',
            strap_material: p.specifications?.strap_material || '',
            water_resistance: p.specifications?.water_resistance || '',
            gender: p.specifications?.gender || '',
            warranty_years: p.specifications?.warranty_years?.toString() || '',
            existing_image_urls: p.image_urls || [],
          });
        })
        .catch(console.error);
    }
  }, [user, token, loading, id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !id) return;
    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        // existing_image_urls array
        formData.append(key, JSON.stringify(value));
      } else if (value) {
        formData.append(key, value);
      }
    });
    if (files) {
      Array.from(files).forEach((file) => formData.append('images', file));
    }
    try {
      await axios.put(`/api/products/${id}`, formData, {
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' },
      });
      router.push('/admin/products');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white">
      <h1 className="text-2xl font-bold mb-4 text-primary">Edit Product</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="title" placeholder="Title" required className="w-full p-2 border rounded" onChange={handleChange} defaultValue={form.title} />
        <input name="brand" placeholder="Brand" required className="w-full p-2 border rounded" onChange={handleChange} defaultValue={form.brand} />
        <textarea name="description" placeholder="Description" required className="w-full p-2 border rounded" onChange={handleChange} defaultValue={form.description} />
        <input name="price" placeholder="Price" type="number" required className="w-full p-2 border rounded" onChange={handleChange} defaultValue={form.price} />
        <input name="discount_price" placeholder="Discount Price" type="number" className="w-full p-2 border rounded" onChange={handleChange} defaultValue={form.discount_price} />
        <input name="stock_count" placeholder="Stock Count" type="number" required className="w-full p-2 border rounded" onChange={handleChange} defaultValue={form.stock_count} />
        <input name="sku" placeholder="SKU" className="w-full p-2 border rounded" onChange={handleChange} defaultValue={form.sku} />
        <input name="category" placeholder="Category" className="w-full p-2 border rounded" onChange={handleChange} defaultValue={form.category} />
        {/* Specification fields */}
        <input name="movement" placeholder="Movement" className="w-full p-2 border rounded" onChange={handleChange} defaultValue={form.movement} />
        <input name="case_material" placeholder="Case Material" className="w-full p-2 border rounded" onChange={handleChange} defaultValue={form.case_material} />
        <input name="strap_material" placeholder="Strap Material" className="w-full p-2 border rounded" onChange={handleChange} defaultValue={form.strap_material} />
        <input name="water_resistance" placeholder="Water Resistance" className="w-full p-2 border rounded" onChange={handleChange} defaultValue={form.water_resistance} />
        <input name="gender" placeholder="Gender" className="w-full p-2 border rounded" onChange={handleChange} defaultValue={form.gender} />
        <input name="warranty_years" placeholder="Warranty Years" type="number" className="w-full p-2 border rounded" onChange={handleChange} defaultValue={form.warranty_years} />
        <label className="block">
          <span className="text-gray-700">Add New Images</span>
          <input type="file" multiple onChange={(e) => setFiles(e.target.files)} className="mt-1 block w-full" />
        </label>
        <button type="submit" className="px-4 py-2 bg-primary text-white rounded hover:bg-primary-dark transition-colors">
          Save Changes
        </button>
      </form>
    </div>
  );
}
