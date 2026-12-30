const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const file = name => path.join(__dirname, name)
const html = fs.readFileSync(file('index.html'), 'utf8')
const db = JSON.parse(html.match(/const db=(.*?);\r?\n/)[1])
assert.equal(db.people.length, 6)
assert.equal(db.notes.length, 60)
assert.equal(db.comments.length, 120)
const ids = new Set(db.notes.map(n => n.id))
assert.equal(ids.size, db.notes.length)
for (const [name] of db.people) {
  assert.equal(db.notes.filter(n => n.who === name).length, 10)
}
for (const row of db.comments) {
  assert(ids.has(row.id))
  assert(db.tags.includes(row.tag))
}
for (const name of ['ort.wasm.min.js', 'reader.js', 'ort-wasm-simd.wasm',
  'ppocr_keys_v1.txt', 'ch_PP-OCRv4_rec_infer.onnx']) {
  assert(fs.statSync(file(name)).size > 0, name)
}
console.log('OK: 6 creators, 60 notes, 120 comments, 5 runtime files')
