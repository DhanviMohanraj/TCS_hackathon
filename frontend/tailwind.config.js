/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        civic: {
          bg: '#F7F8FA',
          surface: '#FFFFFF',
          text: '#17202A',
          muted: '#667085',
          border: '#E4E7EC',
          accent: '#1F5E8C',
          accentLight: '#EBF3FA',
        },
        risk: {
          critical: '#C62828',
          criticalBg: '#FDF2F2',
          high: '#E67E22',
          highBg: '#FDF7F2',
          moderate: '#D4A72C',
          moderateBg: '#FEFBF0',
          low: '#3A8F5C',
          lowBg: '#F2F9F4',
        }
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'Liberation Mono', 'Courier New', 'monospace'],
      },
      boxShadow: {
        subtle: '0 1px 2px 0 rgba(16, 24, 40, 0.05)',
        card: '0 1px 3px 0 rgba(16, 24, 40, 0.08), 0 1px 2px -1px rgba(16, 24, 40, 0.08)',
        dropdown: '0 4px 6px -1px rgba(16, 24, 40, 0.1), 0 2px 4px -2px rgba(16, 24, 40, 0.05)',
      }
    },
  },
  plugins: [],
}
