import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'bg-page': '#FFFBF5',
        'bg-surface': '#FFFFFF',
        'bg-surface-hover': '#FEF7ED',
        'text-primary': '#2D2A26',
        'text-secondary': '#6B6560',
        'text-tertiary': '#99948F',
        'accent-primary': '#E8590C',
        'accent-secondary': '#F59E0B',
        'accent-success': '#10B981',
        'accent-error': '#EF4444',
        'accent-info': '#3B82F6',
        'border-default': '#E5DFD5',
        'border-subtle': '#F0EBE3',
      },
      fontFamily: {
        display: ['Fredoka', 'system-ui', 'sans-serif'],
        body: ['Source Serif 4', 'Georgia', 'serif'],
        mono: ['Space Mono', 'monospace'],
      },
      borderRadius: {
        sm: '6px',
        md: '12px',
        lg: '16px',
        full: '9999px',
      },
      keyframes: {
        'score-count': {
          '0%': { transform: 'scale(1.4)', opacity: '0.4' },
          '50%': { transform: 'scale(0.95)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(12px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'score': 'score-count 0.6s ease-out forwards',
        'slide-up': 'slide-up 0.4s ease-out forwards',
        'fade-in': 'fade-in 0.4s ease-out forwards',
      },
    },
  },
  plugins: [],
};

export default config;