'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

export type ThemeSettings = {
  primaryColor: string
  accentColor: string
  logo: string | null
  schoolName: string
  darkMode: boolean
}

const defaultTheme: ThemeSettings = {
  primaryColor: '#0a1628',
  accentColor: '#d4af37',
  logo: null,
  schoolName: 'Nahem Academy',
  darkMode: false,
}

type ThemeContextType = {
  theme: ThemeSettings
  updateTheme: (settings: Partial<ThemeSettings>) => void
  resetTheme: () => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeSettings>(defaultTheme)
  const [mounted, setMounted] = useState(false)

  // Load theme from localStorage on mount
  useEffect(() => {
    setMounted(true)
    const savedTheme = localStorage.getItem('nahem_theme')
    if (savedTheme) {
      try {
        const parsed = JSON.parse(savedTheme)
        setTheme({ ...defaultTheme, ...parsed })
      } catch (e) {
        console.error('Failed to parse saved theme')
      }
    }
  }, [])

  // Apply CSS variables when theme changes
  useEffect(() => {
    if (!mounted) return
    
    const root = document.documentElement
    
    // Convert hex to RGB for CSS variables
    const hexToRgb = (hex: string) => {
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
      return result 
        ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
        : '10, 22, 40'
    }

    // Generate color shades
    const generateShades = (hex: string) => {
      const r = parseInt(hex.slice(1, 3), 16)
      const g = parseInt(hex.slice(3, 5), 16)
      const b = parseInt(hex.slice(5, 7), 16)
      
      return {
        50: `rgb(${Math.min(r + 180, 255)}, ${Math.min(g + 180, 255)}, ${Math.min(b + 180, 255)})`,
        100: `rgb(${Math.min(r + 150, 255)}, ${Math.min(g + 150, 255)}, ${Math.min(b + 150, 255)})`,
        200: `rgb(${Math.min(r + 120, 255)}, ${Math.min(g + 120, 255)}, ${Math.min(b + 120, 255)})`,
        300: `rgb(${Math.min(r + 90, 255)}, ${Math.min(g + 90, 255)}, ${Math.min(b + 90, 255)})`,
        400: `rgb(${Math.min(r + 60, 255)}, ${Math.min(g + 60, 255)}, ${Math.min(b + 60, 255)})`,
        500: `rgb(${Math.min(r + 30, 255)}, ${Math.min(g + 30, 255)}, ${Math.min(b + 30, 255)})`,
        600: `rgb(${r}, ${g}, ${b})`,
        700: `rgb(${Math.max(r - 20, 0)}, ${Math.max(g - 20, 0)}, ${Math.max(b - 20, 0)})`,
        800: `rgb(${Math.max(r - 40, 0)}, ${Math.max(g - 40, 0)}, ${Math.max(b - 40, 0)})`,
        900: `rgb(${Math.max(r - 60, 0)}, ${Math.max(g - 60, 0)}, ${Math.max(b - 60, 0)})`,
        950: hex,
      }
    }

    // Set primary color CSS variables
    root.style.setProperty('--color-primary', theme.primaryColor)
    root.style.setProperty('--color-primary-rgb', hexToRgb(theme.primaryColor))
    
    const primaryShades = generateShades(theme.primaryColor)
    Object.entries(primaryShades).forEach(([shade, color]) => {
      root.style.setProperty(`--color-primary-${shade}`, color)
    })

    // Set accent color CSS variables
    root.style.setProperty('--color-accent', theme.accentColor)
    root.style.setProperty('--color-accent-rgb', hexToRgb(theme.accentColor))

    // Dark mode
    if (theme.darkMode) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }

    // Save to localStorage
    localStorage.setItem('nahem_theme', JSON.stringify(theme))
  }, [theme, mounted])

  const updateTheme = (settings: Partial<ThemeSettings>) => {
    setTheme(prev => ({ ...prev, ...settings }))
  }

  const resetTheme = () => {
    setTheme(defaultTheme)
    localStorage.removeItem('nahem_theme')
  }

  if (!mounted) {
    return <>{children}</>
  }

  return (
    <ThemeContext.Provider value={{ theme, updateTheme, resetTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    // Return default values during SSR/prerendering
    return {
      theme: defaultTheme,
      updateTheme: () => {},
      resetTheme: () => {},
    }
  }
  return context
}
