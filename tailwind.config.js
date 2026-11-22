/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        studio: {
          bg: '#FFFFFF',
          alabaster: '#F5F6FA',
          slate: '#E9EBF2',
          border: 'rgba(255, 255, 255, 0.85)',
        },
        obsidian: {
          DEFAULT: '#0B0D12',
          muted: '#3A3F4D',
          subtle: '#6B7280',
        },
        royalViolet: {
          light: '#9061F9',
          DEFAULT: '#7C3AED',
          dark: '#6D28D9',
        },
        electricBlue: {
          light: '#38BDF8',
          DEFAULT: '#2563EB',
          sky: '#0EA5E9',
        },
        accentGlass: {
          border: 'rgba(255, 255, 255, 0.9)',
          surface: 'rgba(255, 255, 255, 0.78)',
          highlight: 'rgba(255, 255, 255, 0.65)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        'liquid-sm': '0 8px 24px -6px rgba(11, 13, 18, 0.05), 0 0 1px 1px rgba(255, 255, 255, 0.9) inset',
        'liquid': '0 20px 45px -12px rgba(11, 13, 18, 0.08), 0 0 0 1px rgba(255, 255, 255, 0.9) inset',
        'liquid-lg': '0 30px 60px -15px rgba(11, 13, 18, 0.12), 0 0 0 1px rgba(255, 255, 255, 0.95) inset, 0 1px 2px rgba(255, 255, 255, 1) inset',
        'liquid-hover': '0 35px 70px -15px rgba(37, 99, 235, 0.12), 0 20px 35px -10px rgba(124, 58, 237, 0.1), 0 0 0 1.5px rgba(255, 255, 255, 1) inset',
        'pill': '0 10px 25px -5px rgba(11, 13, 18, 0.15)',
        'glow-violet': '0 0 35px rgba(124, 58, 237, 0.25)',
        'glow-blue': '0 0 35px rgba(37, 99, 235, 0.25)',
      },
      backdropBlur: {
        '24': '24px',
        '30': '30px',
      },
      keyframes: {
        'orb-float': {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -40px) scale(1.08)' },
          '66%': { transform: 'translate(-25px, 20px) scale(0.95)' },
        },
        'orb-float-reverse': {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(-35px, 30px) scale(1.05)' },
          '66%': { transform: 'translate(20px, -25px) scale(0.92)' },
        },
        'pulse-subtle': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.7' },
        },
        'timeline-scan': {
          '0%': { left: '0%' },
          '100%': { left: '100%' },
        }
      },
      animation: {
        'orb-slow': 'orb-float 16s ease-in-out infinite',
        'orb-slow-reverse': 'orb-float-reverse 20s ease-in-out infinite',
        'pulse-subtle': 'pulse-subtle 4s ease-in-out infinite',
        'timeline-scan': 'timeline-scan 8s linear infinite',
      }
    },
  },
  plugins: [],
}