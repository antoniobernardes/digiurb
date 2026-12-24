'use strict'
let atlasReady=false,atlasFailed=false
const isScientific=()=>['mapa','produtos','metodologia','privada'].includes(location.hash.slice(1).split('/')[0])
function navigation(t){
 const science=isScientific(),name=location.hash.slice(1).split('/')[0]||'inicio'
 const pages=science?routes.slice(0,3).map((r,i)=>[r,tabs[i]]):[['inicio','Início'],['sobre','Sobre'],['equipe','Equipe'],['contato','Contato']]
 document.body.dataset.page=name
 const back='<a class="homeLink" href="#inicio" title="Voltar ao início" aria-label="Voltar ao início"><img src="favicon.svg?v=55" alt="" width="38" height="38"></a>'
 $('nav').innerHTML=(science?back:'')+'<div class="mainLinks">'+pages.map(([r,label])=>'<a href="#'+r+'" '+(name===r?'aria-current="page"':'')+'>'+label+'</a>').join('')+'</div>'+
 (science?'<a href="'+portal+'"  class="pill" '+(t===4?'aria-current="page"':'')+'>'+icon('privada')+'Área privada</a>':'<a class="pill" href="#mapa">Acessar observatório</a>')
}
function institution(){
 const view=$('view')
 if(location.hash==='#sobre'||location.hash==='#contato'){
 const about=location.hash==='#sobre'
 view.innerHTML='<section class="story"><div>'+(about?
 '<small>Observatório do consumo digital</small><h1>Como o endereço muda o prazo e o preço de uma entrega?</h1><p>O Digi.Urb investiga a geografia do consumo digital. Comparamos as opções de frete oferecidas pelo Mercado Livre para diferentes produtos e localidades.</p><p>Os mapas mostram as condições oferecidas no momento da consulta. Os prazos são estimativas da plataforma.</p><a href="#metodologia">Metodologia</a>':
 '<small>Coordenação</small><h1>Antonio Bernardes</h1><p>Universidade Federal de São Carlos · Sorocaba</p><a href="mailto:antoniobernardes@ufscar.br">antoniobernardes@ufscar.br</a><p><a href="https://www.dgth.ufscar.br/pt-br/equipe/docentes" target="_blank" rel="noopener">Departamento de Geografia, Turismo e Humanidades</a></p>')+'</div></section>'
 return
 }
 view.innerHTML='<div class="opening"><video autoplay muted playsinline src="intro/intro.mp4" aria-label="Digi.Urb"></video><footer class="marks">'+
 [['uf','UFSCar'],['pp','PPGGeo'],['ca','CAPES'],['cnpq','CNPq']].map(([id,name])=>'<button aria-pressed="false" class="'+id+'"><img alt="'+name+'" src="intro/'+id+(id==='cnpq'?'.jpg':'.png')+'"></button>').join('')+'</footer></div>'
 const marks=view.querySelectorAll('.marks button')
 marks.forEach(b=>b.onclick=()=>{const on=b.getAttribute('aria-pressed')!=='true';marks.forEach(m=>m.setAttribute('aria-pressed',String(on&&m===b)))})
}
function productScreen(){
 const monitored=location.hash==='#produtos/monitorados'
 const view=$('view')
 function tabsBar(){
  view.insertAdjacentHTML('afterbegin','<div class="teamTabs"><a href="#produtos" '+(!monitored?'aria-current="page"':'')+'>Matriz de produtos</a><a href="#produtos/monitorados" '+(monitored?'aria-current="page"':'')+'>Produtos monitorados</a></div>')
 }
 if(!monitored)controls()
 else if(rjActive())return regionalProducts().then(()=>{if(location.hash==='#produtos/monitorados'&&!view.querySelector('.teamTabs'))tabsBar()})
 else productsPage()
 tabsBar()
}

// Recorte ilustrativo. Apenas a grade já publicada entra no desenho.
async function samplingFigure(article){
 const reg=regionId
 const figure=document.createElement('figure')
 figure.className='sampling'
 figure.innerHTML='<canvas width="1120" height="1120" aria-hidden="true"></canvas><figcaption><b>'+regionNames[reg]+'</b><span>Esquema de amostragem · anéis de 5 km</span></figcaption>'
 const list=document.createElement('div')
 list.className='steps'
 list.append(...article.childNodes)
 article.append(list,figure)
 const ctx=figure.firstChild.getContext('2d')
 try{
 let samples,origin,draw
 if(reg==='sp'){
  samples=Object.values(D.ceps).flatMap(v=>v.p)
  // Centro aproximado da faixa mais interna, somente para o esquema.
  const inner=samples.filter(p=>parseInt(p[2])===0)
  origin=[0,1].map(i=>inner.reduce((a,p)=>a+p[i],0)/inner.length)
  const roads=await (roadsPromise??=loadRoads()).catch(e=>{roadsPromise=null;throw e})
  draw=()=>{
   ctx.translate(-origin[1],origin[0]-D.H)
   roads.forEach((tiles,i)=>{
    ctx.strokeStyle=['#d9dddb','#c9cfcc','#b6bfbc'][i]
    ctx.lineWidth=.19+i*.08
    for(const t of tiles)if(t.x0<origin[1]+150&&t.x1>origin[1]-150&&t.y0<D.H-origin[0]+150&&t.y1>D.H-origin[0]-150)ctx.stroke(t.path)
   })
   ctx.strokeStyle='#abb4af';ctx.lineWidth=.45
   roads.highways.forEach(p=>ctx.stroke(p))
  }
 }else{
  const [g]=await loadRJ(reg)
  origin=projectRJ(g,...centers[reg])
  samples=[]
  const img=new Image()
  img.src=rjURL(reg,'roads')
  await img.decode()
  draw=()=>{ctx.globalAlpha=.42;ctx.drawImage(img,-origin[1],origin[0]-g.height,g.width,g.height)}
 }
 if(!figure.isConnected)return
 ctx.translate(560,560);ctx.scale(4,4)
 ctx.save();draw();ctx.restore()
 ctx.strokeStyle='#555d59';ctx.lineWidth=.36
 for(let i=1;i<=5;i++){ctx.beginPath();ctx.arc(0,0,i*25,0,2*Math.PI);ctx.stroke()}
 const occupied=new Set()
 for(const [y,x] of samples){
  const dx=x-origin[1],dy=origin[0]-y
  const cell=Math.round(dx/7)+','+Math.round(dy/7)
  if(Math.hypot(dx,dy)>125||occupied.has(cell))continue
  occupied.add(cell)
  ctx.beginPath();ctx.arc(dx,dy,1.7,0,2*Math.PI);ctx.fillStyle='#fa5400';ctx.fill();ctx.strokeStyle='white';ctx.lineWidth=.55;ctx.stroke()
 }
 }catch{figure.remove();article.classList.add('textOnly')}
}
