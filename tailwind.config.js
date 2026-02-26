/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'space': {
          bg: '#03060f',
          deep: '#060d1f',
        },
        'nebula': {
          purple: '#6c3fc5',
          blue: '#2563eb',
        },
        'star': {
          yellow: '#fbbf24',
          white: '#f0f4ff',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'twinkle': 'twinkle 3s ease-in-out infinite alternate',
        'pulse-ring': 'pulse-ring 2s ease-in-out infinite',
        'badge-pop': 'badge-pop 0.7s cubic-bezier(0.34,1.56,0.64,1) both',
        'fade-slide-up': 'fadeSlideUp 0.5s ease both',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        twinkle: {
          from: { opacity: '0.2' },
          to: { opacity: '1' },
        },
        'pulse-ring': {
          '0%,100%': { boxShadow: '0 0 20px rgba(99,102,241,0.5)' },
          '50%': { boxShadow: '0 0 35px rgba(99,102,241,0.9)' },
        },
        'badge-pop': {
          from: { transform: 'scale(0) rotate(-20deg)', opacity: '0' },
          to: { transform: 'scale(1) rotate(0deg)', opacity: '1' },
        },
        fadeSlideUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
