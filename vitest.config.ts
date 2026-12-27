import { createRequire } from 'node:module'
import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { playwright } from '@vitest/browser-playwright'
import { searchForWorkspaceRoot, type PluginOption } from 'vite'
import { defineConfig, type TestProjectInlineConfiguration } from 'vitest/config'
import { aliases, jsx } from './aliases.ts'
import { browserWindow, defaultViewport, viewports } from './tests/setup/viewports.ts'

const browserViewport = viewports[defaultViewport]
const geist = path.dirname(createRequire(import.meta.url).resolve('@fontsource/geist'))

interface BrowserProject {
  name: string
  include: string[]
  setupFiles: string[]
  plugins?: PluginOption[]
  optimizeDeps?: string[]
  groupOrder?: number
}

function browserProject({
  name,
  include,
  setupFiles,
  plugins = [],
  optimizeDeps = [],
  groupOrder = 0,
}: BrowserProject): TestProjectInlineConfiguration {
  return {
    extends: true,
    plugins: [tailwindcss(), ...plugins],
    optimizeDeps: { include: ['@ui-sdk/core', ...optimizeDeps] },
    test: {
      name,
      include,
      setupFiles,
      sequence: { groupOrder },
      browser: {
        enabled: true,
        headless: true,
        screenshotFailures: false,
        instances: [{ browser: 'chromium' }],
        viewport: { width: browserViewport.width, height: browserViewport.height },
        provider: playwright({
          contextOptions: {
            viewport: { width: browserWindow.width, height: browserWindow.height },
            deviceScaleFactor: 1,
            reducedMotion: 'reduce',
            locale: 'en-US',
            timezoneId: 'UTC',
            colorScheme: 'light',
          },
          actionTimeout: 5000,
        }),
      },
    },
  }
}

export default defineConfig({
  resolve: { alias: aliases },
  // The test image installs the packages outside the project, where Vite does not serve files.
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
      browserProject({
        name: 'browser',
        include: ['tests/packages/**/*.spec.browser.{ts,tsx}'],
        setupFiles: ['./tests/setup/vue.ts'],
        plugins: [vue(), vueJsx({ include: jsx })],
        optimizeDeps: ['@ui-sdk/core/testing', '@ui-sdk/vue', 'vitest-browser-vue', 'vue'],
      }),
      browserProject({
        name: 'visual',
        // After the others: run along with them, the screenshots time out.
        groupOrder: 1,
        // Screenshots only compare on Linux: run them in Docker (npm run test:docker).
        include: process.platform === 'linux' ? ['tests/packages/**/*.visual.browser.tsx'] : [],
        setupFiles: ['./tests/setup/vue.ts'],
        plugins: [vue(), vueJsx({ include: jsx })],
        optimizeDeps: ['@ui-sdk/core/testing', '@ui-sdk/vue', 'vitest-browser-vue', 'vue'],
      }),
    ],
  },
})
