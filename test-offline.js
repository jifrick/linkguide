const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assets=require('./asset-manifest');const handlers={};const saved=new Map();let disconnected=false;
function url(p){return new URL(typeof p==='string'?p:p.url,'https://example.test/').href;}
const caches={open:async name=>({addAll:async files=>{for(let a of files){let p=a==='./'?'index.html':a.slice(2);assert(fs.existsSync(path.join(__dirname,p)),'missing '+p);let type=p.endsWith('.mp3')?'audio/mpeg':'text/plain';saved.set(url(a),new Response(fs.readFileSync(path.join(__dirname,p)),{headers:{'Content-Type':type}}))}}}),keys:async()=>[assets.cacheName,'linkguide-old','unrelated'],delete:async k=>{assert.equal(k,'linkguide-old');return true},match:async req=>saved.get(url(req))?.clone()};
const ctx={LinkGuideAssets:assets,caches,URL,Response,fetch:async req=>{if(disconnected)throw Error('simulated no network');return new Response('network');},importScripts:()=>{},self:{location:{origin:'https://example.test'},addEventListener:(name,fn)=>{handlers[name]=fn},skipWaiting:()=>Promise.resolve(),clients:{claim:()=>Promise.resolve()}}};
vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(__dirname,'sw.js'),'utf8'),ctx);
async function life(name){let p;handlers[name]({waitUntil:x=>p=x});await p}
async function request(p,options={}){let result;handlers.fetch({request:{url:url(p),method:'GET',mode:options.mode||'same-origin',headers:new Headers(options.range?{Range:options.range}:{})},respondWith:x=>result=x});return result}
(async()=>{await life('install');assert.equal(saved.size,assets.files.length);await life('activate');disconnected=true;
let r=await request('./index.html');assert.equal(r.status,200);assert((await r.text()).includes('LinkGuide'));
for(const a of assets.files.filter(x=>x.endsWith('.mp3'))){let r=await request(a,{range:'bytes=0-199'});assert.equal(r.status,206);assert.equal((await r.arrayBuffer()).byteLength,200);}
let r2=await request('./audio/setup-1.mp3',{range:'bytes=-100'});assert.equal(r2.status,206);assert.equal((await r2.arrayBuffer()).byteLength,100);
let invalid=await request('./audio/setup-1.mp3',{range:'bytes=999999999-'});assert.equal(invalid.status,416);
let fallback=await request('./not-found',{mode:'navigate'});assert.equal(fallback.status,200);
assert((await fallback.text()).includes('LinkGuide'));let uncached=await request('./not-found');assert.equal(uncached.type,'error');console.log('PASS: '+assets.files.length+' files cached, offline navigation and all 15 audio ranges served, suffix ranges, invalid ranges, uncached fallback handled. Simulated network failure; not a real device test.');})().catch(e=>{console.error(e);process.exitCode=1})
