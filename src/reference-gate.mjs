// A manufacturer URL is necessary but not sufficient for model-specific verification.
const hosts=Object.freeze({
 Samsung:['www.samsung.com','support-cacyber.samsung.com'],LG:['www.lg.com'],
 Bosch:['www.bosch-home.com'],Siemens:['www.siemens-home.bsh-group.com'],
 Whirlpool:['producthelp.whirlpool.com'],Maytag:['producthelp.maytag.com'],
 KitchenAid:['producthelp.kitchenaid.com'],Beko:['www.beko.com'],
 Electrolux:['support.electrolux.co.uk'],GE:['products.geappliances.com'],
 Daikin:['www.daikin.com'],Carrier:['www.carrier.com'],
 Frigidaire:['owner.frigidaire.com'],Midea:['www.midea.com'],
 AEG:['support.aeg.co.uk'],Indesit:['indesitservice.co.uk'],
 Haier:['www.haier.com'],Hisense:['dtc-aus-api.hisense.com']
});
export function hasOfficialReference(record){
 try{
  const url=new URL(record.source);
  return url.protocol==='https:'&&!url.username&&!url.password&&!url.port&&
   Object.hasOwn(hosts,record.brand)&&hosts[record.brand].includes(url.hostname)&&url.pathname!=='/';
 }catch{return false;}
}
export function gateRecord(record){
 if(record.needs_verification===true||record.status!=='reference-listed'||!hasOfficialReference(record)){
  return {...record,status:'needs_verification',needs_verification:true};
 }
 // Keep legacy reference-listed status; do not claim that a URL alone verifies a mapping.
 return record;
}
