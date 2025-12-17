/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Levski club colors - blue and white with gold accents
        levski: {
          50: '#e6f1ff',
          100: '#b3d4ff',
          200: '#80b8ff',
          300: '#4d9bff',
          400: '#1a7fff',
          500: '#0066e6',
          600: '#0052b3',
          700: '#003d80',
          800: '#00294d',
          900: '#00141a',
        },
        gold: {
          50: '#fff9e6',
          100: '#ffebb3',
          200: '#ffdd80',
          300: '#ffcf4d',
          400: '#ffc11a',
          500: '#e6a800',
          600: '#b38200',
          700: '#805d00',
          800: '#4d3800',
          900: '#1a1300',
        },
        cream: {
          50: '#fefdfb',
          100: '#fcf8f0',
          200: '#f9f0e1',
          300: '#f5e6cc',
          400: '#f0d9b3',
          500: '#e8c896',
        }
      },
      fontFamily: {
        'display': ['Playfair Display', 'Georgia', 'serif'],
        'sans': ['DM Sans', 'system-ui', 'sans-serif'],
        'mono': ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-pattern': 'linear-gradient(135deg, #0052b3 0%, #003d80 50%, #00294d 100%)',
        'gold-shimmer': 'linear-gradient(90deg, #ffc11a 0%, #e6a800 50%, #ffc11a 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'slide-in-right': 'slideInRight 0.6s ease-out forwards',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      boxShadow: {
        'gold': '0 4px 14px 0 rgba(230, 168, 0, 0.3)',
        'levski': '0 4px 14px 0 rgba(0, 102, 230, 0.3)',
        'card': '0 10px 40px -10px rgba(0, 0, 0, 0.15)',
        'card-hover': '0 20px 60px -15px rgba(0, 0, 0, 0.25)',
      },
    },
  },
  plugins: [],
}
