'use strict'
const duOptions={people:false,business:false,variant:'all',populationMode:'total',popOpacity:55,bizOpacity:60}
const duNational={mode:0,uf:true,federal:false,state:false,active:true,inactive:false,storage:false}
const duCheck=(id,s,k='infra')=>'<label class="check">'+icon(k)+s+'<input type="checkbox" id="'+id+'"></label>'
const duLoad=async path=>{const r=await fetch(path,{credentials:'same-origin',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(20000)});if(!r.ok)throw Error(r.status);return r.json()}
function duContext(m,menu,key,regionTowns){
 const opt=duOptions,towns=regionTowns||citiesInView().map(c=>c[0])
 const areas=regionId==='sp'?citiesInView().filter(c=>['Sorocaba','Votorantim'].includes(c[0])):[]
 const panel=menu.querySelector('.overlays')
 const variants={all:'Todas as empresas (síntese)',micro:'Microempresas',small:'Pequenas empresas',large:'Médias e grandes empresas'}
 const slider=id=>'<label class="duOpacity" hidden>Opacidade <output for="'+id+'"></output><input class="duRange" id="'+id+'" type="range" min="10" max="100"></label>'
 panel.insertAdjacentHTML('beforeend',duCheck('people','Distribuição da população','dots')+'<select id="populationMode" class="duExtra" aria-label="Representação da população" hidden><option value="total">População absoluta</option><option value="density">Densidade demográfica</option></select>'+slider('popOpacity')+duCheck('business','Concentração empresarial','adjust')+'<select id="variant" class="duExtra" aria-label="Porte das empresas" hidden>'+Object.entries(variants).map(([k,v])=>'<option value="'+k+'">'+v+'</option>').join('')+'</select>'+slider('bizOpacity')+'<small id="duCoverage" class="duNote"></small><small class="duNote" role="status" id="duStatus"></small>')
 $('business').disabled=!areas.length
 $('duCoverage').textContent='Empresas · Sorocaba e Votorantim'
 const legend=document.createElement('div');legend.className='duKey';key.append(legend)
 const reg=regionId
 const makePane=(name,z)=>{
  const pane=m.createPane(name);pane.style.cssText='z-index:'+z+';pointer-events:none'
  return L.DomUtil.create('canvas','leaflet-zoom-hide',pane)
 }
 const base=makePane('duDensity',310),canvas=makePane('duContext',390)
 const colors=['#ffffff','#e4e4e4','#bbb','#919191','#636363','#303030']
 const ranges=['0','> 0 – 100','> 100 – 1.000','> 1.000 – 5.000','> 5.000 – 10.000','> 10.000']
 const classes=n=>n===0?0:n<=100?1:n<=1000?2:n<=5000?3:n<=10000?4:5
 let pop,biz,density,visible=[],polys=[],errors=new Set()
 const active=()=>$('business').checked
 const vor=voronoiLayer(m,menu,towns,reg,draw)

 const choropleth=()=>!agencyMode()&&opt.people&&opt.populationMode==='density'
 const needShapes=()=>choropleth()||agencyMode()
 m.refreshAgency=update
 const radius=n=>Math.max(1.5,Math.sqrt(n/4203)*Math.min(11,Math.max(4,1.55*2**m.getZoom())))
 function reset(c,size){
  const ratio=Math.min(2,devicePixelRatio||1)
  c.width=size.x*ratio;c.height=size.y*ratio;c.style.width=size.x+'px';c.style.height=size.y+'px'
  L.DomUtil.setPosition(c,m.containerPointToLayerPoint([0,0]))
  const context=c.getContext('2d');context.scale(ratio,ratio);return context
 }
 const bizRadius=v=>Math.sqrt(v)*Math.min(11,Math.max(4,1.32*2**m.getZoom()))
 const samples=[.1,.4,1]
 function businessCircles(ctx){
  const grids=opt.variant==='all'?['micro','small','large']:[opt.variant]
  const bounds=m.getBounds().pad(.03)
  ctx.save();ctx.fillStyle='#006D77';ctx.strokeStyle='#fff';ctx.lineWidth=.7
  for(const [y,x] of biz.points){
   if(!bounds.contains([y,x]))continue
   // Sample the pilot intensity raster at the same reference point as the population symbol.
   const gy=Math.round((1049-(7327960+y*200-7400000)*.0621)/12)
   const gx=Math.round((816+(152486+x*200-250000)*.0621)/12)
   const v=grids.reduce((s,g)=>s+(biz[g][gy]?.[gx]||0),0)/(255*grids.length)
   if(!v)continue
   const p=m.latLngToContainerPoint([y,x])
   ctx.beginPath();ctx.arc(p.x,p.y,bizRadius(v),0,2*Math.PI)
   ctx.globalAlpha=opt.bizOpacity/100;ctx.fill();ctx.globalAlpha=opt.bizOpacity/120;ctx.stroke()
  }
  ctx.restore()
 }
 function draw(){
  if(map!==m)return
  const size=m.getSize(),ctx=reset(canvas,size),bg=reset(base,size)
  const z=2**m.getZoom(),origin=m.latLngToContainerPoint([0,0])
  visible=[];polys=[];legend.replaceChildren()
  const add=s=>legend.insertAdjacentHTML('beforeend',s)

  vor.paint(bg,ctx,z,origin,pop,density)
  if(choropleth()&&density&&pop){
   bg.save();bg.translate(origin.x,origin.y);bg.scale(z,-z);bg.globalAlpha=opt.popOpacity/100
   bg.strokeStyle='#60656a';bg.lineWidth=.35/z
   for(const [y,x,n,id,name] of pop){
    const f=density[id]
    if(origin.x+f.x1*z<0||origin.x+f.x0*z>size.x||origin.y-f.y0*z<0||origin.y-f.y1*z>size.y)continue
    bg.fillStyle=colors[classes(f.value)];bg.fill(f.path,'evenodd');bg.stroke(f.path)
    polys.push({...f,id,name,n})
   }
   bg.restore()
   add('<b>Densidade demográfica</b><span>hab/km² · IBGE 2022</span>'+ranges.map((s,i)=>'<span><i style="display:inline-block;width:24px;height:12px;border:1px solid #999;background:'+colors[i]+'"></i> '+s+'</span>').join(''))
  }
  if(active()&&biz){
   add('<b>Concentração empresarial</b><span>'+variants[opt.variant]+'</span><span>'+samples.map((v,i)=>'<svg width="32" height="26" aria-hidden="true"><circle cx="16" cy="13" r="'+bizRadius(v)+'" fill="#006D77" fill-opacity="'+opt.bizOpacity/100+'" stroke="white" stroke-width=".7"/></svg>').join('')+'</span><span>Menor → maior concentração relativa</span><span>A área do círculo indica a intensidade estimada no ponto de referência do setor. Não representa uma contagem de empresas.</span><span>Sorocaba e Votorantim · Leitura aproximada das pranchas de Melo (2026). Uso exploratório.</span>')
   if(opt.variant==='all')add('<span>Média das intensidades relativas dos três grupos.</span>')
  }
  if(opt.people&&pop){
   if(!choropleth()){
    const bounds=m.getBounds().pad(.03)
    ctx.fillStyle='#374151';ctx.strokeStyle='#fff';ctx.lineWidth=.7
    for(const [y,x,n,id,name] of pop){
     if(!n||!bounds.contains([y,x]))continue
     const p=m.latLngToContainerPoint([y,x]),r=radius(n)
     ctx.beginPath();ctx.arc(p.x,p.y,r,0,2*Math.PI)
     ctx.globalAlpha=opt.popOpacity/100;ctx.fill();ctx.globalAlpha=Math.min(1,opt.popOpacity/70);ctx.stroke()
     visible.push({p,r,n,id,name,y,x})
    }
    add('<b>Habitantes por setor</b><span>IBGE · Censo 2022</span>'+[250,1000,2500,4203].map(n=>'<span><svg width="28" height="24" aria-hidden="true"><circle cx="14" cy="12" r="'+radius(n)+'" fill="#374151" fill-opacity="'+opt.popOpacity/100+'" stroke="white" stroke-width=".7"/></svg>'+br(n)+'</span>').join('')+'<span>Setores sem moradores ficam sem círculo.</span>')
   }
   add('<span>'+br(pop.length)+' setores · '+br(pop.reduce((s,p)=>s+p[2],0))+' moradores</span><span>Clique no mapa para consultar um setor.</span>')
  }
  if(active()&&biz)businessCircles(ctx)
  m.duHeight=(opt.people?190:0)+(active()?122:0)+(agencyMode()?215:0)
  const pending=opt.people&&!pop||active()&&!biz||needShapes()&&(!density||!pop)
  $('duStatus').textContent=pending?(errors.size?'Falha ao carregar as camadas. Tente novamente.':'Carregando camadas…'):''
 }
 m.duPaint=(c,w,h,under)=>c.drawImage(under?base:canvas,0,0,w,h)
 m.duPrint=(c,left,y)=>{
  c.save();c.fillStyle='#31373b';c.font='13px "Digi Sans", sans-serif'
  const line=(s,indent=0)=>{c.fillText(digiText(s),left+indent,y,278-indent);y+=22}
  if(layer===10)y=vor.print(c,left,y)
  if(opt.people){
   line(choropleth()?'Densidade demográfica':'Habitantes por setor')
   line(choropleth()?'hab/km² · IBGE 2022':'IBGE · Censo 2022')
   if(choropleth())ranges.forEach((s,i)=>{c.fillStyle=colors[i];c.fillRect(left,y-12,20,13);c.strokeStyle='#999';c.strokeRect(left,y-12,20,13);c.fillStyle='#31373b';line(s,29)})
   else for(const n of [250,1000,2500,4203]){c.beginPath();c.arc(left+12,y-4,radius(n),0,Math.PI*2);c.fill();line(br(n),30)}
  }
  if(active()){line('Concentração empresarial');line(variants[opt.variant]);c.save();c.fillStyle='#006D77';c.globalAlpha=opt.bizOpacity/100;samples.forEach((v,i)=>{c.beginPath();c.arc(left+14+i*32,y-4,bizRadius(v),0,2*Math.PI);c.fill()});c.restore();y+=25;line('Menor → maior concentração relativa');line('Melo (2026) · Sorocaba e Votorantim')}
  c.restore();return y
 }
 let sectors
 const readSectors=()=>sectors??=duLoad('setores22.json?v=122').catch(e=>{sectors=null;throw e})
 const loads={}
 function request(type,url,handle){
  if(loads[type])return
  loads[type]=(typeof url==="function"?url():duLoad(url)).then(d=>{if(map!==m)return;handle(d);draw()}).catch(()=>{delete loads[type];errors.add(type);if(map===m&&agencyMode())vor.fail();if(map===m)$('duStatus').textContent='Falha ao carregar as camadas. Tente novamente.'})
 }
 let geometry
 const readShapes=()=>geometry??=duLoad("densidade-"+reg+".json?v=123").catch(e=>{geometry=null;throw e})
 function update(){
  for(const id of ['popOpacity','bizOpacity']){
   const l=$(id).parentElement;l.hidden=id==='popOpacity'?!opt.people:!active()
   l.querySelector('output').textContent=opt[id]+'%'
  }
  $('populationMode').hidden=!opt.people
  $('variant').hidden=!active()
  vor.prepare(request,readSectors,readShapes)

  const densityOption=$('populationMode').querySelector('option[value=density]')
  densityOption.disabled=agencyMode()
  $('populationMode').value=agencyMode()?'total':opt.populationMode
  if(opt.people||agencyMode())request('people',readSectors,d=>{pop=towns.flatMap(name=>d[name].map(p=>[...p,name])).sort((a,b)=>Number(!a[2])-Number(!b[2])||((+a[3]%997)-(+b[3]%997)))})
  if(active())request('business',()=>Promise.all([duLoad('intensidade.json?v=123'),readSectors()]),([d,pts])=>{biz={...d,points:areas.flatMap(([name])=>pts[name])}})
  if(needShapes())request('density',readShapes,data=>{
   const shapes={}
   for(const [id,[value,paths]] of Object.entries(data)){
    const path=new Path2D()
    let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity
    for(const ring of paths){
     let x=0,y=0
     for(let i=0;i<ring.length;i+=2){
      x+=ring[i];y+=ring[i+1]
      path[i?'lineTo':'moveTo'](x/200,y/200)
      x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)
     }
     path.closePath()
    }
    shapes[id]={path,value,x0:x0/200,x1:x1/200,y0:y0/200,y1:y1/200}
   }
   density=shapes
  })
  draw()
 }
 for(const id of Object.keys(opt)){
  const el=$(id)
  if(el.type==='checkbox')el.checked=!el.disabled&&opt[id];else el.value=opt[id]
  el.oninput=()=>{
   opt[id]=el.type==='checkbox'?el.checked:el.tagName==='SELECT'?el.value:+el.value
   if(el.type==='checkbox'&&el.checked){
    const other=id==='business'?'people':'business'
    opt[other]=false;$(other).checked=false
   }
   if(id==='populationMode'||!opt.people&&el.type==='checkbox')m.closePopup()
   update()
  }
 }
 m.on('click',e=>{
  const {lat:y,lng:x}=e.latlng
  const ctx=base.getContext('2d');ctx.save();ctx.resetTransform()
  if(agencyMode()){vor.inspect(ctx,e);ctx.restore();return}
  const found=choropleth()?polys.find(q=>x>=q.x0&&x<=q.x1&&y>=q.y0&&y<=q.y1&&ctx.isPointInPath(q.path,x,y,'evenodd')):visible.filter(q=>q.p.distanceTo(e.containerPoint)<q.r+2).sort((a,b)=>a.p.distanceTo(e.containerPoint)-b.p.distanceTo(e.containerPoint))[0]
  ctx.restore()
  if(found){const box=document.createElement('div');box.textContent=found.name+' · '+found.id+' · '+br(found.n)+' '+digiText('moradores')+(choropleth()?' · '+br(found.value)+' hab/km²':'')+' · IBGE 2022';L.popup().setLatLng(e.latlng).setContent(box).openOn(m)}
 })
 m.on('moveend resize',draw)
 m.whenReady(()=>requestAnimationFrame(()=>{if(map===m){update()}}))
}
const duTitles=['Sem indicador','Concentração de unidades ativas','Concentração de unidades baixadas']
function duBrazilMenu(menu){
 menu.innerHTML='<div class="territory"><div class="regionField"><label for="regionSelect" class="label">Recorte geográfico</label><select id="regionSelect"></select></div></div><div class="indicators"><label class="label" for="mobileLayer">Indicadores</label><select class="mobile" id="mobileLayer">'+duTitles.map((s,i)=>'<option value="'+i+'">'+s+'</option>').join('')+'</select><div id="choices">'+duTitles.map((s,i)=>'<button class="choice" data-mode="'+i+'">'+icon(i?'dots':'mapa')+s+'</button>').join('')+'</div></div><div class="toggles overlays"><div class="label">Camadas complementares</div>'+duCheck('uf','Unidades da Federação','names')+duCheck('federal','Rodovias federais','streets')+duCheck('state','Rodovias estaduais','streets')+'<small class="duNote" id="roadInfo"></small>'+duCheck('active','Unidades ativas')+duCheck('inactive','Unidades baixadas')+duCheck('storage','Distribuição e armazenagem')+'<small id="nationalInfo" class="duNote" role="status"></small></div>'
}
function duBrazilMap(m,key){
 const opt=duNational,group=L.layerGroup().addTo(m),stores=L.layerGroup().addTo(m)
 const info=$('nationalInfo'),road=$('roadInfo'),legend=$('legend')
 let rows=[],ufs,template,units,ufError=false,storeError=false
 const roads=L.gridLayer({minZoom:5,maxNativeZoom:12,maxZoom:18,opacity:1,attribution:'OpenFreeMap · OpenMapTiles · © OpenStreetMap'})
 roads.createTile=function(coords,done){
  const c=document.createElement('canvas'),ctx=c.getContext('2d')
  c.width=c.height=256
  template.then(url=>fetch(L.Util.template(url,coords),{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(14000)})).then(async r=>{
   if(!r.ok)throw Error(r.status)
   const buf=await r.arrayBuffer()
   if(buf.byteLength)for(const seg of readRoadTile(buf,'transportation_name')){
    const ref=String(seg.ref||'').toUpperCase()
    const br=/\bBR[ -]?\d/.test(ref),state=/\b(AC|AL|AP|AM|BA|CE|DF|ES|GO|MA|MT|MS|MG|PA|PB|PR|PE|PI|RJ|RN|RS|RO|RR|SC|SP|SE|TO)[ -]?\d/.test(ref)
    if(!(br&&opt.federal||state&&opt.state))continue
    ctx.strokeStyle=br?'#313b45':'#737e89';ctx.lineWidth=br?2.2:1.4;ctx.beginPath()
    for(const line of seg.lines)line.forEach((p,i)=>ctx[i?'lineTo':'moveTo'](p.x*256/seg.extent,p.y*256/seg.extent))
    ctx.stroke()
   }
   done(null,c)
  }).catch(()=>{road.textContent='Alguns trechos não carregaram. Tente novamente.';done(null,c)})
  return c
 }
 function roadNote(){road.textContent=opt.federal||opt.state?(m.getZoom()<5?'Aproxime para ver as rodovias a partir do zoom 5.':'Trechos com sigla BR ou estadual no OpenStreetMap. A cobertura varia com o zoom.'):''}
 function geography(){
  if(opt.uf){
   if(!ufs)ufs=duLoad('cartografia/ufs.json').then(fc=>{
    if(!fc.features||fc.features.length<27)throw Error()
    return L.geoJSON(fc,{style:{color:'#495460',weight:1.25,fill:false},interactive:false})
   })
   ufs.then(l=>{if(map===m&&opt.uf)l.addTo(m).bringToBack()}).catch(()=>{ufError=true;ufs=null;status()})
  }else if(ufs)ufs.then(l=>l.remove()).catch(()=>{})
  roadNote()
  if(opt.federal||opt.state){
   if(!template)template=duLoad('https://tiles.openfreemap.org/planet').then(d=>{const url=d.tiles[0];if(new URL(url).origin!=='https://tiles.openfreemap.org')throw Error();return url})
   template.catch(()=>{template=null;road.textContent='Não foi possível carregar as rodovias.'})
   if(m.hasLayer(roads))roads.redraw();else roads.addTo(m)
  }else roads.remove()
 }
 const canvas=L.DomUtil.create('canvas','leaflet-zoom-hide',m.createPane('duHeat'))
 canvas.parentElement.style.cssText='z-index:370;pointer-events:none'
 function heat(){
  canvas.hidden=!opt.mode
  if(!opt.mode)return
  const size=m.getSize(),ctx=canvas.getContext('2d')
  canvas.width=size.x;canvas.height=size.y
  L.DomUtil.setPosition(canvas,m.containerPointToLayerPoint([0,0]))
  const density=new Float32Array(size.x*size.y),radius=44
  let peak=0
  for(const [y,x,k,,,count] of rows){
   if(k!==opt.mode-1)continue
   const p=m.latLngToContainerPoint([y,x]).round()
   for(let j=Math.max(0,p.y-radius);j<=Math.min(size.y-1,p.y+radius);j++)for(let i=Math.max(0,p.x-radius);i<=Math.min(size.x-1,p.x+radius);i++){
    const d=((p.x-i)**2+(p.y-j)**2)/radius**2
    if(d<1)peak=Math.max(peak,density[j*size.x+i]+=count*(1-d)**2)
   }
  }
  if(!peak)return
  const img=ctx.createImageData(size.x,size.y)
  density.forEach((v,i)=>{if(v){const f=Math.sqrt(v/peak);img.data.set([255-98*f*f,185-130*f,88-85*f,225*Math.min(1,f*4)],i*4)}})
  ctx.putImageData(img,0,0)
 }
 function status(){
  info.textContent=!rows.length?'Cadastro nacional indisponível.':ufError&&opt.uf?'Limites do IBGE indisponíveis. Tente novamente.':storeError&&opt.storage?'Depósitos indisponíveis.':'Situação cadastral e função logística são atributos distintos.'
 }
 function display(){
  if(map!==m)return
  $('mobileLayer').value=opt.mode
  document.querySelectorAll('#choices button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.mode===opt.mode)))
  $('heading').textContent=opt.mode?duTitles[opt.mode].toLocaleUpperCase('pt-BR'):''
  group.clearLayers();stores.clearLayers()
  for(const [y,x,k,town,state,count] of rows){
   if(!(k?opt.inactive:opt.active))continue
   const desc=document.createElement('span');desc.textContent=town+' / '+state+' · '+digiText(k?'Unidades baixadas':'Unidades ativas')+' · '+count
   L.circleMarker([y,x],{radius:(k?6:4)+Math.min(4,Math.log2(count)),color:k?'#383d45':'white',weight:k?2:1.2,fillColor:'#eb640f',fillOpacity:k?0:.93}).bindPopup(desc).addTo(group)
  }
  if(opt.storage&&units)for(const r of units)if(distributionTypes.has(r[1])&&r[4]!=null&&r[5]!=null)unitMarker([r[4],r[5]],r,stores)
  legend.innerHTML='<div class="duKey">'+(opt.mode?'<b>'+duTitles[opt.mode]+'</b><span class="ramp"></span><span>Menor → maior concentração na vista atual. Raio de 44 px.</span>':'')+(opt.active?'<span>🟠 Unidades ativas</span>':'')+(opt.inactive?'<span>◯ Unidades baixadas</span>':'')+(opt.storage?'<span>◆ Distribuição e armazenagem</span>':'')+(opt.uf?'<span>Limites estaduais · IBGE 2022</span>':'')+(opt.federal?'<span>Traço escuro · Rodovias federais</span>':'')+(opt.state?'<span>Traço claro · Rodovias estaduais</span>':'')+'<span>Cadastro de estabelecimentos · Posições aproximadas. A situação cadastral não confirma a operação de um CD.</span></div>'
  heat();status()
 }
 for(const id of ['uf','federal','state','active','inactive','storage']){
  const el=$(id);el.checked=opt[id];el.onchange=()=>{opt[id]=el.checked;if(['uf','federal','state'].includes(id)){ufError=false;geography()}if(id==='storage'&&opt.storage&&!units)loadStores();display()}
 }
 function select(i){opt.mode=i;if(i){opt.active=opt.inactive=$('active').checked=$('inactive').checked=false}display()}
 $('mobileLayer').onchange=e=>select(+e.target.value)
 document.querySelectorAll('#choices button').forEach(b=>b.onclick=()=>select(+b.dataset.mode))
 function loadStores(){publicInfrastructure().then(d=>{storeError=false;units=d.rows;display()}).catch(()=>{storeError=true;status()})}
 if(opt.storage)loadStores()
 m.on('moveend',heat);m.on('zoomend',roadNote)
 geography();display();info.textContent='Carregando unidades…'
 duLoad('cadastro-br.json?v=120').then(d=>{rows=d;display()}).catch(status)
}
