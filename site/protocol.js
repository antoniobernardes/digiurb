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
 render()
}
function dateControls(){
 const list=sortedRuns(),active=live?.id||pilot
 const choices=list.map(x=>'<option value="'+x.id+'" '+(x.id===active?'selected':'')+'>'+labelTime(x.start)+'</option>').join('')
 document.querySelector('.shell aside').insertAdjacentHTML('beforeend','<div class="datebar"><label for="runDate">Selecione o período</label><select id="runDate">'+choices+'</select><small role="status" id="dateMsg"></small></div>')
 const change=async fn=>{
  const msg=$('dateMsg');msg.textContent='Carregando…'
  document.querySelectorAll('.datebar select').forEach(el=>el.disabled=true)
  try{await fn()}catch{render();if($('dateMsg'))$('dateMsg').textContent='Falha ao carregar a rodada.'}
 }
 $('runDate').onchange=e=>change(()=>switchRun(e.target.value))
}
function paintDates(pics,bounds){
 L.imageOverlay(rasters[layer]||'atlas/sintese-'+layer+'.png',bounds,{pane:'colors'}).addTo(pics)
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
