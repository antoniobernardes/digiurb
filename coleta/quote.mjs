const fail=message=>{throw new Error(message)}
export function quote(data,c,start){
 if(!data||String(data.destination?.zip_code).replace('-','')!==c.replace('-','')||!Array.isArray(data.options))fail('Resposta inválida para o CEP '+c+'.')
 const day=start.slice(0,10)
 const options=[]
 for(const o of data.options){
  if(o.shipping_option_type!=='address')continue
  const d=o.estimated_delivery_time?.date?.slice(0,10)
  if(!d||!/^\d{4}-\d\d-\d\d$/.test(d)||!Number.isFinite(Date.parse(d))||d<day||o.currency_id!=='BRL'||!Number.isFinite(o.cost)||o.cost<0)continue
  options.push([d,o.cost,o.estimated_delivery_time.offset?.date?.slice(0,10)||'',String(o.shipping_method_id||'')])
 }
 options.sort((a,b)=>a[0].localeCompare(b[0])||a[1]-b[1])
 if(!options.length)fail('Sem cotação domiciliar válida no CEP '+c+'. Uma nova pesquisa pode ser necessária.')
 const f=options.find(a=>!a[1])||null,p=options.find(a=>a[1]>0)||null
 const days=a=>a?(Date.parse(a[0])-Date.parse(day))/86400000:null
 const gain=f&&p?Math.max(0,days(f)-days(p)):null
 return {v:[days(f),days(p),p?.[1]??null,+!!f,gain,gain?p[1]/gain:null],ts:start.slice(11),f,p,t:days(options[0]),cost:options[0][1],options}
}
