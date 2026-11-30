/* Demo VB · cierres de caja de ejemplo: un turno por día con su corte Z sellado (sólo si la demo no tiene cierres). */
(function(){
 function seed(){
  if(typeof S!=='object'||!S||!Array.isArray(S.closures)||!Array.isArray(S.sales)||typeof sha256!=='function')return false;
  if(S.closures.length||(S.cfg&&S.cfg.vbCierresSeed))return true;
  const hoy=dkey(Date.now());const byDay={};
  S.sales.forEach(s=>{if(s.sessId!=='hist-demo'||s.status==='anulada')return;const d=dkey(s.ts);if(d>=hoy)return;(byDay[d]=byDay[d]||[]).push(s);});
  {const b0=new Date(hoy+'T00:00:00').getTime(),ini=b0+9*3600000,fin=Date.now()-10*60000;
   const T=S.sales.filter(s=>dkey(s.ts)===hoy&&s.demo).sort((a,b)=>a.ts-b.ts);
   if(T.length&&fin>ini&&T.some(s=>s.ts<b0+8*3600000))T.forEach((s,k)=>{s.ts=ini+Math.round((k+0.5)/T.length*(fin-ini));});}
  /* historial de 5 semanas: se completan los días anteriores copiando la forma de días reales (para gráficos y comparativos completos) */
  {const src=Object.keys(byDay).sort();if(src.length&&src.length<35){const first=new Date(src[0]+'T00:00:00').getTime();let seq=0;
    for(let j=1;j<=35-src.length;j++){const base=first-j*864e5;const d=dkey(base+12*3600000);if(byDay[d])continue;const dow=new Date(base+12*3600000).getDay();if(dow===0&&j%2)continue;
     const tpl=byDay[src[(j*3)%src.length]];const f=dow===6?1.15:dow===1?0.85:1;const n=Math.max(2,Math.round(tpl.length*f*(0.55+((j*37)%30)/100)*(1-j/35*0.3)));
     const L=[];for(let k=0;k<n;k++){const o=JSON.parse(JSON.stringify(tpl[k%tpl.length]));o.id='hx'+(seq++)+'_'+d.replace(/-/g,'');o.ts=base+9*3600000+Math.round((k+0.5)/n*11*3600000);o.sessId='hist-demo';o.demo=true;delete o.arca;delete o.cae;L.push(o);}
     S.sales.push(...L);byDay[d]=L;}
    const cnt={};S.sales.filter(s=>s.demo&&/^\d+-\d+$/.test(s.n||'')).sort((a,b)=>a.ts-b.ts).forEach(s=>{const c=String(s.caja||1);cnt[c]=(cnt[c]||0)+1;s.n=c+'-'+cnt[c];});}}
  const dias=Object.keys(byDay).sort();if(!dias.length)return true;
  const NOM={efectivo:'Efectivo',debito:'Débito',credito:'Crédito',qr:'QR / Mercado Pago',transferencia:'Transferencia',cc:'Cuenta corriente',fiado:'Cuenta corriente'};
  const DIF=[0,0,-35000,0,20000,0,0,-12000,0,0,0,0,5000,0,-8000,0];const MAN=['ADMIN','Mostrador (ejemplo)'];
  const $m=c=>(c<0?'− ':'')+'$ '+Math.round(Math.abs(c)/100).toLocaleString('es-AR');
  dias.forEach((d,i)=>{const L=byDay[d].sort((a,b)=>a.ts-b.ts);const base=new Date(d+'T00:00:00').getTime();
   /* horario comercial real: las ventas del día se reparten entre las 9 y las 20 */
   L.forEach((s,k)=>{s.ts=base+9*3600000+Math.round((k+0.5)/L.length*11*3600000)+((k*7919)%600)*1000;});const t0=base+8.5*3600000,t1=base+20.5*3600000;
   const sid='hd-'+d.replace(/-/g,'');const opening=15000000;
   S.sessions.push({id:sid,caja:1,regId:'r1',regName:'Caja 1',branchId:'',openedBy:MAN[i%2],openedAt:t0-40*60000,opening,closedAt:t1,demo:true});
   L.forEach(s=>s.sessId=sid);
   const by={};let total=0;L.forEach(s=>{total+=s.total||0;(s.pays&&s.pays.length?s.pays:[{m:s.method,a:s.total}]).forEach(p=>{by[p.m]=(by[p.m]||0)+(p.a||0);});});
   const movs=[];if(i%3===0)movs.push({ts:base+11*3600000+600000,type:'Egreso',rubro:'Proveedores',concept:'Pago a proveedor (contado)',amount:-4500000});if(i%2===1)movs.push({ts:base+18*3600000+1200000,type:'Retiro',rubro:'Tesorería',concept:'Retiro a caja fuerte',amount:-8000000});if(i%4===2)movs.push({ts:base+15*3600000+300000,type:'Egreso',rubro:'Gastos',concept:'Artículos de limpieza',amount:-650000});
   const cash=by.efectivo||0;const expectedCash=opening+cash+movs.reduce((x,m)=>x+m.amount,0);const diff=DIF[i%DIF.length];const declared=expectedCash+diff;const zn=i+1;const ts=t1;
   const lines=Object.keys(by).sort((a,b)=>by[b]-by[a]).map(m=>'  '+(NOM[m]||m)+': '+$m(by[m]));
   const text='CORTE Z N.º Z-1-'+zn+'\nCaja 1 · '+d.split('-').reverse().join('/')+'\nVentas: '+L.length+' · Total '+$m(total)+'\nPor medio de pago:\n'+lines.join('\n')+(movs.length?'\nMovimientos de caja: '+movs.map(m=>m.concept+' '+$m(m.amount)).join(' · '):'')+'\nFondo inicial '+$m(opening)+'\nEfectivo esperado '+$m(expectedCash)+' · contado '+$m(declared)+'\nDiferencia '+$m(diff)+(diff?(diff<0?' (faltante)':' (sobrante)'):' (cuadra)');
   
   const data={total,n:L.length,cash,expectedCash,declared,diff,byPay:by,movs};const user=MAN[i%2];
   const cl={id:'hcl-'+d.replace(/-/g,''),ts,zn,sessId:sid,caja:1,regId:'r1',regName:'Caja 1',branchId:'',user,day:d,opening,data,text,notes:[],obs:diff<0?'Faltante chico: se revisó con el cajero.':'',demo:true};
   cl.hash=sha256(JSON.stringify({data,text,ts,user,sess:sid}));S.closures.push(cl);});
  const h=S.sessions.find(x=>x.id==='hist-demo');if(h)h.closedAt=h.closedAt||Date.now();
  S.cfg=S.cfg||{};S.cfg.vbCierresSeed=1;try{save();}catch(e){}return true;}
 let n=0;const t=setInterval(()=>{n++;let ok=false;try{ok=seed();}catch(e){console.warn('seed cierres',e);ok=true;}if(ok||n>40)clearInterval(t);},250);
})();
