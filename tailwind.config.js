/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsla(220, 87%, 50%, 1)',
        accent: 'hsla(32, 90%, 50%, 1)',
        'bg-main': 'hsla(220, 20%, 95%, 1)',
        surface: 'hsla(0, 0%, 100%, 1)',
        'text-primary': 'hsla(220, 20%, 20%, 1)',
        'text-secondary': 'hsla(220, 20%, 40%, 1)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '20px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(220, 20%, 10%, 0.12)',
        'modal': '0 20px 40px hsla(220, 20%, 10%, 0.20)',
      },
      animation: {
        'fade-in': 'fadeIn 250ms cubic-bezier(0.22,1,0.36,1)',
        'slide-in': 'slideIn 250ms cubic-bezier(0.22,1,0.36,1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}