module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: { overrideBrowserslist: ['defaults', 'safari >= 15', 'ios_saf >= 15'] }, // Safari 17 and older need -webkit-backdrop-filter
  },
}
