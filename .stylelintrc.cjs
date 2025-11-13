module.exports = {
  customSyntax: 'postcss-html',

  extends: [
    'stylelint-config-standard',
  ],

  plugins: ['stylelint-order'],

  rules: {
    'at-rule-no-unknown': [true, {
      ignoreAtRules: ['layer'], // @layer
    }],
    'function-no-unknown': [true, {
      ignoreFunctions: ['color-mix'],
    }],

    'no-descending-specificity': null,

    'order/properties-order': [
      'position',
      'top',
      'right',
      'bottom',
      'left',
      'z-index',

      'display',
      'flex',
      'flex-direction',
      'justify-content',
      'align-items',
      'gap',

      'width',
      'min-width',
      'max-width',
      'height',
      'min-height',
      'max-height',

      'margin',
      'margin-top',
      'margin-right',
      'margin-bottom',
      'margin-left',
      'padding',
      'padding-top',
      'padding-right',
      'padding-bottom',
      'padding-left',

      'border',
      'border-radius',
      'box-shadow',

      'background',
      'background-color',
      'color',

      'font',
      'font-family',
      'font-size',
      'font-weight',
      'line-height',
      'text-align',

      'transition',
      'transform',
    ],
  },
}
