/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: ['class', '.high-contrast'],
  theme: {
    extend: {
      colors: {
        gov: {
          blue: '#1351B4',
          'blue-dark': '#071D41',
          'blue-light': '#DBE8FB',
          green: '#168821',
          yellow: '#FFCD07',
          gray: '#333333',
          'gray-light': '#F8F8F8',
          border: '#CCCCCC',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Rawline', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
