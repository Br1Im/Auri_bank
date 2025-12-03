/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#AC9B78', // Бежевый/песочный - основной цвет
          light: '#C4B594',
          dark: '#8A7A5C',
        },
        secondary: {
          DEFAULT: '#68533A', // Коричневый - акцентный цвет
          light: '#8A6F52',
          dark: '#4A3A28',
        },
        accent: {
          DEFAULT: '#424846', // Темно-серый - дополнительный акцент
          light: '#5A5E5C',
          dark: '#2A2E2C',
        },
        dark: '#1A1A1A', // Почти черный для фона
        gray: '#6B6F6D',
        'light-gray': '#E5E7E6',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};
