'use strict'
const $=id=>document.getElementById(id), br=n=>n==null?'—':n.toLocaleString('pt-BR',{maximumFractionDigits:2}), money=n=>n==null?'—':n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'}), days=n=>n==null?'—':br(n)+(n===1?' dia':' dias'),date=s=>s?s.split('-').reverse().join('/'):'—'
const icons={mapa:'M3 5l6-3 6 3 6-3v17l-6 3-6-3-6 3z M9 2v17M15 5v17',produtos:'M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5M12 12v10M7 5l9 5',refresh:'M3 12a9 9 0 1 0 9-9 9 9 0 0 0-8 5M3 3v5h5M12 7v5l3 2',dados:'M3 4h18v16H3z M3 9h18M3 14h18M10 9v11',metodologia:'M12 5q-5-4-10-1v15q5-3 10 1 5-4 10-1V4q-5-3-10 1v15',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2',fast:'M13 2L4 14h7l-1 8 10-12h-8z',price:'M2 3h10l10 10-9 9L2 11z M8 7a1 1 0 1 1-2 0 1 1 0 1 1 2 0',truck:'M2 17V6h12v11H8m6-8h4l4 5v3h-2m-4 0h-2M8 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0M20 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0',gain:'M3 9h5M2 13h4M4 17h4M10 5a8 8 0 1 1 0 14M14 8v4l3 1M12 2h4',cash:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M15 8h-4a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4H9M12 6v12',fit:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',save:'M3 4h14l4 4v13H3zM8 4v6h8V4M7 21v-7h10v7'}
const icon=k=>'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'
icons.streets='M8 2 5 22M19 2l-3 20M2 8h20M2 16h20'
icons.dots='M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0'
icons.names='M3 5l6-3 6 3 6-3v17l-6 3-6-3-6 3z M9 2v17M15 5v17'
icons.infra='M2 21V8l10-6 10 6v13H2M6 21V10h12v11M6 14h12M6 18h12'
icons.save='M12 3v12m-5-5 5 5 5-5M3 15v6h18v-6'
icons.privada='M6 10V7a6 6 0 0 1 12 0v3M4 10h16v11H4zM12 14v3'
icons.equipe='M14 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2M17 4a4 4 0 0 1 0 8M19 15q3 1 3 6'
const tabs=['Mapas','Produtos','Metodologia','Quem somos','Área privada'],routes=['mapa','produtos','metodologia','equipe','privada']
const layers=['Prazo do frete grátis','Prazo do frete pago','Valor do frete pago','Disponibilidade de frete grátis','Ganho de tempo','Custo por dia antecipado'],symbols=['clock','fast','price','truck','gain','cash']
const brief=['Fone Anker P20i','Air Fryer Britânia 11 L','Geladeira Brastemp 385 L','Cabo USB-C para Lightning','Samsung Galaxy Fit3','Samsung Galaxy A17']
const timeKeys=['Até 2','2 a 4','4 a 6','6 a 10','10 a 15','15 a 25','Acima de 25']
const legends=[timeKeys,timeKeys,['Até 10','10 a 20','20 a 50','50 a 100','Acima de 100'],['5 de 6','6 de 6'],['Sem ganho','Até 2','2 a 4','4 a 7','Acima de 7'],['Até 1','1 a 2','2 a 3','3 a 5','Acima de 5']]
const units=['Prazo (dias corridos)','Prazo (dias corridos)','Frete (R$)','Produtos com frete grátis','Dias antecipados','R$ por dia']
const median=a=>{a=a.filter(x=>x!=null).sort((a,b)=>a-b);let i=a.length/2;return a.length?(a[Math.floor(i)]+a[Math.ceil(i)-1])/2:null}
const opts=(list,index)=>list.map((s,j)=>'<option value="'+j+'" '+(j===index?'selected':'')+'>'+s+'</option>').join('')
const portal='https://digiurb-observatorio-ab.tony-bern.chatgpt.site/#privada'
const table=(cols,rs)=>'<div class="tablewrap"><table><thead><tr>'+cols.map(c=>'<th>'+c+'</th>').join('')+'</tr></thead><tbody>'+rs.map(row=>'<tr>'+row.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'
const pointKeys=[
 {color:'#292050',label:'CEPs da amostra ou de rua'},
 {color:'#ac4908',label:'Referências rurais'}
]
function pointLegend(){
 if(!pointsOn)return ''
 return '<div class="pointLegend"><b>Logradouros consultados</b>'+
  pointKeys.map(({color,label})=>'<span><i aria-hidden="true" style="background:'+color+'"></i>'+label+'</span>').join('')+
  '<small>Pontos aproximados em grade de 1 km.</small></div>'
}
let streets=false,roadsPromise,infra=false,D,layer=0,map,pointsOn=false,labelsOn=true,focusCEP,temporal=0
function render(){
 if(map){map.remove();map=null}
 $('view').onkeydown=$('view').onfullscreenchange=null
 if(location.hash!=='#mapa'){
  $('view').classList.remove('immersive')
  if(document.fullscreenElement===$('view'))document.exitFullscreen()
 }
 const route=location.hash.split('/')[0]
 if(['#historico','#dados','#privada','#infraestrutura','#administracao'].includes(route)){
  const section=location.hash.split('/')[1]||route.slice(1)
  location.replace(portal+(['historico','infraestrutura','administracao'].includes(section)?'/'+section:''))
  return
 }
 const t=routes.indexOf(location.hash.slice(1).split('/')[0])
 if(t===0&&focusCEP){regionId='sp';subregion='';selectedCities.clear()}
 if(t===0&&latestMap&&live?.id!==latestMap.data.id)activate(latestMap)
 document.body.classList.toggle('atlasView',t===0)
 document.body.classList.toggle('sectionView',t!==0)
 navigation(t)


 $('view').innerHTML=''
 if(t<0){institution();return}
 if(t===3){teamPage();return}
 if(!atlasReady){$('view').textContent=atlasFailed?'Não foi possível abrir o atlas. Recarregue a página.':'Carregando cotações…';return}
 ;[mapPage,productScreen,methods,teamPage][t]()
 if(t===1||t===3){
  const names=t===1?['produtos','clock','dados']:['equipe','stack']
  $('view').querySelectorAll(t===1?'.box h2':'.teamTabs a').forEach((item,i)=>{
   if(names[i])item.insertAdjacentHTML('afterbegin',icon(names[i]))
  })
 }
 if(t===0&&!rjActive()&&progressText.startsWith('Não foi possível conferir')){const note=document.createElement('p');note.setAttribute('role','status');note.textContent=progressText;$('view').prepend(note)}
 window.scrollTo(0,0)
}
function mapStats(){
 const sample=Object.values(D.ceps).filter(q=>!selectedCities.size||selectedCities.has(q.m))
 const n=sample.reduce((sum,a)=>sum+a.p.length,0)
 if(selectedCities.size){
  const visible=sample.reduce((s,q)=>s+q.p.filter(p=>samplePointVisible(q,p)).length,0)
  return [br(sample.length*D.products.length)+' consultas de frete',br(sample.length)+' CEPs distintos',br(n)+' pontos cadastrados'+(visible<n?' ('+visible+' no recorte)':'')].join(' · ')
 }
 const total=D.products.reduce((sum,p)=>sum+p.count,0)
 return [br(total)+' consultas de frete',br(n)+' pontos',br(D.streetCount)+' logradouros',br(sample.length)+' CEPs distintos'].join(' · ')
}
function mapCredits(withRoads,day=shot(),full=false){
 const surveyYear=day.slice(0,4)
 const year=new Intl.DateTimeFormat('pt-BR',{year:'numeric',timeZone:'America/Sao_Paulo'}).format(new Date())
 // The original route sample remains fixed across weekly freight surveys.
 return [
  ['Dados','Mercado Livre, '+surveyYear+'. Ipea e ViaCEP. IBGE, CNEFE, 2022.'],
  ['Cartografia',(withRoads?'Faces de logradouros do IBGE e rodovias do DER-SP. ':'')+'IBGE, malha municipal, 2025.'],
  ['Rotas','Valhalla e OSRM com dados de © colaboradores do OpenStreetMap, amostra de rotas, 2026.'],
  [full?'Síntese dos dados, geração dos mapas e estruturação do site':'Síntese, mapas e site','ChatGPT, '+year+'.'],
  ['Organização','Antonio Bernardes, '+year+'.']
 ]
}
const references=[
 ['IBGE.','Base de faces de logradouros do Brasil','Rio de Janeiro','https://www.ibge.gov.br/geociencias/organizacao-do-territorio/malhas-territoriais/28971-base-de-faces-de-logradouros-do-brasil.html'],
 ['IBGE.','Cadastro Nacional de Endereços para Fins Estatísticos','Censo Demográfico. Rio de Janeiro','https://www.ibge.gov.br/estatisticas/sociais/populacao/38734-censo-demografico-2022.html'],
 ['IBGE.','Malha municipal','São Paulo. Rio de Janeiro','https://www.ibge.gov.br/geociencias/organizacao-do-territorio/estrutura-territorial/15774-malhas'],
 ['IPEA.','geocodebr','Geolocalização de endereços brasileiros','https://github.com/ipea/geocodebr'],
 ['MERCADO LIVRE.','Mercado Envios','Custos e cotações. API de opções de entrega','https://developers.mercadolivre.com.br/pt_br/mercadolideres-lojas-oficiais/mercado-envios-custos-e-cotacoes'],
 ['OPENSTREETMAP.','Copyright and license','Base cartográfica colaborativa','https://www.openstreetmap.org/copyright'],
 ['PROJECT OSRM.','Open Source Routing Machine','Serviço de roteamento','https://project-osrm.org/'],
 ['SÃO PAULO (Estado). Departamento de Estradas de Rodagem.','Mapas','São Paulo, DER-SP','https://www.der.sp.gov.br/website/Documentos/mapas.aspx'],
 ['VALHALLA.','Valhalla Docs','Documentação do serviço de roteamento','https://valhalla.github.io/valhalla/'],
 ['VIACEP.','Webservice CEP e IBGE gratuito','Serviço de consulta de CEPs','https://viacep.com.br/']
]
function updateCredits(){
 const target=$('mapCredits')
 if(!target)return
 target.innerHTML=mapCredits(streets).map(([label,value])=>'<div><strong>'+label+':</strong> '+value+'</div>').join('').replace('© colaboradores do OpenStreetMap','<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© colaboradores do OpenStreetMap</a>')
}
function bibliography(){
 return '<section class="bibliography"><h2>Referências</h2>'+references.map(([name,title,info,url])=>'<p>'+name+' <b>'+title+'</b>. '+info+'. <a href="'+url+'" target="_blank" rel="noopener">Consultar fonte</a>.</p>').join('')+'</section>'
}
function mapHeading(k,day=shot()){return layers[k].toLocaleUpperCase('pt-BR')+' · '+date(day)}
function mapContext(){return selectionName()+' · Mercado Livre'}
Object.assign(icons,{
 adjust:'M3 6h4m4 0h10M3 12h10m4 0h4M3 18h5m4 0h9M11 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M12 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 stack:'M2 7l10-5 10 5-10 5z M2 12l10 5 10-5M2 17l10 5 10-5',
 keyList:'M4 5h2v2H4z M4 11h2v2H4z M4 17h2v2H4z M10 6h10M10 12h10M10 18h10',
 full:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
 shrink:'M9 3v6H3m12-6v6h6M3 15h6v6m6 0v-6h6',
 centerMap:'M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M12 1v5m0 12v5M1 12h5m12 0h5M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 exportPng:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
 closePanel:'M6 6l12 12M6 18 18 6',addZoom:'M5 12h14M12 5v14',reduceZoom:'M5 12h14'
})
function mapButtons(frame,menu,key){
 const shell=frame.closest('.shell'), view=$('view')
 const panels=['territory','indicators','overlays']
 const titles=['Recorte territorial','Indicadores','Camadas complementares']
 const button=(id,name,symbol)=>'<button type="button" id="'+id+'" aria-label="'+name+'" title="'+name+'">'+icon(symbol)+'</button>'
 const tools=frame.querySelector('.mapTools')
 tools.innerHTML=button('zoomPlus','Aproximar','addZoom')+button('zoomMinus','Afastar','reduceZoom')+button('home','Enquadrar região','centerMap')+button('fullMap','Tela cheia','full')+button('exportMap','Baixar mapa','exportPng')
 frame.insertAdjacentHTML('beforeend','<div class="mapTools filterTools">'+panels.map((p,i)=>button('open-'+p,titles[i],['mapa','adjust','stack'][i])).join('')+button('keyToggle','Legenda e fontes','keyList')+'</div>')
 frame.append(menu)
 menu.insertAdjacentHTML('afterbegin',button('closeFilters','Fechar painel','closePanel'))
 let active=''
 function setMenu(name,returnFocus=false){
  const previous=active
  active=name||''
  if(previous&&previous!==active)$('cityPicker').open=false
  panels.forEach((p,i)=>{
   const group=menu.querySelector('.'+p)
   group.id='options-'+p
   group.hidden=p!==active
   const btn=$('open-'+p)
   btn.setAttribute('aria-controls',group.id)
   btn.setAttribute('aria-expanded',String(active===p))
   if(p===active)menu.setAttribute('aria-label',titles[i])
  })
  menu.hidden=!active
  if(active){
   if(frame.clientWidth<800)key.open=false
   menu.scrollTop=0
   $('closeFilters').focus({preventScroll:true})
  }else if(returnFocus&&previous)$('open-'+previous).focus({preventScroll:true})
 }
 panels.forEach(p=>$('open-'+p).onclick=()=>setMenu(active===p?'':p))
 $('closeFilters').onclick=()=>setMenu('',true)
 setMenu('')
 const keyButton=$('keyToggle')
 keyButton.setAttribute('aria-controls','mapKey')
 const syncKey=()=>keyButton.setAttribute('aria-expanded',String(key.open))
 key.ontoggle=syncKey
 keyButton.onclick=()=>{setMenu('');key.open=!key.open;key.scrollTop=0;syncKey()}
 syncKey()
 shell.addEventListener('pointerdown',e=>{
  if(active&&!menu.contains(e.target)&&!e.target.closest('.filterTools'))setMenu('')
 })
 function syncFull(){
  const full=document.fullscreenElement===view||view.classList.contains('immersive')
  const b=$('fullMap')
  b.innerHTML=icon(full?'shrink':'full')
  b.title=full?'Sair da tela cheia':'Tela cheia'
  b.setAttribute('aria-label',b.title)
  b.setAttribute('aria-pressed',String(full))
 }
 $('fullMap').onclick=async()=>{
  if(document.fullscreenElement===view)await document.exitFullscreen()
  else if(view.classList.contains('immersive'))view.classList.remove('immersive')
  else {
   try{await view.requestFullscreen()}
   catch{view.classList.add('immersive')}
  }
  syncFull()
 }
 view.onfullscreenchange=syncFull
 view.onkeydown=e=>{
  if(e.key!=='Escape'||e.defaultPrevented)return
  if(active)setMenu('',true)
  else if(view.classList.contains('immersive')){view.classList.remove('immersive');syncFull()}
 }
 syncFull()
 return setMenu
}
function mapPage(){
 const available=[0,1,2,4,5]
 if(!available.includes(layer))layer=0
 if(focusCEP&&!samplePointVisible(D.ceps[focusCEP.cep],D.ceps[focusCEP.cep].p[focusCEP.point]))selectedCities.clear()
 $('view').innerHTML='<div class="shell"><aside id="layerMenu" aria-label="Filtros do mapa"><div class="indicators"><label for="mobileLayer" class="label">Indicadores</label><select id="mobileLayer" class="mobile">'+available.map(i=>'<option value="'+i+'">'+layers[i]+'</option>').join('')+'</select><div id="choices">'+available.map(i=>'<button class="choice" data-layer="'+i+'">'+icon(symbols[i])+layers[i]+'</button>').join('')+'</div></div><div class="toggles overlays"><div class="label">Camadas complementares</div><label class="check">'+icon('streets')+'Arruamento<input type="checkbox" id="streets" '+(streets?'checked':'')+'></label><small id="streetSource" role="status"></small>'+[['dots','Logradouros consultados',pointsOn],['names','Municípios',labelsOn],['infra','Infraestrutura logística',infra]].map(([id,s,v])=>'<label class="check">'+icon(id)+s+'<input id="'+id+'" type="checkbox" '+(v?'checked':'')+'></label>').join('')+'<div id="infraHint" role="status"></div></div></aside><div class="workspace"><div class="mapwrap"><div class="mapCaption"><div id="mapTitle"><h2 id="heading"></h2><small id="mapContext"></small><small id="mapDate"></small></div><div id="north">N</div></div><div id="map" aria-label="Mapa das cotações na Região Metropolitana de Sorocaba"></div><div class="mapTools"></div><div id="scale"></div><details id="mapKey"><summary>Legenda e fontes</summary><div id="legend"></div></details></div></div></div>'
 if(rjActive())return regionalMap()
 const key=$('mapKey'),frame=key.parentElement
 key.open=frame.clientWidth>=800
 const m=map=L.map('map',{crs:L.CRS.Simple,zoomSnap:.1,minZoom:-2,maxZoom:4,zoomControl:false,attributionControl:false}),bounds=cityBounds()
 // Reserve space for overlays only when framing the region, never by clipping the canvas.
 function home(){
  const w=frame.clientWidth
  const right=key.open&&w>=800 ? key.offsetWidth+76 : 0
  const left=right&&w>=1000 ? Math.min(230,w*.36-315) : 0
  const top=w<1000 ? Math.min(frame.clientHeight*.32,$('mapTitle').offsetHeight+17) : 0
  m.fitBounds(bounds,{paddingTopLeft:[Math.max(60,14+left),16+top],paddingBottomRight:[Math.max(60,14+right),w<=550?62:16],animate:false})
 }
 cityPicker();cityClip()
 const menu=$('layerMenu')
 menu.insertAdjacentHTML('afterbegin','<div class="label">Recorte territorial</div><div class="regionField"><label class="label" for="regionSelect">Região</label><select id="regionSelect"><option selected>R. M. de Sorocaba</option><option disabled>Volta Redonda · em breve</option><option disabled>Angra dos Reis · em breve</option></select></div>')
 const territory=document.createElement('div')
 territory.className='territory'
 territory.append(menu.firstElementChild,menu.querySelector('.regionField'),menu.querySelector('.municipal'))
 menu.prepend(territory)
 wireRegions()
 const setMenu=mapButtons(frame,menu,key)
 $('map').setAttribute('aria-label',mapContext())
 home()
 $('zoomPlus').onclick=()=>m.zoomIn()
 $('zoomMinus').onclick=()=>m.zoomOut()
 function zoomState(){
  $('zoomPlus').disabled=m.getZoom()>=m.getMaxZoom()
  $('zoomMinus').disabled=m.getZoom()<=m.getMinZoom()
 }
 m.on('zoomend',zoomState);zoomState()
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
   note.textContent=''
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
 $('infra').onchange=e=>{
  $('infraHint').innerHTML=e.target.checked?'<a href="'+portal+'/infraestrutura">Acesse a Área privada</a> para visualizar as unidades.':''
 }
 $('exportMap').onclick=async e=>{
  const btn=e.currentTarget
  btn.disabled=true
  try{await saveMap(m,pics.getLayers()[0].getElement(),labels,dots,layer)}
  catch(err){console.error(err);alert(digiText('Não foi possível salvar o mapa. Tente novamente.'))}
  finally{btn.disabled=false}
 }
 m.createPane('land').style.zIndex=180
 L.polygon(selectedCities.size?citiesInView().map(c=>c[1]):D.border,{pane:'land',stroke:false,fillColor:'#d7dfdf',fillOpacity:1,interactive:false}).addTo(m)
 const labels=L.layerGroup().addTo(m),dots=L.layerGroup(),markers={},pics=L.layerGroup().addTo(m)
 citiesInView().forEach(([k,co])=>L.polygon(co,{color:selectedCities.size?'#15464b':'#264c52',opacity:selectedCities.size?1:.6,weight:selectedCities.size?1.5:.9,fill:false,interactive:false}).addTo(m))
 if(!selectedCities.size)L.polygon(D.border,{color:'#15464b',weight:1.7,fill:false,interactive:false}).addTo(m)
 function refresh(){
  labels.clearLayers();let z=m.getZoom()
  if(labelsOn)for(const [k,co,pt] of citiesInView()){
   if((!selectedCities.size||selectedCities.size>8)&&z<.75&&!['Sorocaba','Itapetininga','Itu','Ibiúna','Tatuí','Piedade','Tapiraí','Tietê','Cerquilho','São Miguel Arcanjo','Pilar do Sul','São Roque','Boituva'].includes(k))continue
   if((!selectedCities.size||selectedCities.size>8)&&z<-.65&&['Cerquilho','Boituva','São Roque','Pilar do Sul','São Miguel Arcanjo'].includes(k))continue
   L.marker(pt,{interactive:false,keyboard:false,icon:L.divIcon({className:'city',html:k==='Sorocaba'?'<b>'+k+'</b>':k,iconSize:[114,16]})}).addTo(labels)
  }
  const km=[2,4,10,20,40,80].find(n=>5*n*2**z>=70);$('scale').dataset.km=km;$('scale').style.width=5*km*2**z+'px';$('scale').innerHTML='<span>0</span><span>'+km/2+'</span><span>'+km+' km</span>'
 }
 m.on('zoomend',refresh);refresh()
 let wide=frame.clientWidth>=800
 const obs=new ResizeObserver(()=>{
  if(map!==m){obs.disconnect();return}
  if(wide!==(frame.clientWidth>=800)){wide=!wide;key.open=wide}
  m.invalidateSize({animate:false})
  if(!focusCEP&&(selectedCities.size||m.getZoom()<.8))home()
 })
 obs.observe(frame);obs.observe($('map'));m.on('unload',()=>obs.disconnect())
 function popup(c,b,r){
  const {v,n}=D.summary[c]
  const showValue=[days,days,money,x=>x+' de 6',days,money]
  return '<b>'+D.ceps[c].m+' · '+c+'</b><br><small>'+b+(r?' · Referência rural':'')+'</small><hr><strong>Cartografias do comércio digital</strong>'+['Prazo grátis','Prazo pago','Frete pago','Com frete grátis','Ganho de tempo','Custo por dia'].map((l,i)=>'<div class="metric '+(i===layer?'highlight':'')+'"><span>'+l+'</span><b>'+showValue[i](v[i])+'</b></div>').join('')+'<hr><small>'+n[0]+' com frete grátis · '+n[1]+' com frete pago<br>'+n[4]+' com ambas as opções · '+n[5]+' com antecipação</small>'
 }
 for(const [c,q] of Object.entries(D.ceps)){
  for(const [idx,[y,x,b,r]] of q.p.entries()){
   if(!samplePointVisible(q,[y,x]))continue
   const marker=L.circleMarker([y,x],{radius:4.5,color:'white',weight:1.2,fillColor:pointKeys[r?1:0].color,fillOpacity:1}).bindPopup(()=>popup(c,b,r)).addTo(dots)
   ;(markers[c]??=[])[idx]=marker
  }
 }
 function show(){
  m.closePopup();pics.clearLayers()
  $('mapContext').textContent=selectionName()
  $('mapDate').textContent='Mercado Livre · '+date(shot())
  $('heading').textContent=layers[layer].toLocaleUpperCase('pt-BR')
  $('mobileLayer').value=layer
  document.querySelectorAll('.choice').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.layer)===layer))
  paintDates(pics,[[0,0],[D.H,D.W]])
  key.querySelector('summary').textContent=units[layer]
  $('legend').innerHTML=legends[layer].map((s,j)=>'<span><i style="background:'+D.colors[layer][j]+'"></i>'+s+'</span>').join('')+'<span><i style="background:#d7dfdf"></i>Sem estimativa</span>'+pointLegend()+'<small class="sampleStats" title="Logradouros agrupados por nome e município">'+mapStats()+'</small>'+'<small id="mapCredits"></small>'
  updateCredits()
 }
 document.querySelectorAll('.choice').forEach(b=>b.onclick=()=>{layer=Number(b.dataset.layer);show();setMenu('',true)})
 $('mobileLayer').onchange=e=>{layer=+e.target.value;show();setMenu('',true)}
 $('names').onchange=e=>{labelsOn=e.target.checked;refresh()}
 $('dots').onchange=e=>{pointsOn=e.target.checked;pointsOn?dots.addTo(m):dots.remove();show();if(pointsOn){if(frame.clientWidth<800)setMenu(false);key.open=true;key.scrollTop=0}}
 if(pointsOn)dots.addTo(m)
 show()
 if(focusCEP){const a=markers[focusCEP.cep][focusCEP.point];m.setView(a.getLatLng(),2,{animate:false});a.openPopup();focusCEP=null}
}
function productsPage(){

 const rows=D.products.map((p,j)=>{
  const a=p.medians
  return ['<b>'+brief[j]+'</b><br><small>'+p.id+(p.rank?' · '+p.rank+'º em '+p.type:'')+'</small>',(live?'Piloto · ':'')+p.group,'R$ '+p.price+(p.payment?' '+p.payment:''),days(p.fast),p.counts[0],days(a[0]),p.counts[1],days(a[1]),money(a[2]),p.counts[5],money(a[5])]
 })
 $('view').innerHTML='<section class="box"><div class="spread"><h2>Prazo mediano por produto</h2><select aria-label="Modalidade" id="mode" style="max-width:260px">'+opts(['Entrega mais rápida','Frete grátis','Frete pago'],0)+'</select></div><div id="bars"></div><p>Cada anúncio foi consultado nos mesmos 197 CEPs. A mediana considera apenas os CEPs com oferta na modalidade escolhida.</p></section><section class="box"><h2>Preço, prazo e antecipação</h2><p>Consulte as ofertas individuais na <a href="#privada">Área privada</a>. As colunas de CEPs contam destinos distintos. Um mesmo destino pode ter as duas modalidades.</p>'+table(['Produto','Grupo',live?'Preço de referência':'Preço no piloto','Menor prazo¹','CEPs grátis','Prazo grátis¹','CEPs pagos','Prazo pago¹','Frete pago¹','CEPs com ganho','Custo/dia¹'],rows)+'<p>¹ Medianas. O custo por dia considera somente as entregas antecipadas mediante pagamento. O traço indica ausência de observação aplicável.</p></section>'
 function draw(){
  let k=+$('mode').value,v=D.products.map(p=>k?p.medians[k-1]:p.fast),max=Math.max(...v,1)
  $('bars').innerHTML=v.map((x,j)=>'<div class="statline"><span>'+brief[j]+'</span><div class="rail"><div style="width:'+100*x/max+'%"></div></div><b>'+days(x)+'</b></div>').join('')
 }
 $('mode').onchange=draw;draw()
}
function methods(){
 if(rjActive())return regionalMethods().then(()=>{if(location.hash==='#metodologia')foldMethods()})
 $('view').innerHTML='<article class="box notes"><h2>O que foi medido</h2><p>Foram consultados seis anúncios do Mercado Livre em 197 CEPs da Região Metropolitana de Sorocaba. As 1.182 cotações registram promessas de entrega domiciliar naquele momento. A origem dos pacotes, o percurso do transportador e a entrega efetiva permanecem desconhecidos. A consulta semanal usa os mesmos anúncios e destinos. A Administração permite uma rodada adicional.</p><h2>Revisão mensal dos produtos</h2><p>A pesquisa mensal no Google Brasil considera os 30 dias anteriores. As posições do Google indicam interesse de busca. A matriz cruza três portes estimados e três faixas de valor. Os grupos do piloto registram a seleção original e podem divergir dessas faixas. A cesta permanece fixa até a validação de uma nova seleção. As comparações usam o mesmo anúncio e CEP, distinguindo o prazo restante da data prevista.</p><h2>Endereços e CEPs</h2><p>Dos 524 endereços selecionados, 500 tiveram CEP vinculado nos 27 municípios, com faixas de 5 km a partir do centro de Sorocaba e referência à rede viária (Valhalla e OSRM). A meta de 20 endereços por faixa não garante 20 CEPs distintos. Foram usadas referências do CNEFE do IBGE, Ipea e ViaCEP. Há 186 pontos com CEP rural de referência do distrito e 24 endereços sem CEP atribuído, excluídos das cotações. Endereços com o mesmo CEP compartilham a cotação. Nas estatísticas, cada CEP conta uma vez por anúncio.</p><h2>Prazo e preço</h2><p>O prazo em dias corridos é a diferença entre a data prometida pela API e a data da consulta. Em cada modalidade escolhemos a primeira data disponível e, em caso de empate, o menor preço em reais. O indicador de entrega mais rápida considera ambas as modalidades. O ganho é a diferença positiva entre o prazo grátis e o pago, ou zero se pagar não adianta a entrega. Sem as duas ofertas não há comparação. Dividimos o valor do frete pago pelos dias ganhos somente quando há antecipação.</p><h2>Cartografias do comércio digital</h2><p>O mapa reúne os seis anúncios. Antes da interpolação, calculamos a mediana de cada indicador por CEP, com o mesmo peso para cada anúncio com oferta aplicável. Quando há dois valores centrais, usamos a média dos dois. Ofertas ausentes ficam fora da mediana. A disponibilidade conta quantos dos seis anúncios oferecem frete grátis.</p><p>Calculamos o ganho e o custo por dia por anúncio antes de obter as medianas. Em '+support(4,1)+' CEPs somente um anúncio ofereceu ambas as modalidades. O custo por dia pôde ser calculado em '+(197-support(5,0))+' CEPs. Clique nos pontos para ver quantos anúncios contribuíram.</p><h2>Como foram desenhadas as manchas</h2><p>Grade de 200 m em SIRGAS 2000 / UTM 23S (EPSG 31983), recortada pelos limites municipais. A distância de custo mínimo usa o algoritmo de Dijkstra com oito vizinhos. O custo por metro é 1 nas células de referência de vias do IBGE junto aos domicílios, 2 nas demais células domiciliares e 5 no restante. É uma aproximação da acessibilidade viária.</p><p>Na interpolação pelo inverso da distância (IDW), cada CEP contribui uma única vez por célula. Para distância de custo d em metros, o peso é (1 − (d/16000)²)² / (d² + 200²), limitado a d inferior a 16.000 e a 1.400 m da rede de apoio. A disponibilidade segue o CEP com maior peso. Se esse CEP não possui o indicador, a célula fica sem estimativa. Tons claros indicam suporte de um único CEP.</p><h2>Limites de comparação</h2><p>Os seis anúncios representam faixas de porte e preço. Diferenças entre vendedores e condições comerciais também podem influenciar os resultados.</p><div class="row"><a class="btn" href="#privada">Dados e exportações na Área privada</a></div>'+bibliography()+'</article>'
 foldMethods()
}
function foldMethods(){
 const article=$('view').querySelector('.notes');if(!article||article.querySelector('details'))return
 const marks=['adjust','refresh','dots','clock','mapa','stack','keyList','metodologia']
 article.querySelectorAll('h2').forEach((heading,i)=>{
  const section=document.createElement('details')
  section.open=i===0
  const summary=document.createElement('summary')
  summary.innerHTML='<span class="number">'+String(i+1).padStart(2,'0')+'</span>'
  summary.append(heading.textContent)
  heading.replaceWith(section)
  section.append(summary)
  while(section.nextElementSibling?.matches('p,.row,.tablewrap,ul,ol'))section.append(section.nextElementSibling)
 })
 samplingFigure(article)
}
window.addEventListener('hashchange',()=>{render();if(atlasReady&&onMaps())refreshVisibleMap()})
render()
boot().catch(e=>{console.error(e);atlasFailed=true;if(isScientific())render()})

