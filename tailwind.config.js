/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          blue: '#00f5ff',
          purple: '#8b5cf6',
          pink: '#ec4899',
          orange: '#f97316',
          green: '#10b981',
        }
      },
      fontFamily: {
        heading: ['Poppins', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
              animation: {
                'float': 'float 6s ease-in-out infinite',
                'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
                'slide-up': 'slideUp 1s ease-out forwards',
                'fade-in': 'fadeIn 1s ease-out forwards',
                'fire-flicker': 'fireFlicker 1.5s ease-in-out infinite',
                'gradient-shift': 'gradientShift 8s ease-in-out infinite',
                'athlete-run': 'athleteRun 10s linear infinite',
                'float-icon': 'floatIcon 8s ease-in-out infinite',
                'glow-pulse': 'glowPulse 3s ease-in-out infinite',
                'shimmer': 'shimmer 2s ease-in-out infinite',
                'button-float': 'buttonFloat 3s ease-in-out infinite',
                'stadium-pan': 'stadiumPan 30s ease-in-out infinite',
                'atmosphere-float': 'atmosphereFloat 25s ease-in-out infinite',
                'sway': 'sway 3s ease-in-out infinite',
              },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)', opacity: '0.7' },
          '50%': { transform: 'translateY(-20px) rotate(10deg)', opacity: '1' }
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(139, 92, 246, 0.5)' },
          '50%': { boxShadow: '0 0 40px rgba(139, 92, 246, 0.8)' }
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(50px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        fireFlicker: {
          '0%, 100%': { transform: 'scale(1) rotate(0deg)', filter: 'brightness(1)' },
          '25%': { transform: 'scale(1.1) rotate(2deg)', filter: 'brightness(1.2)' },
          '75%': { transform: 'scale(0.95) rotate(-1deg)', filter: 'brightness(0.9)' }
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' }
        },
        athleteRun: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100vw)' }
        },
        floatIcon: {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px) rotate(0deg)', opacity: '0.6' },
          '33%': { transform: 'translateY(-30px) translateX(20px) rotate(120deg)', opacity: '1' },
          '66%': { transform: 'translateY(10px) translateX(-15px) rotate(240deg)', opacity: '0.8' }
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 30px rgba(249, 115, 22, 0.6)' },
          '50%': { boxShadow: '0 0 60px rgba(249, 115, 22, 1), 0 0 100px rgba(139, 92, 246, 0.4)' }
        },
        cursorPulse: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.9' },
          '50%': { transform: 'scale(1.1)', opacity: '1' }
        },
        stadiumPan: {
          '0%': { transform: 'scale(1.1) translate(0, 0)' },
          '25%': { transform: 'scale(1.2) translate(-3%, -1%)' },
          '50%': { transform: 'scale(1.15) translate(2%, 2%)' },
          '75%': { transform: 'scale(1.25) translate(-1%, -0.5%)' },
          '100%': { transform: 'scale(1.1) translate(0, 0)' }
        },
                atmosphereFloat: {
                  '0%, 100%': { transform: 'translateY(0px) translateX(0px)', opacity: '0.3' },
                  '33%': { transform: 'translateY(-30px) translateX(20px)', opacity: '0.7' },
                  '66%': { transform: 'translateY(15px) translateX(-15px)', opacity: '0.5' }
                },
                sway: {
                  '0%, 100%': { transform: 'rotate(0deg)' },
                  '25%': { transform: 'rotate(2deg)' },
                  '75%': { transform: 'rotate(-2deg)' }
                }
      },
      backgroundSize: {
        '300%': '300% 300%',
      }
    },
  },
  plugins: [],
}