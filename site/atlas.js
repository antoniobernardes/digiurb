'use strict'
const $=id=>document.getElementById(id), br=n=>n==null?'—':n.toLocaleString('pt-BR',{maximumFractionDigits:2}), money=n=>n==null?'—':n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'}), days=n=>n==null?'—':br(n)+(n===1?' dia':' dias'),date=s=>s?s.split('-').reverse().join('/'):'—'
const icons={mapa:'M3 5l6-3 6 3 6-3v17l-6 3-6-3-6 3z M9 2v17M15 5v17',produtos:'M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5M12 12v10M7 5l9 5',refresh:'M3 12a9 9 0 1 0 9-9 9 9 0 0 0-8 5M3 3v5h5M12 7v5l3 2',dados:'M3 4h18v16H3z M3 9h18M3 14h18M10 9v11',metodologia:'M12 5q-5-4-10-1v15q5-3 10 1 5-4 10-1V4q-5-3-10 1v15',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2',fast:'M13 2L4 14h7l-1 8 10-12h-8z',price:'M2 3h10l10 10-9 9L2 11z M8 7a1 1 0 1 1-2 0 1 1 0 1 1 2 0',truck:'M2 17V6h12v11H8m6-8h4l4 5v3h-2m-4 0h-2M8 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0M20 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0',gain:'M3 9h5M2 13h4M4 17h4M10 5a8 8 0 1 1 0 14M14 8v4l3 1M12 2h4',cash:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M15 8h-4a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4H9M12 6v12',fit:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',save:'M3 4h14l4 4v13H3zM8 4v6h8V4M7 21v-7h10v7'}
const icon=k=>'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'
icons.historico=icons.clock
const tabs=['Mapa','Produtos','Dados','Metodologia','Histórico'],routes=['mapa','produtos','dados','metodologia','historico']
const layers=['Prazo do frete grátis','Prazo do frete pago','Valor do frete pago','Disponibilidade de frete grátis','Ganho de tempo','Custo por dia antecipado'],symbols=['clock','fast','price','truck','gain','cash']
const brief=['Fone Anker P20i','Air Fryer Britânia 11 L','Geladeira Brastemp 385 L','Cabo USB-C para Lightning','Samsung Galaxy Fit3','Samsung Galaxy A17']
const timeKeys=['Até 2','2 a 4','4 a 6','6 a 10','10 a 15','15 a 25','Acima de 25']
const legends=[timeKeys,timeKeys,['Até 10','10 a 20','20 a 50','50 a 100','Acima de 100'],['5 de 6','6 de 6'],['Sem ganho','Até 2','2 a 4','4 a 7','Acima de 7'],['Até 1','1 a 2','2 a 3','3 a 5','Acima de 5']]
const units=['Dias corridos','Dias corridos','Frete (R$)','Produtos com frete grátis','Dias antecipados','R$ por dia']
const median=a=>{a=a.filter(x=>x!=null).sort((a,b)=>a-b);let i=a.length/2;return a.length?(a[Math.floor(i)]+a[Math.ceil(i)-1])/2:null}
const opts=(list,index)=>list.map((s,j)=>'<option value="'+j+'" '+(j===index?'selected':'')+'>'+s+'</option>').join('')
const download=(file,label)=>'<a class="btn" href="'+(files[file]||'atlas/'+file)+'" download="'+file+'">'+icon('save')+label+'</a>'
const table=(cols,rs)=>'<div class="tablewrap"><table><thead><tr>'+cols.map(c=>'<th>'+c+'</th>').join('')+'</tr></thead><tbody>'+rs.map(row=>'<tr>'+row.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'
let streets=false,roadsPromise,infra=false,D,layer=0,map,pointsOn=false,labelsOn=true,focusCEP,temporal=0
const all=p=>Object.values(p.r)
function render(){
 if(map){map.remove();map=null}
 const t=Math.max(0,routes.indexOf(location.hash.slice(1)))
 $('nav').innerHTML=tabs.map((s,k)=>'<a href="#'+routes[k]+'" '+(t===k?'class="active" aria-current="page"':'')+'>'+icon(routes[k])+s+'</a>').join('')
 $('nav').querySelector('.active').scrollIntoView({block:'nearest',inline:'nearest'})
 $('title').innerHTML='<div class="title"><div><h1>'+['MAPAS DO COMÉRCIO DIGITAL','Comparação dos produtos','Cotações por CEP','Metodologia da coleta','Histórico de coletas'][t]+'</h1><p>Região Metropolitana de Sorocaba · Mercado Livre · '+date(shot())+'</p></div><div class="row">'+(t===0?'<span class="minor">Rodada das '+windowLabel()+'</span>':'')+(t===0?'<button type="button" class="btn primary" id="exportMap">'+icon('save')+'Baixar mapa</button>':download('rodada.csv','Baixar CSV'))+'</div></div>'
 $('view').innerHTML=''
 ;[mapPage,productsPage,dataPage,methods,historyPage][t]()
 if(t===0)dateControls(t)
 if(progressText.startsWith('Não foi possível conferir')&&t!==1){const note=document.createElement('p');note.setAttribute('role','status');note.textContent=progressText;$('view').prepend(note)}
 window.scrollTo(0,0)
}
function mapStats(){
 const sample=Object.values(D.ceps)
 const n=sample.reduce((sum,a)=>sum+a.p.length,0)
 const total=D.products.reduce((sum,p)=>sum+Object.keys(p.r).length,0)
 return [br(total)+' consultas de frete',br(n)+' pontos',br(D.streetCount)+' logradouros',br(sample.length)+' CEPs distintos'].join(' · ')
}
function mapCredits(withRoads){
 const year=new Intl.DateTimeFormat('pt-BR',{year:'numeric',timeZone:'America/Sao_Paulo'}).format(new Date())
 return [
  ['Dados','Fretes e prazos do Mercado Livre · Endereços e CEPs do CNEFE 2022 (IBGE), Ipea/geocodebr e ViaCEP'],
  ['Cartografia','IBGE · Malha municipal de 2025 e logradouros de 2022'+(withRoads?' · Rodovias do DER-SP':'')],
  ['Rotas da amostra','Valhalla e OSRM · © colaboradores do OpenStreetMap'],
  ['Síntese dos dados e geração dos mapas','ChatGPT ('+year+')'],
  ['Organização','Antonio Bernardes ('+year+')']
 ]
}
function updateCredits(){
 const target=$('mapCredits')
 if(!target)return
 target.innerHTML=mapCredits(streets).map(([label,value])=>'<div><strong>'+label+'</strong> · '+value+'</div>').join('').replace('© colaboradores do OpenStreetMap','<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© colaboradores do OpenStreetMap</a>')
}
function mapPage(){
 $('view').innerHTML='<div class="shell"><aside><label for="mobileLayer" class="label">Camada do mapa</label><select id="mobileLayer" class="mobile">'+opts(layers,layer)+'</select><div id="choices">'+layers.map((s,i)=>'<button class="choice">'+icon(symbols[i])+s+'</button>').join('')+'</div><label class="check">Arruamento<input type="checkbox" id="streets" '+(streets?'checked':'')+'></label><small id="streetSource" role="status"></small><hr><div class="toggles"><div class="label">Exibição</div>'+[['dots','Pontos por CEP · grade de 1 km',pointsOn],['names','Municípios',labelsOn],['infra','Infraestrutura Logística Mercado Livre',infra]].map(([id,s,v])=>'<label class="check">'+s+'<input id="'+id+'" type="checkbox" '+(v?'checked':'')+'></label>').join('')+'<div id="infraHint" role="status"></div></div></aside><div class="workspace"><div class="mapbar"><b id="heading"></b></div><div class="mapwrap"><div id="map" aria-label="Mapa das cotações na Região Metropolitana de Sorocaba"></div><button class="float" id="home" title="Enquadrar região" aria-label="Enquadrar região">'+icon('fit')+'</button><div id="north">N<br>▲</div><div id="scale"></div></div><div id="legend"></div></div></div>'
 const m=map=L.map('map',{crs:L.CRS.Simple,zoomSnap:.1,minZoom:-2,maxZoom:4,zoomControl:false,attributionControl:false}),bounds=[[0,0],[D.H,D.W]],home=()=>m.fitBounds(bounds,{padding:[8,8]})
 home();L.control.zoom({position:'topright',zoomInTitle:'Aproximar',zoomOutTitle:'Afastar'}).addTo(m)
 $('home').onclick=home
 m.createPane('colors').style.zIndex=300
 const roadPane=m.createPane('roads')
 roadPane.style.cssText='z-index:350;pointer-events:none'
 const surface=L.DomUtil.create('canvas','leaflet-zoom-hide',roadPane)
 let paths
 function redrawRoads(){
  if(!streets||!paths||map!==m)return
  const {x:w,y:h}=m.getSize(),ratio=Math.min(2,window.devicePixelRatio||1)
  L.DomUtil.setPosition(surface,m.containerPointToLayerPoint([0,0]))
  surface.width=w*ratio;surface.height=h*ratio
  surface.style.width=w+'px';surface.style.height=h+'px'
  const ctx=surface.getContext('2d',{willReadFrequently:true})
  ctx.scale(ratio,ratio)
  drawRoads(ctx,paths,m.latLngToContainerPoint([D.H,0]),2**m.getZoom())
 }
 m.on('moveend zoomend resize',redrawRoads)
 async function toggleRoads(){
  streets=$('streets').checked
  updateCredits()
  surface.hidden=!streets
  const note=$('streetSource')
  note.textContent=streets?'Carregando arruamento…':''
  if(!streets)return
  try{
   paths=await (roadsPromise??=loadRoads())
   if(map!==m||!streets)return
   redrawRoads()
   note.innerHTML='<span style="display:inline-block;width:22px;height:5px;border:1px solid #40494e;background:#aeb6ba;vertical-align:middle"></span> Rodovias · DER-SP<br>Logradouros · IBGE, 2022'
  }catch(e){
   roadsPromise=null
   if(map!==m||!streets)return
   streets=$('streets').checked=false
   updateCredits()
   note.textContent='Não foi possível carregar o arruamento. Tente novamente.'
  }
 }
 $('streets').onchange=toggleRoads
 toggleRoads()
 const updateInfra=()=>{$('infraHint').textContent=infra?'Agências e centros de distribuição em breve.':''}
 $('infra').onchange=e=>{infra=e.target.checked;updateInfra()}
 updateInfra()
 $('exportMap').onclick=async e=>{
  const btn=e.currentTarget
  btn.disabled=true
  try{await saveMap(m,pics.getLayers()[0].getElement(),labels,dots,layer)}
  catch(err){console.error(err);alert('Não foi possível salvar o mapa. Tente novamente.')}
  finally{btn.disabled=false}
 }
 m.createPane('land').style.zIndex=180
 L.polygon(D.border,{pane:'land',stroke:false,fillColor:'#d7dfdf',fillOpacity:1,interactive:false}).addTo(m)
 const labels=L.layerGroup().addTo(m),dots=L.layerGroup(),markers={},pics=L.layerGroup().addTo(m)
 D.cities.forEach(([k,co])=>L.polygon(co,{color:'#264c52',opacity:.6,weight:.9,fill:false,interactive:false}).addTo(m))
 L.polygon(D.border,{color:'#15464b',weight:1.7,fill:false,interactive:false}).addTo(m)
 function refresh(){
  labels.clearLayers();let z=m.getZoom()
  if(labelsOn)for(const [k,co,pt] of D.cities){
   if(z<.75&&!['Sorocaba','Itapetininga','Itu','Ibiúna','Tatuí','Piedade','Tapiraí','Tietê','Cerquilho','São Miguel Arcanjo','Pilar do Sul','São Roque','Boituva'].includes(k))continue
   if(z<-.65&&['Cerquilho','Boituva','São Roque','Pilar do Sul','São Miguel Arcanjo'].includes(k))continue
   L.marker(pt,{interactive:false,keyboard:false,icon:L.divIcon({className:'city',html:k==='Sorocaba'?'<b>'+k+'</b>':k,iconSize:[114,16]})}).addTo(labels)
  }
  let km=z>2?2:z>0?10:20;$('scale').style.width=5*km*2**z+'px';$('scale').textContent=km+' km'
 }
 m.on('zoomend',refresh);refresh()
 const obs=new ResizeObserver(()=>{if(map===m){m.invalidateSize();if(!focusCEP&&m.getZoom()<.8)home()}else obs.disconnect()});obs.observe($('map'))
 function popup(c,b,r){
  const {v,n}=D.summary[c]
  const showValue=[days,days,money,x=>x+' de 6',days,money]
  return '<b>'+D.ceps[c].m+' · '+c+'</b><br><small>'+b+(r?' · Referência rural':'')+'</small><hr><strong>MAPAS DO COMÉRCIO DIGITAL</strong>'+['Prazo grátis','Prazo pago','Frete pago','Com frete grátis','Ganho de tempo','Custo por dia'].map((l,i)=>'<div class="metric '+(i===layer?'highlight':'')+'"><span>'+l+'</span><b>'+showValue[i](v[i])+'</b></div>').join('')+'<hr><small>'+n[0]+' com frete grátis · '+n[1]+' com frete pago<br>'+n[4]+' com ambas as opções · '+n[5]+' com antecipação</small>'
 }
 for(const [c,q] of Object.entries(D.ceps)){
  for(const [y,x,b,r] of q.p){
   const marker=L.circleMarker([y,x],{radius:4.5,color:'white',weight:1.2,fillColor:r?'#ac4908':'#292050',fillOpacity:1}).bindPopup(()=>popup(c,b,r)).addTo(dots)
   ;(markers[c]??=[]).push(marker)
  }
 }
 function show(){
  m.closePopup();pics.clearLayers()
  $('heading').textContent=layers[layer].toLocaleUpperCase('pt-BR')
  $('mobileLayer').value=layer
  document.querySelectorAll('.choice').forEach((b,k)=>b.setAttribute('aria-pressed',k===layer))
  paintDates(pics,bounds)
  $('legend').innerHTML='<b>'+units[layer]+'</b>'+legends[layer].map((s,j)=>'<span><i style="background:'+D.colors[layer][j]+'"></i>'+s+'</span>').join('')+'<span><i style="background:#d7dfdf"></i>Sem estimativa</span><small class="sampleStats" title="Logradouros agrupados por nome e município">'+mapStats()+'</small>'+(pointsOn?'<small>Pontos aproximados em grade de 1 km. Os roxos indicam CEPs da amostra ou de rua e laranja, referências rurais.</small>':'')+'<small id="mapCredits"></small>'
  updateCredits()
 }
 document.querySelectorAll('.choice').forEach((b,k)=>b.onclick=()=>{layer=k;show()})
 $('mobileLayer').onchange=e=>{layer=+e.target.value;show()}
 $('names').onchange=e=>{labelsOn=e.target.checked;refresh()}
 $('dots').onchange=e=>{pointsOn=e.target.checked;pointsOn?dots.addTo(m):dots.remove();show()}
 if(pointsOn)dots.addTo(m)
 show()
 if(focusCEP){const a=markers[focusCEP.cep][focusCEP.point];m.setView(a.getLatLng(),2,{animate:false});a.openPopup();focusCEP=null}
}
function productsPage(){
 const rows=D.products.map((p,j)=>{
  const a=all(p),values=k=>a.map(x=>x.v[k]).filter(x=>x!=null)
  return ['<b>'+brief[j]+'</b><br><small>'+p.id+(p.rank?' · '+p.rank+'º em '+p.type:'')+'</small>',(live?'Piloto · ':'')+p.group,'R$ '+p.price+(p.payment?' '+p.payment:'')+(p.priceAt?'<br><small>'+date(p.priceAt.slice(0,10))+'</small>':''),days(median(a.map(x=>x.t))),values(0).length,days(median(values(0))),values(1).length,days(median(values(1))),money(median(values(2))),values(5).length,money(median(values(5)))]
 })
 $('view').innerHTML='<section class="box"><div class="spread"><h2>Prazo mediano por produto</h2><select aria-label="Modalidade" id="mode" style="max-width:260px">'+opts(['Entrega mais rápida','Frete grátis','Frete pago'],0)+'</select></div><div id="bars"></div><p>Cada anúncio foi consultado nos mesmos 197 CEPs. A mediana considera apenas os CEPs com oferta na modalidade escolhida.</p></section><section class="box"><h2>Preço, prazo e antecipação</h2><p>Consulte as ofertas individuais na aba <a href="#dados">Dados</a>. As colunas de CEPs contam destinos distintos. Um mesmo destino pode ter as duas modalidades.</p>'+table(['Produto','Grupo',live?'Preço de referência':'Preço no piloto','Menor prazo¹','CEPs grátis','Prazo grátis¹','CEPs pagos','Prazo pago¹','Frete pago¹','CEPs com ganho','Custo/dia¹'],rows)+'<p>¹ Medianas. O custo por dia considera somente as entregas antecipadas mediante pagamento. O traço indica ausência de observação aplicável.</p></section>'
 function draw(){
  let k=+$('mode').value,v=D.products.map(p=>median(all(p).map(a=>k?a.v[k-1]:a.t))),max=Math.max(...v,1)
  $('bars').innerHTML=v.map((x,j)=>'<div class="statline"><span>'+brief[j]+'</span><div class="rail"><div style="width:'+100*x/max+'%"></div></div><b>'+days(x)+'</b></div>').join('')
 }
 controls();$('mode').onchange=draw;draw()
}
function dataPage(){
 $('view').innerHTML='<section class="box"><div class="filters"><label>Produto<select id="sel">'+opts(['Todos os produtos',...brief],0)+'</select></label><label>Município<select id="mun">'+opts(['Todos os municípios',...Array.from(new Set(Object.values(D.ceps).map(x=>x.m))).sort((a,b)=>a.localeCompare(b,'pt-BR'))],0)+'</select></label><label>CEP<input id="cep" placeholder="Digite o CEP" inputmode="numeric"></label><button class="btn primary" id="save">Exportar seleção</button></div><p id="amount"></p><p>O código abre o anúncio no Mercado Livre. Os pontos do mapa representam células de 1 km. As coordenadas exatas ficam na <a href="https://digiurb-observatorio-ab.tony-bern.chatgpt.site/#dados" rel="noopener noreferrer" target="_blank">área privada</a>. Quando há vários pontos, selecione um deles e clique no CEP para localizá-lo no mapa. A cotação vale para todo o CEP.</p><div id="results"></div><p>O traço indica ausência de oferta ou de comparação aplicável.</p><button id="pointsCsv" class="btn">Exportar pontos dos CEPs filtrados</button> '+download('domicilio.csv','Todas as opções domiciliares')+'</section>'
 const cols=['CEP','Município','Produto','Anúncio','Ponto','Hora','Data grátis','Data paga','Frete pago','Ganho (dias)','R$/dia']
 const chosen=new Map(),point=c=>chosen.get(c)??0
 let rows
 function draw(){
  const m=$('mun'),q=$('cep').value.replace(/\D/g,''),j=+$('sel').value-1
  rows=[]
  D.products.forEach((p,i)=>{
   if(j>=0&&j!==i)return
   for(let [c,a] of Object.entries(p.r)){
    let city=D.ceps[c].m
    if(+m.value&&city!==m.selectedOptions[0].text||!c.replace('-','').includes(q))continue
    rows.push([c,city,p.name,p.id,a.ts,date(a.f?.[0]),date(a.p?.[0]),money(a.v[2]),br(a.v[4]),money(a.v[5])])
   }
  })
  let n=new Set(rows.map(x=>x[0])).size; $('amount').textContent=br(rows.length)+(rows.length===1?' cotação':' cotações')+' · '+n+(n===1?' CEP':' CEPs')+' · '+date(shot())
  $('save').disabled=!rows.length
  $('pointsCsv').disabled=!rows.length
  $('results').innerHTML=table(cols,rows.map(([c,city,name,id,...r],i)=>{
   const points=D.ceps[c].p,n=point(c)
   const selector=points.length===1?'1 de 1':'<select aria-label="Ponto do CEP '+c+'" data-cep="'+c+'" style="width:auto;padding:4px">'+opts(points.map((_,k)=>(k+1)+' de '+points.length),n)+'</select>'
   const offer='<a href="'+safe(offerUrl(id))+'" target="_blank" rel="noopener noreferrer" title="Abrir anúncio no Mercado Livre">'+safe(id)+'</a>'
   return ['<button class="link" data-i="'+i+'">'+c+'</button>',city,safe(name),offer,selector,...r]
  }))
 }
 $('results').onchange=e=>{
  const c=e.target.dataset.cep
  if(!c||!D.ceps[c].p?.[+e.target.value])return
  chosen.set(c,+e.target.value)
  for(const select of $('results').querySelectorAll('select[data-cep="'+c+'"]')){
   select.value=String(point(c))

  }
 }
 $('results').onclick=e=>{if(e.target.dataset.i==null)return;const cep=rows[e.target.dataset.i][0];focusCEP={cep,point:point(cep)};pointsOn=true;location.hash='mapa'}
 $('pointsCsv').onclick=()=>saveRows('DigiUrb_pontos_'+stamp()+'.csv',[['CEP','Município','Ponto','Referência rural'],...Array.from(new Set(rows.map(r=>r[0]))).flatMap(c=>D.ceps[c].p.map((_,j)=>[c,D.ceps[c].m,j+1,D.ceps[c].p[j][3]?'Sim':'Não']))])
 $('save').onclick=()=>{
  const link=document.createElement('a')
  link.href=csvUrl([[...cols,'URL do anúncio'],...rows.map(([c,city,name,id,...r])=>[c,city,name,id,point(c)+1,...r,offerUrl(id)])])
  link.download='DigiUrb_'+stamp()+'_selecao.csv';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),2000)
 }
 $('sel').onchange=$('mun').onchange=$('cep').oninput=draw;draw()
}
function methods(){
 $('view').innerHTML='<article class="box notes"><h2>Localização dos pontos</h2><p>Os pontos públicos representam centros de células de 1 km. As coordenadas exatas permanecem no ambiente privado. <a href="https://digiurb-observatorio-ab.tony-bern.chatgpt.site/#dados" rel="noopener noreferrer" target="_blank">Área restrita da pesquisa</a></p><h2>O que foi medido</h2><p>Em '+date(shot())+', das '+windowLabel()+', foram consultados seis anúncios do Mercado Livre em 197 CEPs da Região Metropolitana de Sorocaba. As 1.182 cotações registram promessas de entrega domiciliar naquele momento. A origem dos pacotes, o percurso do transportador e a entrega efetiva permanecem desconhecidos. A consulta semanal usa os mesmos anúncios e destinos. A data exibida identifica a última coleta selecionada.</p><h2>Revisão mensal dos produtos</h2><p>Na primeira segunda-feira, a pesquisa no Google Brasil considera os 30 dias anteriores. As posições do Google indicam interesse de busca. Preços de referência são datados separadamente. A matriz cruza três portes estimados e três faixas de valor. Os grupos do piloto registram a seleção original e podem divergir dessas faixas. A cesta permanece fixa até a validação de uma nova seleção. As comparações usam o mesmo anúncio e CEP, distinguindo o prazo restante da data prevista.</p><h2>Endereços e CEPs</h2><p>Dos 524 endereços selecionados, 500 tiveram CEP vinculado nos 27 municípios, com faixas de 5 km a partir do centro de Sorocaba e referência à rede viária (Valhalla e OSRM). A meta de 20 endereços por faixa não garante 20 CEPs distintos. Foram usadas referências do CNEFE 2022 do IBGE, Ipea e ViaCEP. Há 186 pontos com CEP rural de referência do distrito e 24 endereços sem CEP atribuído, excluídos das cotações. Endereços com o mesmo CEP compartilham a cotação. Nas estatísticas, cada CEP conta uma vez por anúncio.</p><h2>Prazo e preço</h2><p>O prazo em dias corridos é a diferença entre a data prometida pela API e a data da consulta. Em cada modalidade escolhemos a primeira data disponível e, em caso de empate, o menor preço em reais. O indicador de entrega mais rápida considera ambas as modalidades. O ganho é a diferença positiva entre o prazo grátis e o pago, ou zero se pagar não adianta a entrega. Sem as duas ofertas não há comparação. Dividimos o valor do frete pago pelos dias ganhos somente quando há antecipação.</p><h2>MAPAS DO COMÉRCIO DIGITAL</h2><p>O mapa reúne os seis anúncios. Antes da interpolação, calculamos a mediana de cada indicador por CEP, com o mesmo peso para cada anúncio com oferta aplicável. Quando há dois valores centrais, usamos a média dos dois. Ofertas ausentes ficam fora da mediana. A disponibilidade conta quantos dos seis anúncios oferecem frete grátis.</p><p>Calculamos o ganho e o custo por dia por anúncio antes de obter as medianas. Em '+support(4,1)+' CEPs somente um anúncio ofereceu ambas as modalidades. O custo por dia pôde ser calculado em '+(197-support(5,0))+' CEPs. Clique nos pontos para ver quantos anúncios contribuíram.</p><h2>Como foram desenhadas as manchas</h2><p>Grade de 200 m em SIRGAS 2000 / UTM 23S (EPSG 31983), recortada pelos limites municipais. A distância de custo mínimo usa o algoritmo de Dijkstra com oito vizinhos. O custo por metro é 1 nas células de referência de vias do IBGE junto aos domicílios, 2 nas demais células domiciliares e 5 no restante. É uma aproximação da acessibilidade viária.</p><p>Na interpolação pelo inverso da distância (IDW), cada CEP contribui uma única vez por célula. Para distância de custo d em metros, o peso é (1 − (d/16000)²)² / (d² + 200²), limitado a d inferior a 16.000 e a 1.400 m da rede de apoio. A disponibilidade segue o CEP com maior peso. Se esse CEP não possui o indicador, a célula fica sem estimativa. Tons claros indicam suporte de um único CEP.</p><h2>Limites de comparação</h2><p>Os seis anúncios representam faixas de porte e preço. Diferenças entre vendedores e condições comerciais também podem influenciar os resultados.</p><div class="row">'+download('sintese.csv','Síntese por CEP')+download('rodada.csv','Cotações')+download('domicilio.csv','Opções domiciliares')+'</div></article>'
}
boot().catch(e=>{console.error(e);$('view').textContent='Não foi possível abrir o atlas. Recarregue a página.'})

