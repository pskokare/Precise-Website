import type { Config } from 'tailwindcss'

export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        modern: {
          blue: '#003366',
          lightBlue: '#0066CC',
          silver: '#E5E7EB',
          dark: '#FFFFFF',
          accent: '#0080FF',
          steel: '#4A5568',
          platinum: '#F7FAFC',
          copper: '#B87333',
        },
      },
      boxShadow: {
        soft: '0 5px 20px rgba(0,0,0,0.05)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        }
      },
      animation: {
        float: 'float 3s ease-in-out infinite',
        fadeIn: 'fadeIn 0.3s ease-out',
        pulse: 'pulse 2s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite'
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
} satisfies Config
