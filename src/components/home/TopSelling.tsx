'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { products } from '@/data/products';
import ProductCard from '@/components/products/ProductCard';
import { ArrowRightIcon } from '@heroicons/react/24/outline';

export default function TopSelling() {
  const topSellers = products.filter(p => p.bestSeller).slice(0, 6);

  return (
    <section className="py-20 bg-cream-100 dark:bg-charcoal-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="bracket-title text-forest-900 dark:text-cream-100">
            Our Top Selling
          </h2>
          <p className="section-subtitle">
            Loved by plant parents across Bangladesh
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {topSellers.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/products" className="btn-outline dark:border-cream-200 dark:text-cream-200 inline-flex items-center gap-2">
            View All Plants <ArrowRightIcon className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}