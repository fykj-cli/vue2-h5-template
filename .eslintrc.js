// https://eslint.org/docs/user-guide/configuring

module.exports = {
  root: true,
  parserOptions: {
    ecmaVersion: 6,
    sourceType: 'module',
    ecmaFeatures: {
      modules: true
    },
    requireConfigFile: false,
    parser: '@babel/eslint-parser'
  },
  env: {
    browser: true,
    es2021: true,
    node: true
  },
  globals: {
    'process': true,
    '$': true,
    'jQuery': true
  },
  extends: [
    'plugin:vue/recommended',
    'eslint:recommended'
  ],
  // required to lint *.vue files
  plugins: [
    'vue'
  ],
  // add your custom rules here
  rules: {
    'vue/no-v-html': 'off', // 允许v-html
    // allow async-await
    'generator-star-spacing': 'off',
    // 标签</>前后不换行
    'vue/singleline-html-element-content-newline': 'off',
    'vue/multiline-html-element-content-newline': 'off',
    'dot-notation': 'off', // 关闭避免不必要的方括号
    // 关闭组件命名规则
    'vue/multi-word-component-names': 'off',
    'vue/comment-directive': 'off', // 关闭标签中不可写注释
    'semi': [2, 'never'], // 禁止尾部使用分号“ ; ”
    'indent': ['error', 2], // 缩进2格
    'no-mixed-spaces-and-tabs': 'error', // 不能空格与tab混用
    'quotes': [2, 'single'], // 使用单引号
    'key-spacing': [2, { beforeColon: false, afterColon: true }], // 对象字面量中冒号的前后空格
    'space-before-blocks': 2, // 在块之前强制执行一致的间距
    'keyword-spacing': 2, // 关键字加空格
    // 强制在 function的左括号之前使用一致的空格
    'space-before-function-paren': ['error', {
      'anonymous': 'always',
      'named': 'always',
      'asyncArrow': 'always'
    }],
    // 不允许结尾逗号
    'comma-dangle': ['error', 'never'],
    'vue/html-self-closing': ['error', {
      html: {
        void: 'never',
        normal: 'any',
        component: 'any'
      },
      svg: 'always',
      math: 'always'
    }], // 关闭自关闭标签校验
    'vue/max-attributes-per-line': ['error', {
      'singleline': {
        'max': 5
      }, // 每行最多五个属性
      'multiline': {
        'max': 5 // 多行最多五个属性
      }
    }],
    // allow debugger during development
    'no-debugger': process.env.NODE_ENV === 'production' ? 'error' : 'off'
  }
}
