'use strict'
let atlasReady=false,atlasFailed=false
const isScientific=()=>['mapa','produtos','metodologia','privada'].includes(location.hash.slice(1).split('/')[0])
function navigation(t){
 const science=isScientific()||location.hash.startsWith('#equipe'),name=location.hash.slice(1).split('/')[0]||'inicio'
 const pages=science?routes.slice(0,3).map((r,i)=>[r,tabs[i]]):[['inicio','Início'],['sobre','Sobre'],['contato','Contato']]
 document.body.dataset.page=name
 const back='<a class="homeLink" href="#inicio" title="Voltar ao início" aria-label="Voltar ao início"><img src="digiurb-abertura.svg?v=61" alt="Digi.Urb"></a>'
 const menu='<div class="mainLinks">'+pages.map(([r,label])=>'<a href="#'+r+'" '+(name===r?'aria-current="page"':'')+'>'+label+'</a>').join('')+'</div>'
 $('nav').innerHTML=back+menu+
 (science?'<a href="'+portal+'" class="pill" '+(t===4?'aria-current="page"':'')+'>'+icon('privada')+'<span>Área privada</span></a>':'<a class="pill" href="#mapa" aria-label="Acessar Mapas"><span class="fullAccess">Acessar Mapas</span><span class="shortAccess">Mapas</span></a>')
}
function institution(){
 const view=$('view')
 if(location.hash==='#contato')return contactPage(view)
 const institutionMarks='<div class="marks">'+
 [['uf','UFSCar'],['pp','PPGGeo'],['ca','CAPES'],['cnpq','CNPq']].map(([id,name])=>'<button aria-pressed="false" class="'+id+'"><img alt="'+name+'" src="intro/'+id+(id==='cnpq'?'.jpg':'.png')+'"></button>').join('')+'</div>'
 function bindMarks(){
 const marks=view.querySelectorAll('.marks button')
 marks.forEach(b=>b.onclick=()=>{const on=b.getAttribute('aria-pressed')!=='true';marks.forEach(m=>m.setAttribute('aria-pressed',String(on&&m===b)))})
 }
 if(location.hash==='#sobre'){
 view.innerHTML='<section class="story"><div><h1>O que acontece entre o clique e a entrega?</h1><p>Quando compramos pela internet, estamos acostumados a consultar o preço do frete e o prazo de entrega. Mas você já se perguntou por que uma mesma mercadoria pode chegar mais rápido ou custar menos para quem mora em outro bairro?</p><p>É a partir de questões como essa que nasce o <strong>Digi.Urb — Digital Urbanization</strong>. Nosso interesse é entender como as plataformas digitais transformam as cidades, as relações entre elas e o cotidiano das pessoas.</p><p>Uma das nossas principais preocupações é a chamada <strong>última milha</strong>, o trecho final do percurso de uma mercadoria até chegar às mãos de quem a comprou.</p><p>É nesse percurso que encontramos os entregadores, suas vivências, os caminhos que escolhem, as dificuldades que enfrentam e as estratégias que desenvolvem para realizar seu trabalho. Interessa-nos conhecer a cidade também pelo olhar de quem a percorre diariamente.</p><p>Afinal, entregar uma mercadoria envolve muito mais do que vencer distâncias. Envolve lidar com o trânsito, as condições das ruas, a segurança, os prazos estabelecidos pelas plataformas e as particularidades de cada bairro.</p><p>Por meio de mapas, dados, entrevistas e acompanhamento dos trajetos dos entregadores, buscamos entender como o comércio digital participa das transformações das cidades e como essas transformações são vivenciadas de diferentes maneiras pelas pessoas.</p><p>O Digi.Urb é desenvolvido na Universidade Federal de São Carlos (UFSCar), campus Sorocaba, em diálogo com a Rede de Pesquisadores sobre Cidades Médias (ReCiMe).</p>'+institutionMarks+'</div></section>'
 bindMarks()
 return
 }
 view.innerHTML='<section class="opening heroCover"><video muted autoplay playsinline preload="auto" tabindex="0" aria-label="Digi.Urb — celular, entregador e vista aérea da cidade"></video></section><footer class="coverFooter">'+institutionMarks+'<div class="coverLinks"><a href="#sobre">Sobre</a><a href="#equipe">Quem somos</a><a href="#contato">Contato</a></div></footer>'
 bindMarks()
 const video=view.querySelector('.heroCover video')
 video.muted=true
 video.src=coverSource()
 function playCover(){
  video.play().catch(error=>{if(error.name!=='AbortError')video.controls=true})
 }
 function toggleCover(){
  if(video.controls)return
  if(video.paused||video.ended)playCover()
  else video.pause()
 }
 video.onclick=toggleCover
 video.onkeydown=e=>{
  if(!video.controls&&(e.key===' '||e.key==='Enter')){e.preventDefault();toggleCover()}
 }
 playCover()
}
function productScreen(){
 const monitored=location.hash==='#produtos/monitorados'
 const view=$('view')
 function tabsBar(){
  view.insertAdjacentHTML('afterbegin','<h1 class="editorialTitle">Produtos</h1><div class="teamTabs"><a href="#produtos" '+(!monitored?'aria-current="page"':'')+'>Matriz de produtos</a><a href="#produtos/monitorados" '+(monitored?'aria-current="page"':'')+'>Produtos monitorados</a></div>')
 }
 if(!monitored)controls()
 else if(rjActive())return regionalProducts().then(()=>{if(location.hash==='#produtos/monitorados'&&!view.querySelector('.teamTabs'))tabsBar()})
 else productsPage()
 tabsBar()
}

