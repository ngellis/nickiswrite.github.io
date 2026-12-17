'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { FaInstagram, FaEnvelope, FaPen, FaFilm, FaTv } from 'react-icons/fa'
import AnimatedSection from '@/components/AnimatedSection'

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{ backgroundColor: '#3D4A3D' }}>
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '50px 50px'
          }} />
        </div>

        {/* Content */}
        <div className="container-custom relative z-10">
          <div className="max-w-7xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <motion.h1
                className="text-6xl md:text-8xl lg:text-9xl font-bold mb-6 leading-tight tracking-wider uppercase"
                style={{
                  fontFamily: 'var(--font-bebas)',
                  color: '#3D4A3D',
                  textShadow: `
                    -1px -1px 0 white,
                    1px -1px 0 white,
                    -1px 1px 0 white,
                    1px 1px 0 white
                  `
                }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
              >
                Nicholas Ellis
              </motion.h1>

              <motion.div
                className="flex items-center justify-center space-x-3 mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
              >
                <div className="h-px w-12 bg-white/50" />
                <p className="text-2xl md:text-3xl text-white/90 font-light tracking-wide">
                  Screenwriter
                </p>
                <div className="h-px w-12 bg-white/50" />
              </motion.div>

              <motion.div
                className="flex flex-col sm:flex-row items-center justify-center gap-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.8 }}
              >
                <Link
                  href="/contact"
                  className="bg-white text-gray-900 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl px-10 py-4 text-lg"
                >
                  Get In Touch
                </Link>
                <Link
                  href="/about"
                  className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-gray-900 font-semibold py-3 px-8 rounded-lg transition-all duration-300 px-10 py-4 text-lg"
                >
                  Learn More
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Bio Section — gives Google keyword-rich text on the homepage */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-lg text-gray-700 leading-relaxed">
              Nick Ellis is a Princeton University-educated, Los Angeles-based screenwriter with over a decade of experience developing feature films and television projects. He has worked with Vertigo Entertainment, Netflix, Entertainment 360, A+E Studios, Fortitude, and other leading production companies, and currently has three features in active development — including <em>Adidas vs. Puma</em>, a biopic developed with Fortitude International from a story by Rupert Fowler and Oscar nominee Alessandro Camon (THE MESSENGER), with Mark Wahlberg attached to star.
            </p>
            <Link
              href="/about"
              className="inline-block mt-6 text-sm font-semibold uppercase tracking-widest text-gray-500 hover:text-gray-900 transition-colors duration-300"
            >
              Read Full Bio →
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
