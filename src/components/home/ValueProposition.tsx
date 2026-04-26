'use client';

import { motion } from 'framer-motion';
import {
  TruckIcon,
  ShieldCheckIcon,
  SparklesIcon,
  BookOpenIcon,
} from '@heroicons/react/24/outline';

const propositions = [
  {
    icon: SparklesIcon,
    title: 'Handpicked Quality',
    description: 'Each plant is personally selected by our experts for health and beauty',
  },
  {
    icon: BookOpenIcon,
    title: 'Expert Care Tips',
    description: 'Free care guide and 24/7 support for every plant you purchase',
  },
  {
    icon: TruckIcon,
    title: 'Safe Delivery',
    description: 'Specially designed packaging ensures your plant arrives in perfect condition',
  },
  {
    icon: ShieldCheckIcon,
    title: '7-Day Health Guarantee',
    description: 'Not thriving? We\'ll replace it or refund your money, no questions asked',
  },
];

export default function ValueProposition() {
  return (
    <section className="py-20 bg-cream-50 dark:bg-charcoal-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="bracket-title text-forest-900 dark:text-cream-100">
            Why Green Aura
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {propositions.map((prop, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center p-6 rounded-2xl hover:bg-white dark:hover:bg-charcoal-800 transition-colors duration-300"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-sage-100 dark:bg-sage-900 mb-4">
                <prop.icon className="h-8 w-8 text-sage-600 dark:text-sage-400" />
              </div>
              <h3 className="text-xl font-serif font-bold text-forest-900 dark:text-cream-100 mb-2">
                {prop.title}
              </h3>
              <p className="text-forest-600 dark:text-cream-400">
                {prop.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}