'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useCartStore } from '@/store/cartStore';
import { 
  MagnifyingGlassIcon, 
  ShoppingBagIcon, 
  UserCircleIcon,
  Bars3Icon,
  XMarkIcon,
  HeartIcon,
  SunIcon,
  MoonIcon
} from '@heroicons/react/24/outline';
import MobileMenu from './MobileMenu';
import { motion, AnimatePresence } from 'framer-motion';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const itemCount = useCartStore(state => state.getItemCount());
  const toggleCart = useCartStore(state => state.toggleCart);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-cream-50/95 dark:bg-charcoal-900/95 backdrop-blur-md shadow-lg'
            : 'bg-transparent'
        }`}
      >
        {/* Announcement Bar */}
        <div className="bg-forest-900 text-cream-100 text-sm py-2 text-center">
          <p>🌿 Free delivery in Dhaka on orders above ৳2,000 | Use code: <strong>GREEN15</strong> for 15% off</p>
        </div>

        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <motion.span
                className="text-3xl"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                🌿
              </motion.span>
              <span className="font-serif text-2xl font-bold text-forest-900 dark:text-cream-100">
                Green Aura
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-forest-800 dark:text-cream-200 hover:text-sage-600 dark:hover:text-sage-400 transition-colors">
                Home
              </Link>
              <Link href="/products" className="text-forest-800 dark:text-cream-200 hover:text-sage-600 dark:hover:text-sage-400 transition-colors">
                Plants
              </Link>
              <Link href="/care-guide" className="text-forest-800 dark:text-cream-200 hover:text-sage-600 dark:hover:text-sage-400 transition-colors">
                Care Guide
              </Link>
              <Link href="/about" className="text-forest-800 dark:text-cream-200 hover:text-sage-600 dark:hover:text-sage-400 transition-colors">
                About
              </Link>
              <Link href="/contact" className="text-forest-800 dark:text-cream-200 hover:text-sage-600 dark:hover:text-sage-400 transition-colors">
                Contact
              </Link>
            </div>

            {/* Actions */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsDark(!isDark)}
                className="p-2 rounded-full hover:bg-forest-100 dark:hover:bg-charcoal-700 transition-colors"
              >
                {isDark ? (
                  <SunIcon className="h-5 w-5 text-cream-200" />
                ) : (
                  <MoonIcon className="h-5 w-5 text-forest-800" />
                )}
              </button>

              <button className="p-2 rounded-full hover:bg-forest-100 dark:hover:bg-charcoal-700 transition-colors">
                <MagnifyingGlassIcon className="h-5 w-5 text-forest-800 dark:text-cream-200" />
              </button>

              <Link href="/wishlist" className="p-2 rounded-full hover:bg-forest-100 dark:hover:bg-charcoal-700 transition-colors">
                <HeartIcon className="h-5 w-5 text-forest-800 dark:text-cream-200" />
              </Link>

              <Link href="/account" className="p-2 rounded-full hover:bg-forest-100 dark:hover:bg-charcoal-700 transition-colors">
                <UserCircleIcon className="h-5 w-5 text-forest-800 dark:text-cream-200" />
              </Link>

              <button
                onClick={toggleCart}
                className="relative p-2 rounded-full hover:bg-forest-100 dark:hover:bg-charcoal-700 transition-colors"
              >
                <ShoppingBagIcon className="h-5 w-5 text-forest-800 dark:text-cream-200" />
                {itemCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 bg-sage-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center"
                  >
                    {itemCount}
                  </motion.span>
                )}
              </button>

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 rounded-full hover:bg-forest-100 dark:hover:bg-charcoal-700 transition-colors"
              >
                {isMobileMenuOpen ? (
                  <XMarkIcon className="h-6 w-6 text-forest-800 dark:text-cream-200" />
                ) : (
                  <Bars3Icon className="h-6 w-6 text-forest-800 dark:text-cream-200" />
                )}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <MobileMenu onClose={() => setIsMobileMenuOpen(false)} />
        )}
      </AnimatePresence>
    </>
  );
}