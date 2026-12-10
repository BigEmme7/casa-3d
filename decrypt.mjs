// Uso: CASA_ID=... CASA_PASS=... node decrypt.mjs index.html casa3d.html
import { readFileSync, writeFileSync } from 'node:fs';
import { webcrypto as crypto } from 'node:crypto';

const [src = 'index.html', out = 'casa3d.html'] = process.argv.slice(2);
const id = process.env.CASA_ID, pass = process.env.CASA_PASS;
if (!id || !pass) { console.error('Imposta CASA_ID e CASA_PASS'); process.exit(1); }

const m = readFileSync(src, 'utf8').match(/const P=\{salt:"([^"]+)",iv:"([^"]+)",iter:(\d+),data:"([^"]+)"\}/);
if (!m) { console.error('Payload cifrato non trovato in', src); process.exit(1); }
const [, salt, iv, iter, data] = m;

const normId = v => v.normalize('NFKC').replace(/\s+/g, '').toLowerCase();
const normPass = v => v.normalize('NFKC').trim();
const d64 = s => Buffer.from(s, 'base64');
const enc = new TextEncoder();
const base = await crypto.subtle.importKey('raw', enc.encode(normId(id) + '\u0000' + normPass(pass)), 'PBKDF2', false, ['deriveKey']);
const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: d64(salt), iterations: +iter, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
let html;
try {
  html = new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: d64(iv) }, key, d64(data)));
} catch {
  console.error('Credenziali errate'); process.exit(1);
}
writeFileSync(out, html);
console.log('OK', out);