async function saveMap(m,img,labels,dots,k){
 const surveyDay=shot(),place=selectionName(),brand=document.querySelector('.brand img')
 const {x:w,y:h}=m.getSize(),mapWidth=Math.max(w,500),width=mapWidth+318,credits=mapCredits(streets,surveyDay,true),height=Math.max(h,pointsOn?920:830)+98
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
 canvas.width=width*2;canvas.height=height*2;ctx.scale(2,2)
 const family=getComputedStyle(document.body).fontFamily
 const text=(s,x,y,size=15,color='#12383e',weight=400)=>{
  ctx.font=weight+' '+size+'px '+family;ctx.fillStyle=color;ctx.fillText(digiText(s),x,y,x===mapWidth+18?284:256)
 }
 const roads=streets?roadsPromise:null,overlay=pointsOn
 const origin=m.latLngToContainerPoint([D.H,0]),zoom=2**m.getZoom()
 const xy=([y,x])=>[origin.x+x*zoom,origin.y+(D.H-y)*zoom]
 const names=labels.getLayers().filter(l=>l.getElement()).map(l=>[l.getElement().textContent,m.latLngToContainerPoint(l.getLatLng())])
 const pts=overlay?dots.getLayers().map(l=>[l.options.fillColor,m.latLngToContainerPoint(l.getLatLng())]):[]
 const km=Number($('scale').dataset.km)
 await Promise.all([img.decode(),brand.decode()])
 ctx.fillStyle='white';ctx.fillRect(0,0,width,height)
 ctx.font='650 30px '+family;ctx.fillStyle='#232323'
 ctx.fillText(digiText(layers[k]).toUpperCase(),24,38,width-48)
 ctx.fillStyle='#404c60';ctx.font='16px '+family
 ctx.fillText(digiText(place),24,61,width-48)
 ctx.fillText('Mercado Livre · '+date(surveyDay),24,81)
 ctx.save()
 ctx.beginPath();ctx.rect(0,98,mapWidth,height-98);ctx.clip()
 ctx.fillStyle='#f6f6f6';ctx.fillRect(0,98,mapWidth,height-98)
 ctx.beginPath()
 for(let x=36;x<mapWidth;x+=36){ctx.moveTo(x,98);ctx.lineTo(x,height)}
 for(let y=134;y<height;y+=36){ctx.moveTo(0,y);ctx.lineTo(mapWidth,y)}
 ctx.lineWidth=.75;ctx.strokeStyle='#cbcbcb';ctx.stroke()
 ctx.restore()
 ctx.save();ctx.translate((mapWidth-w)/2,98+(height-98-h)/2)
 ctx.beginPath();ctx.rect(0,0,w,h);ctx.clip()

 const path=lines=>{
  ctx.beginPath()
  for(const ring of lines){ctx.moveTo(...xy(ring[0]));for(const p of ring)ctx.lineTo(...xy(p));ctx.closePath()}
 }
 path(visibleRings());ctx.fillStyle='#d7dfdf';ctx.fill()
 ctx.save();ctx.clip()
 ctx.drawImage(img,origin.x,origin.y,D.W*zoom,D.H*zoom)
 if(roads)drawRoads(ctx,await roads,origin,zoom)
 ctx.restore()
 ctx.strokeStyle='#264c5299';ctx.lineWidth=.9
 for(const [,co] of citiesInView()){path(co);ctx.stroke()}
 path(visibleRings());ctx.strokeStyle='#15464b';ctx.lineWidth=1.7;ctx.stroke()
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
 const left=mapWidth+18
 ctx.strokeStyle='#30363a';ctx.lineWidth=1
 ctx.strokeRect(1,1,width-2,height-2)
 ctx.beginPath();ctx.moveTo(1,98);ctx.lineTo(width-1,98)
 ctx.moveTo(mapWidth,98);ctx.lineTo(mapWidth,height-1);ctx.stroke()
 text(units[k],left,128,16,'#141923',700)
 let y=155
 for(const [i,label] of [...legends[k],'Sem estimativa'].entries()){
  ctx.fillStyle=D.colors[k][i]||'#d7dfdf';ctx.fillRect(left,y-11,19,13)
  text(label,left+29,y,14);y+=22
 }
 if(roads){ctx.fillStyle='#777';ctx.fillRect(left,y-6,19,4);text('Rodovias',left+29,y,14);y+=22}
 function paragraph(s,bold=false){
  ctx.font=(bold?'700 ':'400 ')+'13px '+family
  ctx.fillStyle=bold?'#333b47':'#465566'
  let line=''
  for(const word of digiText(s).split(' ')){
   if(line&&ctx.measureText(line+' '+word).width>282){ctx.fillText(line,left,y);y+=17;line=''}
   line+=(line?' ':'')+word
  }
  ctx.fillText(line,left,y);y+=17
 }
 if(overlay){
  y+=5;paragraph('Logradouros consultados',true)
  for(const {color,label} of pointKeys){
   ctx.beginPath();ctx.arc(left+9.5,y-5,5,0,Math.PI*2);ctx.fillStyle=color;ctx.fill()
   text(label,left+29,y,14);y+=22
  }
  paragraph('Pontos aproximados em grade de 1 km.')
 }
 y+=5;paragraph(mapStats())
 ctx.fillStyle='#d4e0df';ctx.fillRect(left,y,282,1);y+=20
 for(const [label,value] of credits){paragraph(label,true);paragraph(value);y+=6}
 const ratioLogo=brand.naturalHeight/brand.naturalWidth,logoWidth=Math.min(248,(height-y-24)/ratioLogo)
 ctx.drawImage(brand,mapWidth+(318-logoWidth)/2,height-20-logoWidth*ratioLogo,logoWidth,logoWidth*ratioLogo)
 const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'))
 const link=document.createElement('a')
 link.href=URL.createObjectURL(blob);link.download='DigiUrb_'+(selectedCities.size?(selectedCities.size<4?[...selectedCities].join('_').replaceAll(' ','_'):selectedCities.size+'-municipios'):'RMS')+'_'+layers[k].replaceAll(' ','_')+'_'+surveyDay.replaceAll('-','')+'.png'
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
 for(const ring of visibleRings()){
  for(const [i,[y,x]] of ring.entries())i?ctx.lineTo(x,D.H-y):ctx.moveTo(x,D.H-y)
  ctx.closePath()
 }
 ctx.clip()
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
   if(citiesInView().some(([,,[cy,cx]])=>Math.abs(cx*zoom-a)<84&&Math.abs((D.H-cy)*zoom-b)<28))continue
   drawn.push([code,a,b])
   ctx.fillStyle='#40494e';ctx.fillRect(a-23,b-8,46,16)
   ctx.fillStyle='#f3f5f6';ctx.fillRect(a-22,b-7,44,14)
   ctx.fillStyle='#2b353a';ctx.fillText(code,a,b)
  }
 }
 ctx.restore()
}
