/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Dark/Cyberpunk Theme
        dark: {
          bg: '#0b0b0f',
          surface: 'rgba(18,18,28,0.75)',
          'surface-solid': '#121218',
          text: '#d6f9d6',
          'text-muted': '#9ca3af',
          accent: '#00ff41',
          'accent-muted': '#7efc9a',
          secondary: '#ff0080',
          glow: 'rgba(0, 255, 65, 0.3)',
          error: '#ef4444',
          success: '#00ff41',
          warning: '#f59e0b'
        },
        // Light/Clean Theme
        light: {
          bg: '#ffffff',
          surface: '#f8fafc',
          'surface-solid': '#f1f5f9',
          text: '#111827',
          'text-muted': '#6b7280',
          accent: '#0070f3',
          'accent-muted': '#3b82f6',
          secondary: '#ff0080',
          glow: 'rgba(0, 112, 243, 0.2)',
          error: '#ef4444',
          success: '#10b981',
          warning: '#f59e0b'
        }
      },
      fontFamily: {
        'mono': ['JetBrains Mono', 'Fira Code', 'monospace'],
        'sans': ['Inter', 'system-ui', 'sans-serif']
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'matrix-rain': 'matrix-rain 3s linear infinite',
        'glitch': 'glitch 0.3s infinite',
        'shimmer': 'shimmer 2s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite'
      },
      keyframes: {
        glow: {
          '0%, 100%': { textShadow: '0 0 5px currentColor, 0 0 10px currentColor, 0 0 15px currentColor' },
          '50%': { textShadow: '0 0 2px currentColor, 0 0 5px currentColor, 0 0 8px currentColor' }
        },
        'matrix-rain': {
          '0%': { transform: 'translateY(-100vh)' },
          '100%': { transform: 'translateY(100vh)' }
        },
        glitch: {
          '0%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(-2px, -2px)' },
          '60%': { transform: 'translate(2px, 2px)' },
          '80%': { transform: 'translate(2px, -2px)' },
          '100%': { transform: 'translate(0)' }
        },
        shimmer: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' }
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 5px currentColor' },
          '50%': { boxShadow: '0 0 20px currentColor, 0 0 30px currentColor' }
        }
      },
      backdropBlur: {
        xs: '2px'
      }
    },
  },
  plugins: [],
}