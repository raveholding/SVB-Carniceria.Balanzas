/* Demo Carnicería · balanza que se conecta sola (simulada para la demo).
   En el sistema del cliente la balanza Systel / Kretz se reconoce sola por USB o serie y pasa el peso estable a la venta.
   En la demo no hay balanza enchufada, así que se simula: al tocar un corte que se vende por kilo aparece el visor de la balanza,
   el peso se estabiliza y entra solo al ticket. También funciona el botón «⚖ Pesar» de cada renglón. */
(function(){
 'use strict';
 var W=window,DEV_ID='demo-balanza';
 function ok(){try{return typeof S==='object'&&S&&typeof devList==='function'&&typeof A==='object'&&typeof pos==='object';}catch(e){return false;}}
 function dev(){var d=devList().find(function(x){return x.id===DEV_ID;});
  if(!d){d=devAdd({id:DEV_ID,type:'scale',name:'Balanza Systel (demo · simulada)',conn:'simulada',proto:'systel',baud:9600,status:'conectado',sim:true,demo:true,lastSeen:Date.now(),sector:'caja'});try{save();}catch(e){}try{devTag();}catch(e){}}
  d.status='conectado';d.lastSeen=Date.now();return d;}
 var CSS='#vbz-ov{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;background:rgba(10,8,9,.55);font:15px/1.4 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}'+
  '#vbz-box{width:min(92vw,420px);background:#141113;color:#fff;border-radius:22px;padding:20px 22px 18px;box-shadow:0 24px 60px rgba(0,0,0,.45)}'+
  '#vbz-box .h{display:flex;align-items:center;gap:10px;font-weight:700}#vbz-box .h small{margin-left:auto;font-weight:600;color:#7be0a0;font-size:12px}'+
  '#vbz-box .p{margin-top:6px;color:#cbbfc2;font-size:14px}'+
  '#vbz-box .lcd{margin:14px 0 8px;background:#0b1a0f;border:2px solid #1f3a26;border-radius:14px;padding:14px 16px;display:flex;align-items:baseline;justify-content:flex-end;gap:8px;font-family:"JetBrains Mono",ui-monospace,Menlo,Consolas,monospace;color:#7CFF9B;text-shadow:0 0 12px rgba(124,255,155,.45)}'+
  '#vbz-box .lcd b{font-size:clamp(40px,12vw,56px);letter-spacing:.02em;font-weight:600}#vbz-box .lcd span{opacity:.7}'+
  '#vbz-box .row{display:flex;justify-content:space-between;gap:10px;font-size:14px;color:#cbbfc2}#vbz-box .row b{color:#fff;font-size:20px}'+
  '#vbz-box .st{display:inline-flex;align-items:center;gap:6px;margin-top:10px;padding:4px 10px;border-radius:999px;background:#3a2a10;color:#ebae55;font-weight:700;font-size:13px}'+
  '#vbz-box .st.ok{background:#14301f;color:#5cc48f}'+
  '#vbz-box .ft{margin-top:12px;font-size:12px;color:#8f8285}';
 function css(){if(document.getElementById('vbz-css'))return;var s=document.createElement('style');s.id='vbz-css';s.textContent=CSS;document.head.appendChild(s);}
 var busy=false;
 function fmt(kg){return kg.toFixed(3).replace('.',',');}
 function money$(c){try{return money(c);}catch(e){return '$ '+Math.round(c/100).toLocaleString('es-AR');}}
 /* visor de la balanza: el peso oscila y se estabiliza (≥ 400 ms quieto), como la balanza real */
 function weigh(p,cb){if(busy)return;busy=true;css();var d=dev();
  var target=Math.round((0.35+Math.random()*2.45)*200)/200;
  var ov=document.createElement('div');ov.id='vbz-ov';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','Balanza');
  ov.innerHTML='<div id="vbz-box"><div class="h">⚖️ '+esc(d.name.replace(' (demo · simulada)',''))+'<small>● conectada</small></div><div class="p">'+esc(p.name)+' · '+money$(p.price)+' /kg</div>'+
   '<div class="lcd"><b id="vbz-w">0,000</b><span>kg</span></div><div class="row"><span>Importe</span><b id="vbz-i">'+money$(0)+'</b></div>'+
   '<span class="st" id="vbz-s">Estabilizando…</span><div class="ft">Demo: el peso es simulado. Con la balanza enchufada lo pasa sola, sin tocar nada.</div></div>';
  document.body.appendChild(ov);var w=ov.querySelector('#vbz-w'),im=ov.querySelector('#vbz-i'),st=ov.querySelector('#vbz-s');var i=0,N=12;
  var iv=setInterval(function(){i++;var k=i>=N?target:Math.max(0,target+(Math.random()-.5)*0.5*(1-i/N));w.textContent=fmt(k);im.textContent=money$(Math.round(p.price*k));
   if(i>=N){clearInterval(iv);st.textContent='● Estable';st.className='st ok';try{navigator.vibrate&&navigator.vibrate(60);}catch(e){}
    setTimeout(function(){ov.remove();busy=false;cb(target,d);},650);}},95);
  ov.addEventListener('click',function(e){if(e.target===ov){clearInterval(iv);ov.remove();busy=false;}});}
 function lineOf(pid){for(var i=pos.lines.length-1;i>=0;i--)if(pos.lines[i].pid===pid)return i;return -1;}
 function apply(i,kg,d){/* entre pesada y pesada el plato vuelve a cero (como en el mostrador real) */
  try{pos.sg=pos.sg||scaleDupNew();var z=scaleFrame('0 kg');if(z)scaleDupSeen(pos.sg,z);}catch(e){}
  if(typeof scaleTake==='function')scaleTake(i,kg,d.id);else lineEdit(i,'qty',String(kg));
  try{toast('⚖️ Peso de la balanza: '+fmt(kg)+' kg');}catch(e){}}
 function hook(){if(!ok())return false;if(A.__vbz)return true;A.__vbz=1;dev();
  var pa=A.padd;A.padd=function(el){var p=el&&el.dataset&&prod(el.dataset.id);var kgP=p&&p.unit==='kg'&&!(typeof isKit==='function'&&isKit(p))&&!(el.dataset&&el.dataset.qty);
   var i0=kgP?lineOf(p.id):-1,q0=i0>=0?+pos.lines[i0].qty||0:0;var r=pa.apply(this,arguments);
   if(kgP){var i=lineOf(p.id);if(i>=0)weigh(p,function(kg,d){var j=lineOf(p.id);if(j<0)return;apply(j,Math.round((q0+kg)*1000)/1000,d);});}
   return r;};
  var pe=A.pesar;A.pesar=function(el){var i=+el.dataset.i,L=pos.lines[i];var d=devList().find(function(x){return x.type==='scale'&&x.status==='conectado';});
   if(L&&d&&d.id===DEV_ID){var p=prod(L.pid);if(p)return weigh(p,function(kg,dd){apply(i,kg,dd);});}return pe&&pe.apply(this,arguments);};
  return true;}
 var n=0,t=setInterval(function(){if(hook()||++n>120)clearInterval(t);},500);
})();
