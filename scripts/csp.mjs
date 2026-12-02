// Calcula o hash dos scripts inline de dist/index.html e grava o nginx.conf final (usado no Dockerfile).
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
const html = readFileSync('dist/index.html', 'utf8')
const hashes = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(
  (m) => `'sha256-${createHash('sha256').update(m[1]).digest('base64')}'`,
)
const conf = readFileSync('nginx.conf.template', 'utf8').replace('__SCRIPT_HASHES__', hashes.join(' '))
writeFileSync('nginx.conf', conf)
console.log('nginx.conf gerado com', hashes.length, 'hashes')
