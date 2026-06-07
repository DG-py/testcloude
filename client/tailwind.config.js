/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Telegram-inspired palette
        tg: {
          bg: '#17212b',
          card: '#1f2c39',
          input: '#242f3d',
          accent: '#2ea6ff',
          accentDark: '#1c93e3',
          text: '#ffffff',
          hint: '#7d8b99',
          light: '#f4f4f5',
        },
      },
      borderRadius: {
        xl: '0.9rem',
      },
    },
  },
  plugins: [],
};
