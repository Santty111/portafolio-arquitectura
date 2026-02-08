import Link from 'next/link'
import Button from '@/components/Button'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-6">
        <h1 className="text-6xl md:text-8xl font-bold text-foreground uppercase tracking-widest font-display">404</h1>
        <h2 className="text-2xl md:text-3xl font-medium text-foreground uppercase tracking-widest font-display">
          Página no encontrada
        </h2>
        <p className="text-foreground-secondary max-w-md mx-auto leading-relaxed font-light">
          La página que buscas no existe o ha sido movida.
        </p>
        <div className="pt-4">
          <Button href="/" variant="primary">
            Volver al Inicio
          </Button>
        </div>
      </div>
    </div>
  )
}
