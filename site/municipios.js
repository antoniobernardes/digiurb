'use strict'
let selectedCities=new Set()
function citiesInView(){
 return D.cities.filter(([name])=>!selectedCities.size||selectedCities.has(name))
}
function visibleRings(){
 return selectedCities.size?citiesInView().flatMap(([,rings])=>rings):D.border
}
function inRings([y,x],rings){
 return rings.some(ring=>{
  let inside=false
  for(let i=0,j=ring.length-1;i<ring.length;j=i++){
   const [a,b]=ring[i],[c,d]=ring[j]
   if((a>y)!==(c>y)&&x<(d-b)*(y-a)/(c-a)+b)inside=!inside
  }
  return inside
 })
}
function samplePointVisible(q,p){
 if(!selectedCities.size)return true
 if(!selectedCities.has(q.m))return false
 return inRings(p,D.cities.find(([name])=>name===q.m)[1])
}
function cityBounds(){
 if(!selectedCities.size)return [[0,0],[D.H,D.W]]
 const coords=visibleRings().flat(),ys=coords.map(p=>p[0]),xs=coords.map(p=>p[1])
 return [[Math.min(...ys),Math.min(...xs)],[Math.max(...ys),Math.max(...xs)]]
}
function selectionName(){
 const names=[...selectedCities].sort((a,b)=>a.localeCompare(b,'pt-BR'))
 return !names.length?'Região Metropolitana de Sorocaba':names.length<4?names.join(' · '):names.length+' municípios da Região Metropolitana de Sorocaba'
}
function cityPicker(towns=D.cities){
 const names=towns.map(c=>c[0]).sort((a,b)=>a.localeCompare(b,'pt-BR'))
 const aside=document.querySelector('.shell aside')
 aside.insertAdjacentHTML('afterbegin',`<div class="municipal">
 <span id="cityLabel" class="label">Município</span>
 <details id="cityPicker"><summary aria-labelledby="cityLabel citySelection"><span id="citySelection"></span></summary>
 <div class="cityMenu"><input type="search" id="citySearch" placeholder="Buscar município" aria-label="Buscar município">
 <div id="cityList" role="group" aria-label="Municípios a exibir">${names.map((n,i)=>'<label><input type="checkbox" value="'+i+'">'+safe(n)+'</label>').join('')}</div>
 <small id="cityCount" role="status"></small>
 <div class="cityActions"><button type="button" id="allCities">Toda a região</button><button type="button" class="btn primary" id="applyCities">Aplicar</button></div></div>
 </details><button id="resetCities" type="button" hidden>Mostrar toda a região</button></div>`)
 const picker=$('cityPicker'),search=$('citySearch'),inputs=[...$('cityList').querySelectorAll('input')]
 const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
 const selected=()=>inputs.filter(x=>x.checked).map(x=>names[x.value])
 const count=()=>{
  const n=selected().length
  $('cityCount').textContent=n&&n<names.length?(n===1?'1 município selecionado':n+' municípios selecionados'):'Toda a região · '+names.length+' municípios'
 }
 search.oninput=()=>{
  const term=normalize(search.value)
  for(const x of inputs)x.parentElement.hidden=!normalize(names[x.value]).includes(term)
  if(inputs.every(x=>x.parentElement.hidden))$('cityCount').textContent='Nenhum município encontrado.'
  else count()
 }
 $('citySelection').textContent=!selectedCities.size?'Todos os municípios':selectedCities.size===1?[...selectedCities][0]:selectedCities.size+' municípios'
 $('resetCities').hidden=!selectedCities.size
 const reset=()=>{
  for(const x of inputs)x.checked=selectedCities.has(names[x.value])
  search.value='';search.oninput();$('cityList').scrollTop=0
 }
 reset()
 picker.ontoggle=()=>{if(picker.open)reset()}
 picker.onkeydown=e=>{if(e.key==='Escape'&&picker.open){e.preventDefault();picker.open=false;picker.querySelector('summary').focus()}}
 picker.onfocusout=e=>{if(e.relatedTarget&&!picker.contains(e.relatedTarget))picker.open=false}
 const outside=e=>{if(!picker.contains(e.target))picker.open=false}
 document.addEventListener('pointerdown',outside)
 map.on('unload',()=>document.removeEventListener('pointerdown',outside))
 $('cityList').onchange=count
 const apply=list=>{
  selectedCities=new Set(list.length===names.length?[]:list)
  picker.open=false
  render()
  $('cityPicker').querySelector('summary').focus({preventScroll:true})
 }
 $('allCities').onclick=$('resetCities').onclick=()=>apply([])
 $('applyCities').onclick=()=>apply(selected())
}
function cityClip(){
 if(!selectedCities.size)return
 const path=visibleRings().map(ring=>'M'+ring.map(([y,x])=>(x/D.W).toFixed(7)+' '+(1-y/D.H).toFixed(7)).join('L')+'Z').join('')
 document.querySelector('.mapwrap').insertAdjacentHTML('afterbegin','<svg width="0" height="0" aria-hidden="true" style="position:absolute"><defs><clipPath id="cityMask" clipPathUnits="objectBoundingBox"><path d="'+path+'"/></clipPath></defs></svg>')
}
