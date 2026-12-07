/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        fond: '#F4F8FA',
        bordure: '#DDE6EC',
        doux: '#EAF1F5',
        texte: '#0E2233',
        texte2: '#43586A',
        discret: '#5C7080',
        primaire: '#1B5377',
        fonce: '#123B58',
        primaire1: '#E8F1F6',
        primaire2: '#CFE3EE',
        succes: '#15803D',
        succes1: '#DCFCE7',
        alerte: '#B45309',
        alerte1: '#FEF3C7',
        danger: '#B91C1C',
        danger1: '#FEE2E2',
        accent: '#F5B83D',
        accent1: '#FFF4D6',
        turquoise: '#439598',
        turquoise1: '#E1F2F2',
        nuit: '#0E2233',
      },
      backgroundImage: {
        principal: 'linear-gradient(135deg,#1B5377,#439598)',
        nuit: 'linear-gradient(135deg,#0E2233,#1B5377)',
        bouton: 'linear-gradient(90deg,#1B5377,#2E7C7F)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}