module.exports = {
  content: ['./*.html'], // ✅ aqui é onde o Tailwind vai procurar classes
  darkMode: false, // or 'media' or 'class'
  theme: {
    extend: {},
  },
  variants: {
    extend: {
      spacing: {
        128: '32rem'
      }
    },
  },
  plugins: [],
}
