import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { aliases, jsx } from './aliases.ts'

const root = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  root: path.resolve(root, 'docs'),
  plugins: [tailwindcss(), vue(), vueJsx({ include: jsx })],
  resolve: { alias: aliases },
})
