'use strict'
let running=false,progressText='',live=null,rasters=[],files={},initial,gridPromise
const safe=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))
const shot=()=>live?.start.slice(0,10)||'2026-12-21'
const stamp=()=>shot().replaceAll('-','')
const windowLabel=()=>live?live.start.slice(11,16)+' às '+live.end.slice(11,16):'21h33 às 21h39'
const support=(k,num)=>Object.values(D.summary).filter(x=>x.n[k]===num).length
function controls(){monthlyPanel()}
async function readData(file){
 const r=await fetch('atlas/'+file+'.json',{cache:'no-store'})
 if(!r.ok)throw Error('Rodada indisponível.')
 return r.json()
}
async function loadGrid(){
 const [order,grid]=await Promise.all([fetch('atlas/order.json').then(r=>r.json()),fetch('atlas/pesos.gzbin')])
 const buffer=await new Response(grid.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
 return {order,grid:makeGrid(buffer,initial.W*initial.H)}
}
function csvUrl(rows){
 const cell=x=>{let v=String(x??'');if(typeof x==='number')v=v.replace('.',',');else if(/^\s*[=+@-]/.test(v))v="'"+v;return '"'+v.replaceAll('"','""')+'"'}
 return URL.createObjectURL(new Blob(['\ufeff'+rows.map(r=>r.map(cell).join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'}))
}
function exportFiles(data,s){
 const a=[['produto','anuncio','categoria','posicao','id_ranking','preco_referencia_brl','data_preco','pagamento','fonte','cep','municipio','consulta_brasilia','gratis_data','paga_data','gratis_dias','paga_dias','paga_brl','tem_gratis','ganho_dias','custo_por_dia_brl','rapida_dias','rapida_brl','url_oferta','pontos_vinculados']]
 const b=[['anuncio','cep','municipio','consulta_brasilia','data_prevista','frete_brl','offset_data','metodo']]
 const c=[['cep','municipio','prazo_gratis_dias','prazo_pago_dias','frete_pago_brl','produtos_com_gratis','ganho_dias','custo_por_dia_brl','n_gratis','n_pago','n_preco','n_total','n_comparaveis','n_antecipados']]
 for(const [cep,q] of Object.entries(s)){
  const city=initial.ceps[cep].m
  c.push([cep,city,...q.v,...q.n])
  for(const p of data.products){
   const r=p.r[cep],ts=data.start.slice(0,10)+'T'+r.ts+'-03:00'
   a.push([p.name,p.id,p.category,p.rank,p.rankId,p.price,p.priceAt,p.payment,p.source,cep,city,ts,r.f?.[0],r.p?.[0],...r.v,r.t,r.cost,offerUrl(p.id),initial.ceps[cep].p.length])
   for(const o of r.options)b.push([p.id,cep,city,ts,...o])
  }
 }
 return {'rodada.csv':csvUrl(a),'domicilio.csv':csvUrl(b),'sintese.csv':csvUrl(c)}
}
async function prepare(data){
 if(data.products.length!==6||data.products.some(p=>Object.keys(p.r).length!==197))throw Error('Rodada incompleta.')
 const {order,grid}=await (gridPromise??=loadGrid().catch(e=>{gridPromise=null;throw e}))
 const s=synthesize(data.products,order),colors=initial.colors.slice()
 colors[3]=['#b44942','#e88355','#f6c770','#f3e490','#badbad','#84caba','#005850']
 const urls=[]
 for(let k=0;k<6;k++){
  const canvas=document.createElement('canvas')
  canvas.width=initial.W;canvas.height=initial.H
  const raster=pixels(grid,order.map(c=>s[c].v[k]),k,colors[k])
  canvas.getContext('2d').putImageData(new ImageData(raster,canvas.width,canvas.height),0,0)
  urls.push(canvas.toDataURL())
  await new Promise(resolve=>setTimeout(resolve,0))
 }
 for(const p of data.products)if(!p.history){
  const prev=data.priorDate==='2026-12-21T21:33:35'&&initial.products.find(x=>x.id===p.id)
  p.history=prev?Object.fromEntries(order.map(c=>[c,[prev.r[c].ts,prev.r[c].t,prev.r[c].cost]])):{}
 }
 return {data,urls,colors,s,downloads:exportFiles(data,s)}
}
function activate({data,urls,colors,s,downloads}){
 Object.values(files).forEach(u=>URL.revokeObjectURL(u))
 live=data;files=downloads;rasters=urls
 D={...initial,products:data.products,summary:s,colors}
 brief.splice(0,6,...data.products.map(p=>safe(p.name)))
 legends[3]=Array.from({length:7},(_,i)=>i+' de 6')
 temporal=1
}
async function boot(){
 initial=await fetch('atlas/base.json').then(r=>r.json())
 D=initial
 await startProtocol()
 window.addEventListener('hashchange',render);render()
}
