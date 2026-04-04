module.exports = {
  parser: '@typescript-eslint/parser',
  plugins: ['@typescript-eslint'],
  extends: ['eslint:recommended', 'plugin:@typescript-eslint/recommended'],
  env: {
    browser: true,
    es2022: true,
    node: true,
  },
  ignorePatterns: ['dist', 'build', '.next', 'node_modules'],
  rules: {
    'no-console': 'error',
    '@typescript-eslint/no-explicit-any': 'error',
  },
};
