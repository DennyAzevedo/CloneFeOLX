/** @type {import('tailwindcss').Config} */
module.exports = {
  // O Tailwind procura classes nestes arquivos para gerar apenas o CSS usado.
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      // Mantem a fonte Roboto como fonte padrao usada pelo projeto.
      fontFamily: {
        sans: ['Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
