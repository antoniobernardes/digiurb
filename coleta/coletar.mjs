import fs from 'node:fs'
import {pathToFileURL} from 'node:url'
import {quote} from './quote.mjs'
import {api,wait} from './http.mjs'
import fixed from './fixed.json' with {type:'json'}
import ceps from './ceps.json' with {type:'json'}
import backups from './reservas.json' with {type:'json'}
export const clock=()=>new Date(Date.now()-10800000).toISOString().slice(0,19)
export const read=f=>JSON.parse(fs.readFileSync(f))
export function save(f,v){
 fs.mkdirSync(f.slice(0,f.lastIndexOf('/')),{recursive:true})
 fs.writeFileSync(f+'.tmp',JSON.stringify(v))
 fs.renameSync(f+'.tmp',f)
}
export function validate(d){
 if(!d.start||d.start.slice(0,10)!==d.end.slice(0,10)||d.start>d.end||d.products.length!==6||new Set(d.products.map(x=>x.id)).size!==6||new Set(ceps).size!==197)throw Error('Janela ou cesta inválida')
 for(const p of d.products){
  if(!/^MLB\d+$/.test(p.id)||Object.keys(p.r).length!==197)throw Error('Anúncio incompleto')
  for(const c of ceps){
   const a=p.r[c]
   if(!a?.options?.length||!Number.isFinite(a.t)||a.t<0||!Number.isFinite(a.cost)||a.cost<0||a.v?.length!==6||!a.ts||(!a.p&&!a.f))throw Error('Cotação inválida '+p.id+' '+c)
  }
 }
}
function report(text){
 console.log(text)
 if(process.env.GITHUB_STEP_SUMMARY)fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,text+'\n\n')
}
export async function collect({get=api,pause=wait,now=clock,root='.',reserves=backups}={}){
 const dir=root+'/site/atlas/',file=root+'/.state/parcial.json',index=read(dir+'history.json')
 const prev=read(dir+(index.length?'history/'+index[0].id:'rodada22')+'.json')
 const start=now(),id='r'+start.replace(/\D/g,'')
 if(start<=prev.start)throw Error('A rodada deve ser posterior à última válida')
 let d=fs.existsSync(file)?read(file):null
 const key=JSON.stringify([fixed,reserves])
 if(!d||d.key!==key||d.start<=prev.start||d.start.slice(0,10)!==start.slice(0,10)||Date.parse(start+'Z')-Date.parse(d.start+'Z')>3600000)
  d={id,key,start,priorDate:prev.start,products:[],changes:[]}
 const total=()=>d.products.reduce((s,p)=>s+Object.keys(p.r).length,0)
 async function sample(p,c){
  if(now().slice(0,10)!==d.start.slice(0,10)||Date.parse(now()+'Z')-Date.parse(d.start+'Z')>3600000)throw Error('Janela de coleta encerrada')
  const ts=now()
  const raw=await get('/items/'+p.id+'/shipping_options?zip_code='+c.replace('-',''))
  if(!raw)return false
  p.r[c]=quote(raw,c,ts)
  return true
 }
 try{
  for(const f of fixed.slice(d.products.length)){
   let p
   for(const opt of [f,...(reserves[f.id]||[])]){
    if(opt!==f&&(!opt.approved||opt.group!==f.group||!opt.reason||!opt.priceAt||!opt.price||!opt.name||fixed.some(a=>a.id===opt.id)))continue
    if(!/^MLB\d+$/.test(opt.id)||d.products.some(x=>x.id===opt.id))continue
    const test={...opt,r:{}}
    if(await sample(test,ceps[0])){p=test;break}
   }
   if(!p)throw Error('Anúncio indisponível sem reserva aprovada '+f.id)
   if(p.id!==f.id)d.changes.push({from:f.id,to:p.id,reason:p.reason})
   const old=prev.products.find(x=>x.id===p.id)
   p.history=old?Object.fromEntries(ceps.map(c=>[c,[old.r[c].ts,old.r[c].t,old.r[c].cost]])):{}
   d.products.push(p);save(file,d);await pause(350)
  }
  for(const c of ceps)for(const p of d.products){
   if(p.r[c])continue
   if(!await sample(p,c))throw Error('Anúncio indisponível '+p.id+' '+c)
   if(total()%24===0){save(file,d);await pause(1200)}
   else await pause(300)
  }
  d.end=now()
  validate(d)
  if(Date.parse(d.end+'Z')-Date.parse(d.start+'Z')>3600000)throw Error('Janela ultrapassada')
  delete d.key
  save(dir+'history/'+d.id+'.json',d)
  save(dir+'history.json',[{id:d.id,start:d.start},...index])
  fs.rmSync(file,{force:true})
  report('Rodada '+d.start+' • 1.182/1.182 • 100% • substituições '+d.changes.length)
  return d
 }catch(e){
  save(file,d)
  const pending=ceps.filter(c=>d.products.length<6||d.products.some(p=>!p.r[c]))
  report('Coleta interrompida • '+total()+'/1182 • '+(total()/11.82).toFixed(1)+'% • '+pending.length+' CEPs pendentes. Última válida '+prev.start)
  throw e
 }
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)collect().catch(e=>{console.error(e.message);process.exitCode=1})
