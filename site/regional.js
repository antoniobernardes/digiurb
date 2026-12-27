
'use strict'
let regionId='sp',subregion='',rjNames=true,lastRegionalId='sp'
const regionNames={sp:'R. M. de Sorocaba',vr:'Volta Redonda–Barra Mansa',cv:'Costa Verde'}
const centers={vr:[-22.5202,-44.0996],cv:[-23.0011,-44.3196]}
const rjActive=()=>regionId==='vr'||regionId==='cv'
const rjColors=['#12605f','#318e92','#6263ad','#a34b88','#bd511b']
const bandColor=b=>rjColors[Math.min(4,Math.floor(b/5))]

function openNationalAtlas(){
 if(regionId!=='br')lastRegionalId=regionId
 regionId='br'
 infra=true
}
function wireRegions(){
 const select=$('regionSelect'),national=regionId==='br'
 const territory=select.closest('.territory')
 const button=document.createElement('button')
 button.type='button'
 button.id='openBrazilMap'
 button.className='btn'+(national?' primary':'')
 button.setAttribute('aria-pressed',String(national))
 button.textContent='Mapa do Brasil'
 territory.prepend(button)
 button.onclick=()=>{
  if(national)regionId=lastRegionalId
  else openNationalAtlas()
  render()
 }
 select.replaceChildren(new Option('Selecione uma região','',national,national))
 select.firstElementChild.disabled=true
 for(const [id,name] of Object.entries(regionNames))select.add(new Option(name,id))
 select.value=national?'':regionId
 select.onchange=()=>{
  if(!Object.hasOwn(regionNames,select.value))return
  regionId=select.value
  subregion=''
  selectedCities.clear()
  render()
 }
 if(regionId==='vr'){
 const groups=[...new Set(Object.values(rjData.vr.towns).map(t=>t.group))].sort()
 select.insertAdjacentHTML('afterend','<label class="label" for="subregion">Sub-região</label><select id="subregion"><option value="">Todas</option>'+groups.map(g=>'<option>'+g+'</option>').join('')+'</select>')
 $('subregion').value=subregion
 $('subregion').onchange=e=>{subregion=e.target.value;selectedCities.clear();render()}
 }
}
const regionalLayers=[0,1,2,4,5]
let rjStreets=false
let rjSurveyPromise,rjGeomPromises={}
function fetchRJ(path){return fetch('rj-atlas/'+path+'?v=54').then(r=>{if(!r.ok)throw Error('Base regional indisponível');return r.json()})}
function loadRJ(reg){
 return Promise.all([rjGeomPromises[reg]??=fetchRJ(reg+'-geometry.json'),rjSurveyPromise??=fetchRJ('survey.json')]).catch(e=>{delete rjGeomPromises[reg];rjSurveyPromise=null;throw e})
}
function projectRJ(g,lat,lng){
 const [x,y]=proj4('+proj=utm +zone=23 +south +ellps=GRS80 +units=m',[lng,lat])
 return [(y-g.y0)/g.step,(x-g.x0)/g.step]
}
const rjURL=(reg,file)=>'rj-atlas/'+reg+'-'+file+'.png?v=55'
const rjMetrics=['Prazo grátis','Prazo pago','Frete pago','Com frete grátis','Ganho de tempo','Custo por dia']
function townSummary(t){
 return [t.name,t.group,t.total,t.candidates,t.validated,t.rejected,t.usable,(t.total?Math.round(100*(1-t.candidates/t.total)):0)+'%']
}







