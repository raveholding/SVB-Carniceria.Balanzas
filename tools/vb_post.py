#!/usr/bin/env python3
"""Post-armado de la demo Carnicería (V27.45 + balanza simulada) (estética Vincular Business).
Uso: python3 vb_post.py <carpeta con index.html y sw.js>
- Finanzas y Contabilidad ocultos (sólo se habilitan si el cliente los pide).
- Un cierre de caja sellado por día con los datos de ejemplo.
- Service worker sin la espera de 7 s que mostraba la versión vieja guardada."""
import sys,os,re
d=sys.argv[1];p=os.path.join(d,'index.html');s=open(p,encoding='utf8').read();n0=len(s)
def rep(a,b,cnt=1):
    global s
    if a not in s and b in s: return
    if a not in s: raise SystemExit('no encontrado: '+a[:80])
    s=s.replace(a,b,cnt)
# (deshace el armado anterior que habilitaba Finanzas)
s=s.replace("{t:'Finanzas',plan:'esencial',","{t:'Finanzas',plan:'total',")
s=re.sub(r"'cierres',(?:'finanzas',)+","'cierres',",s)
rep("if(typeof UX_SEC_OF==='object'){['depositos','inventariof'","if(typeof UX_SEC_OF==='object'&&typeof QS_OF!=='object'){['depositos','inventariof'")
CSS='<style id="vb-post-css">@media(max-width:560px){#as-open{font-size:0!important;padding:.45rem .65rem!important;min-width:0}#as-open::before{content:"✨";font-size:1.1rem}}</style>'
if 'vb-post-css' not in s: s=s.replace('</head>',CSS+'</head>',1)
sf=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'sin_finanzas.js'),encoding='utf8').read()
# V27.64 · Finanzas es un módulo de los planes Pro y Total (lo maneja p50-vb-final): ya no se oculta en la demo
if 'vb-sin-fin' in s: s=s[:s.find('<script id="vb-sin-fin">')]+s[s.find('</script>',s.find('<script id="vb-sin-fin">'))+10:]
if 'vb-seed-cierres' in s: s=s[:s.find('<script id="vb-seed-cierres">')]+s[s.find('</script>',s.find('<script id="vb-seed-cierres">'))+10:]
seed=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'seed_cierres.js'),encoding='utf8').read()
i=s.rfind('</body>');s=s[:i]+'<script id="vb-seed-cierres">'+seed+'</script>\n'+s[i:]
_bz=os.path.join(os.path.dirname(os.path.abspath(__file__)),'balanza_demo.js')
if os.path.exists(_bz):
    if 'vb-balanza-demo' in s: s=s[:s.find('<script id="vb-balanza-demo">')]+s[s.find('</script>',s.find('<script id="vb-balanza-demo">'))+10:]
    i=s.rfind('</body>');s=s[:i]+'<script id="vb-balanza-demo">'+open(_bz,encoding='utf8').read()+'</script>\n'+s[i:]
open(p,'w',encoding='utf8').write(s)
w=os.path.join(d,'sw.js');t=open(w,encoding='utf8').read()
t=re.sub(r"\n\s*setTimeout\(\(\)=>caches\.match\('\./'\)\.then\(m=>\{if\(m\)fin\(m\);\}\),7000\);\}\)\);return;\}","}));return;}",t)
assert '7000' not in t
open(w,'w',encoding='utf8').write(t)
print('post ok',d,len(s)-n0)

# V27.46 · pie fiscal, arrepentimiento, aviso de transferencias y vender fraccionado
_vc=os.path.join(os.path.dirname(os.path.abspath(__file__)),'vb_comercio.py')
if os.path.exists(_vc):
    import subprocess;subprocess.run([sys.executable,_vc,p],check=True)