async function saveMap(m,img,labels,dots,k){
 const {x:w,y:h}=m.getSize(),width=Math.max(820,w),credits=mapCredits(streets),height=h+(pointsOn?216:196)+18*credits.length
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
 canvas.width=width*2;canvas.height=height*2;ctx.scale(2,2)
 const family=getComputedStyle(document.body).fontFamily
 const text=(s,x,y,size=15,color='#12383e',weight=400)=>{
  ctx.font=weight+' '+size+'px '+family;ctx.fillStyle=color;ctx.fillText(s,x,y)
 }
 const roads=streets?roadsPromise:null,overlay=pointsOn
 const origin=m.latLngToContainerPoint([D.H,0]),zoom=2**m.getZoom()
 const xy=([y,x])=>[origin.x+x*zoom,origin.y+(D.H-y)*zoom]
 const names=labels.getLayers().map(l=>[l.getElement().textContent,m.latLngToContainerPoint(l.getLatLng())])
 const pts=overlay?dots.getLayers().map(l=>[l.options.fillColor,m.latLngToContainerPoint(l.getLatLng())]):[]
 const km=parseInt($('scale').textContent)
 await img.decode()
 ctx.fillStyle='white';ctx.fillRect(0,0,width,height)
 ctx.fillStyle='#006d64';ctx.fillRect(0,0,width,5)
 text('DIGI.URB    /    MAPAS DO COMÉRCIO DIGITAL',24,30,14,'#006d64',700)
 text(layers[k].toLocaleUpperCase('pt-BR'),24,61,26)
 text('Região Metropolitana de Sorocaba  ·  Mercado Livre  ·  '+date(shot()),24,84)
 ctx.save();ctx.translate((width-w)/2,98)
 ctx.beginPath();ctx.rect(0,0,w,h);ctx.clip()
 ctx.fillStyle='#edf2f1';ctx.fillRect(0,0,w,h)
 const path=lines=>{
  ctx.beginPath()
  for(const ring of lines){ctx.moveTo(...xy(ring[0]));for(const p of ring)ctx.lineTo(...xy(p));ctx.closePath()}
 }
 path(D.border);ctx.fillStyle='#d7dfdf';ctx.fill('evenodd')
 ctx.drawImage(img,origin.x,origin.y,D.W*zoom,D.H*zoom)
 if(roads)drawRoads(ctx,await roads,origin,zoom)
 ctx.strokeStyle='#264c5299';ctx.lineWidth=.9
 for(const [,co] of D.cities){path(co);ctx.stroke()}
 path(D.border);ctx.strokeStyle='#15464b';ctx.lineWidth=1.7;ctx.stroke()
 for(const [color,p] of pts){
  ctx.beginPath();ctx.arc(p.x,p.y,4.5,0,Math.PI*2);ctx.fillStyle=color;ctx.fill()
  ctx.lineWidth=1.2;ctx.strokeStyle='white';ctx.stroke()
 }
 ctx.textAlign='center';ctx.lineJoin='round';ctx.strokeStyle='white';ctx.lineWidth=3
 for(const [name,p] of names){
  ctx.font='bold '+(name==='Sorocaba'?15:13)+'px '+family
  ctx.strokeText(name,p.x,p.y+4);ctx.fillStyle='#203f42';ctx.fillText(name,p.x,p.y+4)
 }
 text('N',26,23,14);text('▲',26,39,13)
 const len=5*km*zoom
 ctx.fillStyle='#ffffffcc';ctx.fillRect(10,h-43,len+20,35)
 text(km+' km',20+len/2,h-23,14);ctx.fillStyle='#345458';ctx.fillRect(20,h-18,len,2)
 ctx.restore()
 if(roads){ctx.textAlign='right';text('Rodovias',width-24,h+123,13);ctx.fillStyle='#40494e';ctx.fillRect(width-112,h+116,21,5);ctx.fillStyle='#aeb6ba';ctx.fillRect(width-112,h+117,21,3);ctx.textAlign='left'}
 text(units[k],24,h+123,15,'#006759',700)
 let x=24
 for(const [i,label] of [...legends[k],'Sem estimativa'].entries()){
  ctx.fillStyle=D.colors[k][i]||'#d7dfdf';ctx.fillRect(x,h+137,17,13)
  text(label,x+23,h+149,14);x+=ctx.measureText(label).width+39
 }
 text(mapStats(),24,h+172,14)
 if(overlay)text('Grade de 1 km · Roxo para CEPs da amostra ou de rua e laranja para referências rurais',24,h+191,13)
 const lineY=h+(overlay?201:181)
 ctx.fillStyle='#d4e0df';ctx.fillRect(24,lineY,width-48,1)
 credits.forEach(([label,value],i)=>{
  const y=lineY+17+i*18
  text(label,24,y,13,'#006759',700)
  const x=24+ctx.measureText(label).width
  ctx.font='13px '+family;ctx.fillStyle='#36535a'
  ctx.fillText(' · '+value,x,y,width-x-24)
 })
 const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'))
 const link=document.createElement('a')
 link.href=URL.createObjectURL(blob);link.download='DigiUrb_RMS_'+layers[k].replaceAll(' ','_')+'_'+stamp()+'.png'
 document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}

