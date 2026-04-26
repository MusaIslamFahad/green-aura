'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { categories } from '@/data/products';

export default function FeaturedCategories() {
  return (
    <section className="py-20 bg-white dark:bg-charcoal-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="bracket-title text-forest-900 dark:text-cream-100">
            Shop by Category
          </h2>
          <p className="section-subtitle">
            Find the perfect plant for your space and lifestyle
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                href={`/products?category=${category.slug}`}
                className="group block relative overflow-hidden rounded-2xl aspect-square bg-forest-100 dark:bg-charcoal-700 hover:shadow-glow transition-all duration-300"
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                  <motion.span
                    className="text-5xl mb-3"
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    {category.icon}
                  </motion.span>
                  <h3 className="font-serif font-bold text-lg text-forest-900 dark:text-cream-100 text-center">
                    {category.name}
                  </h3>
                  <p className="text-sm text-forest-600 dark:text-cream-400 mt-1">
                    {category.productCount} plants
                  </p>
                </div>
                <div className="absolute inset-0 bg-forest-900/0 group-hover:bg-forest-900/10 transition-colors duration-300" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}