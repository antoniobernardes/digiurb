'use strict'
const voronoiMethod=[
 'População potencial por agência',
 'Cada agência recebe a parcela do município mais próxima dela em linha reta (polígono de Voronoi). Quando um setor censitário atravessa várias áreas, dividimos seus moradores proporcionalmente à área de cada parte, supondo distribuição uniforme dentro do setor. O arredondamento preserva o total de habitantes do município.',
 'O modelo usa o Censo 2022 e 153 agências com coordenadas no cadastro de dezembro de 2026. Uma agência de Itapetininga ficou de fora por falta de coordenada validada. Municípios sem agências georreferenciadas ficam em cinza. Onde há só uma agência mapeada, ela recebe a população de todo o município.',
 'Nos setores habitados, a cor suaviza as estimativas das agências do município em uma grade de 200 m. Cada valor recebe peso inversamente proporcional ao quadrado da distância até a agência. Os pontos mostram as unidades e a consulta informa o total da área de influência da agência mais próxima. O modelo não considera travessias, rede viária, atendimento em municípios vizinhos, capacidade da unidade, preferências de compra ou volume real de encomendas.'
]
function voronoiLayer(m,menu,towns,reg,draw){
 const panel=document.createElement('div')
 panel.className='vorPanel';panel.hidden=true
 panel.innerHTML='<div class="agencySummary" aria-live="polite"></div><div class="vorScale"></div><label class="check">Limites das áreas de influência<input type="checkbox"></label><select aria-label="Consultar agência"></select><small>Clique no mapa ou escolha uma agência para consultar sua área de influência.</small>'
 menu.querySelector('.indicators').append(panel)
 const summary=panel.querySelector('.agencySummary'),scale=panel.querySelector('.vorScale'),select=panel.querySelector('select'),toggle=panel.querySelector('input')
 let rows,selected=null,missing=[]
 const palette=['#ba0030','#e23a50','#f6a8aa','#ede6f1','#bee2f2','#54ace2']
 const stops=[0,10000,20000,30000,40000,50000]
 const ramp='linear-gradient(90deg,'+palette.join(',')+')'
 function scaleMarkup(){
  return '<div class="popRamp"><div style="background:'+ramp+'"></div><div><b>0</b><b>25.000</b><b>50.000+</b></div></div>'
 }
 let surfaces
 function surface(group,shapes){
  const x=Math.floor(Math.min(...shapes.map(f=>f.x0))),y=Math.floor(Math.min(...shapes.map(f=>f.y0)))
  const raster=document.createElement('canvas')
  const w=raster.width=Math.ceil(Math.max(...shapes.map(f=>f.x1)))-x
  const h=raster.height=Math.ceil(Math.max(...shapes.map(f=>f.y1)))-y
  const c=raster.getContext('2d'),data=c.createImageData(w,h)
  const rgb=palette.map(s=>s.slice(1).match(/../g).map(v=>parseInt(v,16)))
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
   let sum=0,weights=0
   for(const a of group){
    const weight=1/Math.max(1e-10,(x+i+.5-a.x)**2+(y+j+.5-a.y)**2)
    sum+=a.n*weight;weights+=weight
   }
   const value=Math.min(5,sum/weights/10000),k=Math.min(4,Math.floor(value)),p=(j*w+i)*4
   for(let b=0;b<3;b++)data.data[p+b]=rgb[k][b]+(value-k)*(rgb[k+1][b]-rgb[k][b])
   data.data[p+3]=255
  }
  c.putImageData(data,0,0)
  const clip=new Path2D()
  for(const f of shapes)clip.addPath(f.path)
  return {raster,x,y,clip}
 }
 function init(data){
  rows=[]
  for(const town of towns){
   if(!data[town]){missing.push(town);continue}
   for(const a of data[town])rows.push({...a,town})
  }
  rows.sort((a,b)=>b.n-a.n)
  const total=rows.reduce((s,a)=>s+a.n,0)
  function line(tag,text){const el=document.createElement(tag);el.textContent=text;summary.append(el)}
  summary.replaceChildren()
  select.replaceChildren(new Option(digiText('Consultar agência'),''))
  for(const [i,a] of rows.entries())select.add(new Option(br(a.n)+' · '+a.label+(towns.length>1?' · '+a.town:''),String(i)))
  if(!rows.length){summary.textContent='Sem dados';return}
  line('strong',br(Math.round(total/rows.length)))
  line('span','habitantes por agência')
  line('small',br(total)+' '+digiText('moradores')+' · '+rows.length+' '+digiText('agências'))
  line('small',digiText('Menor e maior estimativa')+' · '+br(rows.at(-1).n)+' – '+br(rows[0].n))
  if(missing.length)line('small',digiText('Sem dados')+' · '+missing.join(', '))
  if(towns.includes('Itapetininga'))line('small','Itapetininga · 8 / 9 '+digiText('agências'))
 }
 function prepare(request,readSectors,readShapes){
  if(layer!==10)return
  if(!rows)summary.textContent='Carregando camadas…'
  request('voronoi',async()=>{
   const [registry,people,geometry,origin]=await Promise.all([publicInfrastructure(),readSectors(),readShapes(),reg==='sp'?{x0:152486,y0:7327960}:loadRJ(reg).then(r=>r[0])])
   return agencyEstimates(towns,registry.rows,people,geometry,origin)
  },init)
 }
 function sync(){
  panel.hidden=layer!==10
  if(panel.hidden){selected=null;select.value='';return}
  $('mapDate').textContent=agencyCaption(10)
  $('mapKey').querySelector('summary').textContent=units[10]
  const html=scaleMarkup()
  scale.innerHTML=html
  $('legend').innerHTML='<div class="vorScale">'+html+'</div><small>O vermelho indica menos moradores por agência e o azul indica mais.</small><small>Pontos indicam agências. Cinza indica setores sem moradores ou sem estimativa.</small><small>IBGE · Censo 2022 / Digi.Urb · 2026</small>'
 }
 function paint(bg,ctx,z,origin,pop,density){
  sync()
  if(layer!==10||!rows||!pop||!density)return
  if(!surfaces){
   surfaces=[]
   for(const town of towns){
    const group=rows.filter(a=>a.town===town)
    const shapes=pop.filter(r=>r[4]===town&&r[2]>0).map(r=>density[r[3]]).filter(Boolean)
    if(group.length&&shapes.length){
     surfaces.push(surface(group,shapes))
     const boundary=new Path2D()
     for(const r of pop)if(r[4]===town&&density[r[3]])boundary.addPath(density[r[3]].path)
     for(const a of group)a.boundary=boundary
    }
   }
  }
  bg.save();bg.translate(origin.x,origin.y);bg.scale(z,-z)
  bg.fillStyle='#d7dfdf'
  for(const r of pop)if(density[r[3]])bg.fill(density[r[3]].path,'evenodd')
  for(const f of surfaces){
   bg.save();bg.clip(f.clip,'evenodd');bg.drawImage(f.raster,f.x,f.y);bg.restore()
  }
  bg.lineWidth=.9/z;bg.strokeStyle='#58341e99'
  function outline(a){
   if(!a.boundary)return
   bg.save();bg.clip(a.boundary,'evenodd');bg.stroke(a.path);bg.restore()
  }
  if(toggle.checked)for(const a of rows)outline(a)
  if(selected){bg.strokeStyle='#172f41';bg.lineWidth=2/z;outline(selected)}
  bg.restore()
  ctx.save()
  const dot=a=>{
   const p=m.latLngToContainerPoint([a.y,a.x])
   ctx.beginPath();ctx.arc(p.x,p.y,a===selected?6:3.6,0,Math.PI*2)
   ctx.fillStyle=a===selected?'#006d77':'#24333c'
   ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=1.25;ctx.stroke()
  }
  rows.forEach(dot)
  if(selected)dot(selected)
  ctx.restore()
 }
 function choose(a,center){
  m.closePopup()
  if(!a){selected=null;select.value='';draw();return}
  selected=a;select.value=String(rows.indexOf(a))
  if(center)m.setView([a.y,a.x],Math.max(m.getZoom(),2),{animate:false})
  draw()
  const box=document.createElement('div');box.className='agencyPopup'
  function line(tag,s){const el=document.createElement(tag);el.textContent=s;box.append(el)}
  line('b',a.label)
  line('small',a.town)
  line('strong',br(a.n))
  line('span','Moradores potenciais')
  line('small',br(a.sectors)+' '+digiText('setores com contribuição'))
  const group=rows.filter(r=>r.town===a.town)
  const sum=group.reduce((s,r)=>s+r.n,0)
  line('small',br(100*a.n/sum)+'% · '+digiText('População municipal'))
  line('small',digiText('Média municipal')+' · '+br(Math.round(sum/group.length)))
  const pos=[a.y,a.x]
  L.popup({offset:[0,-6],autoPanPaddingTopLeft:[menu.hidden||m.getSize().x<760?12:menu.offsetWidth+88,100]})
    .setLatLng(pos).setContent(box).on('remove',()=>{if(selected===a){selected=null;select.value='';if(map===m&&layer===10)draw()}}).openOn(m)
 }
 select.onchange=()=>{const i=select.value;choose(i===''?null:rows[+i],true)}
 toggle.onchange=draw
 function inspect(ctx,e){
  if(!rows)return
  const near=rows.map(a=>({a,d:m.latLngToContainerPoint([a.y,a.x]).distanceTo(e.containerPoint)})).filter(q=>q.d<=7).sort((a,b)=>a.d-b.d)
  const hit=near[0]?.a||rows.find(a=>a.boundary&&ctx.isPointInPath(a.boundary,e.latlng.lng,e.latlng.lat,"evenodd")&&ctx.isPointInPath(a.path,e.latlng.lng,e.latlng.lat,'evenodd'))
  if(hit)choose(hit,false)
  else if(missing.length)L.popup().setLatLng(e.latlng).setContent(digiText('Sem dados')).openOn(m)
 }
 function print(c,left,y){
  c.save()
  const grad=c.createLinearGradient(left,0,left+250,0)
  palette.forEach((v,i)=>grad.addColorStop(i/5,v))
  c.fillStyle=grad;c.fillRect(left,y,250,14)
  c.fillStyle='#263436'
  for(const i of [0,2,5])c.fillText(br(stops[i])+(i===5?'+':''),left+i*50-(i===5?46:i?20:0),y+34)
  c.fillText(digiText('Pontos indicam agências.'),left,y+60,278)
  y+=79
  c.fillText(agencyCaption(10),left,y+10,278);c.restore()
  return y+30
 }
 return {prepare,paint,inspect,print,fail(){summary.textContent='Falha ao carregar as camadas. Tente novamente.'}}
}
