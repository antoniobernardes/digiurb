'use strict'
const runs=new Map(),pilot='r20261221',labelTime=t=>date(t.slice(0,10))+' · '+t.slice(11,16)
let comparison=null,split=50,originalNames,matrix,googleData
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
  try{activate(await prepare(await loadRun(run.id)));return}
  catch{runs.delete(run.id);progressText='Não foi possível conferir a rodada mais recente. Exibindo a última disponível.'}
 }
}
async function loadRun(id){
 let r=runs.get(id)
 if(!r.products){r=await readData('history/'+id);if(!r||r.id!==id)throw Error();remember(r)}
 return r
}
async function switchRun(id){
 if(id===pilot){
  Object.values(files).forEach(u=>URL.revokeObjectURL(u))
  D=initial;live=null;rasters=[];files={};temporal=0
  brief.splice(0,6,...originalNames);legends[3]=['5 de 6','6 de 6']
 }else activate(await prepare(await loadRun(id)))
 comparison=null
 render()
}
function dateControls(tab){
 const list=sortedRuns(),active=live?.id||pilot
 const choices=list.map(x=>'<option value="'+x.id+'" '+(x.id===active?'selected':'')+'>'+labelTime(x.start)+'</option>').join('')
 $('title').insertAdjacentHTML('beforeend','<div class="row datebar"><label>Rodada <select id="runDate">'+choices+'</select></label>'+(tab===0?'<label>Comparar com <select id="against"><option value="">Sem comparação</option>'+list.filter(x=>x.id!==active).map(x=>'<option value="'+x.id+'" '+(comparison?.id===x.id?'selected':'')+'>'+labelTime(x.start)+'</option>').join('')+'</select></label>'+(comparison?'<label>Esquerda · '+labelTime(live?.start||runs.get(pilot).start)+' <input aria-label="Divisão do mapa" id="split" type="range" min="0" max="100" value="'+split+'"> '+labelTime(comparison.start)+' · Direita</label><small>Os pontos e o download usam a rodada da esquerda.</small>':''):'')+'<span role="status" id="dateMsg"></span></div>')
 const change=async fn=>{
  const msg=$('dateMsg');msg.textContent='Carregando…'
  document.querySelectorAll('.datebar select').forEach(el=>el.disabled=true)
  try{await fn()}catch{render();if($('dateMsg'))$('dateMsg').textContent='Falha ao carregar a rodada.'}
 }
 $('runDate').onchange=e=>change(()=>switchRun(e.target.value))
 if(!tab){
  $('against').onchange=e=>change(async()=>{
   const id=e.target.value
   if(!id)comparison=null
   else{
    const data=await loadRun(id),result=id===pilot?null:await prepare(data)
    if(result)Object.values(result.downloads).forEach(u=>URL.revokeObjectURL(u))
    comparison={id,start:data.start,urls:result?.urls||[]}
   }
   render()
  })
  if($('split'))$('split').oninput=e=>{split=+e.target.value;clipDates()}
 }
}
function clipDates(){
 const images=document.querySelectorAll('.datedOverlay')
 images.forEach((el,i)=>el.style.clipPath=i?'inset(0 0 0 '+split+'%)':'inset(0 '+(100-split)+'% 0 0)')
}
function paintDates(pics,bounds){
 for(const urls of comparison?[rasters,comparison.urls]:[rasters])
  L.imageOverlay(urls[layer]||'atlas/sintese-'+layer+'.png',bounds,{pane:'colors',className:comparison?'datedOverlay':''}).addTo(pics)
 clipDates()
}
function compareTimes(p,rows){
 const before=live.priorDate.slice(0,10),gap=(Date.parse(shot())-Date.parse(before))/86400000
 const valid=rows.filter(r=>Number.isFinite(r[2])&&Number.isFinite(r[3]))
 if(!valid.length){$('comp').textContent='Sem pares do mesmo anúncio e CEP na rodada anterior.';return}
 const diff=valid.map(x=>gap+x[3]-x[2])
 const predicted=(day,n)=>date(new Date(Date.parse(day)+n*86400000).toISOString().slice(0,10))
 $('comp').innerHTML='<p>Entrega mais rápida para o mesmo anúncio e CEP. Comparamos a data prometida em '+labelTime(live.priorDate)+' e '+labelTime(live.start)+' (Brasília). O prazo restante diminui com a passagem dos dias mesmo quando a data prometida se mantém.</p><div class="stats">'+['CEPs comparáveis','Data antecipada','Mesma data','Data adiada'].map((l,i)=>'<div><b>'+[valid.length,diff.filter(x=>x<0).length,diff.filter(x=>!x).length,diff.filter(x=>x>0).length][i]+'</b>'+l+'</div>').join('')+'</div>'+table(['CEP','Município','Previsão anterior','Previsão atual','Prazo anterior','Prazo atual','Frete anterior','Frete atual'],valid.map(([c,m,a,b])=>[c,m,predicted(before,a),predicted(shot(),b),days(a),days(b),money(p.history[c][2]),money(p.r[c].cost)]))
}
function monthlyPanel(){
 if(!matrix){$('view').insertAdjacentHTML('afterbegin','<p>Matriz indisponível. As cotações foram preservadas.</p>');return}
 const sizes=['Pequeno','Médio','Grande'],price=x=>x.price<=250?0:x.price<=2500?1:2
 const cells=sizes.map((s,i)=>[s,...sizes.map((_,j)=>matrix.items.filter(x=>x.size===i&&price(x)===j).map(x=>'<a target="_blank" rel="noopener" href="'+safe(x.source)+'">'+safe(x.name)+' · #'+x.rank+'</a><br>'+money(x.price)).join('<br>')||'Sem candidato verificado')])
 $('view').insertAdjacentHTML('afterbegin','<section class="box"><h2>Buscas no Google Brasil</h2><div id="trends" role="status"></div><p><a href="'+matrix.source+'" target="_blank" rel="noopener">'+matrix.period+'</a> · Referência provisória. As posições são do Google e os preços são de anúncios indexados do Mercado Livre consultados em 22/12. Os portes são estimados.</p>'+table(['Porte','Até R$ 250','Acima de R$ 250 até R$ 2.500','Acima de R$ 2.500'],cells)+'<p>Oito combinações com cotação no CEP de controle 18020-100. Para comparar portes na faixa média, os candidatos são Kindle, Air Fryer e pneu. Para comparar preços no pequeno porte, são fone Bluetooth, Galaxy A17 e iPhone 17. Os mapas continuam com os seis anúncios do piloto até a validação da próxima cesta.</p><button class="btn" id="matrixCsv">Baixar matriz CSV</button></section>')
 $('matrixCsv').onclick=()=>saveRows('matriz-google-2026.csv',[['periodo','ranking','porte','produto','preco_referencia_brl','anuncio','fonte','google'],...matrix.items.map(x=>[matrix.period,x.rank,sizes[x.size],x.name,x.price,x.id,x.source,matrix.source])])
 showMonthly()
}
function showMonthly(error=''){
 if(!$('trends'))return
 const g=googleData
 $('trends').innerHTML='<p>'+safe(error)+(g?' Última consulta disponível · '+date(g.from)+' a '+date(g.to)+' · Interesse relativo no Google Shopping, de 0 a 100.':' Sem ranking mensal validado. A consulta de 22/12/2026 retornou HTTP 429.')+' <a href="https://trends.google.com/trends/explore?geo=BR&amp;date=today%201-m&amp;gprop=froogle" target="_blank" rel="noopener">Google Trends</a></p>'+(g?table(['Termo','Índice'],g.terms.map(t=>[safe(t.query),t.value])):'')
}
function saveRows(name,rows){
 const a=document.createElement('a');a.href=csvUrl(rows);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
async function historyPage(){
 const view=$('view')
 view.innerHTML='<section class="box"><h2>Mercado Livre · rodadas semanais e extras</h2><p>Horário de Brasília. As datas de entrega são estimativas do Mercado Livre.</p><div id="logRuns">Carregando…</div></section><section class="box"><h2>Google Brasil · revisão mensal</h2><p>22/12/2026 · A consulta de 22/11 a 21/12 retornou HTTP 429. A referência de janeiro a outubro foi mantida separada da série mensal.</p><div id="trends"></div><a href="#produtos">Ver matriz e fontes</a></section>'
 showMonthly()
 const target=$('logRuns'),list=sortedRuns()
 const entries=await Promise.all(list.map(x=>loadRun(x.id).catch(()=>null)))
 if(!target.isConnected)return
 target.innerHTML=table(['Rodada','Anúncios','CEPs','Consultas','Substituições',''],entries.map((x,i)=>{
  if(!x)return [labelTime(list[i].start),'Indisponível','','','','']
  const old=entries[i+1],added=x.products.filter(p=>!old?.products.some(o=>o.id===p.id))
  return [labelTime(x.start),x.products.length,Object.keys(x.products[0].r).length,br(x.products.reduce((a,p)=>a+Object.keys(p.r).length,0)),!old?'—':added.map(p=>safe(p.name)).join(', ')||'Nenhuma','<button class="btn" data-open="'+i+'">Mapa</button> <button class="btn" data-file="'+i+'">CSV</button>']
 }))
 target.querySelectorAll('[data-open]').forEach(b=>b.onclick=async()=>{await switchRun(entries[b.dataset.open].id);location.hash='mapa'})
 target.querySelectorAll('[data-file]').forEach(b=>b.onclick=()=>{
  const x=entries[b.dataset.file],a=document.createElement('a')
  a.download='rodada-'+x.start.replaceAll(':','')+'.csv'
  a.href=x.id===pilot?'atlas/rodada.csv':exportFiles(x,synthesize(x.products,Object.keys(initial.ceps)))['rodada.csv']
  a.click()
 })
}
