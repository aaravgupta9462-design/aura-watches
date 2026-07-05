"use client";
import React, { useEffect, useState } from 'react';
import api from '../../utils/api';
import { useToast } from '../../context/ToastContext';
import { AdminSidebar } from '@/components/AdminSidebar';

export default function AdminDashboard() {
  const { success, error } = useToast();
  const [stats, setStats] = useState({
    totalSales: 0,
    totalOrders: 0,
    activeUsers: 0,
    lowStock: 0,
  });

  useEffect(() => {
    // Placeholder: In a real app, fetch from /api/admin/stats
    // For now, use static data
    setStats({
      totalSales: 125000,
      totalOrders: 340,
      activeUsers: 58,
      lowStock: 4,
    });
    success('Admin dashboard loaded');
  }, []);

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-primary mb-6">Admin Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-card p-4 rounded-lg shadow">
            <h2 className="text-lg font-medium text-gray-600">Total Sales</h2>
            <p className="text-2xl font-semibold text-primary">${stats.totalSales.toLocaleString()}</p>
          </div>
          <div className="bg-card p-4 rounded-lg shadow">
            <h2 className="text-lg font-medium text-gray-600">Total Orders</h2>
            <p className="text-2xl font-semibold text-primary">{stats.totalOrders}</p>
          </div>
          <div className="bg-card p-4 rounded-lg shadow">
            <h2 className="text-lg font-medium text-gray-600">Active Users</h2>
            <p className="text-2xl font-semibold text-primary">{stats.activeUsers}</p>
          </div>
          <div className="bg-card p-4 rounded-lg shadow">
            <h2 className="text-lg font-medium text-gray-600">Low Stock Alerts</h2>
            <p className="text-2xl font-semibold text-primary">{stats.lowStock}</p>
          </div>
        </div>
      </main>
    </div>
  );
}
