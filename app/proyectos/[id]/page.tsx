'use client'

import { notFound, useParams } from 'next/navigation'
import Image from 'next/image'
import { projects } from '@/data'
import Button from '@/components/Button'
import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'

export default function ProjectPage() {
  const params = useParams()
  const id = params?.id as string
  const project = projects.find((p) => p.id === id)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  if (!project) {
    notFound()
  }

  return (
    <div className="min-h-screen">
      <section ref={ref} className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <Button href="/proyectos" variant="secondary" className="mb-8">
              ← Volver a Proyectos
            </Button>
          </motion.div>

          <div className="space-y-8">
            {project.category && (
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-sm text-foreground-secondary uppercase tracking-wide block"
              >
                {project.category}
              </motion.span>
            )}
            
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground uppercase tracking-widest font-display"
            >
              {project.title}
            </motion.h1>

            <div className="space-y-6">
              {(project.images && project.images.length > 0
                ? project.images
                : [project.image]
              ).map((img, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.6, delay: 0.3 + idx * 0.1 }}
                  className="relative w-full aspect-[16/10] overflow-hidden border border-border bg-background-alt"
                >
                  <Image
                    src={img}
                    alt={`${project.title} - Imagen ${idx + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 1200px"
                    priority={idx === 0}
                  />
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="prose prose-invert max-w-none"
            >
              <p className="text-lg text-foreground-secondary leading-relaxed font-light">
                {project.description}
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
