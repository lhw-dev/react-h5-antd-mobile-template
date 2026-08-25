export default {
  plugins: {
    'postcss-px-to-viewport': {
      viewportWidth: 375,
      viewportHeight: 667,
      unitPrecision: 5,
      viewportUnit: 'vw',
      selectorBlackList: ['.ignore', '.hairlines', '.adm-'],
      minPixelValue: 1,
      mediaQuery: false
    },
    autoprefixer: {}
  }
}
