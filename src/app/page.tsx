'use client';

import { motion } from 'framer-motion';
import HeroBanner from '@/components/home/HeroBanner';
import ValueProposition from '@/components/home/ValueProposition';
import FeaturedCategories from '@/components/home/FeaturedCategories';
import TopSelling from '@/components/home/TopSelling';
import Testimonials from '@/components/home/Testimonials';
import PlantCareQuiz from '@/components/home/PlantCareQuiz';
import Link from 'next/link';
import { ArrowRightIcon } from '@heroicons/react/24/outline';

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

export default function HomePage() {
  return (
    <div className="pt-[88px]">
      <HeroBanner />
      
      <ValueProposition />
      
      <FeaturedCategories />
      
      <TopSelling />
      
      {/* Promotional Banner */}
      <section className="py-16 bg-forest-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card p-12 text-center"
          >
            <div className="text-6xl mb-4">🌱</div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-cream-100 mb-4">
              New Plant Parent?
            </h2>
            <p className="text-cream-300 text-lg mb-8 max-w-2xl mx-auto">
              Get 20% off your first purchase and a free care guide eBook. Join our community of plant lovers in Bangladesh.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/products" className="btn-primary flex items-center justify-center gap-2">
                Shop Now <ArrowRightIcon className="h-5 w-5" />
              </Link>
              <Link href="/quiz" className="btn-outline dark:border-cream-200 dark:text-cream-200">
                Take Plant Quiz
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
      
      <PlantCareQuiz />
      
      <Testimonials />
      
      {/* Instagram Feed */}
      <section className="py-16 bg-cream-100 dark:bg-charcoal-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            {...fadeInUp}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="bracket-title text-forest-900 dark:text-cream-100">Follow Us on Instagram</h2>
            <p className="section-subtitle">@greenaura.bd</p>
          </motion.div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="aspect-square bg-forest-200 dark:bg-charcoal-700 rounded-xl overflow-hidden"
              >
                <div className="w-full h-full flex items-center justify-center text-4xl">
                  🌿
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Newsletter */}
      <section className="py-20 bg-cream-50 dark:bg-charcoal-900">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-5xl mb-4">📧</div>
            <h2 className="section-title mb-4">Stay in the Loop</h2>
            <p className="section-subtitle mb-8">
              Get plant care tips, new arrivals, and exclusive offers delivered to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 justify-center">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 max-w-md px-6 py-3 rounded-xl border-2 border-forest-200 dark:border-charcoal-700 bg-white dark:bg-charcoal-800 focus:outline-none focus:border-sage-500 transition-colors"
              />
              <button type="submit" className="btn-primary">
                Subscribe
              </button>
            </form>
            <p className="text-sm text-forest-600 dark:text-cream-400 mt-4">
              Get 10% off your first order when you sign up!
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}