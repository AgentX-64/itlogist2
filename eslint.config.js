import js from '@eslint/js'
import vue from 'eslint-plugin-vue'
import vueBlocks from 'eslint-processor-vue-blocks'
import globals from 'globals'
import importX from 'eslint-plugin-import-x'

export default [
  // What to ignore
  {
    ignores: ['node_modules', '.nuxt', 'dist', '.output']
  },

  // Base JavaScript rules
  js.configs.recommended,

  // Enable ESLint for .vue files
  {
    files: ['**/*.vue'],
    processor: vueBlocks
  },

  // Vue recommended rules
  vue.configs['flat/recommended'],

  // Global variables
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node
      }
    }
  },

  // Import rules
  {
    plugins: {
      'import-x': importX
    },
    rules: {
      'import-x/no-unresolved': 'warn'
    }
  }
]
