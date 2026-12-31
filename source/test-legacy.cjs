// Fixtures come from immutable Git objects, never from the current build or a live site.
const assert = require('node:assert/strict')
const { execFileSync } = require('node:child_process')
const { createHash } = require('node:crypto')
const fs = require('node:fs')
const path = require('node:path')

const fixtures = {
  V07: {
    object: '6763f60d105caed8bf97d22bac81ca1d77d7e1af:index.html',
    sha256: '41a69a4e6c7239b61aa3ac40e7a5ce5d15ffd3f3162b98e622fcf17c324c9bf4'
  },
  V10: {
    object: '16d1947f3408a12ac990ffc20a62200e045d6b1c:site/play.html',
    sha256: '93f701c34bfc2c1939912d767f9b79b9208a4ae8f9887af2a912906337a1fd1e'
  }
}

const env = { ...process.env }
fs.mkdirSync(path.join(__dirname, 'work'), { recursive: true })
for (const [key, { object, sha256 }] of Object.entries(fixtures)) {
  let bytes
  if (env[key]) {
    bytes = fs.readFileSync(env[key])
  } else {
    try {
      bytes = execFileSync('git', ['cat-file', 'blob', object],
        { cwd: __dirname, maxBuffer: 16 * 1024 * 1024 })
    } catch (cause) {
      throw new Error('Missing ' + object + '. Fetch full history or supply ' + key + '.', { cause })
    }
  }
  assert.equal(createHash('sha256').update(bytes).digest('hex'), sha256, 'Wrong original HTML for ' + key)
  if (!env[key]) {
    env[key] = path.join(__dirname, 'work', key + '.html')
    fs.writeFileSync(env[key], bytes)
  }
  console.log('Verified', key, object)
}

for (const test of ['qa-migrate11', 'qa-cross-save', 'qa-certificate', 'qa-parity']) {
  console.log('Running', test)
  execFileSync(process.execPath, [test + '.cjs'], { cwd: __dirname, env, stdio: 'inherit' })
}
