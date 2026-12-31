'use strict'
const agencyMode=(k=layer)=>k===10
const agencyCaption=()=>digiText('Estimativa de população · IBGE 2022 · Digi.Urb 2026')
// Clip a polygon against the perpendicular bisector of two agencies.
function clipAgency(poly,[u,v,w]){
 if(!poly.length)return poly
 let p=poly.at(-1),d=u*p[0]+v*p[1]-w
 const out=[]
 for(const q of poly){
  const e=u*q[0]+v*q[1]-w
  if((d>0)!==(e>0)){
   const t=d/(d-e)
   out.push([p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])])
  }
  if(e<=0)out.push(q)
  p=q;d=e
 }
 return out
}
function agencyArea(poly){
 let s=0,p=poly.at(-1)
 for(const q of poly){s+=p[0]*q[1]-p[1]*q[0];p=q}
 return Math.abs(s)/2
}
function agencyInside([x,y],poly){
 let inside=false,p=poly.at(-1)
 for(const q of poly){
  if((q[1]>y)!==(p[1]>y)&&x<(p[0]-q[0])*(y-q[1])/(p[1]-q[1])+q[0])inside=!inside
  p=q
 }
 return inside
}
function agencyEstimates(towns,rows,people,shapes,origin){
 const result={}
 for(const town of towns){
  const units=[]
  for(const [label,type,place,,lat,lon] of rows){
   if(!agencyTypes.has(neutralPlatform(type))||place.split(' / ')[0]!==town||lat==null||lon==null)continue
   const [east,north]=proj4('+proj=utm +zone=23 +south +ellps=GRS80 +units=m',[lon,lat])
   units.push({label,x:(east-origin.x0)/200,y:(north-origin.y0)/200,n:0,sectors:0})
  }
  if(!units.length)continue
  for(const a of units){
   a.planes=units.filter(b=>a!==b).map(b=>{
    const u=b.x-a.x,v=b.y-a.y
    return [u,v,(u*(b.x+a.x)+v*(b.y+a.y))/2]
   }).sort((p,q)=>Math.hypot(p[0],p[1])-Math.hypot(q[0],q[1]))
   a.path=new Path2D()
   const cell=a.planes.reduce(clipAgency,[[-1e4,-1e4],[1e4,-1e4],[1e4,1e4],[-1e4,1e4]])
   cell.forEach(([x,y],i)=>a.path[i?'lineTo':'moveTo'](x,y))
   a.path.closePath()
  }
  let total=0
  for(const [,,n,id] of people[town]){
   if(!n)continue
   total+=n
   const rings=shapes[id][1].map(delta=>{
    let x=0,y=0
    const p=[]
    for(let i=0;i<delta.length;i+=2)p.push([(x+=delta[i])/200,(y+=delta[i+1])/200])
    return p
   })
   const signs=rings.map(p=>rings.reduce((s,q)=>p!==q&&agencyInside(p[0],q)?-s:s,1))
   const areas=units.map(a=>Math.max(0,rings.reduce((s,p,i)=>{
    for(const plane of a.planes){p=clipAgency(p,plane);if(!p.length)break}
    return s+signs[i]*agencyArea(p)
   },0)))
   const sum=areas.reduce((s,v)=>s+v,0)
   if(!sum)throw Error('Setor sem área')
   units.forEach((a,i)=>{a.n+=n*areas[i]/sum;if(areas[i]/sum>1e-8)a.sectors++})
  }
  units.sort((a,b)=>b.n%1-a.n%1)
  const left=total-units.reduce((s,a)=>s+Math.floor(a.n),0)
  units.forEach((a,i)=>{a.n=Math.floor(a.n)+(i<left?1:0);delete a.planes})
  result[town]=units
 }
 return result
}
