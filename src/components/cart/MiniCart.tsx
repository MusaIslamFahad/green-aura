'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '@/store/cartStore';
import {
  XMarkIcon,
  MinusIcon,
  PlusIcon,
  TrashIcon,
  ShoppingBagIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link';

export default function MiniCart() {
  const { items, isOpen, toggleCart, removeItem, updateQuantity, getTotal } = useCartStore();

  const formatPrice = (price: number) => `৳${price.toLocaleString('en-BD')}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleCart}
            className="fixed inset-0 bg-black/50 z-50"
          />

          {/* Cart panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-full sm:w-96 bg-white dark:bg-charcoal-900 shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-forest-100 dark:border-charcoal-700">
              <div className="flex items-center gap-2">
                <ShoppingBagIcon className="h-5 w-5 text-forest-800 dark:text-cream-200" />
                <h2 className="font-serif font-bold text-lg text-forest-900 dark:text-cream-100">
                  Your Cart
                </h2>
              </div>
              <button
                onClick={toggleCart}
                className="p-2 rounded-full hover:bg-forest-100 dark:hover:bg-charcoal-700 transition-colors"
              >
                <XMarkIcon className="h-5 w-5 text-forest-800 dark:text-cream-200" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <motion.span
                    className="text-6xl mb-4"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  >
                    🛒
                  </motion.span>
                  <p className="text-forest-700 dark:text-cream-300 mb-2">Your cart is empty</p>
                  <Link
                    href="/products"
                    onClick={toggleCart}
                    className="text-sage-600 hover:text-sage-500 font-medium"
                  >
                    Start Shopping
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex gap-4 p-3 rounded-xl bg-cream-50 dark:bg-charcoal-800"
                    >
                      <div className="w-20 h-20 rounded-lg bg-forest-200 dark:bg-charcoal-700 flex items-center justify-center text-3xl">
                        🪴
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-forest-900 dark:text-cream-100 text-sm">
                          {item.product.name}
                        </h3>
                        <p className="text-sage-600 text-sm mt-1">
                          {formatPrice(item.product.price)}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="p-1 rounded hover:bg-forest-100 dark:hover:bg-charcoal-600"
                          >
                            <MinusIcon className="h-4 w-4" />
                          </button>
                          <span className="w-8 text-center text-sm">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="p-1 rounded hover:bg-forest-100 dark:hover:bg-charcoal-600"
                          >
                            <PlusIcon className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => removeItem(item.product.id)}
                            className="ml-auto p-1 rounded hover:bg-red-100 dark:hover:bg-red-900"
                          >
                            <TrashIcon className="h-4 w-4 text-red-500" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-4 border-t border-forest-100 dark:border-charcoal-700">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-forest-700 dark:text-cream-300">Total</span>
                  <span className="text-2xl font-bold text-forest-900 dark:text-cream-100">
                    {formatPrice(getTotal())}
                  </span>
                </div>
                <Link
                  href="/checkout"
                  onClick={toggleCart}
                  className="btn-primary w-full text-center block"
                >
                  Checkout
                </Link>
                <Link
                  href="/cart"
                  onClick={toggleCart}
                  className="text-sage-600 hover:text-sage-500 text-center block mt-3 text-sm font-medium"
                >
                  View Cart
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}