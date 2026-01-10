/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-outfit)', 'sans-serif'],
      },
      colors: {
        brand: {
          dark: '#0f172a',
          primary: '#1d4ed8', // Bleu contrasté
          accent: '#f59e0b',  // Jaune (à utiliser avec text-slate-950)
          whatsapp: {
            DEFAULT: '#075E54', // Vert accessible (texte blanc OK)
            light: '#25D366',
            dark: '#064e46',
          },
        },
      },
    },
  },
  plugins: [],
};