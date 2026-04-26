'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Product } from '@/types';
import { useCartStore } from '@/store/cartStore';
import { ShoppingBagIcon, HeartIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';
import { useState } from 'react';
import StarRating from '@/components/ui/StarRating';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const addItem = useCartStore(state => state.addItem);

  const formatPrice = (price: number) => {
    return `৳${price.toLocaleString('en-BD')}`;
  };

  return (
    <div className="product-card">
      <Link href={`/products/${product.slug}`}>
        <div className="aspect-square bg-forest-900 dark:bg-charcoal-800 relative overflow-hidden">
          {/* Placeholder image */}
          <div className="w-full h-full flex items-center justify-center text-8xl bg-gradient-to-br from-forest-800 to-charcoal-900">
            🪴
          </div>
          
          {/* Discount badge */}
          {product.originalPrice && (
            <div className="absolute top-3 left-3 bg-sage-500 text-white text-xs font-bold px-3 py-1 rounded-full">
              {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
            </div>
          )}

          {/* Quick actions */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={(e) => {
                e.preventDefault();
                setIsWishlisted(!isWishlisted);
              }}
              className="p-2 bg-white dark:bg-charcoal-800 rounded-full hover:bg-cream-100 transition-colors"
            >
              {isWishlisted ? (
                <HeartSolidIcon className="h-5 w-5 text-red-500" />
              ) : (
                <HeartIcon className="h-5 w-5 text-forest-800 dark:text-cream-200" />
              )}
            </button>
          </div>

          {/* Care difficulty */}
          <div className="absolute bottom-3 left-3">
            <span className={`text-xs px-2 py-1 rounded-full ${
              product.careDifficulty === 'easy' 
                ? 'bg-green-500/20 text-green-300'
                : product.careDifficulty === 'moderate'
                ? 'bg-yellow-500/20 text-yellow-300'
                : 'bg-red-500/20 text-red-300'
            }`}>
              {product.careDifficulty === 'easy' ? 'Easy Care' : 
               product.careDifficulty === 'moderate' ? 'Moderate' : 'Expert'}
            </span>
          </div>
        </div>
      </Link>

      <div className="p-4">
        <div className="flex items-center gap-2 mb-2">
          {product.airPurifying && (
            <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded-full">
              Air Purifying
            </span>
          )}
          {product.petFriendly && (
            <span className="text-xs bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full">
              Pet Friendly
            </span>
          )}
        </div>

        <Link href={`/products/${product.slug}`}>
          <h3 className="font-serif font-bold text-lg text-cream-100 hover:text-sage-400 transition-colors">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-2 mt-2">
          <StarRating rating={product.rating} />
          <span className="text-sm text-cream-400">({product.reviewCount})</span>
        </div>

        <div className="flex items-center justify-between mt-3">
          <div>
            {product.originalPrice && (
              <span className="text-sm text-cream-400 line-through mr-2">
                {formatPrice(product.originalPrice)}
              </span>
            )}
            <span className="text-xl font-bold text-sage-400">
              {formatPrice(product.price)}
            </span>
          </div>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => addItem(product)}
            className="p-2 bg-sage-500 hover:bg-sage-600 rounded-full transition-colors"
          >
            <ShoppingBagIcon className="h-5 w-5 text-white" />
          </motion.button>
        </div>

        {product.stock <= 5 && product.stock > 0 && (
          <p className="text-xs text-orange-400 mt-2">
            Only {product.stock} left in stock
          </p>
        )}
      </div>
    </div>
  );
}