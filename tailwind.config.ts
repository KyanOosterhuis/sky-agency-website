import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        sky: {
          accent: '#E8FF47',       // Electric lime
          accent2: '#B4FF4A',      // Bright green
          blue: '#4A9EFF',         // Sky blue
          purple: '#8B5CF6',       // Electric purple
          dark: '#0A0A0A',         // Near black
          darker: '#050505',       // Deepest dark
          card: '#111111',         // Card background
          border: '#1E1E1E',       // Subtle borders
          muted: '#666666',        // Muted text
          light: '#CCCCCC',        // Light text
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        display: ['var(--font-syne)', 'Syne', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'sky-gradient': 'linear-gradient(135deg, #E8FF47 0%, #4A9EFF 100%)',
        'dark-gradient': 'linear-gradient(180deg, #0A0A0A 0%, #050505 100%)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
