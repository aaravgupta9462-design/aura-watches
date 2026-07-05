import Link from 'next/link';
import { useAuth } from '../context/AuthContext';
import { useRouter } from 'next/navigation';
import { ShoppingCart, Search, User } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const { items } = useCart();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const cartCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="w-full sticky top-0 z-50">
      {/* Top Announcement Bar */}
      <div className="w-full bg-[#111111] text-primary text-center py-2 text-[10px] sm:text-xs font-bold tracking-widest uppercase border-b border-primary/20">
        AUTHORISED PARTNER STORE | FREE COMPLIMENTARY SHIPPING & WARRANTY
      </div>

      {/* Main Header */}
      <nav className="bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20">
          
          {/* Logo */}
          <Link href="/" className="flex items-center tracking-widest font-serif font-black uppercase text-xl sm:text-2xl">
            <span className="text-primary mr-1.5 drop-shadow-[0_1px_2px_rgba(212,175,55,0.2)]">AURA</span>
            <span className="text-[#212529]">WATCHES</span>
          </Link>

          {/* Centered Navigation Menu */}
          <div className="hidden md:flex items-center space-x-10 text-[11px] font-bold tracking-widest text-[#212529] uppercase">
            <Link href="/products" className="hover:text-primary transition-colors">
              Sale
            </Link>
            <Link href="/products" className="hover:text-primary transition-colors">
              Brands
            </Link>
            <Link href="/products" className="hover:text-primary transition-colors">
              New Arrivals
            </Link>
            <Link href="/products" className="hover:text-primary transition-colors">
              Shop By Gender
            </Link>
            <Link href="/" className="hover:text-primary transition-colors">
              About Us
            </Link>
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center space-x-6">
            
            {/* Search Input */}
            <div className="relative hidden sm:block">
              <input
                type="text"
                placeholder="Search watches..."
                className="pl-8 pr-3 py-1.5 border border-gray-200 rounded-none text-[10px] tracking-wider text-[#212529] focus:outline-none focus:border-primary bg-gray-50/50 uppercase"
              />
              <Search className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-gray-400" />
            </div>

            {/* Profile Dropdown */}
            {user ? (
              <div className="relative group">
                <button className="flex items-center space-x-1.5 text-[11px] font-bold tracking-widest text-[#212529] uppercase hover:text-primary transition-colors">
                  <User className="w-5 h-5 text-gray-700 group-hover:text-primary" />
                  <span className="hidden sm:inline">{user.name}</span>
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-150 rounded-none shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <Link
                    href="/profile"
                    className="block px-4 py-2.5 text-[10px] font-bold tracking-widest uppercase text-[#212529] hover:text-primary hover:bg-gray-50 border-b border-gray-100"
                  >
                    My Orders
                  </Link>
                  <Link
                    href="/profile"
                    className="block px-4 py-2.5 text-[10px] font-bold tracking-widest uppercase text-[#212529] hover:text-primary hover:bg-gray-50 border-b border-gray-100"
                  >
                    Account Settings
                  </Link>
                  {user.role === 'admin' && (
                    <Link
                      href="/admin"
                      className="block px-4 py-2.5 text-[10px] font-bold tracking-widest uppercase text-[#212529] hover:text-primary hover:bg-gray-50 border-b border-gray-100"
                    >
                      Admin Panel
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2.5 text-[10px] font-bold tracking-widest uppercase text-[#212529] hover:text-primary hover:bg-gray-50 cursor-pointer"
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <Link
                href="/login"
                className="text-[11px] font-bold tracking-widest text-[#212529] hover:text-primary transition-colors uppercase"
              >
                LOGIN
              </Link>
            )}

            {/* Shopping Cart Icon */}
            <Link href="/cart" className="relative p-1">
              <ShoppingCart className="w-6 h-6 text-[#212529] hover:text-primary transition-colors" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white rounded-none text-[9px] font-bold w-4 h-4 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

          </div>

        </div>
      </nav>
    </div>
  );
};
