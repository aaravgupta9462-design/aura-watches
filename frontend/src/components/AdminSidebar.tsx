import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { X } from 'lucide-react';

export const AdminSidebar: React.FC = () => {
  const router = useRouter();
  const handleNav = (path: string) => {
    router.push(path);
  };

  return (
    <aside className="w-64 bg-[#F9F9F9] border-r border-gray-200 h-screen py-6 flex flex-col" aria-label="Admin sidebar navigation">
      <div className="px-4 mb-6">
        <h2 className="text-2xl font-bold text-primary">Admin Panel</h2>
      </div>
      <nav className="flex-1 px-4 space-y-2">
        <button
          onClick={() => handleNav('/admin')}
          className="w-full text-left px-3 py-2 rounded hover:bg-white hover:shadow"
        >
          Dashboard
        </button>
        <button
          onClick={() => handleNav('/admin/products')}
          className="w-full text-left px-3 py-2 rounded hover:bg-white hover:shadow"
        >
          Manage Products
        </button>
        <button
          onClick={() => handleNav('/admin/banners')}
          className="w-full text-left px-3 py-2 rounded hover:bg-white hover:shadow"
        >
          Manage Banners
        </button>
        <button
          onClick={() => handleNav('/admin/orders')}
          className="w-full text-left px-3 py-2 rounded hover:bg-white hover:shadow"
        >
          Orders
        </button>
      </nav>
      <div className="px-4 mt-auto">
        <button
          onClick={() => router.push('/')}
          className="flex items-center text-sm text-gray-600 hover:underline"
        >
          <X className="w-4 h-4 mr-1" /> Return to Site
        </button>
      </div>
    </aside>
  );
};
