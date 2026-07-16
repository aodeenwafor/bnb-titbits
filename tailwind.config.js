/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Deep Navy — primary brand color
        navy: {
          50: '#eef1f7',
          100: '#d5dcea',
          200: '#aab8d5',
          300: '#7f94c0',
          400: '#5470ab',
          500: '#3a5590',
          600: '#2c416f',
          700: '#1f2f52',
          800: '#131d36',
          900: '#0b1324',
          950: '#060a15',
        },
        // Warm Gold accents
        gold: {
          50: '#fbf7ed',
          100: '#f5ecd0',
          200: '#ebd79e',
          300: '#e0bf6b',
          400: '#d6a944',
          500: '#c8922e',
          600: '#a87324',
          700: '#845621',
          800: '#6e4621',
          900: '#5e3b20',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'Avenir', 'Helvetica', 'Arial', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 20px -4px rgba(11, 19, 36, 0.10), 0 2px 8px -2px rgba(11, 19, 36, 0.06)',
        'soft-lg': '0 12px 40px -8px rgba(11, 19, 36, 0.16), 0 4px 12px -4px rgba(11, 19, 36, 0.08)',
      },
      borderRadius: {
        xl: '0.875rem',
        '2xl': '1.25rem',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.5s ease-out both',
      },
    },
  },
  plugins: [],
};
