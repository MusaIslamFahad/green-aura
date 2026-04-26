import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Toaster } from 'react-hot-toast';
import MiniCart from '@/components/cart/MiniCart';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Green Aura | Premium Indoor Plants in Bangladesh',
  description: 'Discover beautiful indoor plants delivered to your doorstep. Expert care guides, premium quality, and 7-day health guarantee.',
  keywords: 'indoor plants bangladesh, buy plants online dhaka, air purifying plants, low light plants',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <MiniCart />
        <Toaster position="bottom-right" />
      </body>
    </html>
  );
}