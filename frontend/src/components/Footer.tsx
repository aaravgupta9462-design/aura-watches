import Link from 'next/link';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-zinc-400 py-16 mt-20 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12 text-[11px] tracking-widest font-semibold uppercase">
        
        {/* Brand Description */}
        <div className="space-y-4 normal-case font-medium">
          <h3 className="font-serif font-black tracking-widest text-lg text-primary uppercase">AURA WATCHES</h3>
          <p className="text-zinc-500 text-xs font-light leading-relaxed tracking-normal">
            Authorized retailer of premium global watch brands. We bring together precision horology, legacy, and modern luxury timepieces for collectors and enthusiasts.
          </p>
        </div>

        {/* Support Menu */}
        <div>
          <h4 className="font-bold text-white uppercase tracking-widest text-xs mb-6">Customer Service</h4>
          <ul className="space-y-3.5">
            <li><Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
            <li><Link href="/shipping" className="hover:text-primary transition-colors">Shipping Info</Link></li>
            <li><Link href="/returns" className="hover:text-primary transition-colors">Returns & Refunds</Link></li>
            <li><Link href="/faq" className="hover:text-primary transition-colors">FAQ</Link></li>
          </ul>
        </div>

        {/* Corporate Menu */}
        <div>
          <h4 className="font-bold text-white uppercase tracking-widest text-xs mb-6">Company</h4>
          <ul className="space-y-3.5">
            <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
            <li><Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link></li>
          </ul>
        </div>

        {/* Newsletter Signup Form */}
        <div className="space-y-4 normal-case">
          <h4 className="font-bold text-white uppercase tracking-widest text-xs mb-6">Newsletter</h4>
          <p className="text-zinc-500 text-xs font-light tracking-normal leading-relaxed">Subscribe to receive updates on new arrivals, sales, and collections.</p>
          <div className="flex">
            <input
              type="email"
              placeholder="YOUR EMAIL ADDRESS"
              className="bg-neutral-900 border border-neutral-800 text-[10px] text-white px-3 py-2.5 rounded-none w-full focus:outline-none focus:border-primary uppercase tracking-widest font-semibold"
            />
            <button className="bg-primary hover:bg-primary-hover text-black text-[10px] font-black px-5 py-2.5 rounded-none transition-colors uppercase tracking-widest">
              Subscribe
            </button>
          </div>
        </div>

      </div>
      
      {/* Footer Meta Row */}
      <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-neutral-900 flex flex-col sm:flex-row justify-between items-center text-[10px] text-gray-500 gap-4 uppercase tracking-widest font-bold">
        <span>© {new Date().getFullYear()} AuraWatches. All rights reserved.</span>
        <div className="flex space-x-6">
          <span className="hover:text-primary cursor-pointer transition-colors">Instagram</span>
          <span className="hover:text-primary cursor-pointer transition-colors">Facebook</span>
          <span className="hover:text-primary cursor-pointer transition-colors">Pinterest</span>
        </div>
      </div>
    </footer>
  );
};
