import {execFileSync} from 'node:child_process'
const env=process.env
let token=env.MELI_ACCESS_TOKEN,renewed=false
async function renew(){
 const {MELI_CLIENT_ID:client_id,MELI_CLIENT_SECRET:client_secret,MELI_REFRESH_TOKEN:refresh_token,ROTATION_TOKEN,GITHUB_REPOSITORY}=env
 if(renewed||![client_id,client_secret,refresh_token,ROTATION_TOKEN,GITHUB_REPOSITORY].every(Boolean))throw Error('401 • Autorização pendente')
 renewed=true
 const r=await fetch('https://api.mercadolibre.com/oauth/token',{method:'POST',body:new URLSearchParams({grant_type:'refresh_token',client_id,client_secret,refresh_token}),redirect:'error',signal:AbortSignal.timeout(18000)})
 if(!r.ok)throw Error('Renovação recusada '+r.status)
 const data=await r.json()
 if(!data.refresh_token||!data.access_token)throw Error('Renovação inválida')
 for(const name of ['refresh_token','access_token']){
  try{execFileSync('gh',['secret','set','MELI_'+name.toUpperCase(),'--repo',GITHUB_REPOSITORY],{env:{PATH:env.PATH,HOME:env.HOME,GH_TOKEN:ROTATION_TOKEN},input:data[name],stdio:['pipe','ignore','ignore']})}
  catch{throw Error('Falha ao guardar token renovado. Verifique a autorização antes de retomar.')}
 }
 token=data.access_token
}
export const wait=ms=>new Promise(r=>setTimeout(r,ms))
export async function api(path,request=fetch,pause=wait){
 let last
 for(let i=0;i<4;i++){
  let r
  try{
   r=await request('https://api.mercadolibre.com'+path,{headers:token?{Authorization:'Bearer '+token}:{},redirect:'error',signal:AbortSignal.timeout(18000)})
   if(r.ok)return await r.json()
  }catch{r=null}
  last=r?.status||0
  if(last===401){if(i===3)break;await renew();continue}
  if(last===404)return null
  if(![0,408,424,429,500,502,503,504].includes(last)||i===3)break
  const value=r?.headers?.get('retry-after')
  const delay=value?(Number.isFinite(+value)?1000*Number(value):Date.parse(value)-Date.now()):0
  if(delay>180000)break
  await pause(Math.max(delay||0,(last===429?30000:2000)*2**i)+Math.random()*500)
 }
 throw Error('Mercado Livre • '+(last||'falha de rede'))
}
