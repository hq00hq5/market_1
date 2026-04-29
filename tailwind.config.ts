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
        // Nippur Luxury Palette
        royal: {
          black: '#0A0A0F',
          dark: '#0E0E1A',
          DEFAULT: '#12121F',
        },
        gold: {
          antique: '#C9A84C',
          light: '#F0D080',
          dim: '#A8872E',
          glow: '#FFE566',
          subtle: 'rgba(201,168,76,0.15)',
          border: 'rgba(201,168,76,0.3)',
        },
        clay: {
          light: '#E8DCC8',
          DEFAULT: '#D4C4A8',
          dark: '#B8A888',
        },
        surface: {
          DEFAULT: '#1A1A24',
          raised: '#22222F',
          overlay: '#2A2A3A',
        },
        nippur: {
          bg: '#0A0A0F',
          card: '#141420',
          border: 'rgba(201,168,76,0.2)',
        }
      },
      fontFamily: {
        arabic: ['Cairo', 'Amiri', 'sans-serif'],
        display: ['Amiri', 'serif'],
        body: ['Cairo', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #C9A84C 0%, #F0D080 50%, #C9A84C 100%)',
        'dark-gradient': 'linear-gradient(180deg, #0A0A0F 0%, #12121F 100%)',
        'card-gradient': 'linear-gradient(145deg, #1A1A24 0%, #0E0E1A 100%)',
        'glow-gold': 'radial-gradient(circle, rgba(201,168,76,0.3) 0%, transparent 70%)',
      },
      boxShadow: {
        'gold': '0 0 20px rgba(201,168,76,0.3), 0 4px 15px rgba(0,0,0,0.5)',
        'gold-sm': '0 0 10px rgba(201,168,76,0.2)',
        'card': '0 8px 32px rgba(0,0,0,0.4)',
        'float': '0 8px 32px rgba(0,0,0,0.6), 0 0 0 1px rgba(201,168,76,0.2)',
        'glass': '0 8px 32px 0 rgba(0,0,0,0.37)',
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'shimmer': 'shimmer 2s infinite',
        'float': 'float 3s ease-in-out infinite',
        'pulse-gold': 'pulseGold 2s ease-in-out infinite',
        'shake': 'shake 0.5s ease-in-out',
        'slide-in-right': 'slideInRight 0.3s ease-out',
        'fade-up': 'fadeUp 0.5s ease-out',
        'glow': 'glow 2s ease-in-out infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 10px rgba(201,168,76,0.3)' },
          '50%': { boxShadow: '0 0 25px rgba(201,168,76,0.7)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%': { transform: 'translateX(-4px) rotate(-2deg)' },
          '40%': { transform: 'translateX(4px) rotate(2deg)' },
          '60%': { transform: 'translateX(-3px)' },
          '80%': { transform: 'translateX(3px)' },
        },
        slideInRight: {
          from: { opacity: '0', transform: 'translateX(30px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        glow: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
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