async function regionalMap(){
 const reg=regionId,element=$('map');$('layerMenu').hidden=true
 $('heading').textContent='Carregando cartografias…'
 let g,survey
 try{[g,survey]=await loadRJ(reg)}
 catch(e){if($('map')===element)$('heading').textContent='Base regional indisponível. Recarregue a página.';return}
 if($('map')!==element||regionId!==reg)return
 const {towns}=rjData[reg]
 const options=Object.entries(towns).filter(([k,t])=>!subregion||t.group===subregion)
 const entries=options.filter(([k,t])=>!selectedCities.size||selectedCities.has(t.name))
 const total=entries.reduce((a,[,t])=>a+t.total,0)
 const title=selectedCities.size?Array.from(selectedCities).join(' · '):subregion||regionNames[reg]
 const frame=$('mapKey').parentElement,key=$('mapKey'),menu=$('layerMenu')
 const m=map=L.map('map',{crs:L.CRS.Simple,zoomControl:false,attributionControl:false,zoomSnap:.1,minZoom:-2,maxZoom:6})
 key.open=wideMap(frame)
 const bounds=[[0,0],[g.height,g.width]],shapes=entries.map(([k])=>g.towns[k].rings)
 const rings=shapes.flat()
 const coords=rings.flat(2)
 const visibleBounds=entries.length===Object.keys(towns).length?bounds:L.latLngBounds(coords)
 $('map').setAttribute('aria-label',title+' · Cartografias do comércio digital')
 menu.innerHTML='<div class="territory"><div class="label">Recorte territorial</div><div class="regionField"><label class="label" for="regionSelect">Região</label><select id="regionSelect"></select></div></div><div class="indicators"><label for="mobileLayer" class="label">Indicadores</label><select id="mobileLayer" class="mobile">'+regionalLayers.map(i=>'<option value="'+i+'">'+layers[i]+'</option>').join('')+'</select><div id="choices">'+regionalLayers.map(i=>'<button class="choice" data-layer="'+i+'">'+icon(symbols[i])+layers[i]+'</button>').join('')+'</div><button type="button" class="btn" id="rjCSV">Baixar síntese municipal</button></div><div class="toggles overlays"><div class="label">Camadas complementares</div><label class="check">'+icon('streets')+'Arruamento<input type="checkbox" id="rjStreets"></label><small id="rjRoadStatus" role="status"></small>'+samplingToggle()+'<label class="check">'+icon('names')+'Municípios<input type="checkbox" id="rjNames"></label><button type="button" class="btn" id="rjCoverage">Baixar cobertura CSV</button>'+infrastructureToggle()+'</div>'
 cityPicker(options.map(([k,t])=>[t.name]))
 menu.querySelector('.territory').append(menu.querySelector('.municipal'))
 wireRegions()
 const setMenu=mapButtons(frame,menu,key)
 const townKey=name=>name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
 const townsVisible=new Set(entries.map(([,town])=>townKey(town.name)))
 const townIds=new Set(entries.map(([id])=>id))
 jointLayer(m,g,id=>townIds.has(id))
 infrastructureLayer(m,row=>{
  const [town,uf]=row[2].split(' / ')
  if(uf!=='RJ'||!townsVisible.has(townKey(town)))return null
  const [y,x]=projectRJ(g,row[4],row[5])
  return x>=0&&y>=0&&x<=g.width&&y<=g.height?[y,x]:null
 })

 function home(){
  const w=frame.clientWidth
  const right=key.open&&w>=800?key.offsetWidth+76:0
  const top=w<1000?Math.min(frame.clientHeight*.32,$('mapTitle').offsetHeight+17):0
  const mobilePadding=phoneMapPadding(frame)
  if(mobilePadding)return m.fitBounds(visibleBounds,mobilePadding)
  m.fitBounds(visibleBounds,{paddingTopLeft:[60,16+top],paddingBottomRight:[Math.max(60,14+right),w<=550?62:16],animate:false})
 }
 home()
 for(const [name,z] of [['rjLand',180],['rjColors',300],['rjRoads',350]])m.createPane(name).style.cssText='z-index:'+z+';pointer-events:none'
 if(entries.length!==Object.keys(towns).length){
  const path=rings.flat().map(r=>'M'+r.map(([y,x])=>(x/g.width).toFixed(7)+' '+(1-y/g.height).toFixed(7)).join('L')+'Z').join('')
  frame.insertAdjacentHTML('afterbegin','<svg width="0" height="0" aria-hidden="true" style="position:absolute"><defs><clipPath id="rjMask" clipPathUnits="objectBoundingBox"><path clip-rule="evenodd" d="'+path+'"/></clipPath></defs></svg>')
 }
 function raster(file,pane){
  const r=L.imageOverlay(rjURL(reg,file),bounds,{pane,interactive:false})
  const clip=()=>{if($('rjMask')&&r.getElement())r.getElement().style.clipPath='url(#rjMask)'}
  r.on('add load',clip);return r
 }
 const land=raster('land','rjLand').addTo(m),road=rjRoadOverlay(m,g,entries,raster('roads','rjRoads')),pics=L.layerGroup().addTo(m)
 const zone=L.featureGroup().addTo(m),labels=L.layerGroup().addTo(m)
 for(const [k,t] of entries)L.polygon(g.towns[k].rings,{color:'#264c52',weight:1,opacity:.75,fill:false,interactive:false}).addTo(zone)
 function names(){
  labels.clearLayers()
  if(!rjNames)return
  const used=[]
  for(const [k,t] of entries){
   const p=m.latLngToContainerPoint(g.towns[k].label)
   if(used.some(q=>Math.abs(p.x-q.x)<112&&Math.abs(p.y-q.y)<30))continue
   used.push(p)
   L.marker(g.towns[k].label,{interactive:false,keyboard:false,icon:L.divIcon({className:'city',html:safe(t.name),iconSize:[114,16]})}).addTo(labels)
  }
 }
 function scale(){
  const z=m.getZoom(),km=[2,4,10,20,40,80].find(n=>5*n*2**z>=70)||80
  $('scale').dataset.km=km;$('scale').style.width=5*km*2**z+'px'
  $('scale').innerHTML='<span>0</span><span>'+km/2+'</span><span>'+km+' km</span>'
  $('zoomPlus').disabled=z>=m.getMaxZoom();$('zoomMinus').disabled=z<=m.getMinZoom()
 }
 $('zoomPlus').onclick=()=>m.zoomIn();$('zoomMinus').onclick=()=>m.zoomOut();$('home').onclick=home
 m.on('zoomend',()=>{names();scale()});names();scale()
 const coverage=Object.values(towns)[0].bands.map((_,i)=>[i*5,i*5+5,entries.reduce((n,[,t])=>n+t.bands[i],0)])

 $('rjCoverage').onclick=()=>saveRows('cobertura-'+reg+'.csv',[['recorte','km_inicial','km_final_exclusivo','enderecos'],...coverage.map(row=>[title,...row])])
 $('rjCSV').onclick=()=>saveRows('sintese-municipal-'+reg+'.csv',[['municipio','sub_regiao','enderecos','ceps_candidatos','ceps_validados','nao_validados','ceps_com_oferta','repeticao'],...entries.map(([,t])=>townSummary(t))])
 $('rjNames').checked=rjNames;$('rjStreets').checked=rjStreets
 $('rjNames').onchange=e=>{rjNames=e.target.checked;names()}
 $('rjStreets').onchange=e=>{rjStreets=e.target.checked;road.set(rjStreets);legend()}
 road.set(rjStreets)
 function legend(){

  key.querySelector('summary').textContent=units[layer]
  $('legend').innerHTML=legends[layer].map((s,j)=>'<span><i style="background:'+D.colors[layer][j]+'"></i>'+s+'</span>').join('')+'<span><i style="background:#d7dfdf"></i>Sem estimativa</span><small>Tons claros: suporte de um único CEP.</small>'+'<small class="sampleStats">'+br(total)+' endereços na amostra · '+entries.length+' municípios</small><small id="mapCredits"><div>Rodada parcial · Plataforma A, '+date(survey.date)+'</div><div>Grade 200 m · IDW condicionada à acessibilidade viária · mar e ilhas excluídos.</div><div>IBGE, CNEFE 2022, malha 2025; ViaCEP; © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>, Geofabrik 2026.</div>'+(rjStreets?'<div><a href="https://openfreemap.org/">OpenFreeMap</a> · <a href="https://openmaptiles.org/">OpenMapTiles</a></div>':'')+'<div>Antonio Bernardes · Digi.Urb, 2026.</div></small>'
 }
 function show(){
  m.closePopup();pics.clearLayers();raster(String(layer),'rjColors').addTo(pics)
  $('heading').textContent=layers[layer].toLocaleUpperCase('pt-BR')
  $('mapContext').textContent=title.length>52?regionNames[reg]+' · '+entries.length+' municípios':title
  $('mapDate').textContent='Plataforma A · '+date(survey.date)+' · Rodada parcial'
  $('mobileLayer').value=layer;document.querySelectorAll('.choice').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.layer)===layer))
  legend()
 }
 document.querySelectorAll('.choice').forEach(b=>b.onclick=()=>{layer=Number(b.dataset.layer);show();setMenu('',true)})
 $('mobileLayer').onchange=e=>{layer=+e.target.value;show();setMenu('',true)}
 show();home()
 const obs=new ResizeObserver(()=>{if(map===m){m.invalidateSize({animate:false});home()}});obs.observe(frame);m.on('unload',()=>obs.disconnect())
 $('exportMap').onclick=async e=>{const btn=e.currentTarget;btn.disabled=true;try{await road.ready();await regionalPNG(m,g,entries,title,survey,land,pics.getLayers()[0],road,labels)}catch(e){console.error(e);alert(digiText('Não foi possível salvar o mapa. Tente novamente.'))}finally{btn.disabled=false}}
}
async function regionalProducts(){
 const reg=regionId,view=$('view');view.innerHTML='<section class="box"><h2>'+regionNames[reg]+'</h2><p>Carregando a rodada regional…</p></section>'
 const initial=view.firstChild
 try{
  const [,survey]=await loadRJ(reg);if(view.firstChild!==initial||reg!==regionId)return
  const d=survey.regions[reg],stats=d.stats
  const rows=survey.products.map((p,i)=>{const q=d.products[p.id];return [safe(p.name),'Produto '+(i+1),q.attempts,q.valid,q.invalid,days(q.v[0]),days(q.v[1]),money(q.v[2]),days(q.v[4]),money(q.v[5])]})
  view.innerHTML='<section class="box"><h2>'+regionNames[reg]+' · Rodada parcial</h2><p>Plataforma A · '+date(survey.date)+' · '+stats.quoteAttempts+' de '+stats.verifiedCEPs*6+' tentativas para CEPs validados. Medianas por anúncio incluem apenas cotações domiciliares válidas; falhas não são interpretadas como ausência de frete.</p>'+table(['Produto','Anúncio','Tentativas','Ofertas válidas','Falhas/sem oferta','Prazo grátis','Prazo pago','Frete pago','Ganho','Custo/dia'],rows)+'<p>Para as manchas, somente CEPs com seis tentativas registradas entram na síntese. A amostra ainda não constitui uma rodada semanal completa.</p><p><a href="#mapa">Ver cartografias</a></p></section>'
 }catch(e){if(view.firstChild===initial)initial.querySelector('p').textContent='Base regional indisponível.'}
}
async function regionalMethods(){
 const reg=regionId,view=$('view'),{towns}=rjData[reg]
 view.innerHTML='<section class="box"><h2>'+regionNames[reg]+'</h2><p>Carregando a metodologia e a cobertura regional…</p></section>'
 const initial=view.firstChild
 try{
  const [,survey]=await loadRJ(reg);if(view.firstChild!==initial||reg!==regionId)return
  const d=survey.regions[reg],st=d.stats
  const rows=Object.values(towns).map(townSummary).sort((a,b)=>a[0].localeCompare(b[0],"pt-BR"))



  view.innerHTML='<article class="box notes"><h2>'+regionNames[reg]+' · Metodologia</h2><p>Rodada parcial de '+date(survey.date)+': '+st.candidateCEPs+' CEPs candidatos; '+st.verifiedCEPs+' validados no ViaCEP; '+st.rejectedCEPs+' com divergência ou falha de validação; '+st.completeAttempts+' com seis tentativas registradas e '+st.usableCEPs+' com ofertas aplicáveis. '+st.correctedAddresses+' endereços tiveram CEP atualizado por correspondência inequívoca de logradouro e município no ViaCEP, sem alteração da posição ou faixa de distância.</p><h2>Amostra, concentração e validação</h2><p>Selecionamos até 20 endereços residenciais por faixa viária de 5 km, com prioridade para municípios ainda sem pontos, diversidade de CEPs e dispersão espacial. A validação exige CEP, UF e município IBGE correspondentes no ViaCEP. Somente correspondências únicas de logradouro e município sem faixa de numeração ou código especial permitem corrigir CEPs históricos; os demais ficam não validados. CEPs territoriais repetidos não são substituídos por códigos arbitrários, e cada CEP contribui uma única vez por anúncio e célula. A última coluna indica a proporção de endereços excedente em relação aos CEPs distintos; valores altos sinalizam concentração postal, não necessariamente erro.</p>'+table(['Município','Sub-região','Endereços','CEPs candidatos','CEPs validados','Não validados','CEPs com 6 tentativas e oferta','Repetição'],rows)+'<h2>Prazo, valor e antecipação</h2><p>Usamos os mesmos seis anúncios e critérios de Sorocaba: menor data prometida na modalidade, menor custo em caso de empate, prazo em dias corridos, ganho não negativo e custo por dia somente se há antecipação. O ganho por anúncio é calculado antes da mediana. A síntese por CEP exige as seis tentativas; a mediana usa somente ofertas válidas. Erros de API, divergências de CEP/localidade e opções não domiciliares não entram no cálculo. Uma resposta de erro não prova falta de oferta.</p><h2>Cartografias e acessibilidade viária</h2><p>Grade de 200 m em SIRGAS 2000/UTM 23S (EPSG:31983), recortada pela malha municipal de 2025. A rede viária OSM (Geofabrik, 23/12/2026) condiciona o cálculo aos segmentos rodoviários conectados ao centro de referência; CNEFE 2022 define as células domiciliares. A distância de custo mínimo usa Dijkstra de oito vizinhos (custos 1 em vias próximas a domicílios, 2 nas demais células domiciliares e 5 no restante). Como em Sorocaba, d &lt; 16.000 m e peso (1 − (d/16000)²)² / (d² + 200²), limitado a células até 1.400 m da rede conectada. O cálculo não permite cortar cantos sobre água. Se o CEP de maior peso não possui o indicador, a célula não recebe estimativa. Tons claros indicam um único CEP.</p><p>O insumo viário difere de Sorocaba (OpenStreetMap em lugar das faces viárias IBGE); é uma aproximação, não um modelo de rotas efetivas das entregas. O mar, ilhas e trechos desconectados não recebem estimativas. A seleção municipal recorta a superfície regional, que pode incorporar CEPs de municípios vizinhos. A rodada ainda não é completa: não se devem interpretar as manchas como cobertura integral dos municípios. Pontos exibidos na grade de 1 km; endereços e coordenadas exatas somente na Área privada.</p><p>IBGE · <a href="https://ftp.ibge.gov.br/Cadastro_Nacional_de_Enderecos_para_Fins_Estatisticos/Censo_Demografico_2022/Arquivos_CNEFE/CSV/Municipio/33_RJ/">CNEFE 2022</a> · <a href="https://geoftp.ibge.gov.br/organizacao_do_territorio/malhas_territoriais/malhas_municipais/municipio_2025/UFs/RJ/">Malha municipal 2025</a> · <a href="https://viacep.com.br/">ViaCEP</a> · © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> · Geofabrik, 2026</p></article>'
 }catch(e){if(view.firstChild===initial)initial.querySelector('p').textContent='Base regional indisponível.'}
}
async function regionalPNG(m,g,entries,title,survey,land,surface,road,labels){
 const {x:w,y:h}=m.getSize(),width=Math.max(w,480)+318,height=Math.max(h,m.joint.visible?950:740)+98,canvas=document.createElement('canvas')
 const ctx=canvas.getContext('2d'),mapWidth=width-318, k=layer
 canvas.width=2*width;canvas.height=2*height;ctx.scale(2,2)
 const brand=document.querySelector('.brand img'),rasters=[land,surface,...(road.raster?[road.raster]:[])]
 await Promise.all([brand.decode(),...rasters.map(x=>x.getElement().decode())])
 ctx.fillStyle='#fff';ctx.fillRect(0,0,width,height)
 const logoHeight=198*brand.naturalHeight/brand.naturalWidth
 ctx.drawImage(brand,mapWidth+60,(98-logoHeight)/2,198,logoHeight)
 ctx.fillStyle='#1b2127';ctx.font='bold 24px system-ui';ctx.fillText(layers[k].toUpperCase(),18,32,mapWidth-24)
 ctx.font='15px system-ui';ctx.fillText(title,18,58,mapWidth-24);ctx.fillText('Plataforma A · '+date(survey.date)+' · Rodada parcial',18,79,mapWidth-24)
 ctx.save();ctx.translate((mapWidth-w)/2,98+(height-98-h)/2);ctx.beginPath();ctx.rect(0,0,w,h);ctx.clip()
 ctx.fillStyle='#f5f5f5';ctx.fillRect(0,0,w,h)
 ctx.strokeStyle='#ddd';ctx.beginPath();for(let x=0;x<w;x+=36){ctx.moveTo(x,0);ctx.lineTo(x,h)}for(let y=0;y<h;y+=36){ctx.moveTo(0,y);ctx.lineTo(w,y)}ctx.stroke()
 const origin=m.latLngToContainerPoint([g.height,0]),zoom=2**m.getZoom()
 function path(rings){ctx.beginPath();for(const ring of rings){ring.forEach((p,i)=>{const q=m.latLngToContainerPoint(p);ctx[i?'lineTo':'moveTo'](q.x,q.y)});ctx.closePath()}}
 ctx.save();path(entries.flatMap(([id])=>g.towns[id].rings.flat()));ctx.clip('evenodd')
 for(const r of rasters)ctx.drawImage(r.getElement(),origin.x,origin.y,g.width*zoom,g.height*zoom)
 if(rjStreets&&!road.raster)road.paint(ctx,origin,zoom)
 ctx.restore()
 for(const [id] of entries){path(g.towns[id].rings.flat());ctx.strokeStyle='#264c5299';ctx.lineWidth=1;ctx.stroke()}
 m.joint.paint(ctx)
 ctx.font='600 12px system-ui';ctx.textAlign='center';ctx.lineWidth=3
 for(const l of labels.getLayers()){const p=m.latLngToContainerPoint(l.getLatLng());const n=l.getElement()?.textContent||'';ctx.strokeStyle='#fff';ctx.strokeText(n,p.x,p.y+3);ctx.fillStyle='#19242d';ctx.fillText(n,p.x,p.y+3)}
 ctx.fillStyle='#1b2127';ctx.fillText('N',26,24);ctx.fillText('▲',26,38)
 const km=Number($('scale').dataset.km),len=5*km*zoom;ctx.fillStyle='#ffffffcc';ctx.fillRect(10,h-43,len+20,35);ctx.fillStyle='#345458';ctx.fillText(km+' km',20+len/2,h-23);ctx.fillRect(20,h-18,len,2)
 ctx.restore();ctx.strokeStyle='#333';ctx.strokeRect(1,1,width-2,height-2);ctx.strokeRect(1,98,mapWidth-1,height-99)
 const left=mapWidth+18;ctx.textAlign='left';ctx.font='bold 16px system-ui';ctx.fillStyle='#1b2127';ctx.fillText(units[k],left,128)
 let y=m.joint.print(ctx,left,155);ctx.font='14px system-ui'
 for(const [i,t] of [...legends[k],'Sem estimativa'].entries()){ctx.fillStyle=D.colors[k][i]||'#d7dfdf';ctx.fillRect(left,y-11,19,13);ctx.fillStyle='#23292d';ctx.fillText(t,left+29,y);y+=22}
 function paragraph(s){ctx.font='13px system-ui';ctx.fillStyle='#465566';let line='';for(const word of s.split(' ')){if(line&&ctx.measureText(line+' '+word).width>282){ctx.fillText(line,left,y);y+=17;line=''}line+=(line?' ':'')+word}if(line){ctx.fillText(line,left,y);y+=25}}
 y+=16;paragraph('Tons claros: suporte de um único CEP.');paragraph('Rodada parcial: cotações não concluídas e falhas não entram nas medianas.');paragraph('Grade de 200 m · IDW condicionada à acessibilidade viária. Sem travessias marítimas.')
 if(rjStreets)paragraph(road.raster?'Arruamento: OpenStreetMap, Geofabrik, 2026.':'Vias: © OpenStreetMap, OpenFreeMap, OpenMapTiles.')
 paragraph('Fontes: Plataforma A, ViaCEP, IBGE (CNEFE 2022, malha municipal 2025) e © OpenStreetMap.');paragraph('Antonio Bernardes · Digi.Urb, 2026.')
 canvas.toBlob(blob=>{if(!blob)return;const link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download='DigiUrb-'+regionId+'-'+k+'-'+survey.date+'.png';document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),30000)},'image/png')
}