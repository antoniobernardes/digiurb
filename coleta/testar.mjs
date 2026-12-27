import {api} from './http.mjs'
import {collect,validate,read} from './coletar.mjs'
import {googleReport} from './google.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import {gunzipSync} from 'node:zlib'
import {synthesize,makeGrid,pixels} from '../site/synthesis.js'
const pause=async()=>{}
let count=0
const ok=await api('/',async()=>++count===1?new Response('',{status:429}):Response.json({ok:true}),pause)
assert(ok.ok&&count===2)
await assert.rejects(api('/',async()=>new Response('',{status:403}),pause),/403/)
await assert.rejects(api('/',async()=>new Response('',{status:503}),pause),/503/)
assert.equal(await api('/',async()=>new Response('',{status:404}),pause),null)
const root=fs.mkdtempSync(os.tmpdir()+'/digiurb-'),now=()=> '2090-01-04T09:12:00'
try{
 const dir=root+'/site/atlas/'
 fs.mkdirSync(dir,{recursive:true})
 for(const f of ['rodada22.json','google.json'])fs.copyFileSync('site/atlas/'+f,dir+f)
 fs.writeFileSync(dir+'history.json','[]')
 let n=0
 const get=async path=>{
  if(++n===27)throw Error('429')
  return {destination:{zip_code:path.split('=').pop()},options:[{currency_id:'BRL',shipping_option_type:'address',cost:0,estimated_delivery_time:{date:'2090-01-07'}}]}
 }
 await assert.rejects(collect({root,now,get,pause}),/429/)
 assert.deepEqual(read(dir+'history.json'),[])
 const d=await collect({root,now,get,pause})
 assert.equal(n,1183)
 assert.equal(d.products[0].r['18020-100'].t,3)
 assert.equal(read(dir+'history.json').length,1)
 delete d.products[0].r['18020-100']
 assert.throws(()=>validate(d))
 const last=read(dir+'google.json')
 global.fetch=async()=>new Response('',{status:429})
 await assert.rejects(googleReport(root),/429/)
 assert.deepEqual(last,read(dir+'google.json'))
 console.log('OK • pausa, retomada, validação, 403, 404, 429, 503, preservação do Google')
}finally{fs.rmSync(root,{recursive:true,force:true})}
const prefix='site/atlas/',base=read(prefix+'base.json'),order=read(prefix+'order.json')
const buf=gunzipSync(fs.readFileSync(prefix+'pesos.gzbin'))
const grid=makeGrid(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.length),base.W*base.H)
const current=read(prefix+'history.json')[0]
const live=read(prefix+(current?'history/'+current.id:'rodada22')+'.json')
validate(live)
assert.equal(Object.values(base.ceps).flatMap(x=>x.p).length,500)
const summary=synthesize(live.products,order)
for(let i=0;i<6;i++){
 const colors=i===3?['#b44942','#e88355','#f6c770','#f3e490','#badbad','#84caba','#005850']:base.colors[i]
 const image=pixels(grid,order.map(c=>summary[c].v[i]),i,colors)
 assert.equal(image.length,base.W*base.H*4)
 if(i<4)assert(image.some((v,j)=>j%4===3&&v>0))
}
for(const f of ['site/atlas.js','site/protocol.js','site/update.js'])assert(!fs.readFileSync(f,'utf8').includes('/api/'))
console.log('OK • seis mapas e 1.182 cotações da última rodada publicada')
for(const f of ['site/atlas/rodada.csv','site/atlas/sintese.csv','site/atlas/domicilio.csv'])assert(!fs.existsSync(f),'CSV não deve estar no atlas público: '+f)
for(const f of ['site/atlas.js','site/regional.js','legado.html'])assert(!/\.download\s*=|id="(?:exportMap|rjCSV|rjCoverage|saveCSV|saveGeo)"/.test(fs.readFileSync(f,'utf8')),'Exportação pública: '+f)
assert(!fs.readFileSync('site/locations.js','utf8').includes('locationsByCep'))
const all=order.flatMap(c=>base.ceps[c].p)
for(const p of all)for(let k=0;k<2;k++){
 const offset=(p[k]-all[0][k])/5
 assert(Math.abs(offset-Math.round(offset))<1e-6,'Coordenadas públicas fora da grade')
}
assert(!fs.existsSync('site/.state'))
assert(fs.readFileSync('site/retorno.html').equals(fs.readFileSync('retorno.html')))
console.log('OK • grade pública de 1 km e retorno OAuth')
