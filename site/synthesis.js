'use strict'
function synthesize(products,order){
 const summary={}
 for(const c of order){
  const n=[],v=[]
  for(let k=0;k<6;k++){
   const a=products.map(p=>p.r[c].v[k]).filter(Number.isFinite).sort((x,y)=>x-y)
   const i=a.length>>1
   n.push(a.length)
   v.push(k===3?a.reduce((x,y)=>x+y,0):!a.length?null:a.length%2?a[i]:(a[i-1]+a[i])/2)
  }
  if(n[3]!==6||n[0]!==v[3])throw Error('Dados incompletos para '+c)
  summary[c]={v,n}
 }
 return summary
}
function makeGrid(buffer,size){
 const starts=new Uint32Array(buffer,0,size+1),len=starts[size],ids=new Uint8Array(buffer,starts.byteLength,len)
 const weights=new Float64Array(buffer,starts.byteLength+Math.ceil(len/4)*4,len)
 if(len!==2377448||weights.byteOffset+weights.byteLength!==buffer.byteLength)throw Error('Grade viária inválida.')
 return {starts,ids,weights}
}
function pixels(grid,values,k,colors){
 const {starts,ids,weights}=grid
 const time=[2,4,6,10,15,25],cuts=[time,time,[10,20,50,100],[],[0,2,4,7],[1,2,3,5]][k]
 const pal=colors.map(x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)))
 const rgba=new Uint8ClampedArray(4*(starts.length-1))
 for(let i=0;i<starts.length-1;i++){
  let max=0,top=0,total=0,sum=0,count=0,nearest
  for(let j=starts[i];j<starts[i+1];j++){
   const val=values[ids[j]],w=weights[j]
   if(w>max){max=w;nearest=val}
   if(val==null)continue
   top=Math.max(top,w);sum+=val*w;total+=w;count++
  }
  if(!count||top<max)continue
  const val=Math.round(sum/total*1e7)/1e7
  let idx=k===3?nearest:0
  if(k!==3)while(idx<cuts.length&&val>cuts[idx])idx++
  rgba.set(pal[idx],4*i);rgba[i*4+3]=count>1?255:135
 }
 return rgba
}
if(typeof module!=='undefined')module.exports={synthesize,makeGrid,pixels}
