/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        command: {
          bg: '#080c14',
          card: 'rgba(15, 23, 42, 0.75)',
          border: '#1e293b',
          glow: 'rgba(239, 68, 68, 0.15)',
        },
        thermal: {
          low: '#10b981',      // Green / mild
          moderate: '#f59e0b', // Yellow-amber / moderate
          high: '#f97316',     // Orange / severe
          critical: '#ef4444', // Red / critical
          extreme: '#d946ef',  // Magenta-purple / extreme
        }
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow-pulse': 'glow 2s ease-in-out infinite alternate',
        'radar-spin': 'spin 8s linear infinite',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(239, 68, 68, 0.4), inset 0 0 5px rgba(239, 68, 68, 0.2)' },
          '100%': { boxShadow: '0 0 20px rgba(239, 68, 68, 0.8), inset 0 0 10px rgba(239, 68, 68, 0.4)' },
        }
      }
    },
  },
  plugins: [],
}
