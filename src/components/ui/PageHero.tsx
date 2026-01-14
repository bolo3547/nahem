import { ReactNode } from 'react'
import { LucideIcon } from 'lucide-react'

interface PageHeroProps {
  badge: string
  badgeIcon?: LucideIcon
  title: string
  highlightedText?: string
  titleSuffix?: string
  description: string
  children?: ReactNode
}

export default function PageHero({
  badge,
  badgeIcon: BadgeIcon,
  title,
  highlightedText,
  titleSuffix,
  description,
  children,
}: PageHeroProps) {
  return (
    <section className="relative pt-32 pb-20 lg:pt-44 lg:pb-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-primary-950">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-950 via-primary-900 to-primary-800" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-950/50 to-transparent" />
        {/* Decorative Elements */}
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-accent-gold/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-primary-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl" />
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div className="container-custom relative">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent-gold/20 backdrop-blur-sm rounded-full text-sm font-semibold mb-6">
            {BadgeIcon && <BadgeIcon size={18} className="text-accent-gold" />}
            <span className="text-accent-gold">{badge}</span>
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            {title}{' '}
            {highlightedText && (
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-gold to-amber-400">
                {highlightedText}
              </span>
            )}
            {titleSuffix && <span className="text-white"> {titleSuffix}</span>}
          </h1>

          {/* Description */}
          <p className="text-lg lg:text-xl text-white/80 leading-relaxed max-w-2xl">
            {description}
          </p>

          {/* Optional Children (for CTAs etc.) */}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          preserveAspectRatio="none"
        >
          <path
            d="M0 60L80 55C160 50 320 40 480 35C640 30 800 30 960 32.5C1120 35 1280 40 1360 42.5L1440 45V60H1360C1280 60 1120 60 960 60C800 60 640 60 480 60C320 60 160 60 80 60H0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  )
}
