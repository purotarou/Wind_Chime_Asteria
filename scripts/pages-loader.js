// Serialized into index.html at build time. Readers report decompressed bytes,
// matching the source file sizes even when Pages compresses a response.
export async function launch(files, entry) {
  const boot = window.asteriaBoot
  const total = files.reduce((n, f) => n + f.bytes, 0)
  let received = 0
  window.asteriaFiles = Object.create(null)
  function report(n) {
    received += n
    boot.set(
      2 + Math.min(70, Math.floor((70 * received) / total)),
      '風景と仲間を読み込み中　' + (received / 1e6).toFixed(1) + ' / ' + (total / 1e6).toFixed(1) + ' MB'
    )
  }
  try {
    if (location.protocol === 'file:') {
      location.replace(new URL('./Asteria.html', location.href))
      return
    }
    const script = document.createElement('link')
    script.rel = 'modulepreload'
    script.href = entry
    document.head.append(script)
    await Promise.all(
      files.map(async (f) => {
        const response = await fetch(f.path)
        if (!response.ok) throw Error(f.name + ' ' + response.status)
        const chunks = []
        if (response.body) {
          const reader = response.body.getReader()
          while (true) {
            const { value, done } = await reader.read()
            if (done) break
            chunks.push(value)
            report(value.byteLength)
          }
        } else {
          const bytes = await response.arrayBuffer()
          chunks.push(bytes)
          report(bytes.byteLength)
        }
        const blob = new Blob(chunks, { type: f.mime })
        if (blob.size !== f.bytes) throw Error('Incomplete download ' + f.name)
        window.asteriaFiles[f.name] = URL.createObjectURL(blob)
      })
    )
    boot.set(73, 'ゲームを起動しています')
    await import(entry)
  } catch (e) {
    boot.fail('ゲームの読み込みに失敗しました。接続を確認して、もう一度お試しください。')
    console.error(e)
  }
}
