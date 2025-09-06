import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        'inner-sm': 'inset 0 1px 2px 0 rgba(0,0,0,0.05)',
      }
    },
  },
  plugins: [],
} satisfies Config