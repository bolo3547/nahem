import { ReactNode } from 'react'
import { LucideIcon } from 'lucide-react'

interface SectionProps {
  children: ReactNode
  className?: string
  id?: string
  background?: 'white' | 'light' | 'primary' | 'gradient'
}

export function Section({
  children,
  className = '',
  id,
  background = 'white',
}: SectionProps) {
  const bgClasses = {
    white: 'bg-white',
    light: 'bg-neutral-soft',
    primary: 'bg-primary-950 text-white',
    gradient: 'bg-hero-pattern text-white',
  }

  return (
    <section
      id={id}
      className={`section-padding ${bgClasses[background]} ${className}`}
    >
      <div className="container-custom">{children}</div>
    </section>
  )
}

interface SectionHeaderProps {
  title: string
  subtitle?: string
  centered?: boolean
  light?: boolean
  badge?: string
}

export function SectionHeader({
  title,
  subtitle,
  centered = false,
  light = false,
  badge,
}: SectionHeaderProps) {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      {badge && (
        <span
          className={`inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-4 ${
            light
              ? 'bg-white/10 text-white'
              : 'bg-accent-gold/10 text-accent-gold'
          }`}
        >
          {badge}
        </span>
      )}
      <h2
        className={`section-title ${light ? 'text-white' : ''} ${
          centered ? 'mx-auto' : ''
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`section-subtitle mt-4 ${
            light ? 'text-gray-300' : 'text-gray-600'
          } ${centered ? 'mx-auto' : ''}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
}

export function Card({ children, className = '', hover = true }: CardProps) {
  return (
    <div
      className={`card ${hover ? 'hover:shadow-xl' : ''} ${className}`}
    >
      {children}
    </div>
  )
}

interface FeatureCardProps {
  icon: LucideIcon
  title: string
  description: string
  accent?: boolean
}

export function FeatureCard({
  icon: Icon,
  title,
  description,
  accent = false,
}: FeatureCardProps) {
  return (
    <div className="card p-6 md:p-8">
      <div
        className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${
          accent ? 'bg-accent-gold/10' : 'bg-primary-100'
        }`}
      >
        <Icon
          size={28}
          className={accent ? 'text-accent-gold' : 'text-primary-950'}
        />
      </div>
      <h3 className="text-xl font-bold text-primary-950 mb-3">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  )
}

interface StatCardProps {
  value: string
  label: string
  icon?: LucideIcon
}

export function StatCard({ value, label, icon: Icon }: StatCardProps) {
  return (
    <div className="text-center p-6">
      {Icon && (
        <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-accent-gold/20 flex items-center justify-center">
          <Icon size={24} className="text-accent-gold" />
        </div>
      )}
      <div className="text-4xl md:text-5xl font-bold text-white mb-2">
        {value}
      </div>
      <div className="text-gray-300 font-medium">{label}</div>
    </div>
  )
}

interface ValueCardProps {
  icon: LucideIcon
  title: string
  description: string
  index: number
}

export function ValueCard({
  icon: Icon,
  title,
  description,
  index,
}: ValueCardProps) {
  return (
    <div className="relative group">
      <div className="card p-6 h-full border-2 border-transparent hover:border-accent-gold/30 transition-colors">
        <div className="absolute -top-3 -left-3 w-8 h-8 bg-accent-gold text-white rounded-full flex items-center justify-center font-bold text-sm">
          {index}
        </div>
        <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center mb-4 group-hover:bg-accent-gold/10 transition-colors">
          <Icon
            size={24}
            className="text-primary-950 group-hover:text-accent-gold transition-colors"
          />
        </div>
        <h4 className="text-lg font-bold text-primary-950 mb-2">{title}</h4>
        <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  )
}
