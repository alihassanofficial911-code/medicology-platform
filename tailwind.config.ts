import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0fdfa',
          100: '#ccfbf1',
          200: '#99f6e4',
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0d9488',
          700: '#0f766e',
          800: '#115e59',
          900: '#134e4a',
          950: '#042f2e',
        },
        medical: {
          blue: '#0891b2',
          teal: '#0d9488',
          green: '#059669',
          light: '#f0fdfa',
          dark: '#0f172a',
          card: '#1e293b',
        },
      },
      fontFamily: {
        cairo: ['Cairo', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Tahoma', 'Arial', 'sans-serif'],
        tajawal: ['Cairo', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Tahoma', 'Arial', 'sans-serif'],
        sans: ['Cairo', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Tahoma', 'Arial', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'page-enter': 'pageEnter 280ms cubic-bezier(0.22, 1, 0.36, 1) both',
        'question-switch': 'questionSwitch 220ms cubic-bezier(0.16, 1, 0.3, 1) both',
        'slide-down': 'slideDown 300ms ease-out both',
        'stagger': 'fadeInStagger 400ms ease-out both',
        'pulse-subtle': 'pulseSubtle 200ms ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pageEnter: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        questionSwitch: {
          '0%': { opacity: '0', transform: 'translateX(12px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInStagger: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSubtle: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.04)' },
          '100%': { transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
