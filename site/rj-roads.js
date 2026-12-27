'use strict'
// OpenMapTiles / OpenFreeMap. Only the tile address leaves the browser.
const rjRoadOverlay=(()=>{
 const cache=new Map(),R=20037508.342789244
 let source
 async function read(url,binary){
  const res=await fetch(url,{referrerPolicy:'no-referrer',credentials:'omit',signal:AbortSignal.timeout(10000)})
  if(!res.ok)throw Error('HTTP '+res.status)
  if(!binary)return res.json()
  const bytes=await res.arrayBuffer()
  return bytes.byteLength?readRoadTile(bytes):[]
 }
 async function template(){
  if(!source)source=read('https://tiles.openfreemap.org/planet').then(j=>{
   const url=j.tiles[0]
   if(new URL(url).origin!=='https://tiles.openfreemap.org')throw Error('Origem de mapas inválida')
   return {url,max:Math.min(j.maxzoom||14,14)}
  }).catch(e=>{source=null;throw e})
  return source
 }
 function load(url,z,x,y){
  const key=url.replace('{z}',z).replace('{x}',x).replace('{y}',y)
  if(!cache.has(key)){
   cache.set(key,read(key,true).catch(e=>{cache.delete(key);throw e}))
   if(cache.size>128)cache.delete(cache.keys().next().value)
  }
  return cache.get(key)
 }
 return function(m,g,entries,fallback){
  const projection=proj4('EPSG:3857','+proj=utm +zone=23 +south +ellps=GRS80 +units=m')
  const rings=entries.flatMap(([id])=>g.towns[id].rings.flat())
  const mask=new Path2D()
  let left=Infinity,right=-Infinity,bottom=Infinity,top=-Infinity
  for(const ring of rings){
   ring.forEach(([y,x],i)=>{
    left=Math.min(left,x);right=Math.max(right,x);bottom=Math.min(bottom,y);top=Math.max(top,y)
    if(i)mask.lineTo(x,g.height-y);else mask.moveTo(x,g.height-y)
   })
   mask.closePath()
  }
  const surface=L.DomUtil.create('canvas','leaflet-zoom-hide',m.getPane('rjRoads'))
  const note=$('rjRoadStatus')
  let generation=0,enabled=false,dead=false,paths=null,pending=Promise.resolve()
  function visibleTiles(max){
   const b=m.getBounds(),xmin=Math.max(b.getWest(),left),xmax=Math.min(b.getEast(),right),ymin=Math.max(b.getSouth(),bottom),ymax=Math.min(b.getNorth(),top)
   if(xmin>=xmax||ymin>=ymax)return []
   const corners=[xmin,xmax].flatMap(x=>[ymin,ymax].map(y=>projection.inverse([g.x0+x*g.step,g.y0+y*g.step])))
   for(let z=Math.min(max,Math.max(8,Math.round(m.getZoom()+10)));z>=6;z--){
    const span=2*R/2**z,xx=corners.map(([x])=>Math.floor((x+R)/span)),yy=corners.map(([,y])=>Math.floor((R-y)/span))
    const tiles=[]
    for(let x=Math.min(...xx);x<=Math.max(...xx);x++)for(let y=Math.min(...yy);y<=Math.max(...yy);y++)tiles.push({z,x,y,span})
    if(tiles.length<=36)return tiles
   }
   return []
  }
  function shape({x,y,span},roads){
   const groups=Array.from({length:5},()=>new Path2D())
   for(const {lines,extent,group} of roads){
    const factor=span/extent,path=groups[group]
    for(const line of lines)for(let i=0;i<line.length;i++){
     const p=line[i],xy=projection.forward([(x*span-R)+p.x*factor,(R-y*span)-p.y*factor])
     const a=(xy[0]-g.x0)/g.step,b=g.height-(xy[1]-g.y0)/g.step
     if(!i)path.moveTo(a,b);else path.lineTo(a,b)
    }
   }
   return groups
  }
  function paint(ctx,origin,zoom){
   if(!paths)return
   ctx.save();ctx.translate(origin.x,origin.y);ctx.scale(zoom,zoom);ctx.clip(mask,'evenodd')
   ctx.lineCap='round';ctx.lineJoin='round'
   const d=Math.min(1,zoom/10)
   const stroke=(k,color,width)=>{
    ctx.strokeStyle=color;ctx.lineWidth=width/zoom
    for(const group of paths)ctx.stroke(group[k])
   }
   for(let k=0;k<3;k++){
    ctx.globalAlpha=Math.min(1,[.26,.52,.72][k]+zoom*.1)
    const width=[.42,.68,.9][k]+d*[.63,.82,1.1][k]
    stroke(k,'rgba(28,48,56,'+([.42,.56,.66][k]+.18*d)+')',width)
    if(zoom>=4&&k>0)stroke(k,'#f6f6f5',width*.46)
   }
   ctx.globalAlpha=1
   for(let k=3;k<5;k++){
    const w=k===4?2.6+d*2.1:1.7+d*1.2
    stroke(k,'#40494e',w);stroke(k,'#aeb6ba',w-1.2)
   }
   ctx.restore()
  }
  function draw(){
   const {x:w,y:h}=m.getSize(),ratio=Math.min(2,devicePixelRatio||1)
   L.DomUtil.setPosition(surface,m.containerPointToLayerPoint([0,0]))
   surface.width=w*ratio;surface.height=h*ratio
   surface.style.width=w+'px';surface.style.height=h+'px'
   const ctx=surface.getContext('2d');ctx.scale(ratio,ratio)
   paint(ctx,m.latLngToContainerPoint([g.height,0]),2**m.getZoom())
  }
  async function refresh(ticket){
   try{
    const {url,max}=await template()
    if(ticket!==generation)return
    const queue=visibleTiles(max),next=[]
    await Promise.all(Array.from({length:4},async()=>{
     while(queue.length&&ticket===generation){
      const t=queue.shift(),rows=await load(url,t.z,t.x,t.y)
      if(ticket===generation)next.push(shape(t,rows))
     }
    }))
    if(ticket!==generation)return
    paths=next;draw();fallback.remove();surface.hidden=false
    note.textContent='';surface.dataset.mode='vector'
   }catch(err){
    if(ticket!==generation)return
    paths=null;surface.hidden=true;fallback.addTo(m);surface.dataset.mode='fallback'
    note.textContent='Vias vetoriais indisponíveis. Exibindo a imagem de reserva.'
    console.warn('Arruamento RJ',err.message)
   }
  }
  function update(){
   ++generation
   if(dead||!enabled)return
   if(paths)draw()
   note.textContent='Carregando arruamento…'
   const ticket=generation
   pending=new Promise(resolve=>setTimeout(resolve,110)).then(()=>ticket===generation?refresh(ticket):undefined)
  }
  m.on('moveend resize',update)
  m.on('unload',()=>{dead=true;generation++})
  return {
   set(value){enabled=value;surface.hidden=!enabled||!paths;fallback.remove();note.textContent='';if(!value)paths=null;update()},
   async ready(){while(enabled&&!dead){const request=pending;await request;if(request===pending)break}if(dead)throw Error('Região alterada')},
   get raster(){return enabled&&!paths?fallback:null},
   paint
  }
 }
})()
