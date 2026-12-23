import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import react from '@vitejs/plugin-react'
import { createServer } from 'vite'

const LANGUAGES = { en: 'index.html', es: 'es/index.html' }

// Fails the build instead of quietly publishing an empty page
const replaceOnce = (html, marker, value) => {
  if (html.split(marker).length !== 2) {
    throw new Error(`prerender: expected ${marker} exactly once in index.html`)
  }
  return html.replace(marker, () => value)
}

// Runs React at build time and writes each language as finished HTML, plus llms.txt.
// Crawlers and AI agents that don't execute JavaScript get the full content this way.
export default function prerender() {
  let config

  return {
    name: 'prerender',
    apply: 'build',
    configResolved(resolved) {
      config = resolved
    },
    async writeBundle({ dir }) {
      const server = await createServer({
        configFile: false,
        root: config.root,
        base: config.base,
        mode: config.mode,
        appType: 'custom',
        logLevel: 'warn',
        plugins: [react()],
        optimizeDeps: { noDiscovery: true },
        server: { middlewareMode: true, hmr: false, ws: false, watch: null },
      })

      try {
        const { renderPage, renderLlmsTxt } = await server.ssrLoadModule('/src/entry-server.jsx')
        const template = await readFile(join(dir, 'index.html'), 'utf8')

        await mkdir(join(dir, 'es'), { recursive: true })
        for (const [language, file] of Object.entries(LANGUAGES)) {
          const { head, body } = renderPage(language)
          let html = replaceOnce(template, '<html lang="en">', `<html lang="${language}">`)
          html = replaceOnce(html, '<!--head-->', head)
          html = replaceOnce(html, '<div id="root"></div>', `<div id="root">${body}</div>`)
          await writeFile(join(dir, file), html)
        }
        await writeFile(join(dir, 'llms.txt'), renderLlmsTxt())
      } finally {
        await server.close()
      }
    },
  }
}
