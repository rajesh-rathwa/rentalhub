import forms from '@tailwindcss/forms';
import typography from '@tailwindcss/typography';
import aspectRatio from '@tailwindcss/aspect-ratio';
import containerQueries from '@tailwindcss/container-queries';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed3',
          800: '#1e40af',
          900: '#1e3a8a',
        },
        secondary: {
          50: '#f59e0b',
          600: '#475569',
          700: '#dc2626',
          800: '#6c757d',
          900: '#525252',
        },
        accent: {
          50: '#10b981',
          600: '#059669',
          700: '#0891d',
          800: '#0d977',
          900: '#6366f1',
        },
        success: {
          50: '#10b981',
          600: '#059669',
          700: '#22c55e',
          800: '#16a34a',
          900: '#158038',
        },
        warning: {
          50: '#f59e0b',
          600: '#d97706',
          700: '#d97706',
          800: '#92400e',
          900: '#78350f',
        },
        error: {
          50: '#ef4444',
          600: '#dc2626',
          700: '#b91c3c',
          800: '#991b1b',
          900: '#7f1d1d',
        },
        info: {
          50: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed3',
          800: '#0891d',
          900: '#0c4a6c',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 0s, 100% { 0%, -20px } 50%, 100% { 0%, 0px }',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        'slide-in-up': 'slide-in-up 0.8s ease forwards',
        'gradient-shift': 'gradient-shift 4s ease infinite',
        'rotate-3d': 'rotate-3d 20s linear infinite',
      },
      keyframes: {
        float: '0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-20px); }',
        'pulse-glow': '0%, 100% { box-shadow: 0 0 20px rgba(99, 102, 241, 0.3); } 50% { box-shadow: 0 0 40px rgba(99, 102, 241, 0.6); }',
        'slide-in-up': 'to { opacity: 1; transform: translateY(0); }',
        'gradient-shift': '0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; }',
        'rotate-3d': 'from { transform: perspective(1000px) rotateY(0deg); } to { transform: perspective(1000px) rotateY(360deg); }',
      },
    },
  },
  plugins: [
    forms,
    typography,
    aspectRatio,
    containerQueries,
  ],
}
