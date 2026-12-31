'use strict'
let sampleCache, jointVisible=false
const sampleStyles=[null,
 ['#d6895b','Amostragem radial',0.75],
 ['#488c88','Amostragem hexagonal',0.65],
 ['#916ca8','Amostragem hexagonal e radial',0.75]
]
function sampleGrid(){
 return sampleCache??=fetch('sampling-grid-1km.json?v=79').then(r=>{if(!r.ok)throw Error();return r.json()}).catch(e=>{sampleCache=null;throw e})
}
function sampleCells(source,accept){
 const unique=new Map()
 for(const [id,name,rows] of source)if(accept(id,name))for(const [i,j,f] of rows){
  const key=i+':'+j,prior=unique.get(key)
  if(prior)prior[2]|=f
  else unique.set(key,[i,j,f])
 }
 return [...unique.values()]
}
function samplingToggle(){
 return '<label class="check">'+icon('dots')+'Pontos de amostragem<input id="samplingPoints" type="checkbox" '+(jointVisible?'checked':'')+'></label>'
}
function jointLayer(m,geo,accept){
 const region=regionId,checkbox=$('samplingPoints')
 const legend=document.createElement('div')
 legend.className='jointLegend'
 $('legend').before(legend)
 const pane=m.createPane('jointPane')
 // Acima do indicador (300), abaixo das vias (350) e dos limites e unidades (400).
 pane.style.cssText='z-index:325;pointer-events:none'
 const canvas=L.DomUtil.create('canvas','leaflet-zoom-hide',pane)
 let active=false,revision=0
 const groups=[[],[],[],[]]
 let loaded=false
 function category(k){
  return sampleStyles[k][1]
 }
 function describe(){
  legend.replaceChildren()
  legend.hidden=!active
  if(!active)return
  const title=document.createElement('b')
  title.textContent='Pontos de amostragem'
  legend.append(title)
  const total=document.createElement('div')
  total.textContent=br(groups.flat().length)+' '+digiText('células selecionadas')
  legend.append(total)
  for(const k of [2,1,3])if(groups[k].length){
   const row=document.createElement('div'),swatch=document.createElement('i'),name=document.createElement('span')
   swatch.style.background=sampleStyles[k][0];name.textContent=category(k)
   row.append(swatch,name,' · '+br(groups[k].length));legend.append(row)
  }
  const note=document.createElement('small')
  note.textContent='Células candidatas do CNEFE na grade de 1 km. O frete reflete as cotações históricas disponíveis.'
  legend.append(note)
 }
 function paint(ctx){
  if(!active)return
  const {x:w,y:h}=m.getSize(),z=m.options.crs.scale(m.getZoom()),r=z*1000/(geo.step*Math.sqrt(3))
  const origin=m.latLngToContainerPoint([0,0])
  ctx.save()
  for(const k of [2,1,3]){
   const size=Math.max(k===2?1.15:3.2,r*.93)
   ctx.fillStyle=sampleStyles[k][0];ctx.strokeStyle='#ffffff99';ctx.lineWidth=k===2?.35:.65
   ctx.globalAlpha=sampleStyles[k][2]
   ctx.beginPath()
   for(const [a,b] of groups[k]){
    const x=origin.x+b*z,y=origin.y-a*z
    if(x< -size||y< -size||x>w+size||y>h+size)continue
    for(let q=0;q<6;q++){
     const angle=(q+.5)*Math.PI/3
     const u=x+size*Math.cos(angle),v=y+size*Math.sin(angle)
     if(q)ctx.lineTo(u,v);else ctx.moveTo(u,v)
    }
    ctx.closePath()
   }
   ctx.fill()
   if(k!==2||r>6)ctx.stroke()
  }
  ctx.restore()
 }
 function redraw(){
  canvas.hidden=!active
  if(!active)return
  const {x:w,y:h}=m.getSize(),ratio=Math.min(devicePixelRatio||1,2)
  canvas.width=w*ratio;canvas.height=h*ratio;canvas.style.width=w+'px';canvas.style.height=h+'px'
  L.DomUtil.setPosition(canvas,m.containerPointToLayerPoint([0,0]))
  const ctx=canvas.getContext('2d');ctx.scale(ratio,ratio);paint(ctx)
 }
 async function loadSample(){
  const version=++revision
  active=false
  describe();redraw()
  if(!jointVisible)return
  try{
   const grid=await sampleGrid()
   if(version!==revision||!legend.isConnected||map!==m)return
   if(!loaded)for(const [i,j,flag] of sampleCells(grid[region],accept)){
    groups[flag].push([(j*500*Math.sqrt(3)-geo.y0)/geo.step,((i+j/2)*1000-geo.x0)/geo.step])
   }
   loaded=true;active=true;describe();redraw()
  }catch{
   if(version!==revision||!legend.isConnected||map!==m)return
   jointVisible=checkbox.checked=false
   legend.hidden=false
   legend.textContent='Os pontos de amostragem estão temporariamente indisponíveis.'
  }
 }
 checkbox.onchange=()=>{jointVisible=checkbox.checked;loadSample()}
 m.on('moveend zoomend resize',redraw)
 m.joint={paint,get visible(){return !!active},print(ctx,x,y){
  if(!active)return y
  ctx.save();ctx.textAlign='left';ctx.font='bold 13px "Digi Sans", sans-serif';ctx.fillStyle='#223337'
  ctx.fillText(digiText('Pontos de amostragem'),x,y+=18)
  ctx.font='13px "Digi Sans", sans-serif'
  for(const k of [2,1,3])if(groups[k].length){
   ctx.fillStyle=sampleStyles[k][0];ctx.fillRect(x,(y+=20)-10,12,12);ctx.fillStyle='#223337'
   ctx.fillText(digiText(category(k))+' · '+br(groups[k].length),x+18,y,258)
  }
  ctx.fillText(digiText('Seleção amostral · CNEFE e Digi.Urb'),x,y+=20,276);ctx.restore();return y+22
 }}
 loadSample()
}
