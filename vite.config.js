import { readFile } from 'node:fs/promises'
// The repository root is served as-is by GitHub Pages. Vite uses the editable template.
export default {
  plugins: [
    {
      name: 'asteria-dev-entry',
      apply: 'serve',
      transformIndexHtml: {
        order: 'pre',
        async handler(html, ctx) {
          if (ctx.path === '/index.html' || ctx.path === '/')
            return readFile(new URL('./game.html', import.meta.url), 'utf8')
          return html
        },
      },
    },
  ],
}
