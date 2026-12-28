'use strict'
let running=false,progressText='',live=null,rasters=[],files={},initial,gridPromise
const safe=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))
const shot=()=>live?.start.slice(0,10)||'2026-12-21'
const stamp=()=>shot().replaceAll('-','')
const windowLabel=()=>live?live.start.slice(11,16)+' às '+live.end.slice(11,16):'21h33 às 21h39'
const support=(k,num)=>Object.values(D.summary).filter(x=>x.n[k]===num).length
function controls(){
 $('view').insertAdjacentHTML('afterbegin','<div id="updatePanel"></div>')
 monthlyPanel()
}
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
async function prepare(data){
 if(data.products.length!==6||data.products.some(p=>Object.keys(p.r).length!==197))throw Error('Rodada incompleta.')
 const {order,grid}=await (gridPromise??=loadGrid().catch(e=>{gridPromise=null;throw e}))
 const s=synthesize(data.products,order),colors=initial.colors.slice()
 colors[3]=initial.colors[0].slice()
 const urls=[]
 for(let k=0;k<6;k++){
  const canvas=document.createElement('canvas')
  canvas.width=initial.W;canvas.height=initial.H
  const raster=pixels(grid,order.map(c=>s[c].v[k]),k,colors[k])
  canvas.getContext('2d').putImageData(new ImageData(raster,canvas.width,canvas.height),0,0)
  urls.push(canvas.toDataURL())
  await new Promise(resolve=>setTimeout(resolve,0))
 }
 return {data,urls,colors,s}
}
function activate({data,urls,colors,s}){
 live=data;rasters=urls
 D={...initial,products:data.products,summary:s,colors}
 brief.splice(0,6,...data.products.map(p=>safe(p.name)))
 legends[3]=Array.from({length:7},(_,i)=>i+' de 6')
 temporal=1
}
async function boot(){
 initial=await fetch('atlas/base.json?v=96').then(r=>r.json())
 initial.colors=[["#FFF1E4","#FAD9B9","#F6BA86","#EF964D","#D97220","#AD4B09","#743005"],["#FFF1E4","#FAD9B9","#F6BA86","#EF964D","#D97220","#AD4B09","#743005"],["#FFF1E4","#F6BA86","#EF964D","#AD4B09","#743005"],["#AD4B09","#743005"],["#FFF1E4","#F6BA86","#EF964D","#AD4B09","#743005"],["#FFF1E4","#F6BA86","#EF964D","#AD4B09","#743005"]]
 D=initial
 await startProtocol()
 atlasReady=true
 document.addEventListener('visibilitychange',refreshVisibleMap)
 window.addEventListener('pageshow',e=>{if(e.persisted)refreshVisibleMap()})
 setInterval(refreshVisibleMap,300000)
 if(isScientific())render()
}
