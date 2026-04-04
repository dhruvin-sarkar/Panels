module.exports = {
  root: true,
  extends: ['./packages/config/.eslintrc.base.js'],
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    ecmaFeatures: {
      jsx: true,
    },
  },
};
