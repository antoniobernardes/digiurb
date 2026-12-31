'use strict'
const runs=new Map(),pilot='r20261221',labelTime=t=>date(t.slice(0,10))+' · '+t.slice(11,16)
let originalNames,matrix,googleData
function remember(data){runs.set(data.id,data)}
const sortedRuns=()=>[...runs.values()].sort((a,b)=>b.start.localeCompare(a.start))
async function startProtocol(){
 originalNames=brief.slice()
 remember({id:pilot,start:'2026-12-21T21:33:35',products:initial.products})
 try{remember(await readData('rodada22'))}catch{progressText='Não foi possível conferir a rodada de 22/12/2026.'}
 matrix=await readData('matriz').catch(()=>null)
 const [history,google]=await Promise.all(['history','google'].map(p=>readData(p).catch(()=>null)))
 googleData=google
 if(Array.isArray(history))for(const row of history){
  if(/^r[0-9]{14}$/.test(row.id)&&/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d$/.test(row.start))remember({id:row.id,start:row.start})
 }
 for(const run of sortedRuns().filter(x=>x.id!==pilot)){
  try{latestMap=await prepare(await loadRun(run.id));activate(latestMap);return}
  catch{runs.delete(run.id);progressText='Não foi possível conferir a rodada mais recente. Exibindo a última disponível.'}
 }
}
async function loadRun(id){
 let r=runs.get(id)
 if(!r.products){r=await readData('history/'+id);if(!r||r.id!==id)throw Error();remember(r)}
 return r
}
function paintDates(pics,bounds){
 const raster=L.imageOverlay(rasters[layer]||'atlas/sintese-'+layer+'.png?v=96',bounds,{pane:'colors'}).addTo(pics)
 if(selectedCities.size)raster.getElement().style.clipPath='url(#cityMask)'
}
function monthlyPanel(){
 if(!matrix)return
 const sizes=['Pequeno','Médio','Grande'],price=x=>x.price<=250?0:x.price<=2500?1:2
 const cells=sizes.map((s,i)=>[s,...sizes.map((_,j)=>matrix.items.filter(x=>x.size===i&&price(x)===j).map(x=>'<div class="item"><img src="intro/prod'+matrix.items.indexOf(x)+'.jpg" alt=""><div><a target="_blank" rel="noopener" href="'+safe(x.source)+'">'+safe(x.name)+'</a><strong>'+money(x.price)+'</strong><span class="rank">#'+x.rank+'</span></div></div>').join('')||'Sem candidato verificado')])
 const checked=googleData?.checked?.slice(0,10)
 const dates='<div class="matrixDates"><span>'+(checked?'Google':'Google (tentativa)')+' · <strong>'+date(checked||'2026-12-22')+'</strong></span><span>Plataforma A · <strong>'+date(shot())+'</strong></span></div>'
 $('updatePanel').insertAdjacentHTML('afterend','<section class="box catalog">'+table(['Porte','Até R$ 250','Acima de R$ 250 até R$ 2.500','Acima de R$ 2.500'],cells)+dates+'<small>Imagens ilustrativas.</small></section>')
 const grid=document.querySelector('.catalog table')
 for(const row of grid.tBodies[0].rows){
  const scale=[0.54,0.76,1][row.sectionRowIndex]
  row.cells[0].insertAdjacentHTML('afterbegin',`<svg class="parcel" aria-hidden="true" viewBox="0 0 54 54" fill="none" stroke="currentColor" stroke-linejoin="round">
   <g transform="translate(27 51) scale(${scale})" stroke-width="${1.8/scale}">
    <path d="M-22-35 0-46 22-35 22-12 0 0-22-12Z" fill="#fff4e9"/>
    <path d="M-22-35 0-24 22-35 M0-24V0"/>
    <path d="M-11-40.5 11-29.5V-21" stroke="#e96d1c" stroke-width="${3/scale}"/>
   </g></svg>`)
  for(const cell of [...row.cells].slice(1)){
   const caption=document.createElement('span')
   caption.className='priceBand'
   caption.setAttribute('aria-hidden','true')
   caption.textContent=grid.tHead.rows[0].cells[cell.cellIndex].textContent
   const contents=document.createElement('div')
   contents.className='cellContents'
   contents.append(...cell.childNodes)
   cell.append(caption,contents)
  }
 }
}

let latestMap=null,checkingMap=false
const onMaps=()=>location.hash==='#mapa'
async function refreshVisibleMap(){
 if(checkingMap||!onMaps()||document.hidden)return
 checkingMap=true
 try{
  const history=await readData('history')
  for(const row of history.filter(r=>/^r[0-9]{14}$/.test(r.id)&&r.start>(live?.start||'')).sort((a,b)=>b.start.localeCompare(a.start))){
   try{
    const data=await readData('history/'+row.id)
    if(data.id!==row.id||data.start!==row.start)continue
    latestMap=await prepare(data)
    if(onMaps()){activate(latestMap);render()}
    break
   }catch{}
  }
 }catch{}finally{checkingMap=false}
}

