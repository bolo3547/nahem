import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f4ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#1e3a5f',
          800: '#162d4d',
          900: '#0f2240',
          950: '#0a1628',
        },
        accent: {
          gold: '#d4a017',
          'gold-light': '#f0c040',
          'gold-dark': '#b8860b',
          green: '#059669',
          'green-light': '#10b981',
        },
        neutral: {
          warm: '#faf9f7',
          soft: '#f8f9fa',
          cream: '#fffdf7',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-pattern': 'linear-gradient(135deg, #0a1628 0%, #0f2240 50%, #162d4d 100%)',
        'hero-overlay': 'linear-gradient(180deg, rgba(10, 22, 40, 0.9) 0%, rgba(10, 22, 40, 0.7) 50%, rgba(10, 22, 40, 0.9) 100%)',
        'card-gradient': 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
        'gold-gradient': 'linear-gradient(135deg, #d4a017 0%, #f0c040 100%)',
      },
      boxShadow: {
        'premium': '0 25px 80px -12px rgba(0, 0, 0, 0.15)',
        'premium-hover': '0 35px 100px -15px rgba(0, 0, 0, 0.2)',
        'card': '0 10px 40px -10px rgba(0, 0, 0, 0.1)',
        'card-hover': '0 20px 60px -15px rgba(0, 0, 0, 0.15)',
        'glow': '0 0 40px rgba(212, 160, 23, 0.3)',
        'glow-lg': '0 0 60px rgba(212, 160, 23, 0.4)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'slide-down': 'slideDown 0.6s ease-out forwards',
        'scale-in': 'scaleIn 0.5s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
    },
  },
  plugins: [],
}

export default config