// Recorte ilustrativo. Apenas a grade já publicada entra no desenho.
async function samplingFigure(article){
 const reg=regionId==='br'?lastRegionalId:regionId
 const figure=document.createElement('figure')
 figure.className='sampling samplingTriptych'
 const modes=[[1,'Amostragem radial','#f35200'],[2,'Amostragem hexagonal','#006d69'],[3,'Amostragem conjunta','#70289f']]
 figure.innerHTML=modes.map(([mode,title,color])=>'<div class="samplePanel"><canvas width="780" height="440" aria-label="'+title+'"></canvas><figcaption><strong>'+title+'</strong><span><i style="background:'+color+'"></i> '+(mode===1?'Radial':mode===2?'Hexagonal':'Células em comum')+'</span>'+(mode===3?'<span><i style="background:#f35200"></i> Radial</span><span><i style="background:#006d69"></i> Hexagonal</span>':'')+'<small>Grade pública · 1 km</small></figcaption></div>').join('')
 const list=document.createElement('div')
 list.className='steps'
 list.append(...article.childNodes)
 article.append(list)
 list.querySelector('[data-sampling]').append(figure)
 try{
  const rows=sampleCells((await sampleGrid())[reg],()=>true)
  const geo=reg==='sp'?{x0:152486,y0:7327960,step:200,width:D.W,height:D.H}:(await loadRJ(reg))[0]
  const rings=reg==='sp'?D.cities.flatMap(t=>t[1]):Object.values(geo.towns).flatMap(t=>t.rings.flat())
  const z=Math.min(730/geo.width,400/geo.height)
  for(const [idx,canvas] of [...figure.querySelectorAll('canvas')].entries()){
   const mode=modes[idx][0],ctx=canvas.getContext('2d')
   ctx.fillStyle='#f0f0ee';ctx.fillRect(0,0,780,440)
   ctx.translate(390-geo.width*z/2,220+geo.height*z/2)
   ctx.scale(z,-z)
   ctx.fillStyle='#dedfdd';ctx.lineWidth=.9/z;ctx.strokeStyle='#a5a8a6'
   for(const ring of rings){ctx.beginPath();ring.forEach(([y,x],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill();ctx.stroke()}
   for(const [i,j,f] of rows){
    if(mode!==3&&!(f&mode))continue
    const x=((i+j/2)*1000-geo.x0)/geo.step,y=(j*500*Math.sqrt(3)-geo.y0)/geo.step
    const r=mode===2?500/geo.step:2.65/z
    ctx.fillStyle=sampleStyles[mode===3?f:mode][0];ctx.beginPath()
    if(mode===2){for(let t=0;t<6;t++){const q=(t+.5)*Math.PI/3;ctx[t?'lineTo':'moveTo'](x+r*Math.cos(q),y+r*Math.sin(q))}ctx.closePath()}
    else ctx.arc(x,y,r,0,Math.PI*2)
    ctx.fill()
   }
  }
 }catch{figure.remove();article.classList.add('textOnly')}
}

const phoneLandscape=matchMedia('(max-width:760px) and (orientation:landscape), (pointer:coarse) and (max-width:960px) and (max-height:500px) and (orientation:landscape)')
function wideMap(frame){return frame.clientWidth>=800&&!phoneLandscape.matches}
function phoneMapPadding(frame){
 const caption=frame.querySelector('.mapCaption')
 if(phoneLandscape.matches){
  return {paddingTopLeft:[caption.offsetLeft+caption.offsetWidth+4,caption.offsetTop],paddingBottomRight:[57,14],animate:false}
 }
 if(matchMedia('(max-width:760px) and (orientation:portrait)').matches){
  const reserved=Math.min(frame.clientHeight*.48,caption.offsetTop+caption.offsetHeight+8)
  return {paddingTopLeft:[15,reserved],paddingBottomRight:[15,Math.min(178,frame.clientHeight*.26)],animate:false}
 }
}
function coverSource(){
 return phonePortrait.matches?'intro/vertical.mp4?v=119':'intro/intro.mp4?v=111'
}
const phonePortrait=matchMedia('(max-width:760px) and (orientation:portrait)')
phonePortrait.addEventListener('change',()=>{
 const video=document.querySelector('.opening video')
 if(!video)return
 const ended=video.ended,paused=video.paused,progress=video.duration?video.currentTime/video.duration:0
 video.onloadedmetadata=()=>{
  video.currentTime=ended?Math.max(0,video.duration-.07):progress*video.duration
  video.onloadedmetadata=null
  if(ended||paused)video.pause()
  else video.play().catch(()=>{video.controls=true})
 }
 video.src=coverSource()
})

function contactPage(view){
 const email='antoniobernardes@ufscar.br'
 const glyph=(path)=>'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+path+'"/></svg>'
 const external='target="_blank" rel="noopener noreferrer"'
 const arrow=glyph('M6 18 18 6M7 6h11v11')
 const copy=glyph('M8 8h13v13H8zM4 16H3V3h13v1')
 view.innerHTML=`<section class="contactPage">
  <div class="contactText">
   <h1>Vamos conversar?</h1>
   <p>Você tem interesse nas transformações das cidades, no comércio digital ou nas experiências de quem trabalha com entregas?</p>
   <p>Queremos ouvir você. Se é pesquisador, estudante, entregador ou simplesmente tem interesse pelo tema, entre em contato conosco. Compartilhe suas experiências, dúvidas ou propostas de colaboração.</p>
   <div class="contactActions">
    <button type="button" aria-haspopup="dialog">Entrar em contato ${arrow}</button>
    <button type="button" aria-haspopup="dialog">Compartilhe sua experiência ${arrow}</button>
   </div>
  </div>
  <div class="contactScene" aria-hidden="true"></div>
  <dialog class="contactChoice" aria-labelledby="choiceTitle">
   <form method="dialog"><button aria-label="Fechar" autofocus>×</button></form>
   <strong id="choiceTitle"></strong>
   <p>Escolha onde escrever sua mensagem.</p>
   <a id="gmailCompose" ${external}>Gmail ${arrow}</a>
   <a id="outlookCompose" ${external}>Outlook ${arrow}</a>
   <a id="appCompose">Aplicativo de e-mail ${arrow}</a>
   <div class="contactLine"><span id="contactEmail">${email}</span><button type="button" id="copyEmail" title="Copiar e-mail" aria-label="Copiar e-mail">${copy}</button></div>
   <div id="copyResult" role="status"></div>
  </dialog>
 </section>`
 const dialog=view.querySelector('.contactChoice')
 view.querySelectorAll('.contactActions button').forEach((button,i)=>{
  button.onclick=()=>{
   const subject=encodeURIComponent('Digi.Urb — '+digiText(i?'Relato de experiência na última milha':'Contato com o Observatório'))
   $('choiceTitle').textContent=i?'Compartilhe sua experiência':'Entrar em contato'
   $('gmailCompose').href='https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(email)+'&su='+subject
   $('outlookCompose').href='https://outlook.office.com/mail/deeplink/compose?to='+encodeURIComponent(email)+'&subject='+subject
   $('appCompose').href='mailto:'+email+'?subject='+subject
   status.textContent=''
   dialog.showModal()
  }
 })
 const status=$('copyResult'),emailLink=$('contactEmail')
 let clear
 $('copyEmail').onclick=async()=>{
  clearTimeout(clear)
  try{
   await navigator.clipboard.writeText(email)
   status.textContent='E-mail copiado.'
  }catch{
   const selection=window.getSelection(),range=document.createRange()
   range.selectNodeContents(emailLink);selection.removeAllRanges();selection.addRange(range)
   status.textContent='Endereço selecionado. Use a opção Copiar.'
  }
  clear=setTimeout(()=>{status.textContent=''},4000)
 }
}
