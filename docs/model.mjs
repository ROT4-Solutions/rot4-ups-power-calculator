export function calculate(c){
 const bounds={watts:[1,1e6],pf:[.1,1],upsva:[1,1e6],upsw:[1,1e6],volts:[1,1000],ah:[.1,1e5],eff:[1,100],usable:[1,100],headroom:[0,95]};
 for(const [k,[min,max]] of Object.entries(bounds))if(!Number.isFinite(c[k])||c[k]<min||c[k]>max)throw RangeError('Enter valid values; headroom must be below 100%.');
 const va=c.watts/c.pf, utilization=Math.max(c.watts/c.upsw,va/c.upsva)*100;
 const nominalWh=c.volts*c.ah, usableWh=nominalWh*c.usable/100*c.eff/100;
 const requiredW=c.watts/(1-c.headroom/100),requiredVA=va/(1-c.headroom/100);
 return {...c,va,utilization,nominalWh,usableWh,minutes:usableWh/c.watts*60,requiredW,requiredVA,overloaded:utilization>100,headroomMet:c.upsva>=requiredVA&&c.upsw>=requiredW};
}
