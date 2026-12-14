import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { aliases, jsx } from './aliases.ts'

const root = path.dirname(fileURLToPath(import.meta.url))
const docs = path.resolve(root, 'docs')

const { version } = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8')) as {
  version: string
}

function reloadSnapshots(): Plugin {
  const components = path.resolve(root, 'tests/packages/components')

  return {
    name: 'reload-snapshots',
    configureServer(server) {
      server.watcher.add(components)
      const reload = (file: string) => {
        if (/\.snap$|\.spec\.browser\.tsx$/.test(file)) server.ws.send({ type: 'full-reload' })
      }
      for (const event of ['add', 'change', 'unlink']) server.watcher.on(event, reload)
    },
  }
}

export default defineConfig({
  root: docs,
  base: process.env.DOCS_BASE ?? '/',
  plugins: [tailwindcss(), vue(), vueJsx({ include: jsx }), reloadSnapshots()],
  resolve: {
    alias: [
      {
        find: /^vitest(\/browser)?$|^vitest-browser-vue$/,
        replacement: path.join(docs, 'snapshots/vitest.ts'),
      },
      { find: '@test/shared/snapshots', replacement: path.join(docs, 'snapshots/snapshots.ts') },
      ...Object.entries(aliases).map(([find, replacement]) => ({ find, replacement })),
    ],
  },
  define: { 'import.meta.env.NONO_UI_VERSION': JSON.stringify(version) },
  build: {
    outDir: path.resolve(root, 'docs-dist'),
    emptyOutDir: true,
  },
})
