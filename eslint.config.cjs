/**
 * ESLint for the sources in resources/: the WordPress preset, with two changes.
 *
 * - `prettier/prettier` follows this repository's .prettierrc, the style `yarn format` writes: the
 *   preset's own Prettier settings disagreed with it on every file.
 * - Unit tests get Jest's globals and rules (they run on Jest, see jest.config.js), and the vendored
 *   Prism highlighter is third-party code, left as it ships.
 */
const fs = require('fs');
const path = require('path');
const wpPlugin = require('@wordpress/eslint-plugin');
const jestPlugin = require('eslint-plugin-jest');

const prettierConfig = JSON.parse(fs.readFileSync(path.join(__dirname, '.prettierrc'), 'utf8'));

module.exports = [
  { ignores: ['public/**', 'vendor/**', 'node_modules/**', 'resources/assets/js/prism.js'] },
  ...wpPlugin.configs.recommended,
  {
    ...jestPlugin.configs['flat/recommended'],
    files: ['**/__tests__/**/*.[jt]s?(x)', '**/?(*.)test.[jt]s?(x)'],
  },
  {
    rules: {
      'prettier/prettier': ['error', prettierConfig],
    },
  },
];
