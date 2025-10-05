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
        'pulse-border': 'pulse-border 2s infinite',
        'scan': 'scan 3s ease-in-out infinite',
      },
      keyframes: {
        'pulse-border': {
          '0%, 100%': { borderColor: 'hsl(210, 100%, 50%)' },
          '50%': { borderColor: 'hsl(210, 100%, 70%)' },
        },
        'scan': {
          '0%': { transform: 'translateY(-100%)' },
          '50%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(-100%)' },
        }
      }
    },
  },
  plugins: [],
}