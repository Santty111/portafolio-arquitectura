'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Instagram, Facebook, Linkedin } from 'lucide-react'
import { navigationLinks, socialLinks } from '@/data'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Instagram,
  Facebook,
  Linkedin,
}

export default function Header() {
  const pathname = usePathname()
  const isHomePage = pathname === '/'

  return (
    <header className={`sticky top-0 z-50 w-full border-b transition-all ${
      isHomePage 
        ? 'bg-transparent border-white/20 backdrop-blur-sm' 
        : 'bg-background/80 backdrop-blur-md border-border'
    }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className={`text-sm font-medium uppercase tracking-[0.3em] transition-colors font-display ${
            isHomePage 
              ? 'text-white hover:text-white/80' 
              : 'text-foreground hover:text-foreground-secondary'
          }`}>
            Paul Conlago Arquitecto
          </Link>

          {/* Navigation - Hidden on mobile, visible on desktop */}
          <nav className="hidden md:flex items-center gap-8">
            {navigationLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors ${
                    isActive
                      ? isHomePage 
                        ? 'text-white border-b-2 border-white pb-1'
                        : 'text-foreground border-b-2 border-foreground pb-1'
                      : isHomePage
                        ? 'text-white/80 hover:text-white'
                        : 'text-foreground-secondary hover:text-foreground'
                  }`}
                >
                  {link.name}
                </Link>
              )
            })}
          </nav>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => {
              const Icon = iconMap[social.icon]
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`transition-colors ${
                    isHomePage
                      ? 'text-white/80 hover:text-white'
                      : 'text-foreground-secondary hover:text-foreground'
                  }`}
                  aria-label={social.name}
                >
                  <Icon className="h-5 w-5" />
                </a>
              )
            })}
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <nav className={`md:hidden border-t ${
        isHomePage 
          ? 'border-white/20 bg-transparent backdrop-blur-sm' 
          : 'border-border bg-background'
      }`}>
        <div className="container mx-auto px-4 py-3">
          <div className="flex flex-wrap gap-4">
            {navigationLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-xs font-medium transition-colors ${
                    isActive
                      ? isHomePage ? 'text-white' : 'text-foreground'
                      : isHomePage
                        ? 'text-white/80 hover:text-white'
                        : 'text-foreground-secondary hover:text-foreground'
                  }`}
                >
                  {link.name}
                </Link>
              )
            })}
          </div>
        </div>
      </nav>
    </header>
  )
}
