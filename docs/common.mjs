export const $=id=>document.getElementById(id);
export const fmt=(n,d=2)=>new Intl.NumberFormat('en-US',{maximumFractionDigits:d}).format(n);
export const num=id=>$(id).valueAsNumber;
export function exportJSON(report,name){const url=URL.createObjectURL(new Blob([JSON.stringify(report,null,2)+'\n'],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
export function rows(id,values){const el=$(id);el.replaceChildren(...Object.entries(values).map(([k,v])=>{const row=document.createElement('div');row.className='result-row';const a=document.createElement('span');a.textContent=k;const b=document.createElement('strong');b.textContent=String(v);row.append(a,b);return row;}));}
