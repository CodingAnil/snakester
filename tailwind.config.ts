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
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        'snackster-red': {
          500: '#FF3131',
          600: '#e60000',
        },
        'snackster-yellow': {
          400: '#FFC107',
          500: '#FFC107',
          600: '#e6ac00',
        },
        'snackster-orange': {
          500: '#ff5722',
        },
      },
      animation: {
        'floating': 'floating 3s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        floating: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-glow': {
          'from': { boxShadow: '0 0 20px rgba(255, 193, 7, 0.5)' },
          'to': { boxShadow: '0 0 30px rgba(255, 193, 7, 0.8)' },
        },
      },
    },
  },
  plugins: [],
}
export default config 