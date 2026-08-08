/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bone: '#F3F0E8',
        ink: {
          DEFAULT: '#11110F',
          soft: '#1A1A18',
          card: '#181816',
        },
        stone: {
          DEFAULT: '#E5E1D8',
          light: '#ECE8DF',
          border: '#D2CEC4',
        },
        'signal-orange': {
          DEFAULT: '#FF4D00',
          hover: '#E04400',
        },
        cobalt: '#1746D1',
        graphite: '#595751',
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        sans: ['IBM Plex Sans', 'system-ui', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      },
      borderRadius: {
        none: '0px',
        sm: '2px',
        DEFAULT: '4px',
        md: '6px',
        lg: '8px',
      },
      boxShadow: {
        physical: '3px 3px 0px 0px #11110F',
        'physical-orange': '3px 3px 0px 0px #FF4D00',
        'physical-sm': '2px 2px 0px 0px #11110F',
      },
      backgroundImage: {
        'print-grid': 'linear-gradient(to right, #D2CEC4 1px, transparent 1px), linear-gradient(to bottom, #D2CEC4 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};
