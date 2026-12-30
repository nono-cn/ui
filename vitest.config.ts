import { createRequire } from 'node:module'
import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { playwright } from '@vitest/browser-playwright'
import { searchForWorkspaceRoot } from 'vite'
import { defineConfig } from 'vitest/config'
import { aliases, jsx } from './aliases.ts'

const viewport = { width: 1280, height: 800 }
const geist = path.dirname(createRequire(import.meta.url).resolve('@fontsource/geist'))

export default defineConfig({
  resolve: { alias: aliases },
  // A worktree uses the packages of the main checkout, outside its folder, where Vite does not serve files.
  server: { fs: { allow: [searchForWorkspaceRoot(process.cwd()), geist] } },
  test: {
    chaiConfig: { truncateThreshold: 0 },
    passWithNoTests: true,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      include: ['src/**/*.{ts,tsx,vue}'],
      exclude: ['src/**/index.ts'],
    },
    projects: [
      {
        extends: true,
        plugins: [vue(), vueJsx({ include: jsx })],
        test: {
          name: 'unit',
          environment: 'jsdom',
          setupFiles: ['./tests/setup/jsdom.ts'],
          include: ['tests/packages/**/*.spec.ts'],
        },
      },
      {
        extends: true,
        plugins: [tailwindcss(), vue(), vueJsx({ include: jsx })],
        optimizeDeps: {
          include: [
            '@ui-sdk/core',
            '@ui-sdk/core/testing',
            '@ui-sdk/vue',
            'vitest-browser-vue',
            'vue',
          ],
        },
        test: {
          name: 'browser',
          include: ['tests/packages/**/*.spec.browser.{ts,tsx}'],
          setupFiles: ['./tests/setup/vue.ts'],
          browser: {
            enabled: true,
            headless: true,
            screenshotFailures: false,
            instances: [{ browser: 'chromium' }],
            viewport,
            provider: playwright({
              contextOptions: {
                viewport,
                reducedMotion: 'reduce',
                locale: 'en-US',
                timezoneId: 'UTC',
                colorScheme: 'light',
              },
              actionTimeout: 5000,
            }),
          },
        },
      },
    ],
  },
})
