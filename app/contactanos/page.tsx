'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'

export default function ContactanosPage() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <div className="min-h-screen">
      <section ref={ref} className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 uppercase tracking-widest font-display">
              Contáctanos
            </h1>
            <p className="text-lg text-foreground-secondary leading-relaxed font-light">
              Estamos aquí para ayudarte a materializar tu visión arquitectónica.
            </p>
          </motion.div>

          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="border border-border p-6 bg-background-alt"
            >
              <h2 className="text-xl font-medium text-foreground mb-4 uppercase tracking-widest font-display">
                Información de Contacto
              </h2>
              <div className="space-y-3 text-foreground-secondary font-light">
                <p>
                  <strong className="text-foreground">Email:</strong> contacto@arquitectura.com
                </p>
                <p>
                  <strong className="text-foreground">Teléfono:</strong> +1 (555) 123-4567
                </p>
                <p>
                  <strong className="text-foreground">Dirección:</strong> Calle Principal 123, Ciudad
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="border border-border p-6 bg-background-alt"
            >
              <h2 className="text-xl font-medium text-foreground mb-4 uppercase tracking-widest font-display">
                Horario de Atención
              </h2>
              <div className="space-y-2 text-foreground-secondary font-light">
                <p>Lunes - Viernes: 9:00 AM - 6:00 PM</p>
                <p>Sábados: 10:00 AM - 2:00 PM</p>
                <p>Domingos: Cerrado</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
