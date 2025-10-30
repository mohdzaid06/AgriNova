/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        soil: '#6b4f4f',
        crop: '#43a047',
        tree: '#2e7d32',
      },
      keyframes: {
        cloud: {
          '0%': { transform: 'translateX(-10%)' },
          '100%': { transform: 'translateX(110%)' }
        },
        rain: {
          '0%': { transform: 'translateY(-10px)', opacity: 0 },
          '50%': { opacity: 1 },
          '100%': { transform: 'translateY(20px)', opacity: 0 }
        },
        grow: {
          '0%': { transform: 'scaleY(0.1)' },
          '100%': { transform: 'scaleY(1)' }
        },
        aurora: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' }
        },
        glow: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.85' },
          '50%': { transform: 'scale(1.08)', opacity: '1' }
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-4px)' }
        }
      },
      animation: {
        cloud: 'cloud 40s linear infinite',
        rain: 'rain 1s linear infinite',
        grow: 'grow 1.2s ease-out forwards',
        aurora: 'aurora 12s ease-in-out infinite',
        glow: 'glow 3s ease-in-out infinite',
        floaty: 'floaty 6s ease-in-out infinite'
      }
    },
  },
  plugins: [],
}
