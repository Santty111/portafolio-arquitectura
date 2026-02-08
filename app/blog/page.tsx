'use client'

import { blogPosts } from '@/data'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'

export default function BlogPage() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <div className="min-h-screen">
      <section ref={ref} className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 uppercase tracking-widest font-display">
              Blog
            </h1>
            <p className="text-lg text-foreground-secondary leading-relaxed font-light">
              Reflexiones sobre arquitectura, diseño y sostenibilidad.
            </p>
          </motion.div>

          <div className="space-y-8">
            {blogPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
                className="border-b border-border pb-8 last:border-b-0"
              >
                <Link href={`/blog/${post.id}`}>
                  <h2 className="text-2xl font-medium text-foreground mb-3 hover:text-foreground-secondary transition-colors uppercase tracking-widest font-display">
                    {post.title}
                  </h2>
                </Link>
                <p className="text-foreground-secondary mb-4 leading-relaxed font-light">
                  {post.excerpt}
                </p>
                <time className="text-sm text-foreground-secondary font-light">
                  {new Date(post.date).toLocaleDateString('es-ES', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </time>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
