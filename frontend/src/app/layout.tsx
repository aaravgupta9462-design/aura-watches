'use client';

/*
 * GOOGLE FONTS IMPORT GUIDE:
 * To load fonts cleanly in this Next.js project, we import them inside globals.css:
 * @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,800;0,900;1,400&display=swap');
 *
 * Then we configure body and headings in CSS or Tailwind's fontFamily theme:
 * body { font-family: 'Inter', sans-serif; }
 * h1, h2, h3, h4, h5, h6, .font-serif { font-family: 'Playfair Display', serif; }
 */

import { ReactNode } from 'react';
import './globals.css';
import { AuthProvider } from '../context/AuthContext';
import { ToastProvider } from '../context/ToastContext';
import { DemoBanner } from '../components/DemoBanner';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { CartProvider } from '../context/CartContext';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head />
      <body className="bg-background text-foreground font-sans min-h-screen flex flex-col">
        <ToastProvider>
          <AuthProvider>
            <CartProvider>
              <Navbar />
              <DemoBanner />
              <main className="flex-grow w-full min-h-[70vh] flex flex-col">
                {children}
              </main>
              <Footer />
            </CartProvider>
          </AuthProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
