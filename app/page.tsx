'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { heroSection, aboutMe, featuredProject, projects } from '@/data'
import Button from '@/components/Button'
import Marquee from '@/components/Marquee'

export default function Home() {
  return (
    <div className="min-h-screen relative">
      {/* Hero Section con Overlay */}
      <section className="relative min-h-screen w-full overflow-hidden">
        {/* Imagen de Fondo (z-0) */}
        <div className="absolute inset-0 z-0">
          <Image
            src={heroSection.backgroundImage}
            alt="Arquitectura Hero Background"
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
        </div>

        {/* Overlay Oscuro (z-10) */}
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/60 via-black/60 to-black/70" />

        {/* Contenido Principal - Todo alineado con el mismo contenedor */}
        <div className="relative z-20 w-full px-4 sm:px-6 lg:px-8 pt-20 pb-20">
          <div className="w-full max-w-7xl mx-auto flex flex-col space-y-4 md:space-y-6">
            {/* Marquee Texto Dinámico - Centrado y Alargado */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="w-full"
              style={{ overflow: 'hidden' }}
            >
              <div 
                className="w-full" 
                style={{ 
                  overflow: 'hidden',
                  position: 'relative',
                  width: '100%',
                  maxWidth: '100%',
                  isolation: 'isolate'
                }}
              >
                <Marquee />
              </div>
            </motion.div>

            {/* Grid 2 Columnas: Imagen Izquierda + Descripción Derecha - Alineado con Marquee */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
              {/* Columna Izquierda - Imagen Vertical (1024x1536) */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative w-full aspect-[2/3] overflow-hidden border border-white/20 bg-black/20 flex items-center justify-center"
              >
                <Image
                  src={heroSection.portraitImage}
                  alt="Paul Conlago Arquitecto"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </motion.div>

              {/* Columna Derecha - Descripción */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="flex items-center justify-center"
              >
                <div className="w-full max-w-xl">
                  <div className="bg-black/30 backdrop-blur-sm rounded-sm p-8 md:p-10 border border-white/10">
                    <p className="text-base md:text-lg lg:text-xl text-white leading-relaxed font-light">
                      {heroSection.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Sección Sobre Mí */}
      <SectionAboutMe />

      {/* 4. Sección Mi Proyecto */}
      <SectionFeaturedProject />
    </div>
  )
}

function SectionAboutMe() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      ref={ref}
      className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 bg-background"
    >
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center space-y-12"
        >
          {/* Título */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground text-center uppercase tracking-widest font-display">
            {aboutMe.title}
          </h2>

          {/* Imagen Personal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative w-full max-w-md aspect-[4/5] overflow-hidden border border-border bg-background-alt"
          >
            <Image
              src={aboutMe.image}
              alt="Arquitecto"
              fill
              className="object-cover transition-transform duration-500 hover:scale-105"
              sizes="(max-width: 768px) 100vw, 500px"
            />
          </motion.div>

          {/* Descripción */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="w-full"
          >
            <p className="text-base md:text-lg text-foreground-secondary leading-relaxed text-center max-w-2xl mx-auto font-light">
              {aboutMe.description}
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function SectionFeaturedProject() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  
  // Obtener los primeros 2 proyectos
  const featuredProjects = projects.slice(0, 2)

  return (
    <section
      ref={ref}
      className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 border-t border-border bg-background"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6 }}
          className="space-y-12"
        >
          {/* Título */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground text-center uppercase tracking-widest font-display">
            Mis Proyectos
          </h2>

          {/* Grid de 2 Proyectos */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.2 }}
                className="space-y-6"
              >
                {/* Imagen del Proyecto */}
                <div className="relative w-full aspect-[16/10] overflow-hidden border border-border bg-background-alt">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>

                {/* Información del Proyecto */}
                <div className="space-y-4">
                  {project.category && (
                    <span className="text-sm text-foreground-secondary uppercase tracking-wide">
                      {project.category}
                    </span>
                  )}
                  <h3 className="text-2xl md:text-3xl font-medium text-foreground uppercase tracking-widest font-display">
                    {project.title}
                  </h3>
                  <p className="text-base md:text-lg text-foreground-secondary leading-relaxed font-light">
                    {project.description}
                  </p>

                  {/* Botón Ver Proyecto */}
                  <div className="pt-2">
                    <Button href={`/proyectos/${project.id}`} variant="primary">
                      Ver Proyecto
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
