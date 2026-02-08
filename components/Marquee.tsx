'use client'

import { motion } from 'framer-motion'

export default function Marquee() {
  const marqueeText = 'PORTAFOLIO'
  const items = Array.from({ length: 12 })

  return (
    <div 
      className="relative w-full py-1" 
      style={{ 
        overflow: 'hidden',
        width: '100%',
        position: 'relative'
      }}
    >
      <motion.div
        className="flex"
        style={{ 
          display: 'flex',
          willChange: 'transform'
        }}
        animate={{
          x: ['0%', '-50%'],
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: 'loop',
            duration: 25,
            ease: 'linear',
          },
        }}
      >
        {/* Primera copia */}
        <div 
          className="flex"
          style={{ 
            display: 'flex',
            flexShrink: 0
          }}
        >
          {items.map((_, i) => (
            <span
              key={`first-${i}`}
              className="font-black text-white select-none uppercase tracking-widest font-display"
              style={{ 
                fontSize: '10rem', 
                lineHeight: '1', 
                paddingLeft: '4rem', 
                paddingRight: '4rem',
                whiteSpace: 'nowrap',
                flexShrink: 0,
                letterSpacing: '0.1em'
              }}
            >
              {marqueeText}
            </span>
          ))}
        </div>
        {/* Segunda copia idéntica para loop infinito */}
        <div 
          className="flex"
          style={{ 
            display: 'flex',
            flexShrink: 0
          }}
        >
          {items.map((_, i) => (
            <span
              key={`second-${i}`}
              className="font-black text-white select-none uppercase tracking-widest font-display"
              style={{ 
                fontSize: '10rem', 
                lineHeight: '1', 
                paddingLeft: '4rem', 
                paddingRight: '4rem',
                whiteSpace: 'nowrap',
                flexShrink: 0,
                letterSpacing: '0.1em'
              }}
            >
              {marqueeText}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
