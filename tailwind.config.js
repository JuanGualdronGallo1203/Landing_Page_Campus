/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
      },
      colors: {
        space: {
          base: '#13141A',
          surface: '#1A1B22',
          card: '#22232D',
        },
        brand: {
          purple: '#6C5CE7',
          indigo: '#6344F5',
          hover: '#7B6DF6',
          gold: '#F5A623',
          goldLight: '#FFD166',
        },
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-14px) rotate(1.5deg)' },
        },
        'float-delayed': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-14px) rotate(-1.5deg)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.2' },
          '50%': { opacity: '0.85' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(200%)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.95)', opacity: '0.65' },
          '70%': { transform: 'scale(1.38)', opacity: '0' },
          '100%': { transform: 'scale(1.38)', opacity: '0' },
        },
        'spin-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'spin-reverse-slow': {
          '0%': { transform: 'rotate(360deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
        'gradient-x': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'shooting-star': {
          '0%': {
            transform: 'translate3d(0, 0, 0) rotate(-32deg)',
            opacity: '0',
          },
          '8%': {
            opacity: '0.9',
          },
          '24%': {
            transform: 'translate3d(380px, 240px, 0) rotate(-32deg)',
            opacity: '0',
          },
          '100%': {
            transform: 'translate3d(380px, 240px, 0) rotate(-32deg)',
            opacity: '0',
          },
        },
        'orb-drift': {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '50%': { transform: 'translate3d(18px, -20px, 0) scale(1.07)' },
        },
        'bounce-subtle': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(6px)' },
        },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        'float-delayed': 'float-delayed 8.5s ease-in-out 1.5s infinite',
        twinkle: 'twinkle 4s ease-in-out infinite',
        shimmer: 'shimmer 2.4s ease-in-out infinite',
        'pulse-ring': 'pulse-ring 2.2s cubic-bezier(0.24, 0, 0.38, 1) infinite',
        'spin-slow': 'spin-slow 26s linear infinite',
        'spin-reverse-slow': 'spin-reverse-slow 34s linear infinite',
        'gradient-x': 'gradient-x 6s ease infinite',
        'shooting-star': 'shooting-star 7.5s ease-in-out infinite',
        'orb-drift': 'orb-drift 12s ease-in-out infinite',
        'bounce-subtle': 'bounce-subtle 2.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
