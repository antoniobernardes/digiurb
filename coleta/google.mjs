import fs from 'node:fs'
import {pathToFileURL} from 'node:url'
import {clock as iso,read,save} from './coletar.mjs'
function fail(message,status){throw Object.assign(Error(message),{status})}
export async function googleReport(root="."){
 const day=n=>new Date(Date.parse(iso()+'Z')-86400000*n).toISOString().slice(0,10)
 const from=day(30),to=day(1),time=from+' '+to
 const key=root+'/site/atlas/trends/'+to+'.json',prior=fs.existsSync(key)?read(key):null
 if(prior)return prior
 async function trends(route,req,token){
  const q=new URLSearchParams({hl:'pt-BR',tz:'180',req:JSON.stringify(req)})
  if(token)q.set('token',token)
  const res=await fetch('https://trends.google.com/trends/api/'+route+'?'+q,{redirect:'error',signal:AbortSignal.timeout(15000)})
  if(!res.ok)fail('Google Trends indisponível (HTTP '+res.status+').',res.status===429?429:502)
  const raw=await res.text()
  return JSON.parse(raw.slice(raw.indexOf('{')))
 }
 const page=await trends('explore',{comparisonItem:[{keyword:'',geo:'BR',time}],category:0,property:'froogle'})
 const widget=page.widgets?.find(w=>w.id==='RELATED_QUERIES')
 if(!widget?.token)fail('Google Trends não forneceu consultas para este período.')
 const result=await trends('widgetdata/relatedsearches',widget.request,widget.token)
 const terms=result.default?.rankedList?.[0]?.rankedKeyword?.filter(q=>q.query&&Number.isFinite(q.value)).map(({query,value})=>({query,value}))
 if(!terms?.length)fail('Sem termos mensais verificáveis.')
 const data={from,to,terms,checked:iso()}
 save(key,data)
 save(root+'/site/atlas/google.json',data)
 return data
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)googleReport().then(d=>console.log('Consultas do Google Shopping',d.from,d.to,d.terms.length)).catch(e=>{console.error('Revisão mensal pendente. Cesta preservada.',e.status||'Falha de acesso');process.exitCode=1})
