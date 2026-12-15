const fs=require('fs'),crypto=require('crypto'),path=require('path'),vm=require('vm');
const root=__dirname,target=path.join(root,'dist'),files=['index.html','manifest.webmanifest','icon.svg'];
const payload=fs.readFileSync(path.join(root,'index.html'));
if(!payload.length||payload.length>=1000000)throw Error('Android payload size invalid');
const html=payload.toString('utf8');
if(!html.includes('eternal.slot.')||!html.trimEnd().endsWith('</html>'))throw Error('Android payload incomplete');
const scripts=[...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
if(!scripts.length)throw Error('No game scripts');
for(const [,attrs,code] of scripts){if(/\bsrc\s*=/i.test(attrs))throw Error('External script not allowed');new vm.Script(code);}
const h=crypto.createHash('sha256');for(const f of [...files,'sw.js'])h.update(fs.readFileSync(path.join(root,f)));
fs.mkdirSync(target,{recursive:true});for(const f of files)fs.copyFileSync(path.join(root,f),path.join(target,f));
fs.writeFileSync(path.join(target,'sw.js'),fs.readFileSync(path.join(root,'sw.js'),'utf8').replace('__BUILD__',h.digest('hex').slice(0,16)));
const published=fs.readFileSync(path.join(target,'index.html'));if(!published.equals(payload))throw Error('Payload changed during build');
fs.writeFileSync(path.join(target,'android-release.json'),JSON.stringify({schema:1,path:'index.html',bytes:published.length,sha256:crypto.createHash('sha256').update(published).digest('hex')}));
console.log('Android and PWA built',target);
