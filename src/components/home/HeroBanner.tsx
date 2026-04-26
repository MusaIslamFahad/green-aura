'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

const slides = [
  {
    title: 'Bring Nature Indoors',
    subtitle: 'Premium indoor plants for your home & office',
    cta: 'Shop Collection',
    link: '/products',
    bgClass: 'bg-gradient-to-br from-forest-900 via-forest-800 to-sage-700',
    emoji: '🌿',
  },
  {
    title: 'Air Purifying Plants',
    subtitle: 'NASA-approved plants that clean your air naturally',
    cta: 'Explore Now',
    link: '/products?category=air-purifying',
    bgClass: 'bg-gradient-to-br from-charcoal-900 via-forest-900 to-charcoal-800',
    emoji: '💨',
  },
  {
    title: 'New Season Arrivals',
    subtitle: 'Fresh plants for a fresh start',
    cta: 'View New Arrivals',
    link: '/products?sort=newest',
    bgClass: 'bg-gradient-to-br from-sage-800 via-forest-900 to-sage-900',
    emoji: '✨',
  },
];

export default function HeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[80vh] md:h-[90vh] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className={`absolute inset-0 ${slides[currentSlide].bgClass}`}
        >
          {/* Decorative plants */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-10 text-9xl transform -rotate-12">🌱</div>
            <div className="absolute bottom-20 right-10 text-8xl transform rotate-12">🪴</div>
            <div className="absolute top-1/2 left-1/4 text-7xl">🌿</div>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="glass-card p-8 md:p-12"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.5 }}
                >
                  <span className="text-5xl block mb-4">{slides[currentSlide].emoji}</span>
                  <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-4">
                    {slides[currentSlide].title}
                  </h1>
                  <p className="text-lg md:text-xl text-cream-200 mb-8">
                    {slides[currentSlide].subtitle}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link
                      href={slides[currentSlide].link}
                      className="bg-sage-500 hover:bg-sage-600 text-white px-8 py-4 rounded-xl font-medium text-center transition-all duration-300 transform hover:scale-105"
                    >
                      {slides[currentSlide].cta}
                    </Link>
                    <Link
                      href="/quiz"
                      className="border-2 border-white/50 hover:border-white text-white px-8 py-4 rounded-xl font-medium text-center transition-all duration-300"
                    >
                      Find My Plant
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'w-8 bg-sage-500'
                : 'w-2 bg-white/50 hover:bg-white/75'
            }`}
          />
        ))}
      </div>
    </div>
  );
}