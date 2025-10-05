/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(0, 0%, 100%)',
        text: 'hsl(210, 24%, 16%)',
        accent: 'hsl(142, 76%, 36%)',
        danger: 'hsl(0, 84%, 60%)',
        primary: 'hsl(210, 100%, 50%)',
        surface: 'hsl(210, 20%, 98%)',
        warning: 'hsl(38, 92%, 50%)',
        textMuted: 'hsl(210, 10%, 50%)',
      },
      borderRadius: {
        'lg': '20px',
        'md': '12px',
        'sm': '8px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(210, 20%, 20%, 0.08)',
        'overlay': '0 8px 32px hsla(210, 20%, 20%, 0.16)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '40px',
      },
      animation: {
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scan': 'scan 2s ease-in-out infinite',
      },
      keyframes: {
        scan: {
          '0%, 100%': { transform: 'translateY(-100%)', opacity: '0' },
          '50%': { transform: 'translateY(0)', opacity: '1' },
        }
      }
    },
  },
  plugins: [],
}