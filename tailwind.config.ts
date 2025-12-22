import type { Config } from 'tailwindcss'

export default {
  theme: {
    extend: {
      colors: {
        primary: '#ffffff',
        secondary: '#a1a1aa',
        accent: '#e4e4e7',
        background: '#000000',
        surface: '#0a0a0a',
        neon: '#d4ff00',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
} satisfies Config
