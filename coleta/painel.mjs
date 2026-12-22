import {read} from './coletar.mjs'
import fs from 'node:fs'
import http from 'node:http'
import {spawn} from 'node:child_process'
import {randomUUID} from 'node:crypto'
const host='127.0.0.1:8787',csrf=randomUUID()
let busy=false,status='Aguardando comando local.'
const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
http.createServer((req,res)=>{
 res.setHeader('Cache-Control','no-store')
 res.setHeader('Content-Security-Policy',"default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'")
 if(req.headers.host!==host){res.writeHead(403);return res.end()}
 if(req.method==='POST'){
  const op=req.url.slice(1)
  if(!['coletar','google','testar'].includes(op)||req.headers.origin!=='http://'+host||busy){res.writeHead(403);return res.end()}
  let raw=''
  req.on('data',x=>{raw+=x;if(raw.length>1000)req.destroy()})
  req.on('end',()=>{
   if(new URLSearchParams(raw).get('csrf')!==csrf||busy){res.writeHead(403);return res.end()}
   busy=true;status='Executando '+op
   const p=spawn(process.execPath,['coleta/'+op+'.mjs'],{stdio:'inherit'})
   p.on('close',code=>{busy=false;status=code?'Falha. Confira o terminal.':'Concluído localmente.'})
   res.writeHead(303,{Location:'/'});res.end()
  })
  return
 }
 const list=read('site/atlas/history.json')
 const last=read('site/atlas/'+(list.length?'history/'+list[0].id:'rodada22')+'.json')
 const pending=fs.existsSync('.state/parcial.json')?read('.state/parcial.json'):null
 const g=read('site/atlas/google.json')
 const n=pending?.products.reduce((a,p)=>a+Object.keys(p.r).length,0)||0
 const missing=pending?read('coleta/ceps.json').filter(c=>pending.products.length<6||pending.products.some(p=>!p.r[c])):[]
 res.setHeader('Content-Type','text/html;charset=utf-8')
 res.end(`<!doctype html><html lang="pt-BR"><meta charset="utf-8">${busy?'<meta http-equiv="refresh" content="6">':''}<title>Digi.Urb · Administração</title><style>body{font:17px system-ui;max-width:820px;margin:6% auto;padding:16px;background:#f7f8fa}section{background:white;padding:24px;border-top:4px solid #ff7300}form{display:inline-block}button{padding:12px;border:none;border-radius:6px;margin:4px;font-weight:bold;cursor:pointer}</style><h1>Digi.Urb · Administração local</h1><section><h2>${status}</h2><p>Última rodada válida · ${safe(last.start)} · 1.182 cotações</p><p>Google · ${safe(g?.checked||'Sem consulta mensal validada')}</p><p>${pending?n+' de 1.182 · '+(n/11.82).toFixed(1)+'%':'Sem coleta parcial'}</p><details><summary>CEPs pendentes · ${missing.length}</summary>${safe(missing.join(', '))}</details><p>Substituições na última rodada · ${safe(last.changes?.map(x=>x.from+' → '+x.to).join(', ')||'Nenhuma')}</p>${Object.entries({coletar:'Coletar ou retomar',google:'Consultar Google',testar:'Testar sem coletar'}).map(([op,label])=>'<form action="/'+op+'" method="post"><input type="hidden" name="csrf" value="'+csrf+'"><button '+(busy?'disabled':'')+'>'+label+'</button></form>').join('')}</section><p>As operações afetam esta cópia local. A publicação é separada.</p></html>`)
}).listen(8787,'127.0.0.1',()=>console.log('http://'+host))
