'use strict'
let atlasReady=false,atlasFailed=false
const isScientific=()=>['mapa','produtos','metodologia','privada'].includes(location.hash.slice(1).split('/')[0])
function navigation(t){
 const science=isScientific(),name=location.hash.slice(1).split('/')[0]||'inicio'
 const pages=science?routes.slice(0,3).map((r,i)=>[r,tabs[i]]):[['inicio','Início'],['sobre','Sobre'],['equipe','Equipe'],['contato','Contato']]
 document.body.dataset.page=name
 const back='<a class="homeLink" href="#inicio" title="Voltar ao início" aria-label="Voltar ao início"><img src="favicon.svg?v=90" alt="" width="38" height="38"></a>'
 $('nav').innerHTML=(science?back:'')+'<div class="mainLinks">'+pages.map(([r,label])=>'<a href="#'+r+'" '+(name===r?'aria-current="page"':'')+'>'+label+'</a>').join('')+'</div>'+
 (science?'<a href="'+portal+'" class="pill" '+(t===4?'aria-current="page"':'')+'>'+icon('privada')+'Área privada</a>':'<a class="pill" href="#mapa" aria-label="Acessar observatório"><span class="fullAccess">Acessar observatório</span><span class="shortAccess">Acessar</span></a>')
}
function institution(){
 const view=$('view')
 if(location.hash==='#contato')return contactPage(view)
 if(location.hash==='#sobre'){
 view.innerHTML='<section class="story"><div><h1>O que acontece entre o clique e a entrega?</h1><p>Quando compramos pela internet, estamos acostumados a consultar o preço do frete e o prazo de entrega. Mas você já se perguntou por que uma mesma mercadoria pode chegar mais rápido ou custar menos para quem mora em outro bairro?</p><p>É a partir de questões como essa que nasce o <strong>Digi.Urb — Digital Urbanization</strong>. Nosso interesse é entender como as plataformas digitais transformam as cidades, as relações entre elas e o cotidiano das pessoas.</p><p>Uma das nossas principais preocupações é a chamada <strong>última milha</strong>, o trecho final do percurso de uma mercadoria até chegar às mãos de quem a comprou.</p><p>É nesse percurso que encontramos os entregadores, suas vivências, os caminhos que escolhem, as dificuldades que enfrentam e as estratégias que desenvolvem para realizar seu trabalho. Interessa-nos conhecer a cidade também pelo olhar de quem a percorre diariamente.</p><p>Afinal, entregar uma mercadoria envolve muito mais do que vencer distâncias. Envolve lidar com o trânsito, as condições das ruas, a segurança, os prazos estabelecidos pelas plataformas e as particularidades de cada bairro.</p><p>Por meio de mapas, dados, entrevistas e acompanhamento dos trajetos dos entregadores, buscamos entender como o comércio digital participa das transformações das cidades e como essas transformações são vivenciadas de diferentes maneiras pelas pessoas.</p><p>O Digi.Urb é desenvolvido na Universidade Federal de São Carlos (UFSCar), campus Sorocaba, em diálogo com a Rede de Pesquisadores sobre Cidades Médias (ReCiMe).</p></div></section>'
 return
 }
 view.innerHTML='<div class="opening"><video autoplay muted playsinline aria-label="Digi.Urb"><source media="(max-width:760px) and (orientation:portrait)" src="intro/vertical.mp4?v=90" type="video/mp4"><source src="intro/intro.mp4?v=90" type="video/mp4"></video><footer class="marks">'+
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
 const reg=regionId==='br'?lastRegionalId:regionId
 const figure=document.createElement('figure')
 figure.className='sampling'
 figure.innerHTML='<canvas width="1120" height="1120" aria-hidden="true"></canvas><figcaption><b>Esquema de amostragem · 1 km</b><span style="color:#006d69">Hexagonal</span><span style="color:#b53b03">Radial</span><span style="color:#70289f">Células em comum</span></figcaption>'
 const list=document.createElement('div')
 list.className='steps'
 list.append(...article.childNodes)
 article.append(list,figure)
 const ctx=figure.firstChild.getContext('2d')
 try{
 const rows=sampleCells((await sampleGrid())[reg],()=>true)
 const geo=reg==='sp'?{x0:152486,y0:7327960,step:200,width:D.W,height:D.H}:(await loadRJ(reg))[0]
 const rings=reg==='sp'?D.cities.flatMap(t=>t[1]):Object.values(geo.towns).flatMap(t=>t.rings.flat())
 const z=1060/Math.max(geo.width,geo.height)
 ctx.translate(560-geo.width*z/2,560+geo.height*z/2)
 ctx.scale(z,-z)
 ctx.fillStyle='#e5ebe9';ctx.lineWidth=.8/z;ctx.strokeStyle='#9dadaa'
 for(const ring of rings){
  ctx.beginPath()
  ring.forEach(([y,x],i)=>ctx[i?'lineTo':'moveTo'](x,y))
  ctx.closePath();ctx.fill();ctx.stroke()
 }
 for(const flag of [2,1,3]){
  ctx.fillStyle=sampleStyles[flag][0]
  for(const [i,j,f] of rows)if(f===flag){
   const x=((i+j/2)*1000-geo.x0)/geo.step,y=(j*500*Math.sqrt(3)-geo.y0)/geo.step
   const r=flag===2?560/geo.step:4.6/z
   ctx.beginPath()
   for(let t=0;t<6;t++){
    const q=(t+.5)*Math.PI/3
    ctx[t?'lineTo':'moveTo'](x+r*Math.cos(q),y+r*Math.sin(q))
   }
   ctx.closePath();ctx.fill()
   if(flag!==2){ctx.strokeStyle='white';ctx.stroke()}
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
  return {paddingTopLeft:[15,reserved],paddingBottomRight:[15,138],animate:false}
 }
}
const phonePortrait=matchMedia('(max-width:760px) and (orientation:portrait)')
phonePortrait.addEventListener('change',()=>{
 const video=document.querySelector('.opening video')
 if(!video)return
 const ended=video.ended,position=video.currentTime
 video.onloadedmetadata=()=>{
  video.currentTime=ended?Math.max(0,video.duration-.07):Math.min(position,video.duration)
  if(ended)video.pause()
 }
 video.load()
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
   const subject=encodeURIComponent('Digi.Urb — '+(i?'Relato de experiência na última milha':'Contato com o Observatório'))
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
