import Link from 'next/link'
import { Instagram, Facebook, Linkedin } from 'lucide-react'
import { socialLinks, navigationLinks } from '@/data'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Instagram,
  Facebook,
  Linkedin,
}

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background-alt">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-sm font-medium text-foreground mb-4 uppercase tracking-[0.3em] font-display">Paul Conlago Arquitecto</h3>
            <p className="text-sm text-foreground-secondary leading-relaxed font-light">
              Arquitectura moderna y minimalista para espacios que inspiran.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-medium text-foreground mb-4 uppercase tracking-widest font-display">Navegación</h4>
            <ul className="space-y-2">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground-secondary hover:text-foreground transition-colors font-light"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-sm font-medium text-foreground mb-4 uppercase tracking-widest font-display">Síguenos</h4>
            <div className="flex gap-4">
              {socialLinks.map((social) => {
                const Icon = iconMap[social.icon]
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground-secondary hover:text-foreground transition-colors"
                    aria-label={social.name}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-foreground-secondary">
          <p className="font-light">&copy; {new Date().getFullYear()} Paul Conlago Arquitecto. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
