'use strict'
function locateUnit(row){
 if(row[4]==null)return null
 const [e,n]=proj4('+proj=utm +zone=23 +south +ellps=GRS80 +units=m',[row[5],row[4]])
 const x=(e-152486)/200,y=(n-7327960)/200
 if(!(x>=0&&y>=0&&x<=D.W&&y<=D.H))return null
 let inside=false
 for(const ring of D.border)for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  const [a,b]=ring[i],[c,d]=ring[j]
  if((a>y)!==(c>y)&&x<(d-b)*(y-a)/(c-a)+b)inside=!inside
 }
 return inside?[y,x]:null
}
// Public platform registry: add future platforms here without changing site identity.
const platformRegistry=Object.freeze({a:Object.freeze({name:'Plataforma A',agency:'#e6b800',distribution:'#174d86',storage:'#3981c0'})})
const currentPlatform=platformRegistry.a
const logisticsColors={
 'Agência':currentPlatform.agency,
 'Centro de distribuição':currentPlatform.distribution,'Armazenagem / depósito':currentPlatform.storage,'Depósito':currentPlatform.storage,
 'Transporte rodoviário de carga':'#146c55','Apoio ao transporte terrestre':'#87600b',
 'Agenciamento de cargas':'#9d2a58','Organização logística de cargas':'#364c9e',
 'Intermediação de serviços':'#007480','Escritório / apoio administrativo':'#654e45',
 'Representação comercial':'#596c25','Comércio varejista':'#975010',
 'Matriz empresarial':'#20283b','Outro':'#59636e'
}
const logisticsMeaning={
 'Agência':'Ponto parceiro da Plataforma A. Proveniência na Área privada.',
 'Centro de distribuição':'Unidade identificada como centro de distribuição no cadastro privado.',
 'Armazenagem / depósito':'Unidade com CNAE de depósito. A função de centro de distribuição requer confirmação.',
 'Depósito':'Unidade de armazenagem registrada no cadastro privado.',
 'Transporte rodoviário de carga':'Unidade com CNAE principal de transporte de cargas por rodovia.',
 'Apoio ao transporte terrestre':'Unidade com CNAE de atividades auxiliares ao transporte terrestre.',
 'Agenciamento de cargas':'Unidade com CNAE de intermediação de transporte de cargas.',
 'Organização logística de cargas':'Unidade com CNAE de organização do transporte de cargas.',
 'Intermediação de serviços':'Unidade com CNAE de intermediação ou agenciamento de serviços.',
 'Escritório / apoio administrativo':'Unidade com CNAE de escritório ou apoio administrativo.',
 'Representação comercial':'Unidade com CNAE de representação comercial.',
 'Comércio varejista':'Unidade com CNAE principal de varejo.',
 'Matriz empresarial':'Sede identificada no cadastro nacional.',
 'Outro':'Unidade sem especialidade detalhada no cadastro privado.'
}
const distributionTypes=new Set(['Centro de distribuição','Armazenagem / depósito','Depósito'])
const agencyTypes=new Set(['Agência'])
const neutralPlatform=value=>typeof value==='string'?value.replace(/Agência do Mercado Livre/gi,'Agência').replace(/Mercado Livre|MercadoLibre|Mercado Libre/gi,'Plataforma A'):value
let nationalOtherUnits=false
function unitMarker(point,row,group){
 const popup=document.createElement('div')
 const name=document.createElement('strong')
 name.textContent=neutralPlatform(row[0])
 popup.append(name)
 for(const value of row.slice(1,4).concat(row.slice(6)).filter(Boolean)){
  const line=document.createElement('div')
  line.textContent=neutralPlatform(value)
  popup.append(line)
 }
 L.circleMarker(point,{radius:6,fillColor:logisticsColors[row[1]]||logisticsColors.Outro,fillOpacity:0.95,color:'#fff',weight:1.5})
  .bindPopup(popup).addTo(group)
}
function unitLegend(container,labels,counts){
 container.replaceChildren()
 const title=document.createElement('strong')
 title.textContent='Especialidades logísticas'
 const note=document.createElement('small')
 note.textContent='Cada círculo representa uma unidade. A cor indica a especialidade; o número indica quantas unidades desse tipo aparecem no recorte.'
 container.append(title,note)
 for(const type of labels){
  const label=document.createElement('div')
  const line=document.createElement('div')
  line.className='infra-key-line'
  const marker=document.createElement('span')
  marker.style.backgroundColor=logisticsColors[type]||logisticsColors.Outro
  marker.className='infra-swatch'
  marker.setAttribute('aria-hidden','true')
  const name=document.createElement('b')
  name.textContent=type+' ('+counts.get(type)+')'
  line.append(marker,name)
  const meaning=document.createElement('small')
  meaning.textContent=logisticsMeaning[type]||logisticsMeaning.Outro
  label.append(line,meaning)
  container.append(label)
 }
}
let publicInfrastructureCache
function publicInfrastructure(){
 return publicInfrastructureCache??=fetch('infrastructure-map.json?v=89').then(response=>{
  if(!response.ok)throw Error('Infraestrutura indisponível')
  return response.json()
 }).catch(error=>{publicInfrastructureCache=null;throw error})
}
function infrastructureToggle(regional=true){
 return '<label class="check">'+icon('infra')+(regional?'Infraestrutura logística':'Distribuição e armazenagem')+'<input id="infra" type="checkbox" '+(infra?'checked':'')+'></label>'+
  '<div id="infraHint" role="status"></div>'
}
function infrastructureLayer(m,pointFor=r=>{
 const point=locateUnit(r)
 return point&&(!selectedCities.size||inRings(point,visibleRings()))?point:null
},extraToggle){
 const legend=document.createElement('div')
 legend.className='infra-key'
 legend.hidden=true
 $('mapKey').append(legend)
 const hint=$('infraHint'),input=$('infra'),group=L.layerGroup().addTo(m)
 let revision=0
 function clear(){
  group.clearLayers();hint.replaceChildren();legend.replaceChildren();legend.hidden=true;revision++
 }
 m.on('unload',clear)
 async function refresh(){
  clear();hint.textContent=''
  if(!infra&&!extraToggle?.checked)return
  const id=revision
  hint.textContent='Carregando unidades…'
  try{
   const {rows}=await publicInfrastructure()
   if(id!==revision||map!==m)return
   const counts=new Map()
   let total=0
   for(const raw of rows){
    const r=raw.map(neutralPlatform)
    if(r[4]==null||r[5]==null)continue
    const point=pointFor(r)
    if(!point)continue
    unitMarker(point,r,group)
    counts.set(r[1],(counts.get(r[1])||0)+1)
    total++
   }
   hint.textContent=total+' unidades no recorte.'
   if(counts.size){
    unitLegend(legend,[...counts.keys()].sort((a,b)=>a.localeCompare(b,'pt-BR')),counts)
    legend.hidden=false
   }
  }catch{
   if(id!==revision)return
   clear();infra=input.checked=false
   if(extraToggle)nationalOtherUnits=extraToggle.checked=false
   hint.textContent='Não foi possível carregar as unidades. Ative a camada novamente.'
  }
 }
 input.onchange=()=>{infra=input.checked;refresh()}
 if(extraToggle)extraToggle.onchange=()=>{nationalOtherUnits=extraToggle.checked;refresh()}
 window.addEventListener('pagehide',clear,{once:true})
 m.on('unload',()=>window.removeEventListener('pagehide',clear))
 refresh()
}
function nationalAtlas(){
 const key=$('mapKey'),frame=key.parentElement,menu=$('layerMenu')
 menu.innerHTML='<div class="territory"><label for="regionSelect" class="label">Região</label><select id="regionSelect"></select></div><div class="indicators"></div><div class="toggles overlays"><div class="label">Camadas complementares</div>'+infrastructureToggle(false)+'<label class="check">Outras especialidades logísticas<input id="nationalOtherUnits" type="checkbox" '+(nationalOtherUnits?'checked':'')+'></label></div>'
 wireRegions()
 $('heading').textContent='DISTRIBUIÇÃO E ARMAZENAGEM'
 $('mapContext').textContent='Brasil'
 $('mapDate').textContent='Plataforma A'
 $('map').setAttribute('aria-label','Distribuição e armazenagem da Plataforma A no Brasil')
 $('scale').hidden=true
 key.querySelector('summary').textContent='Legenda e fontes'
 key.open=wideMap(frame)
 const m=map=L.map('map',{minZoom:3,maxZoom:18,zoomControl:false})
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',maxZoom:18}).addTo(m)
 const home=()=>m.fitBounds([[-34,-74],[6,-34]],{padding:[20,20],animate:false})
 home()
 mapButtons(frame,menu,key)
 $('open-indicators').hidden=true
 $('exportMap').hidden=true
 $('zoomPlus').onclick=()=>m.zoomIn()
 $('zoomMinus').onclick=()=>m.zoomOut()
 $('home').onclick=home
 m.on('zoomend',()=>{
  $('zoomPlus').disabled=m.getZoom()>=m.getMaxZoom()
  $('zoomMinus').disabled=m.getZoom()<=m.getMinZoom()
 })
 $('legend').textContent='Cadastro nacional da Plataforma A. A função das unidades classificadas como depósitos segue em verificação.'
 infrastructureLayer(m,r=>{
  if(agencyTypes.has(r[1]))return null
  return (distributionTypes.has(r[1])?infra:nationalOtherUnits)?[r[4],r[5]]:null
 },$('nationalOtherUnits'))
 const observer=new ResizeObserver(()=>m.invalidateSize({animate:false}))
 observer.observe(frame)
 m.on('unload',()=>observer.disconnect())
}
