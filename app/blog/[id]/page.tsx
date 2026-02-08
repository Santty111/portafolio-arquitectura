'use client'

import { notFound, useParams } from 'next/navigation'
import { blogPosts } from '@/data'
import Button from '@/components/Button'
import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'

export default function BlogPostPage() {
  const params = useParams()
  const id = params?.id as string
  const post = blogPosts.find((p) => p.id === id)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  if (!post) {
    notFound()
  }

  return (
    <div className="min-h-screen">
      <section ref={ref} className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <Button href="/blog" variant="secondary" className="mb-8">
              ← Volver al Blog
            </Button>
          </motion.div>

          <article className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <time className="text-sm text-foreground-secondary font-light">
                {new Date(post.date).toLocaleDateString('es-ES', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-4 uppercase tracking-widest font-display">
                {post.title}
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="prose prose-invert max-w-none"
            >
              <p className="text-lg text-foreground-secondary leading-relaxed font-light">
                {post.excerpt}
              </p>
              <p className="text-base text-foreground-secondary leading-relaxed font-light mt-6">
                Este es un ejemplo de contenido del blog. Aquí puedes agregar el contenido completo
                de tu artículo. El diseño está optimizado para una lectura cómoda con tipografía
                clara y espaciado adecuado.
              </p>
            </motion.div>
          </article>
        </div>
      </section>
    </div>
  )
}
