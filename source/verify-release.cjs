// Compare the exact bytes a player would download. Never refresh site/ in CI.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { createHash } = require('node:crypto')

const digest = data => createHash('sha256').update(data).digest('hex')
const built = fs.readFileSync(path.join(__dirname, 'outputs/Blind-Port-11.html'))
const published = fs.readFileSync(path.join(__dirname, '../site/play.html'))
assert(built.equals(published),
  'Stale site/play.html. Check the build, then copy outputs/Blind-Port-11.html to ../site/play.html.\n' +
  'Built SHA256 ' + digest(built) + '\nSite SHA256  ' + digest(published))

const home = fs.readFileSync(path.join(__dirname, '../site/index.html'), 'utf8')
const version = built.toString('utf8', 0, 1024).match(/<title>[^<]*?\b(\d+\.\d+\.\d+)\b[^<]*<\/title>/)?.[1]
assert(version, 'Missing game version in the title')
assert(home.includes('V' + version + ' '), 'Homepage version differs from the game')
const links = home.match(/<a\b[^>]*\bhref="\.\/play\.html"[^>]*>/g) || []
assert(links.some(link => !/\bdownload\b/.test(link)), 'Missing play link')
assert(links.some(link => link.includes('download="Blind-Port-' + version + '.html"')),
  'Missing or stale offline download on homepage')
assert.match(home, />601<\/b>种货物/, 'Incorrect catalogue size on homepage')
console.log('PASS homepage, download and exact game build', version, digest(built))
