// Uso: CASA_ID=... CASA_PASS=... node encrypt.mjs casa3d.html index.html
import { readFileSync, writeFileSync } from 'node:fs';
import { webcrypto as crypto } from 'node:crypto';

const [src = 'casa3d.html', out = 'index.html'] = process.argv.slice(2);
const id = process.env.CASA_ID, pass = process.env.CASA_PASS;
if (!id || !pass) { console.error('Imposta CASA_ID e CASA_PASS'); process.exit(1); }

const ITER = 600000;
const normId = v => v.normalize('NFKC').replace(/\s+/g, '').toLowerCase();
const normPass = v => v.normalize('NFKC').trim();
const enc = new TextEncoder();
const salt = crypto.getRandomValues(new Uint8Array(16));
const iv = crypto.getRandomValues(new Uint8Array(12));
const base = await crypto.subtle.importKey('raw', enc.encode(normId(id) + '\u0000' + normPass(pass)), 'PBKDF2', false, ['deriveKey']);
const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: ITER, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
const data = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(readFileSync(src, 'utf8'))));
const b64 = u => Buffer.from(u).toString('base64');

writeFileSync(out, `<!doctype html>
<html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>Casa 3D – Accesso</title>
<style>
body{margin:0;height:100vh;display:flex;align-items:center;justify-content:center;font-family:system-ui,sans-serif;background:linear-gradient(160deg,#dfe9f3,#b7c9d9)}
form{background:#fff;padding:28px;border-radius:14px;box-shadow:0 10px 30px #0002;width:min(320px,86vw);display:flex;flex-direction:column;gap:12px}
h1{margin:0 0 6px;font-size:20px}input{padding:11px;border:1px solid #bbb;border-radius:8px;font-size:16px}
button{padding:12px;border:0;border-radius:8px;background:#2d6cdf;color:#fff;font-size:16px;cursor:pointer}button:disabled{opacity:.6}
iframe{position:fixed;inset:0;width:100%;height:100%;border:0}
#err{color:#c0392b;font-size:14px;min-height:1em;margin:0}
</style></head><body>
<form id="f" autocomplete="on">
<h1>🏠 Casa 3D</h1>
<input id="u" name="username" placeholder="Identificativo" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" required>
<input id="p" name="password" type="password" placeholder="Password" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" required>
<label style="font-size:14px"><input type="checkbox" id="sp" style="width:auto;margin-right:6px">Mostra password</label>
<button id="b">Entra</button><p id="err"></p>
</form>
<script>
const P={salt:"${b64(salt)}",iv:"${b64(iv)}",iter:${ITER},data:"${b64(data)}"};
const d64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
document.getElementById('sp').onchange=e=>{document.getElementById('p').type=e.target.checked?'text':'password'};
document.getElementById('f').addEventListener('submit',async e=>{
  e.preventDefault();const b=document.getElementById('b'),err=document.getElementById('err');
  if(!crypto.subtle){err.textContent='Browser non supportato (serve HTTPS).';return}
  b.disabled=true;b.textContent='Verifica…';err.textContent='';
  const id=document.getElementById('u').value.normalize('NFKC').replace(/\\s+/g,'').toLowerCase();
  const pw=document.getElementById('p').value.normalize('NFKC').trim();
  let html;
  try{
    const enc=new TextEncoder();
    const base=await crypto.subtle.importKey('raw',enc.encode(id+'\\u0000'+pw),'PBKDF2',false,['deriveKey']);
    const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:d64(P.salt),iterations:P.iter,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['decrypt']);
    html=new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:d64(P.iv)},key,d64(P.data)));
  }catch(x){
    console.error(x);
    err.textContent=x&&x.name==='OperationError'?'Credenziali errate (identificativo letto: "'+id+'", password di '+pw.length+' caratteri).':'Errore: '+(x&&x.name)+' '+(x&&x.message||x);
    b.disabled=false;b.textContent='Entra';return;
  }
  const fr=document.createElement('iframe');
  fr.title='Casa 3D';fr.allow='fullscreen';fr.srcdoc=html;
  fr.onload=()=>{document.title='Casa 3D';fr.contentWindow.focus()};
  document.body.replaceChildren(fr);
});
</script></body></html>
`);
console.log('OK', out);
