import { build } from 'vite'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
const license = (await readFile('node_modules/three/LICENSE', 'utf8')).replace(
  'three.js authors',
  'three.js authors\nMeshoptimizer decoder copyright (C) 2016-2024, by Arseny Kapoulkine'
)
const { output } = await build({
  configFile: false,
  base: './',
  build: {
    write: false,
    minify: true,
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 820,
    cssCodeSplit: false,
    modulePreload: false,
  },
})
const index = output.find((f) => f.fileName === 'index.html')
const css = output.find((f) => f.fileName.endsWith('.css'))
const js = output.filter((f) => f.type === 'chunk')
if (js.length !== 1) throw Error('Expected one JS bundle')
await mkdir('dist', { recursive: true })
await mkdir('dist/assets', { recursive: true })
for (const f of output) await writeFile('dist/' + f.fileName, f.type === 'chunk' ? f.code : f.source)
await writeFile('dist/THREE-LICENSE.txt', license)
let body = index.source
  .replace(/<script[^>]+src=[^>]+><\/script>/, '')
  .replace(/<link[^>]+stylesheet[^>]+>/, () => '<style>' + css.source + '</style>')
let code = js[0].code
for (const f of output) {
  const ext = f.fileName.split('.').pop()
  if (!['jpg', 'png', 'glb'].includes(ext)) continue
  const url =
    'data:' +
    { jpg: 'image/jpeg', png: 'image/png', glb: 'model/gltf-binary' }[ext] +
    ';base64,' +
    Buffer.from(f.source).toString('base64')
  code = code.replaceAll('./' + f.fileName, url).replaceAll(f.fileName.split('/').pop(), url)
  if (!code.includes(url)) throw Error('Could not inline ' + f.fileName)
}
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
