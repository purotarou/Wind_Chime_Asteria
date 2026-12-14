import { build } from 'vite'
import { createHash } from 'node:crypto'
import { launch } from './pages-loader.js'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
const license = (await readFile('node_modules/three/LICENSE', 'utf8')).replace(
  'three.js authors',
  'three.js authors\nMeshoptimizer decoder copyright (C) 2016-2024, by Arseny Kapoulkine'
)
const { output } = await build({
  configFile: false,
  base: './',
  build: {
    rollupOptions: { input: 'game.html' },
    write: false,
    minify: true,
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 820,
    cssCodeSplit: false,
    modulePreload: false,
  },
})
const index = output.find((f) => f.fileName === 'game.html')
const css = output.find((f) => f.fileName.endsWith('.css'))
const js = output.filter((f) => f.type === 'chunk')
if (js.length !== 1) throw Error('Expected one JS bundle')
await mkdir('dist', { recursive: true })
await mkdir('dist/assets', { recursive: true })
for (const f of output)
  await writeFile(
    'dist/' + (f === index ? 'index.html' : f.fileName),
    f.type === 'chunk' ? f.code : f.source
  )
await writeFile('dist/THREE-LICENSE.txt', license)
let body = index.source
  .replace(/<script[^>]+src=[^>]+><\/script>/, '')
  .replace(/^[ \t]+$/gm,'')
  .replace(/<link[^>]+stylesheet[^>]+>/, () => '<style>' + css.source + '</style>')
const hash = (data) => createHash('sha256').update(data).digest('hex').slice(0, 16)
const pages = []
let online = js[0].code.replace(/[ \t]+$/gm,'')
let code = js[0].code
for (const f of output) {
  const ext = f.fileName.split('.').pop()
  if (!['jpg', 'png', 'glb'].includes(ext)) continue
  const name = f.originalFileNames?.[0]?.split('/').pop() || f.names?.[0]
  if (!name || !/^[-a-zA-Z0-9_]+\.(jpg|glb|png)$/.test(name)) throw Error('Invalid file name ' + name)
  const mime = { jpg: 'image/jpeg', png: 'image/png', glb: 'model/gltf-binary' }[ext]
  const source = await readFile('assets/' + name)
  if (hash(source) !== hash(f.source)) throw Error('Asset differs ' + name)
  pages.push({ name, mime, path: './assets/' + name + '?v=' + hash(source), bytes: source.length })
  const file = f.fileName.split('/').pop()
  const before = online
  for (const q of ["'", '\x60', '"']) {
    online = online.replaceAll(
      'new URL(' + q + file + q + ',import.meta.url).href',
      'window.asteriaFiles[' + JSON.stringify(name) + ']'
    )
  }
  if (before === online || online.includes(file)) throw Error('Unmatched reference ' + file)
  const url =
    'data:' +
    { jpg: 'image/jpeg', png: 'image/png', glb: 'model/gltf-binary' }[ext] +
    ';base64,' +
    Buffer.from(f.source).toString('base64')
  code = code.replaceAll('./' + f.fileName, url).replaceAll(f.fileName.split('/').pop(), url)
  if (!code.includes(url)) throw Error('Could not inline ' + f.fileName)
}
await mkdir('web', { recursive: true })
const entry = './web/game.js?v=' + hash(online)
await writeFile('web/game.js', '/*!\n' + license + '*/\n' + online)
const init = '(' + launch.toString() + ')(' + JSON.stringify(pages) + ',' + JSON.stringify(entry) + ')'
await writeFile(
  'index.html',
  body.replace('</body>', () => '<script type="module">' + init + '</script></body>')
)
body = body.replace(
  '</body>',
  () =>
    '<script type="module">\n/*\n' +
    license +
    '\n*/\n' +
    code.replaceAll('</script', '<\\/script') +
    '\n</script></body>'
)
await writeFile('Asteria.html', body)
console.log('Standalone Asteria.html · ' + (Buffer.byteLength(body) / 1e6).toFixed(2) + ' MB')