// Coordenadas UTM relativas ao canto sudoeste em passos de 2,5 m.
async function loadRoads(){
 const [response,highways]=await Promise.all([fetch('atlas/arruamento.bin'),fetch('atlas/rodovias.json')])
 if(!highways.ok)throw Error(highways.status)
 if(!response.ok)throw Error(response.status)
 const data=new DataView(await response.arrayBuffer())
 let offset=0
 const next=()=>{const n=data.getInt16(offset,true);offset+=2;return n}
 const paths=[]
 for(let i=0;i<3;i++){
  const tiles=new Map()
  for(let n=next();n;n=next()){
   if(n<2)throw Error('Trecho inválido')
   const x=(next()+30000)/80,y=D.H-(next()+30000)/80,key=Math.floor(x/16)*64+Math.floor(y/16)
   if(!tiles.has(key))tiles.set(key,{path:new Path2D(),x0:x,x1:x,y0:y,y1:y})
   const cell=tiles.get(key),path=cell.path
   cell.x0=Math.min(cell.x0,x);cell.x1=Math.max(cell.x1,x)
   cell.y0=Math.min(cell.y0,y);cell.y1=Math.max(cell.y1,y)
   path.moveTo(x,y)
   for(let j=1;j<n;j++){
    const a=(next()+30000)/80,b=D.H-(next()+30000)/80
    cell.x0=Math.min(cell.x0,a);cell.x1=Math.max(cell.x1,a)
    cell.y0=Math.min(cell.y0,b);cell.y1=Math.max(cell.y1,b)
    path.lineTo(a,b)
   }
  }
  paths.push([...tiles.values()])
 }
 paths.highways=[new Path2D(),new Path2D()]
 paths.signs=[]
 for(const [code,main,line] of await highways.json()){
  const route=paths.highways[main]
  route.moveTo(...line[0])
  for(let i=1;i<line.length;i++)route.lineTo(...line[i])
  if(main)paths.signs.push([code,...line[Math.floor(line.length/2)]])
 }
 return paths
}
function drawRoads(ctx,paths,origin,zoom){
 ctx.save()
 const {a:scale}=ctx.getTransform()
 const w=ctx.canvas.width/scale,h=ctx.canvas.height/scale
 ctx.translate(origin.x,origin.y);ctx.scale(zoom,zoom)
 ctx.beginPath()
 for(const ring of D.border){
  for(const [i,[y,x]] of ring.entries())i?ctx.lineTo(x,D.H-y):ctx.moveTo(x,D.H-y)
  ctx.closePath()
 }
 ctx.clip('evenodd')
 ctx.lineJoin='round';ctx.lineCap='round'
 const detail=Math.min(1,zoom/10)
 paths.forEach((tiles,i)=>{
  const visible=tiles.filter(t=>origin.x+t.x1*zoom>=-2&&origin.y+t.y1*zoom>=-2&&origin.x+t.x0*zoom<=w+2&&origin.y+t.y0*zoom<=h+2)
  ctx.globalAlpha=Math.min(1,[.26,.52,.72][i]+zoom*.1)
  const size=[.42,.68,.9][i]+detail*[.63,.82,1.1][i]
  ctx.lineWidth=size/zoom
  ctx.strokeStyle='rgba(28,48,56,'+([.42,.56,.66][i]+.18*detail)+')'
  for(const t of visible)ctx.stroke(t.path)
  if(zoom>=4&&i>0){
   ctx.lineWidth=size*.46/zoom
   ctx.strokeStyle='#fff9dc';for(const t of visible)ctx.stroke(t.path)
  }
 })
 ctx.globalAlpha=1
 for(const [i,path] of paths.highways.entries()){
  const size=(i?2.6:1.7)+detail*(i?2.1:1.2)
  ctx.lineWidth=size/zoom;ctx.strokeStyle='#40494e';ctx.stroke(path)
  ctx.lineWidth=(size-1.2)/zoom;ctx.strokeStyle='#aeb6ba';ctx.stroke(path)
 }
 if(zoom>=2){
  ctx.scale(1/zoom,1/zoom)
  ctx.font='bold 10px system-ui';ctx.textAlign='center';ctx.textBaseline='middle'
  const drawn=[]
  for(const [code,x,y] of paths.signs){
   const a=x*zoom,b=y*zoom
   if(a+origin.x<36||a+origin.x>w-36||b+origin.y<18||b+origin.y>h-18)continue
   if(drawn.some(([id,u,v])=>Math.hypot(a-u,b-v)<(id===code?250:92)))continue
   if(D.cities.some(([,,[cy,cx]])=>Math.abs(cx*zoom-a)<84&&Math.abs((D.H-cy)*zoom-b)<28))continue
   drawn.push([code,a,b])
   ctx.fillStyle='#40494e';ctx.fillRect(a-23,b-8,46,16)
   ctx.fillStyle='#f3f5f6';ctx.fillRect(a-22,b-7,44,14)
   ctx.fillStyle='#2b353a';ctx.fillText(code,a,b)
  }
 }
 ctx.restore()
}
