/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#05070D',
        surface: {
          DEFAULT: '#0A1020',
          card: '#101827',
          hover: '#162032',
          border: 'rgba(255, 255, 255, 0.08)',
        },
        brand: {
          blue: '#2563EB',
          cyan: '#38BDF8',
          purple: '#7C3AED',
          magenta: '#D946EF',
          red: '#EF4444',
          gold: '#F59E0B',
        },
      },
      fontFamily: {
        sans: ['Space Grotesk', 'Sora', 'Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #2563EB 0%, #7C3AED 50%, #D946EF 100%)',
        'brand-gradient-hover': 'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 50%, #E056FD 100%)',
        'gold-gradient': 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
        'radial-glow': 'radial-gradient(circle at center, rgba(37, 99, 235, 0.15) 0%, rgba(124, 58, 237, 0.05) 50%, transparent 100%)',
        'cyber-grid': 'linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow-spin': 'spin 12s linear infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
