/* modulos.js · inicio nuevo y apartados técnicos (se carga después de index.html) */
(function(){
'use strict';
const R={},M={},ARCH={},PEND={},CF={};
window.M=M;
['aver','cat','plc','docs','fotos','notas','planos','cuadros'].forEach(k=>{D[k]=D[k]||[]});
D.ia=D.ia||{h:[]};
const PL={ob:'',cur:null,mode:'ver',zoom:100,color:'#ff3b5c',H:750,d:null},IA={img:null};
let O='',CU=null,CV='pot';
const c2=n=>n.toFixed(2).replace('.',',');
const scr=(id,h)=>{let d=$('s-'+id);if(!d){d=document.createElement('div');d.className='screen';d.id='s-'+id;document.body.insertBefore(d,$('toast'))}d.innerHTML=h};
const res=(id,h)=>{$(id).innerHTML='<div class="res">'+h+'</div><button class="btn ghost" onclick="M.shRes(\''+id+'\')">Compartir resultado</button>'};
M.shRes=id=>{const t=cabTxt()+$(id).querySelector('.res').innerText;if(navigator.share)navigator.share({text:t}).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(t).then(()=>toast('Copiado ✓'))};

/* ===== DISEÑO ===== */
const css=`
body{background:radial-gradient(1100px 560px at 8% -8%,rgba(108,140,255,.3),transparent 60%),radial-gradient(900px 520px at 110% 6%,rgba(160,108,255,.26),transparent 55%),radial-gradient(700px 500px at 50% 118%,rgba(255,111,181,.16),transparent 60%),#0a0d1e;background-attachment:fixed}
.card{background:linear-gradient(160deg,rgba(34,41,84,.86),rgba(22,27,58,.86));border:1px solid rgba(255,255,255,.08);box-shadow:0 12px 30px rgba(0,0,0,.35)}
.pri{box-shadow:0 8px 22px rgba(108,140,255,.38)}
input,select{border:1px solid rgba(255,255,255,.06)}
input:focus,select:focus,textarea:focus{outline:2px solid var(--acc)}
textarea{display:block;width:100%;min-height:90px;padding:13px;border-radius:14px;border:1px solid rgba(255,255,255,.06);background:var(--c2);color:var(--txt);font-size:16px;font-family:inherit;resize:vertical;margin:0}
textarea.mono{font-family:ui-monospace,Menlo,monospace;font-size:13px;min-height:170px}
.det{outline:2px solid #2ecc8f}
#chV{display:none!important}
#s-home>button.pri,#v-new .ghost{display:none}
.fl{display:block;text-align:center;cursor:pointer}
.code{white-space:pre-wrap;word-break:break-word;font-family:ui-monospace,Menlo,monospace;font-size:12px;background:rgba(0,0,0,.3);border-radius:12px;padding:10px;margin:8px 0 0;color:#cfe0ff;line-height:1.5}
.chip2{display:inline-block;background:var(--c2);border-radius:12px;padding:8px 10px;font-size:13px;margin:6px 6px 0 0}
.ath{width:72px;height:72px;object-fit:cover;border-radius:12px;margin:6px 6px 0 0;background:var(--c2)}
.gal{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:8px 0}
.th{aspect-ratio:1;border-radius:12px;overflow:hidden;background:var(--c2)}
.th img{width:100%;height:100%;object-fit:cover}
#ov{position:fixed;inset:0;background:rgba(5,7,18,.96);z-index:20;display:none;flex-direction:column;align-items:center;justify-content:center;padding:12px}
#ov img{max-width:100%;max-height:76vh;border-radius:12px;object-fit:contain}
.ovb{display:flex;gap:8px;margin-bottom:10px;width:100%}
.ovb button{flex:1;border:0;border-radius:14px;padding:12px;background:var(--c2);color:#fff;font-size:15px}
.pvw{overflow:auto;border-radius:14px;background:#000;max-height:68vh;margin-top:12px;-webkit-overflow-scrolling:touch}
.pw{position:relative;line-height:0}
.pw img{width:100%;display:block}
.pw svg{position:absolute;inset:0;width:100%;height:100%}
.bb{max-width:92%;padding:10px 12px;border-radius:16px;margin:8px 0;font-size:14px;line-height:1.55}
.bb.u{background:linear-gradient(90deg,var(--acc),var(--acc2));margin-left:auto;border-bottom-right-radius:4px}
.bb.a{background:var(--card);border-bottom-left-radius:4px}
.iam{max-height:46vh;overflow:auto}
details.card summary{font-weight:600;cursor:pointer}
details.card table{width:100%;border-collapse:collapse;font-size:12.5px;margin-top:10px}
details.card td,details.card th{border-bottom:1px solid rgba(255,255,255,.08);padding:6px 3px;text-align:left}
details.card p{font-size:13px;line-height:1.6;color:var(--sub);margin:8px 0 0}
.res{background:rgba(46,204,143,.12);border:1px solid rgba(46,204,143,.35);border-radius:16px;padding:12px;margin-top:12px;font-size:14px;line-height:1.7}
.hw{padding-bottom:20px}
.hh{display:flex;align-items:center;gap:12px;margin-bottom:16px}
.hh .ht{flex:1;min-width:0}
.hh .ht b{display:block;font-size:21px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;background:linear-gradient(90deg,#fff,#c9d4ff);-webkit-background-clip:text;color:transparent}
.hh .ht small{color:var(--sub);font-size:13px}
.hero{position:relative;display:flex;align-items:center;gap:16px;border-radius:28px;padding:18px;margin-bottom:14px;background:linear-gradient(135deg,#2a3b9e,#6c3fd0 55%,#c04dff);box-shadow:0 16px 40px rgba(110,70,255,.4);overflow:hidden;cursor:pointer}
.hero:before{content:'';position:absolute;right:-40px;top:-40px;width:160px;height:160px;border-radius:50%;background:rgba(255,255,255,.12)}
.hero.on{background:linear-gradient(135deg,#0f9b6c,#1fbf85 60%,#6ee7b7);box-shadow:0 16px 40px rgba(31,191,133,.35)}
.rg2{position:relative;width:96px;height:96px;flex:none}
.rg2 svg{width:100%;height:100%}
.rg2 .rt{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:17px}
.hi{position:relative}
.hi small{display:block;opacity:.85;font-size:13px}
.hi b{display:block;font-size:20px;margin:2px 0 8px}
.hbtn{display:inline-block;background:rgba(255,255,255,.22);border-radius:14px;padding:8px 14px;font-size:14px;font-weight:600}
.kr{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.kc{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:10px 4px;text-align:center}
.kc small{display:block;color:var(--sub);font-size:10.5px}
.kc b{font-size:14px}
.gt{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--sub);margin:24px 4px 10px;font-weight:700}
.tg{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.tl{position:relative;border:0;border-radius:24px;padding:14px;text-align:left;color:#fff;overflow:hidden;background:linear-gradient(145deg,var(--a),var(--b));box-shadow:0 10px 26px rgba(0,0,0,.35);min-height:106px;animation:pop .5s both}
.tl:active{transform:scale(.97)}
.tl .ic{width:40px;height:40px;border-radius:14px;background:rgba(255,255,255,.22);display:flex;align-items:center;justify-content:center;font-size:22px}
.tl b{display:block;font-size:15px;margin-top:10px}
.tl small{display:block;font-size:12px;opacity:.88;margin-top:1px}
.tl .gl{position:absolute;right:-8px;bottom:-14px;font-size:66px;opacity:.16;transform:rotate(-12deg);font-style:normal}
.tl .bd{position:absolute;right:10px;top:10px;background:rgba(0,0,0,.3);border-radius:10px;padding:2px 8px;font-size:12px;font-weight:700}
@keyframes pop{from{opacity:0;transform:translateY(14px) scale(.96)}to{opacity:1;transform:none}}
#homeBtn{background:rgba(26,31,61,.78)!important;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.14)!important;box-shadow:0 10px 30px rgba(0,0,0,.5)!important}
`;
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:css}));

/* ===== ARCHIVOS (fotos, planos, documentos) en IndexedDB ===== */
const DBP=new Promise((ok,ko)=>{try{const r=indexedDB.open('fichajeArch',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error)}catch(e){ko(e)}});
const tx=(m,f)=>DBP.then(db=>new Promise((ok,ko)=>{const t=db.transaction('f',m),s=f(t.objectStore('f'));t.oncomplete=()=>ok(s&&s.result);t.onerror=()=>ko(t.error)}));
const bPut=(id,b)=>tx('readwrite',s=>s.put(b,id)),bGet=id=>tx('readonly',s=>s.get(id)),bDel=id=>tx('readwrite',s=>s.delete(id));
function comp(file,max,q){return new Promise((ok,ko)=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);c.toBlob(b=>{URL.revokeObjectURL(u);ok({b,w:c.width,h:c.height})},'image/jpeg',q)};im.onerror=()=>ko(new Error('imagen no válida'));im.src=u})}
async function putArch(b,n,w,h){const id='a'+Date.now()+Math.random().toString(36).slice(2,6);await bPut(id,b);return{id,n,t:b.type||'application/octet-stream',w,h}}
async function addArch(f){if(f.type.startsWith('image/')){const r=await comp(f,1600,.8);return putArch(r.b,f.name||'foto.jpg',r.w,r.h)}return putArch(f,f.name||'archivo',0,0)}
function thumbs(root){root.querySelectorAll('img[data-b]').forEach(async im=>{if(im.getAttribute('src'))return;const b=await bGet(im.dataset.b);if(b)im.src=URL.createObjectURL(b)})}
const ov=document.createElement('div');ov.id='ov';document.body.appendChild(ov);
async function showImg(id,btns,cap){const b=await bGet(id);if(!b)return toast('No se encuentra el archivo');ov.innerHTML='<div class="ovb"><button onclick="M.cerrar()">✕ Cerrar</button><button onclick="M.shareA(\''+id+'\')">Compartir</button>'+(btns||'')+'</div><img src="'+URL.createObjectURL(b)+'">'+(cap?'<div class="sub" style="margin:10px 0 0;text-align:center">'+cap+'</div>':'');ov.style.display='flex'}
M.cerrar=()=>{ov.style.display='none';ov.innerHTML=''};
M.shareA=async id=>{const b=await bGet(id),a=ARCH[id]||{};if(b)share([b],a.n||'archivo',[b.type||a.t||'application/octet-stream'])};
M.ver=id=>{const a=ARCH[id];if(!a)return;if(a.t.startsWith('image/'))showImg(id);else bGet(id).then(b=>b?window.open(URL.createObjectURL(b),'_blank'):toast('No se encuentra el archivo'))};

/* ===== INICIO ===== */
function G(){
  const hm2=hoyStr().slice(0,7),pend=D.par.filter(x=>est(x)!='ok').length,av=D.aver.filter(x=>x.est!='resuelta').length;
  return[['Jornada',[
    ['📊','Resumen e informes','Horas, gráficas y PDF',"ir('res')",'#6c8cff','#a06cff',''],
    ['✏️','Corregir día','Añadir o editar un día',"ir('corr')",'#5f6c8f','#3d4768',''],
    ['🌴','Vacaciones',saldoVac(new Date().getFullYear()).quedan+' días libres',"ir('vac')",'#22c1c3','#4a7bd6','']]],
  ['Obras',[
    ['🏗️','Mis obras',etiq().length+' obras y avisos',"ir('obras')",'#f6a623','#ff7a45',''],
    ['✅','Partidas','Faenas y avances',"irT('par')",'#ff8a5d','#ff5d73',pend||''],
    ['➕','Nueva partida','Apuntar una faena',"irT('new')",'#ff6fb5','#e0457b',''],
    ['🧱','Material',D.mat.length+' apuntados',"ir('mat')",'#0f9b8e','#38c172',''],
    ['🛠️','Herramientas',D.her.length+' apuntadas',"ir('her')",'#5f72be','#9921e8',''],
    ['👷','Personal',trabMes(hm2).length+' este mes',"irT('per')",'#ff9a44','#fc6076',''],
    ['📐','Planos',D.planos.length+' guardados',"ir('planos')",'#00b8ff','#3a7bff','']]],
  ['Técnico',[
    ['⚡','Cálculos','Potencia, sección, protecciones',"ir('calc')",'#f59e0b','#ea580c',''],
    ['🔌','Cuadros','Esquemas unifilares',"ir('cuadro')",'#7b61ff','#c04dff',''],
    ['🤖','PLC','LOGO!, S7-1200, S7-1500',"ir('plc')",'#00c4a7','#0097a7',''],
    ['🔧','Averías',av+' abiertas',"ir('aver')",'#ff5d73','#c8315a',av||''],
    ['🏷️','Catálogo',D.cat.length+' materiales',"ir('cat')",'#4facfe','#0891b2',''],
    ['📚','Biblioteca',D.docs.length+' documentos',"ir('docs')",'#7f7fd5','#5b8def','']]],
  ['Gestión',[
    ['📄','Informes','PDF con tu logo y datos',"ir('inf')",'#34d399','#1b9c85',''],
    ['✨','Inteligencia artificial','Cálculos, fotos, averías',"ir('ia')",'#e879f9','#f5576c',''],
    ['👤','Perfil','Foto, logo y datos',"ir('perfil')",'#64748b','#334155',''],
    ['⚙️','Ajustes','Precios y jornada',"ir('aj')",'#485563','#29323c','']]]]
}
function pintaHub2(){
  const p=D.perfil,n=new Date(),m=calcMes(hoyStr().slice(0,7),1);let i=0;
  $('s-hub').innerHTML='<div class="hw"><div class="hh"><div>'+logoHtml()+'</div><div class="ht"><b>'+hh(p.emp||p.nom||'Mi fichaje')+'</b><small>'+(p.nom&&p.emp?'Hola, '+hh(p.nom)+' · ':'')+n.toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'long'})+'</small></div><button class="av" onclick="ir(\'perfil\')">'+(p.foto?'<img src="'+p.foto+'">':'👤')+'</button></div>'+
  '<div class="hero" id="hero" onclick="ir(\'home\')"><div class="rg2"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="10"/><circle id="hRg" cx="60" cy="60" r="50" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-dasharray="314.2" stroke-dashoffset="314.2" transform="rotate(-90 60 60)"/></svg><div class="rt" id="hT">--:--</div></div><div class="hi"><small id="hS"></small><b id="hB"></b><span class="hbtn" id="hBt"></span></div></div>'+
  '<div class="kr">'+[['Horas mes',fmtH(m.h)],['Extras',fmtH(m.ex)],['Total mes',fmtE(m.total)],['Vacac.',saldoVac(n.getFullYear()).quedan+' d']].map(x=>'<div class="kc"><small>'+x[0]+'</small><b>'+x[1]+'</b></div>').join('')+'</div>'+
  G().map(g=>'<div class="gt">'+g[0]+'</div><div class="tg">'+g[1].map(t=>'<button class="tl" style="--a:'+t[4]+';--b:'+t[5]+';animation-delay:'+(i++*35)+'ms" onclick="'+t[3]+'"><div class="ic">'+t[0]+'</div>'+(t[6]?'<span class="bd">'+t[6]+'</span>':'')+'<b>'+t[1]+'</b><small>'+t[2]+'</small><i class="gl">'+t[0]+'</i></button>').join('')+'</div>').join('')+'</div>';
  heroTick(true)
}
function heroTick(f){
  const h=$('hT');if(!h||(!f&&!$('s-hub').classList.contains('on')))return;
  const a=D.activo,n=new Date(),j=+D.aj.jornada,he=$('hero');let r=0;
  if(a){const ini=new Date(a.inicio);let dm=a.descMs||0;if(a.descInicio)dm+=n-new Date(a.descInicio);const s=Math.max(0,Math.floor((n-ini-dm)/1000));h.textContent=pad(Math.floor(s/3600))+':'+pad(Math.floor(s%3600/60));r=s/3600/j;$('hS').textContent='Fichado desde las '+hm(ini)+(a.descInicio?' · en descanso':'');$('hB').textContent=a.obra||'Sin obra asignada';$('hBt').textContent='Ver y fichar salida →';he.classList.add('on')}
  else{h.textContent=pad(n.getHours())+':'+pad(n.getMinutes());$('hS').textContent='Listo para empezar';$('hB').textContent=D.pre.obra||'Sin obra asignada';$('hBt').textContent='Fichar entrada →';he.classList.remove('on')}
  $('hRg').setAttribute('stroke-dashoffset',314.2*(1-Math.min(1,r)))
}

/* ===== NAVEGACIÓN: cada apartado va por separado, se vuelve desde Inicio ===== */
const OLD={vac:pintaVac,corr:pintaDias,aj:cargaAj,home:pintaHome,res:pintaRes,trab:pintaTrab};
const TT={par:'Partidas',new:'Nueva partida',per:'Personal a cargo'};
window.ir=function(n){
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('on'));$('s-'+n).classList.add('on');
  $('homeBtn').style.display=n=='hub'?'none':'block';
  if(n=='trab'&&!TT[TS.v])TS.v='par';
  const f=n=='hub'?pintaHub2:(R[n]||OLD[n]);if(f)f();
  if(n=='trab')document.querySelector('#s-trab h1').textContent=TT[TS.v];
  scrollTo(0,0)
};
window.pintaObras=()=>{};
const addObra0=window.addObra;window.addObra=function(){addObra0();R.obras()};

/* ===== MIS OBRAS ===== */
scr('obras','<h1>Mis obras</h1><div class="sub">Obras, avisos, mantenimientos y talleres: dirección, fotos y notas.</div><div id="obForm"></div><div id="obL"></div>');
scr('obra','');
{const c=$('oN').closest('.card');c.querySelector('h3').textContent='➕ Añadir obra, aviso o cliente';$('listaObras').remove();$('obForm').appendChild(c)}
R.obras=()=>{
  $('obL').innerHTML=etiq().map(l=>{
    const L=D.par.filter(x=>x.ob===l),pc=L.length?L.reduce((a,x)=>a+prog(x),0)/L.length:0,o=D.obras.find(x=>lab(x)===l),t=tipoDe(l);
    return'<div class="card" data-l="'+hh(l)+'" onclick="M.obra(this.dataset.l)"><div class="row" style="border:0;padding:0"><b>'+TI[t]+' '+hh(l)+'</b><span style="color:var(--sub);font-size:12px">'+TN[t]+'</span></div>'+(o&&o.u?'<div class="sub" style="margin:4px 0 0;font-size:12px">📍 '+hh(o.u)+'</div>':'')+'<div class="bar" style="height:8px"><div style="width:'+pc*100+'%"></div></div><div style="font-size:12px;color:var(--sub);margin-top:8px">'+Math.round(pc*100)+'% · ✅ '+L.length+' · 📷 '+D.fotos.filter(x=>x.ob===l).length+' · 📝 '+D.notas.filter(x=>x.ob===l).length+' · 📐 '+D.planos.filter(x=>x.ob===l).length+' · 🧱 '+D.mat.filter(x=>x.o===l).length+'</div></div>'}).join('')
};
M.obra=l=>{O=l;ir('obra')};
R.obra=()=>{
  const l=O,i=D.obras.findIndex(x=>lab(x)===l),o=D.obras[i],t=tipoDe(l),L=D.par.filter(x=>x.ob===l),pc=L.length?L.reduce((a,x)=>a+prog(x),0)/L.length:0,
  F=D.fotos.filter(x=>x.ob===l).sort((a,b)=>b.f.localeCompare(a.f)),N=D.notas.filter(x=>x.ob===l).sort((a,b)=>b.f.localeCompare(a.f)||b.id-a.id),
  wk=trabMes(hoyStr().slice(0,7)).filter(x=>x.ob===l);
  $('s-obra').innerHTML='<button class="lk" onclick="ir(\'obras\')">‹ Mis obras</button>'+
  '<div class="card"><div style="font-size:12px;color:var(--sub)">'+TI[t]+' '+TN[t]+'</div><h1 style="font-size:22px">'+hh(o?o.n:l)+'</h1>'+(o&&o.c?'<div class="sub" style="margin:0">Cliente: '+hh(o.c)+'</div>':'')+(o&&o.u?'<a class="lk" target="_blank" href="'+maps(o.u)+'">📍 '+hh(o.u)+'</a>':'')+'<div class="big">'+Math.round(pc*100)+'<small> % completado</small></div><div class="bar"><div style="width:'+pc*100+'%"></div></div><div class="sub" style="margin:10px 0 0;font-size:13px">✅ '+L.length+' partidas · 👷 '+wk.length+' trabajadores · 🧱 '+D.mat.filter(x=>x.o===l).length+' material · 🛠️ '+D.her.filter(x=>x.o===l).length+' herramientas · 📐 '+D.planos.filter(x=>x.ob===l).length+' planos</div></div>'+
  '<div class="card"><h3>📷 Fotos ('+F.length+')</h3>'+(F.length?'<div class="gal">'+F.map(x=>'<div class="th" onclick="M.verFoto(\''+x.id+'\')"><img data-b="'+x.id+'"></div>').join('')+'</div>':'')+'<label class="btn ghost fl">＋ Añadir fotos<input type="file" accept="image/*" multiple style="display:none" onchange="M.addFotos(this)"></label></div>'+
  '<div class="card"><h3>📝 Notas ('+N.length+')</h3><textarea id="nT" placeholder="Escribe una nota de esta obra..." style="min-height:70px"></textarea><button class="btn pri" onclick="M.addNota()">Guardar nota</button>'+N.map(x=>'<div class="list-item" style="align-items:flex-start"><span style="flex:1;line-height:1.5"><small style="color:var(--sub)">'+fdl(x.f)+'</small><br>'+hh(x.t).replace(/\n/g,'<br>')+'</span><button class="del" onclick="M.delNota('+x.id+')">✕</button></div>').join('')+'</div>'+
  (i>=0?'<button class="btn ghost" onclick="M.quitaObra()">🗑️ Quitar esta obra de la lista</button>':'');
  thumbs($('s-obra'))
};
M.quitaObra=()=>{const i=D.obras.findIndex(x=>lab(x)===O);if(i<0||!confirm('¿Quitar esta obra de la lista? Lo ya guardado no se borra.'))return;D.obras.splice(i,1);guardar();ir('obras')};
M.addFotos=async inp=>{const fs=[...inp.files];inp.value='';let n=0;for(const f of fs){try{const r=await comp(f,1600,.8),id='f'+Date.now()+Math.random().toString(36).slice(2,5);await bPut(id,r.b);D.fotos.push({id,ob:O,f:hoyStr(),n:'',w:r.w,h:r.h});n++}catch(e){}}guardar();R.obra();toast(n+' foto(s) guardada(s) ✓')};
M.verFoto=id=>{const x=D.fotos.find(y=>y.id==id);ARCH[id]={n:'foto-'+x.f+'.jpg',t:'image/jpeg'};showImg(id,'<button onclick="M.notaFoto(\''+id+'\')">Nota</button><button onclick="M.delFoto(\''+id+'\')">Borrar</button>',fdl(x.f)+(x.n?' · '+hh(x.n):''))};
M.notaFoto=id=>{const x=D.fotos.find(y=>y.id==id),v=prompt('Nota de la foto',x.n||'');if(v===null)return;x.n=v.trim();guardar();M.cerrar();R.obra()};
M.delFoto=id=>{if(!confirm('¿Borrar esta foto?'))return;D.fotos=D.fotos.filter(y=>y.id!=id);bDel(id);guardar();M.cerrar();R.obra()};
M.addNota=()=>{const t=$('nT').value.trim();if(!t)return;D.notas.push({id:Date.now(),ob:O,f:hoyStr(),t});guardar();R.obra();toast('Nota guardada ✓')};
M.delNota=id=>{D.notas=D.notas.filter(x=>x.id!=id);guardar();R.obra()};

/* ===== PERFIL (aparte de Ajustes) ===== */
scr('perfil','<h1>Perfil</h1><div class="sub">Tu foto, tu logo y los datos de tu empresa. Salen en los PDF y al compartir.</div><div id="pfC"></div>');
$('pfC').appendChild($('pNom').closest('.card'));
R.perfil=()=>cargaAj();

/* ===== PLANOS ===== */
const cur=()=>D.planos.find(x=>x.id==PL.cur);
scr('planos','<h1>Planos</h1><div class="sub">Guarda los planos de cada obra, ámpliálos y anótalos.</div><div class="card"><h3>Añadir plano</h3><label>Obra</label><select id="plO"></select><label>Nombre</label><input id="plN" placeholder="Ej: Planta baja · iluminación"><label class="btn pri fl">＋ Elegir plano (foto, imagen o PDF)<input type="file" accept="image/*,application/pdf" style="display:none" onchange="M.addPlano(this)"></label></div><select id="plF" onchange="M.plF(this.value)"></select><div id="plL" style="margin-top:12px"></div>');
scr('plano','');
R.planos=()=>{
  const o=etiq();let s=$('plO');s.innerHTML='';o.forEach(x=>s.add(opt(x)));s.value=PL.ob&&o.includes(PL.ob)?PL.ob:(o.includes(D.pre.obra)?D.pre.obra:o[0]);
  s=$('plF');s.innerHTML='';s.add(new Option('Todas las obras',''));o.forEach(x=>s.add(opt(x)));s.value=PL.ob;
  const L=D.planos.filter(x=>!PL.ob||x.ob===PL.ob).sort((a,b)=>b.f.localeCompare(a.f));
  $('plL').innerHTML=L.map(x=>'<div class="card" style="display:flex;gap:12px;align-items:center" onclick="M.plano(\''+x.id+'\')"><div class="th" style="width:64px;height:64px;flex:none;display:flex;align-items:center;justify-content:center;font-size:28px">'+(x.t=='img'?'<img data-b="'+x.id+'">':'📄')+'</div><div style="flex:1;min-width:0"><b>'+hh(x.n)+'</b><div class="sub" style="margin:2px 0 0;font-size:12px">'+hh(x.ob)+' · '+fdl(x.f)+(x.an&&x.an.length?' · ✏️ '+x.an.length:'')+'</div></div></div>').join('')||'<div class="sub">Aún no hay planos.</div>';
  thumbs($('plL'))
};
M.plF=v=>{PL.ob=v;R.planos()};
M.addPlano=async inp=>{
  const f=inp.files[0];inp.value='';if(!f)return;const isImg=f.type.startsWith('image/');let b=f,w=0,h=0;
  try{if(isImg){const r=await comp(f,2400,.85);b=r.b;w=r.w;h=r.h}const id='p'+Date.now();await bPut(id,b);
  D.planos.push({id,ob:$('plO').value,n:$('plN').value.trim()||f.name.replace(/\.[^.]+$/,''),f:hoyStr(),t:isImg?'img':'pdf',w,h,an:[]});$('plN').value='';guardar();R.planos();toast('Plano guardado ✓')}
  catch(e){toast('No se pudo guardar el plano')}
};
M.plano=id=>{PL.cur=id;ir('plano')};
function drawAn(){
  const p=cur(),W=1000,H=PL.H;let n=0;const notes=[];
  $('psv').setAttribute('viewBox','0 0 1000 '+H);
  $('psv').innerHTML=p.an.map((a,i)=>{
    if(a.t=='pen')return'<polyline points="'+a.pts.map(q=>(q[0]*W).toFixed(1)+','+(q[1]*H).toFixed(1)).join(' ')+'" fill="none" stroke="'+a.c+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
    if(a.t=='pin'){n++;notes.push(n+' – '+a.txt);return'<g onclick="event.stopPropagation();M.pinInfo('+i+')"><circle cx="'+a.x*W+'" cy="'+a.y*H+'" r="16" fill="'+a.c+'" stroke="#fff" stroke-width="2"/><text x="'+a.x*W+'" y="'+(a.y*H+5.5)+'" font-size="16" font-weight="700" fill="#fff" text-anchor="middle">'+n+'</text></g>'}
    return'<text x="'+a.x*W+'" y="'+a.y*H+'" font-size="26" font-weight="600" fill="'+a.c+'" stroke="#000" stroke-width=".8" paint-order="stroke" onclick="event.stopPropagation();M.pinInfo('+i+')">'+hh(a.txt)+'</text>'
  }).join('');
  $('plNotas').innerHTML=notes.map(x=>'<div>📍 '+hh(x)+'</div>').join('')
}
R.plano=async()=>{
  const p=cur(),h=$('s-plano');if(!p){ir('planos');return}
  if(p.t=='pdf'){h.innerHTML='<button class="lk" onclick="ir(\'planos\')">‹ Planos</button><h1 style="font-size:20px">'+hh(p.n)+'</h1><div class="sub">'+hh(p.ob)+' · '+fdl(p.f)+'</div><div class="card"><div class="sub">Los PDF se abren en el visor del iPhone. Las anotaciones solo están disponibles en planos en foto o imagen.</div><button class="btn pri" onclick="M.abrePdf()">Abrir PDF</button><button class="btn ghost" onclick="M.sharePl()">Compartir</button><button class="btn ghost" onclick="M.borraPlano()">Borrar plano</button></div>';return}
  const b=await bGet(p.id);if(!b){toast('No se encuentra el plano');return}
  PL.H=1000*p.h/p.w;PL.mode='ver';PL.zoom=100;
  h.innerHTML='<button class="lk" onclick="ir(\'planos\')">‹ Planos</button><h1 style="font-size:20px">'+hh(p.n)+'</h1><div class="sub">'+hh(p.ob)+' · '+fdl(p.f)+'</div>'+
  '<div class="chips sm" id="plM"><button data-v="ver" onclick="M.mode(\'ver\')">👆 Ver</button><button data-v="pin" onclick="M.mode(\'pin\')">📍 Marcar</button><button data-v="pen" onclick="M.mode(\'pen\')">✏️ Dibujar</button><button data-v="txt" onclick="M.mode(\'txt\')">🔤 Texto</button></div>'+
  '<div class="chips sm"><button onclick="M.zoom(-50)">➖ Zoom</button><button onclick="M.zoom(50)">➕ Zoom</button><button onclick="M.undo()">↩️ Deshacer</button><button onclick="M.color()">🎨 Color</button></div>'+
  '<div class="pvw"><div class="pw" id="pw" style="width:100%"><img id="pim" src="'+URL.createObjectURL(b)+'"><svg id="psv" viewBox="0 0 1000 '+PL.H+'"></svg></div></div><div class="sub" id="plNotas" style="margin-top:10px"></div>'+
  '<button class="btn pri" onclick="M.expPlano()">Compartir plano con anotaciones</button><button class="btn ghost" onclick="M.borraPlano()">Borrar plano</button>';
  const sv=$('psv'),pt=e=>{const r=sv.getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]};
  sv.onpointerdown=e=>{if(PL.mode!='pen')return;e.preventDefault();sv.setPointerCapture(e.pointerId);PL.d={t:'pen',c:PL.color,pts:[pt(e)]};p.an.push(PL.d)};
  sv.onpointermove=e=>{if(PL.d){PL.d.pts.push(pt(e));drawAn()}};
  sv.onpointerup=sv.onpointercancel=()=>{if(PL.d){PL.d=null;guardar();drawAn()}};
  sv.onclick=e=>{if(PL.mode!='pin'&&PL.mode!='txt')return;const q=pt(e),t=prompt(PL.mode=='pin'?'Nota del punto':'Texto a escribir en el plano','');if(t&&t.trim()){p.an.push({t:PL.mode,c:PL.color,x:q[0],y:q[1],txt:t.trim()});guardar();drawAn()}};
  M.mode('ver');drawAn()
};
M.mode=v=>{PL.mode=v;document.querySelectorAll('#plM button').forEach(b=>b.classList.toggle('on',b.dataset.v===v));$('psv').style.touchAction=v=='pen'?'none':'auto'};
M.zoom=d=>{PL.zoom=Math.max(100,Math.min(500,PL.zoom+d));$('pw').style.width=PL.zoom+'%'};
M.undo=()=>{cur().an.pop();guardar();drawAn()};
M.color=()=>{const c=['#ff3b5c','#2d8cff','#22c55e','#facc15','#111111'];PL.color=c[(c.indexOf(PL.color)+1)%c.length];toast('Color cambiado')};
M.pinInfo=i=>{const p=cur(),a=p.an[i];if(confirm(a.txt+'\n\n¿Borrar esta anotación?')){p.an.splice(i,1);guardar();drawAn()}};
M.borraPlano=()=>{if(!confirm('¿Borrar este plano?'))return;const p=cur();bDel(p.id);D.planos=D.planos.filter(x=>x.id!=p.id);guardar();ir('planos')};
M.abrePdf=async()=>{const b=await bGet(cur().id);if(b)window.open(URL.createObjectURL(b),'_blank')};
M.sharePl=async()=>{const p=cur(),b=await bGet(p.id);if(b)share([b],p.n+'.pdf',['application/pdf'])};
M.expPlano=async()=>{
  const p=cur(),b=await bGet(p.id),im=await new Promise(ok=>{const i=new Image();i.onload=()=>ok(i);i.src=URL.createObjectURL(b)}),c=document.createElement('canvas');
  c.width=im.width;c.height=im.height;const g=c.getContext('2d'),W=c.width,H=c.height,k=W/1000;g.drawImage(im,0,0);let n=0;
  p.an.forEach(a=>{
    if(a.t=='pen'){g.strokeStyle=a.c;g.lineWidth=4*k;g.lineCap='round';g.lineJoin='round';g.beginPath();a.pts.forEach((q,i)=>i?g.lineTo(q[0]*W,q[1]*H):g.moveTo(q[0]*W,q[1]*H));g.stroke()}
    else if(a.t=='pin'){n++;g.fillStyle=a.c;g.beginPath();g.arc(a.x*W,a.y*H,16*k,0,7);g.fill();g.fillStyle='#fff';g.font='700 '+16*k+'px sans-serif';g.textAlign='center';g.fillText(n,a.x*W,a.y*H+5.5*k)}
    else{g.fillStyle=a.c;g.font='600 '+26*k+'px sans-serif';g.textAlign='left';g.strokeStyle='#000';g.lineWidth=.8*k;g.strokeText(a.txt,a.x*W,a.y*H);g.fillText(a.txt,a.x*W,a.y*H)}
  });
  c.toBlob(bl=>share([bl],(p.n||'plano')+'.jpg',['image/jpeg']),'image/jpeg',.9)
};

/* ===== CÁLCULOS ELÉCTRICOS ===== */
const SEC=[1.5,2.5,4,6,10,16,25,35,50,70,95,120],IN=[6,10,16,20,25,32,40,50,63,80,100,125,160,200,250],GAM={cu:{pvc:48,xlpe:44},al:{pvc:30,xlpe:28}};
const TB={pvc:{2:{A1:[14.5,19.5,26,34,46,61,80,99,119,151,182,210],B1:[17.5,24,32,41,57,76,101,125,151,192,232,269],C:[19.5,27,36,46,63,85,112,138,168,213,258,299]},3:{A1:[13.5,18,24,31,42,56,73,89,108,136,164,188],B1:[15.5,21,28,36,50,68,89,110,134,171,207,239],C:[17.5,24,32,41,57,76,96,119,144,184,223,259]}},xlpe:{2:{A1:[19,26,35,45,61,81,106,131,158,200,241,278],B1:[23,31,42,54,75,100,133,164,198,253,306,354],C:[24,33,45,58,80,107,138,171,209,269,328,382]},3:{A1:[17,23,31,40,54,73,95,117,141,179,216,249],B1:[20,28,37,48,66,88,117,144,175,222,269,312],C:[22,30,40,52,71,96,119,147,179,229,278,322]}}};
scr('calc',`<h1>Cálculos eléctricos</h1>
<div class="sub">Valores orientativos. Comprueba siempre el REBT y el catálogo del fabricante.</div>
<div class="chips sm" id="cV"><button data-v="pot" onclick="M.cv('pot')">⚡ Potencia</button><button data-v="sec" onclick="M.cv('sec')">📏 Sección y protecciones</button><button data-v="ohm" onclick="M.cv('ohm')">Ω Ohm</button></div>
<div id="c-pot" class="card" style="margin-top:14px"><h3>Potencia, tensión e intensidad</h3>
<label>Sistema</label><select id="cpS" onchange="M.sysV('cp')"><option value="m">Monofásico</option><option value="t">Trifásico</option><option value="c">Corriente continua</option></select>
<label>Tensión (V)</label><input id="cpV" type="number" value="230">
<label>Potencia (kW)</label><input id="cpP" type="number" step="any">
<label>Intensidad (A)</label><input id="cpI" type="number" step="any">
<label>cos φ</label><input id="cpC" type="number" step="any" value="1">
<label>Rendimiento (%)</label><input id="cpE" type="number" value="100">
<button class="btn pri" onclick="M.calcI()">Calcular intensidad</button><button class="btn ghost" onclick="M.calcP()">Calcular potencia</button><div id="cpR"></div></div>
<div id="c-sec" class="card" style="margin-top:14px"><h3>Sección, caída de tensión y protecciones</h3>
<label>Sistema</label><select id="csS" onchange="M.sysV('cs')"><option value="m">Monofásico</option><option value="t">Trifásico</option></select>
<label>Tensión (V)</label><input id="csV" type="number" value="230">
<label>Potencia (kW) o intensidad (A)</label><div style="display:flex;gap:8px"><input id="csP" type="number" step="any" placeholder="kW"><input id="csI" type="number" step="any" placeholder="A"></div>
<label>cos φ</label><input id="csC" type="number" step="any" value="1">
<label>Longitud de la línea (m)</label><input id="csL" type="number" step="any">
<label>Material y aislamiento</label><div style="display:flex;gap:8px"><select id="csM"><option value="cu">Cobre</option><option value="al">Aluminio (≥16 mm²)</option></select><select id="csA"><option value="pvc">PVC 70 °C</option><option value="xlpe">XLPE 90 °C</option></select></div>
<label>Método de instalación</label><select id="csT"><option value="B1">B1 · tubo en pared o superficie</option><option value="C">C · cable en pared o bandeja</option><option value="A1">A1 · tubo empotrado en pared aislante</option></select>
<label>Caída de tensión máxima</label><select id="csD"><option value="1.5">1,5 % (derivación individual)</option><option value="3" selected>3 % (alumbrado)</option><option value="5">5 % (otros usos)</option></select>
<label>Tipo de carga (curva)</label><select id="csQ"><option value="C">General · curva C</option><option value="D">Motores · curva D</option><option value="B">Cables largos · curva B</option></select>
<label>Factor de corrección (agrupación, temperatura)</label><input id="csF" type="number" step="any" value="1">
<label>Corriente de cortocircuito prevista (kA, opcional)</label><input id="csK" type="number" step="any">
<button class="btn pri" onclick="M.calcS()">Calcular</button><div id="csR"></div></div>
<div id="c-ohm" class="card" style="margin-top:14px"><h3>Ley de Ohm (rellena dos datos)</h3>
<label>Tensión V (V)</label><input id="coV" type="number" step="any"><label>Intensidad I (A)</label><input id="coI" type="number" step="any"><label>Resistencia R (Ω)</label><input id="coR" type="number" step="any">
<button class="btn pri" onclick="M.ohm()">Calcular</button><div id="coRes"></div></div>`);
R.calc=()=>M.cv(CV);
M.cv=v=>{CV=v;['pot','sec','ohm'].forEach(k=>$('c-'+k).style.display=k==v?'block':'none');document.querySelectorAll('#cV button').forEach(b=>b.classList.toggle('on',b.dataset.v===v))};
M.sysV=p=>{$(p+'V').value=$(p+'S').value=='t'?400:230};
M.calcI=()=>{const s=$('cpS').value,V=+$('cpV').value,P=+$('cpP').value,c=s=='c'?1:(+$('cpC').value||1),e=(+$('cpE').value||100)/100,k=s=='t'?Math.sqrt(3):1;if(!(V>0&&P>0))return toast('Pon tensión y potencia');const I=P*1000/(k*V*c*e);$('cpI').value=I.toFixed(2);res('cpR','<b>Intensidad:</b> '+c2(I)+' A<br><b>Potencia aparente:</b> '+c2(P/(c*e))+' kVA')};
M.calcP=()=>{const s=$('cpS').value,V=+$('cpV').value,I=+$('cpI').value,c=s=='c'?1:(+$('cpC').value||1),e=(+$('cpE').value||100)/100,k=s=='t'?Math.sqrt(3):1;if(!(V>0&&I>0))return toast('Pon tensión e intensidad');const P=k*V*I*c*e/1000;$('cpP').value=P.toFixed(3);res('cpR','<b>Potencia:</b> '+c2(P)+' kW<br><b>Potencia aparente:</b> '+c2(k*V*I/1000)+' kVA')};
M.ohm=()=>{let V=+$('coV').value,I=+$('coI').value,Rr=+$('coR').value;if(V&&I)Rr=V/I;else if(V&&Rr)I=V/Rr;else if(I&&Rr)V=I*Rr;else return toast('Pon dos valores');$('coV').value=+V.toFixed(3);$('coI').value=+I.toFixed(3);$('coR').value=+Rr.toFixed(3);res('coRes','<b>V:</b> '+c2(V)+' V · <b>I:</b> '+c2(I)+' A · <b>R:</b> '+c2(Rr)+' Ω<br><b>Potencia:</b> '+c2(V*I)+' W')};
M.calcS=()=>{
  const s=$('csS').value,V=+$('csV').value,mat=$('csM').value,ai=$('csA').value,me=$('csT').value,L=+$('csL').value,du=+$('csD').value,fc=+$('csF').value||1,cos=+$('csC').value||1,t3=s=='t',P=+$('csP').value;
  let I=+$('csI').value;if(!I&&P)I=P*1000/((t3?Math.sqrt(3):1)*V*cos);
  if(!(I>0&&L>0&&V>0))return toast('Pon potencia o intensidad, tensión y longitud');
  const k=t3?Math.sqrt(3):2,tab=TB[ai][t3?3:2][me],f=mat=='al'?.78:1,g=GAM[mat][ai],Sd=k*L*I*cos/(g*du/100*V),oks=x=>mat!='al'||x>=16;
  const i1=SEC.findIndex((x,i)=>oks(x)&&tab[i]*f*fc>=I),i2=SEC.findIndex(x=>oks(x)&&x>=Sd);
  if(i1<0||i2<0)return res('csR','Sección superior a 120 mm²: consulta las tablas del fabricante.');
  const i=Math.max(i1,i2),S=SEC[i],Iz=tab[i]*f*fc,dU=k*L*I*cos/(g*S),In=IN.find(x=>x>=I&&x<=Iz),icc=+$('csK').value,pdc=[4.5,6,10,15,25].find(x=>x>=icc)||25,rcd=[25,40,63,80,100].find(x=>In&&x>=In);
  res('csR','<b>Intensidad de cálculo:</b> '+c2(I)+' A<br><b>Sección por calentamiento:</b> '+SEC[i1]+' mm²<br><b>Sección por caída de tensión:</b> '+SEC[i2]+' mm² (mínima teórica '+c2(Sd)+')<br><b>✅ Sección elegida: '+S+' mm² '+(mat=='al'?'Al':'Cu')+'</b> · Iz = '+c2(Iz)+' A<br><b>Caída de tensión real:</b> '+c2(dU)+' V ('+c2(dU/V*100)+' %, máx. '+du+' %)<br>'+(In?'<b>🛡️ Magnetotérmico:</b> '+In+' A curva '+$('csQ').value+' (Ib ≤ In ≤ Iz)<br><b>Diferencial:</b> ≥ '+rcd+' A, 30 mA (tomas y uso doméstico)<br><b>Poder de corte:</b> '+(icc?'≥ '+pdc+' kA (Icc '+icc+' kA)':'6 kA habitual; indica tu Icc para ajustarlo'):'<b>⚠️ No hay calibre normalizado entre Ib e Iz.</b> Sube la sección o reparte la carga.')+'<br><small>Orientativo (IEC 60364-5-52 / ITC-BT-19). Verifica con el REBT y el fabricante.</small>')
};

/* ===== CUADROS ELÉCTRICOS ===== */
const PIAS=[6,10,16,20,25,32,40,50,63],SECS=[1.5,2.5,4,6,10,16,25,35],POL=['1P+N','2P','3P','3P+N'];
const cc=()=>D.cuadros.find(x=>x.id==CU);
scr('cuadro','');
function layC(c){
  const P=[],cw=48,busY=74,t=(x,y,s,txt,o)=>P.push(Object.assign({k:'t',x,y,s,t:txt},o||{})),l=(a,b,c2_,d)=>P.push({k:'l',a,b,c:c2_,d}),r=(x,y,w,h)=>P.push({k:'r',x,y,w,h});
  let x=24;const cols=c.gr.map(g=>{const n=Math.max(1,g.ci.length),x0=x;x+=n*cw+26;return{g,n,x0,cx:x0+n*cw/2}});
  const W=Math.max(240,x),mid=cols.length?(cols[0].cx+cols[cols.length-1].cx)/2:W/2;
  r(mid-32,8,64,30);t(mid,21,9,'IGA '+c.iga+'A',{m:1});t(mid,32,7,'PdC '+c.pdc+'kA',{m:1});l(mid,38,mid,busY);
  if(cols.length)l(cols[0].cx,busY,cols[cols.length-1].cx,busY);
  cols.forEach(({g,n,x0,cx})=>{
    l(cx,busY,cx,96);r(cx-32,96,64,32);t(cx,108,9,'ID '+g.cal+'A',{m:1});t(cx,121,7,g.sen+'mA · '+g.tp,{m:1});l(cx,128,cx,150);
    if(g.ci.length)l(x0+cw/2,150,x0+(n-.5)*cw,150);
    g.ci.forEach((q,i)=>{const xi=x0+i*cw+cw/2;l(xi,150,xi,174);r(xi-13,174,26,24);t(xi,190,8,String(q.cal),{m:1});l(xi,198,xi,214);t(xi+3,218,7.5,(q.n+' · '+q.pl+' · '+q.sec+'mm²').slice(0,30),{r:1})})
  });
  return{W,H:360,P}
}
function svgC(L){return'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+L.W+' '+L.H+'" width="'+L.W+'" height="'+L.H+'" font-family="Helvetica,Arial,sans-serif"><rect width="100%" height="100%" fill="#fff"/>'+L.P.map(p=>p.k=='l'?'<line x1="'+p.a+'" y1="'+p.b+'" x2="'+p.c+'" y2="'+p.d+'" stroke="#222" stroke-width="1.4"/>':p.k=='r'?'<rect x="'+p.x+'" y="'+p.y+'" width="'+p.w+'" height="'+p.h+'" fill="#fff" stroke="#222" stroke-width="1.4" rx="3"/>':'<text x="'+p.x+'" y="'+p.y+'" font-size="'+p.s+'" fill="#111"'+(p.m?' text-anchor="middle"':'')+(p.r?' transform="rotate(90 '+p.x+' '+p.y+')"':'')+'>'+hh(p.t)+'</text>').join('')+'</svg>'}
function pdfPr(b,L,ox,oy,sc){L.P.forEach(p=>{
  if(p.k=='l')b.c+='0.15 0.15 0.15 RG 0.8 w '+(ox+p.a*sc)+' '+(oy-p.b*sc)+' m '+(ox+p.c*sc)+' '+(oy-p.d*sc)+' l S\n';
  else if(p.k=='r')b.c+='0.15 0.15 0.15 RG 0.8 w '+(ox+p.x*sc)+' '+(oy-(p.y+p.h)*sc)+' '+p.w*sc+' '+p.h*sc+' re S\n';
  else{const s=p.s*sc,w=p.m?p.t.length*s*.26:0,x=ox+p.x*sc-w,y=oy-p.y*sc;b.c+='BT /F1 '+s+' Tf 0.1 0.1 0.2 rg '+(p.r?'0 -1 1 0 '+(ox+p.x*sc)+' '+y:'1 0 0 1 '+x+' '+y)+' Tm ('+esc(p.t)+') Tj ET\n'}})}
R.cuadro=()=>{
  const c=cc();
  if(!c){
    scr('cuadro','<h1>Cuadros eléctricos</h1><div class="sub">Diseña el esquema unifilar de distribución de cada cuadro.</div><div class="card"><h3>Nuevo cuadro</h3><input id="cuN" placeholder="Nombre (ej: Cuadro general vivienda)"><label>Obra</label><select id="cuO"></select><div style="display:flex;gap:8px;margin-top:8px"><input id="cuI" type="number" placeholder="IGA (A)" value="40"><input id="cuP" type="number" placeholder="PdC (kA)" value="6"></div><button class="btn pri" onclick="M.newCu()">Crear cuadro</button></div><div id="cuL"></div>');
    const s=$('cuO');s.add(new Option('— Sin obra —',''));etiq().forEach(x=>s.add(opt(x)));
    $('cuL').innerHTML=D.cuadros.map(x=>'<div class="card" onclick="M.abreCu('+x.id+')"><b>🔌 '+hh(x.n)+'</b><div class="sub" style="margin:4px 0 0;font-size:12px">'+hh(x.ob||'Sin obra')+' · IGA '+x.iga+' A · '+x.gr.length+' diferenciales · '+x.gr.reduce((a,g)=>a+g.ci.length,0)+' circuitos</div></div>').join('');
    return
  }
  const L=layC(c);
  scr('cuadro','<button class="lk" onclick="M.cuBack()">‹ Cuadros</button><h1 style="font-size:20px">'+hh(c.n)+'</h1><div class="sub">'+hh(c.ob||'Sin obra')+' · IGA '+c.iga+' A · PdC '+c.pdc+' kA</div>'+
  '<div class="card" style="padding:10px"><div class="pvw" style="background:#fff;max-height:none"><div id="cuSv" style="width:'+L.W+'px"></div></div></div>'+
  '<div class="card"><h3>Añadir grupo diferencial</h3><div style="display:flex;gap:8px"><input id="gC" type="number" placeholder="Calibre (A)" value="40"><input id="gS" type="number" placeholder="mA" value="30"></div><select id="gT" style="margin-top:8px"><option value="A">Tipo A</option><option value="AC">Tipo AC</option><option value="Si">Superinmunizado (Si)</option></select><button class="btn pri" onclick="M.addGr()">Añadir diferencial</button></div>'+
  '<div class="card"><h3>Añadir circuito</h3><label>Grupo</label><select id="ciG">'+c.gr.map((g,i)=>'<option value="'+i+'">ID '+g.cal+' A · '+g.sen+' mA</option>').join('')+'</select><label>Nombre</label><input id="ciN" placeholder="Ej: Alumbrado salón"><div style="display:flex;gap:8px;margin-top:8px"><select id="ciA">'+PIAS.map(x=>'<option'+(x==16?' selected':'')+' value="'+x+'">PIA '+x+' A</option>').join('')+'</select><select id="ciS">'+SECS.map(x=>'<option'+(x==2.5?' selected':'')+' value="'+x+'">'+x+' mm²</option>').join('')+'</select></div><select id="ciP" style="margin-top:8px">'+POL.map(x=>'<option>'+x+'</option>').join('')+'</select><button class="btn pri" onclick="M.addCi()">Añadir circuito</button></div>'+
  c.gr.map((g,gi)=>'<div class="card" style="margin-bottom:10px"><div class="row" style="border:0;padding:0"><b style="flex:1">ID '+g.cal+' A · '+g.sen+' mA · tipo '+g.tp+'</b><button class="del" onclick="M.delGr('+gi+')">✕</button></div>'+g.ci.map((q,qi)=>'<div class="list-item"><span>PIA '+q.cal+' A · '+q.pl+' · '+q.sec+' mm²<br><small style="color:var(--sub)">'+hh(q.n)+'</small></span><button class="del" onclick="M.delCi('+gi+','+qi+')">✕</button></div>').join('')+'</div>').join('')+
  '<button class="btn ghost" onclick="M.cuImg()">Compartir esquema (imagen)</button><button class="btn pri" onclick="M.cuPdf()">PDF del cuadro</button><button class="btn ghost" onclick="M.delCu()">Borrar cuadro</button>');
  $('cuSv').innerHTML=svgC(L)
};
M.newCu=()=>{const n=$('cuN').value.trim();if(!n)return toast('Pon un nombre');const c={id:Date.now(),n,ob:$('cuO').value,iga:+$('cuI').value||40,pdc:+$('cuP').value||6,gr:[]};D.cuadros.push(c);CU=c.id;guardar();R.cuadro()};
M.abreCu=id=>{CU=id;R.cuadro()};
M.cuBack=()=>{CU=null;R.cuadro()};
M.addGr=()=>{cc().gr.push({id:Date.now(),cal:+$('gC').value||40,sen:+$('gS').value||30,tp:$('gT').value,ci:[]});guardar();R.cuadro()};
M.addCi=()=>{const c=cc(),g=c.gr[+$('ciG').value];if(!g)return toast('Primero añade un diferencial');g.ci.push({id:Date.now(),n:$('ciN').value.trim()||'Circuito',cal:+$('ciA').value,sec:+$('ciS').value,pl:$('ciP').value});guardar();R.cuadro()};
M.delGr=i=>{if(!confirm('¿Borrar este diferencial y sus circuitos?'))return;cc().gr.splice(i,1);guardar();R.cuadro()};
M.delCi=(g,i)=>{cc().gr[g].ci.splice(i,1);guardar();R.cuadro()};
M.delCu=()=>{if(!confirm('¿Borrar este cuadro?'))return;D.cuadros=D.cuadros.filter(x=>x.id!=CU);CU=null;guardar();R.cuadro()};
M.cuImg=()=>{const c=cc(),L=layC(c),im=new Image();im.onload=()=>{const k=2,cv=document.createElement('canvas');cv.width=L.W*k;cv.height=L.H*k;cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);cv.toBlob(b=>share([b],c.n+'.png',['image/png']),'image/png')};im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svgC(L))};
M.cuPdf=()=>{
  const c=cc(),L=layC(c),b=PB(),imgs=[],lg=logoPdf();if(lg)imgs.push(lg);
  cab(b,'Cuadro eléctrico',c.n+(c.ob?' · '+c.ob:''));
  const sc=Math.min(1,535/L.W);b.T(30,760,11,'Esquema unifilar',1);pdfPr(b,L,30,750,sc);
  let y=750-L.H*sc-20;b.T(30,y,11,'Circuitos',1);y-=14;b.R(30,y-3,535,14,'0.06 0.07 0.15');
  ['Grupo','Circuito','PIA','Polos','Sección'].forEach((t,i)=>b.T([34,130,340,400,470][i],y,8,t,1,'1 1 1'));y-=16;
  c.gr.forEach(g=>g.ci.forEach(q=>{if(y<50){b.N();y=800}b.T(34,y,8,'ID '+g.cal+'A/'+g.sen+'mA '+g.tp);b.T(130,y,8,q.n.slice(0,40));b.T(340,y,8,q.cal+' A');b.T(400,y,8,q.pl);b.T(470,y,8,q.sec+' mm²');y-=13}));
  share([mkPdf2(b.F(),imgs)],c.n+'.pdf',['application/pdf'])
};

/* ===== PDF con varias imágenes ===== */
function mkPdf2(pg,imgs){
  const nI=imgs.length,o=['<</Type/Catalog/Pages 2 0 R>>','<</Type/Pages/Kids['+pg.map((_,i)=>(5+nI+2*i)+' 0 R').join(' ')+']/Count '+pg.length+'>>','<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>','<</Type/Font/Subtype/Type1/BaseFont/Helvetica-Bold/Encoding/WinAnsiEncoding>>'],xo=imgs.map((_,i)=>'/Im'+(i+1)+' '+(5+i)+' 0 R').join('');
  imgs.forEach(m=>o.push('<</Type/XObject/Subtype/Image/Width '+m.w+'/Height '+m.h+'/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length '+m.bin.length+'>>stream\n'+m.bin+'\nendstream'));
  pg.forEach((c,i)=>{const pn=5+nI+2*i;o.push('<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Contents '+(pn+1)+' 0 R/Resources<</Font<</F1 3 0 R/F2 4 0 R>>'+(nI?'/XObject<<'+xo+'>>':'')+'>>>>');o.push('<</Length '+c.length+'>>stream\n'+c+'\nendstream')});
  let s='%PDF-1.4\n';const p=[];
  o.forEach((x,i)=>{p.push(s.length);s+=(i+1)+' 0 obj\n'+x+'\nendobj\n'});
  const xr=s.length;
  s+='xref\n0 '+(o.length+1)+'\n0000000000 65535 f \n'+p.map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<</Size '+(o.length+1)+'/Root 1 0 R>>\nstartxref\n'+xr+'\n%%EOF';
  const u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);
  return new Blob([u],{type:'application/pdf'})
}
async function imgBin(id){const b=await bGet(id);if(!b)return'';const u=new Uint8Array(await b.arrayBuffer());let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return s}

/* ===== LECTOR DE ETIQUETAS (cámara) ===== */
let TJ=null;
const loadT=()=>TJ||(TJ=new Promise((ok,ko)=>{if(window.Tesseract)return ok(window.Tesseract);const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';s.onload=()=>ok(window.Tesseract);s.onerror=()=>{TJ=null;ko(new Error('sin internet'))};document.head.appendChild(s)}));
const ocr=async b=>{const T=await loadT(),r=await T.recognize(b,'eng');return r.data.text||''};
const barcode=async b=>{try{if(!('BarcodeDetector' in window))return'';const r=await new BarcodeDetector().detect(await createImageBitmap(b));return r[0]?r[0].rawValue:''}catch(e){return''}};
function parseEt(t,bc){
  const L=t.split(/\n+/).map(s=>s.replace(/[|_]/g,' ').trim()).filter(s=>s.length>2);
  const find=re=>{for(const l of L){const m=l.match(re);if(m)return m[1].replace(/[^\w\-\/.]/g,'')}return''};
  const s=find(/\b(?:S\/N|SN|Serial(?:\s*(?:No|Nr|N°|Number))?|N[ºo°]?\s*(?:de\s*)?serie|Ser\.?\s*No)\s*[:.#]?\s*([A-Z0-9][A-Z0-9\-\/.]{3,})/i);
  let r=find(/\b(?:Ref(?:erencia)?|Art(?:ículo|\.)?|Cat(?:\.|alog)?\s*No|Modelo|Model|Type|Tipo|P\/N|PN|C[óo]d(?:igo)?|Item)\s*[:.#]?\s*([A-Z0-9][A-Z0-9\-\/.]{2,})/i);
  if(!r){const c=L.flatMap(l=>l.match(/[A-Z0-9][A-Z0-9\-\/.]{5,}/gi)||[]).filter(x=>/[A-Z]/i.test(x)&&/\d/.test(x)&&x!==s);r=c.sort((a,b)=>b.length-a.length)[0]||''}
  if(!r&&bc)r=bc;
  return{n:L.find(l=>/[A-Za-zÁÉÍÓÚáéíóú]{3,}/.test(l)&&!/^(S\/N|SN|Serial)/i.test(l))||'',ref:r,s,d:(L.slice(0,8).join(' · ')+(bc?' · Cód. barras '+bc:'')).slice(0,300),raw:t.trim()}
}
M.scan=async(k,inp)=>{
  const f=inp.files[0];inp.value='';if(!f)return;const st=$(k+'_scan');
  st.textContent='⏳ Leyendo la etiqueta… (la primera vez descarga el lector y hace falta internet)';
  try{
    const r=await comp(f,1600,.85);PEND[k].push(await putArch(r.b,'etiqueta.jpg',r.w,r.h));pAdj(k);
    const [tx_,bc]=await Promise.all([ocr(r.b),barcode(r.b)]),d=parseEt(tx_,bc);
    [['n',d.n],['ref',d.ref],['s',d.s],['d',d.d]].forEach(([id,v])=>{const e=$(k+'_'+id);if(e&&v&&!e.value.trim()){e.value=v;e.classList.add('det')}});
    st.innerHTML='✅ Leído. <b>Revisa lo que se ha rellenado (en verde) y corrígelo o complétalo antes de guardar.</b>'+(d.raw?'<details><summary style="margin-top:6px">Ver texto detectado</summary><pre class="code">'+hh(d.raw)+'</pre></details>':'<br>No se ha detectado texto: rellénalo a mano.')
  }catch(e){st.textContent='No se pudo leer ('+e.message+'). Rellénalo a mano: la foto ya está adjunta.'}
};

/* ===== LISTAS CON FORMULARIO, BUSCADOR Y ADJUNTOS (material, herramientas, averías, catálogo, PLC, biblioteca) ===== */
const adjH=x=>(x.adj||[]).map(a=>{ARCH[a.id]=a;return a.t.startsWith('image/')?'<img class="ath" data-b="'+a.id+'" onclick="M.ver(\''+a.id+'\')">':'<span class="chip2" onclick="M.ver(\''+a.id+'\')">📎 '+hh(a.n)+'</span>'}).join('');
function pAdj(k){const e=$(k+'_adj');if(!e)return;e.innerHTML=PEND[k].map((a,i)=>{ARCH[a.id]=a;return'<span class="chip2">'+(a.t.startsWith('image/')?'🖼️':'📎')+' '+hh(a.n.slice(0,24))+' <b onclick="M.quitaAdj(\''+k+'\','+i+')" style="margin-left:6px">✕</b></span>'}).join('')}
function crud(k,c){
  CF[k]=c;PEND[k]=[];c.ed=null;c.fv='';c.fov='';
  scr(k,'<h1>'+c.t+'</h1><div class="sub">'+c.s+'</div>'+(c.pre||'')+'<input id="'+k+'_q" placeholder="🔍 Buscar..." oninput="M.pC(\''+k+'\')">'+(c.fo?'<select id="'+k+'_fo" style="margin-top:10px" onchange="M.fob(\''+k+'\',this.value)"></select>':'')+(c.fl?'<div class="chips sm" id="'+k+'_f"></div>':'')+'<button class="btn pri" onclick="M.nuevo(\''+k+'\')">＋ '+c.add+'</button>'+(c.exp?'<div class="chips sm" style="margin-top:10px"><button onclick="M.exp(\''+k+'\',\'pdf\')">📄 PDF de la lista</button><button onclick="M.exp(\''+k+'\',\'txt\')">💬 Compartir lista</button></div>':'')+'<div class="card" id="'+k+'_form" style="display:none;margin-top:12px"></div><div id="'+k+'_l" style="margin-top:12px"></div>');
  R[k]=()=>pC(k)
}
function pC(k){
  const c=CF[k],q=sn($(k+'_q').value.toLowerCase());
  if(c.fo){const s=$(k+'_fo');s.innerHTML='';s.add(new Option('Todas las obras',''));etiq().forEach(x=>s.add(opt(x)));s.value=c.fov||''}
  if(c.fl)$(k+'_f').innerHTML=c.fl.o.map(o=>'<button class="'+(c.fv===o[0]?'on':'')+'" onclick="M.fil(\''+k+'\',\''+o[0]+'\')">'+o[1]+'</button>').join('');
  const m=x=>(!c.fo||!c.fov||x[c.fo]===c.fov)&&(!c.fl||!c.fv||x[c.fl.f]===c.fv)&&(!q||sn(c.f.map(f=>x[f.id]).concat(x.adj?x.adj.map(a=>a.n):[]).join(' ').toLowerCase()).includes(q));
  const L=D[k].filter(m).sort((a,b)=>b.id-a.id),S=(c.seed||[]).filter(m);
  $(k+'_l').innerHTML=L.map(x=>'<div class="card" style="margin-bottom:10px">'+c.card(x)+'<div>'+adjH(x)+'</div><div class="chips sm" style="margin-top:10px"><button onclick="M.edit(\''+k+'\','+x.id+')">✏️ Editar</button>'+(c.ex||[]).map(e=>'<button onclick="M.'+e[1]+'(\''+k+'\','+x.id+')">'+e[0]+'</button>').join('')+'<button onclick="M.del(\''+k+'\','+x.id+')">🗑️ Borrar</button></div></div>').join('')+S.map(x=>'<div class="card" style="margin-bottom:10px">'+c.card(x)+'<div class="chips sm" style="margin-top:10px"><button onclick="M.copia(\''+k+'\',\''+x.id+'\')">📋 Copiar</button><button onclick="M.guardaSeed(\''+k+'\',\''+x.id+'\')">💾 Guardar copia mía</button></div></div>').join('')||'<div class="sub">Nada todavía. Pulsa «＋» para añadir.</div>';
  thumbs($(k+'_l'))
}
function form(k,x){
  const c=CF[k],f=$(k+'_form');
  f.innerHTML='<h3>'+(c.ed?'Editar':'Nuevo')+'</h3>'+(c.scan?'<label class="btn ghost fl" style="margin-top:0">📷 Escanear etiqueta con la cámara<input type="file" accept="image/*" capture="environment" style="display:none" onchange="M.scan(\''+k+'\',this)"></label><div id="'+k+'_scan" class="sub" style="margin:8px 0 0"></div>':'')+
  c.f.map(q=>{
    const id=k+'_'+q.id,v=x[q.id]!=null?x[q.id]:(q.d=='hoy'?hoyStr():q.d!=null?q.d:'');let h='<label>'+q.l+'</label>';
    if(q.t=='area'||q.t=='mono')h+='<textarea id="'+id+'" class="'+(q.t=='mono'?'mono':'')+'">'+hh(v)+'</textarea>';
    else if(q.t=='sel'){const o=q.o=='obra'?['',...etiq()]:q.o;h+='<select id="'+id+'">'+o.map(z=>{const a=Array.isArray(z)?z:[z,z||'— Sin asignar —'];return'<option value="'+hh(a[0])+'"'+(a[0]==v?' selected':'')+'>'+hh(a[1])+'</option>'}).join('')+'</select>'}
    else h+='<input id="'+id+'" type="'+(q.t=='num'?'number':q.t=='date'?'date':'text')+'"'+(q.t=='num'?' step="any"':'')+' value="'+hh(v)+'">';
    return h}).join('')+
  (c.adj?'<label>'+c.adj+'</label><label class="btn ghost fl" style="margin-top:4px">📎 Adjuntar<input type="file" accept="image/*,application/pdf" multiple style="display:none" onchange="M.adjunta(\''+k+'\',this)"></label><div id="'+k+'_adj"></div>':'')+
  '<button class="btn pri" onclick="M.guarda(\''+k+'\')">Guardar</button><button class="btn ghost" onclick="M.cierraF(\''+k+'\')">Cancelar</button>';
  f.style.display='block';pAdj(k);f.scrollIntoView({behavior:'smooth',block:'start'})
}
M.pC=pC;
M.fil=(k,v)=>{CF[k].fv=v;pC(k)};
M.fob=(k,v)=>{CF[k].fov=v;pC(k)};
M.nuevo=k=>{CF[k].ed=null;PEND[k]=[];form(k,{})};
M.edit=(k,id)=>{const x=D[k].find(y=>y.id==id);CF[k].ed=id;PEND[k]=(x.adj||[]).slice();form(k,x)};
M.cierraF=k=>{$(k+'_form').style.display='none'};
M.quitaAdj=(k,i)=>{PEND[k].splice(i,1);pAdj(k)};
M.adjunta=async(k,inp)=>{const fs=[...inp.files];inp.value='';for(const f of fs){try{PEND[k].push(await addArch(f))}catch(e){toast('No se pudo guardar '+f.name)}}pAdj(k)};
M.guarda=k=>{
  const c=CF[k],x=c.ed?D[k].find(y=>y.id==c.ed):{id:Date.now()};
  for(const q of c.f){const v=$(k+'_'+q.id).value.trim();if(q.r&&!v)return toast('Falta: '+q.l);x[q.id]=q.t=='num'?(v===''?'':+v):v}
  x.adj=PEND[k].slice();if(!c.ed)D[k].push(x);
  c.ed=null;guardar();M.cierraF(k);pC(k);toast('Guardado ✓')
};
M.del=(k,id)=>{if(!confirm('¿Borrar?'))return;const x=D[k].find(y=>y.id==id);(x.adj||[]).forEach(a=>bDel(a.id));D[k]=D[k].filter(y=>y.id!=id);guardar();pC(k)};
M.copia=(k,id)=>{const x=D[k].find(y=>y.id==id)||CF[k].seed.find(y=>y.id==id),t=x.t+'\n\n'+x.c;(navigator.clipboard?navigator.clipboard.writeText(t).then(()=>toast('Copiado ✓')):Promise.reject()).catch(()=>share([t],'programa.txt',['text/plain']))};
M.guardaSeed=(k,id)=>{const x=CF[k].seed.find(y=>y.id==id);D[k].push({id:Date.now(),t:x.t,p:x.p,c:x.c,ob:'',adj:[]});guardar();pC(k);toast('Guardado en tus programas ✓')};
M.pdfAv=(k,id)=>share([infAver('','',id)],'averia-'+hoyStr()+'.pdf',['application/pdf']);
M.exp=(k,t)=>{
  const c=CF[k],L=D[k].filter(x=>!c.fov||x[c.fo]===c.fov).sort((a,b)=>(a[c.fo]||'').localeCompare(b[c.fo]||'')||a.n.localeCompare(b.n));
  if(!L.length)return toast('No hay nada que exportar');
  const tit=c.t+' · '+(c.fov||'todas las obras'),line=x=>x.n+(x.q>1?' ×'+fn(x.q):'')+(x.ref?' · Ref: '+x.ref:'')+(x.s?' · Serie: '+x.s:'')+(x.c?' · Color: '+x.c:'')+(x.d?' · '+x.d:'');
  if(t=='txt'){let g=null,s=cabTxt()+tit+' ('+L.length+')\n';L.forEach(x=>{if(!c.fov&&(x[c.fo]||'')!==g){g=x[c.fo]||'';s+='\n'+(g||'Sin obra')+'\n'}s+='• '+line(x)+'\n'});if(navigator.share)navigator.share({text:s}).catch(()=>{});else window.open('https://wa.me/?text='+encodeURIComponent(s));return}
  const b=PB();cab(b,c.t,c.fov||'Todas las obras');let y=762,g=null;const nl=h=>{if(y<h+44){b.N();y=800}};
  L.forEach(x=>{if(!c.fov&&(x[c.fo]||'')!==g){g=x[c.fo]||'';y-=6;nl(30);b.T(30,y,11,g||'Sin obra',1);y-=14;b.L(30,y+10,565,y+10)}wr(line(x),110).forEach((q,i)=>{nl(14);b.T(i?44:30,y,9,(i?'':'• ')+q);y-=12});y-=3});
  share([mkPdf(b.F(),logoPdf())],c.t.toLowerCase()+'-'+hoyStr()+'.pdf',['application/pdf'])
};
const invCard=x=>'<b>'+hh(x.n)+(x.q>1?' ×'+fn(x.q):'')+'</b>'+(x.d?'<div class="sub" style="margin:4px 0 0">'+hh(x.d)+'</div>':'')+'<div style="font-size:13px;color:var(--sub);margin-top:6px;line-height:1.6">'+(x.ref?'🏷️ Ref: '+hh(x.ref)+'<br>':'')+(x.s?'🔢 Serie: '+hh(x.s)+'<br>':'')+(x.c?'🎨 Color: '+hh(x.c)+'<br>':'')+(x.o?TI[tipoDe(x.o)]+' '+hh(x.o):'')+'</div>';
const invF=[{id:'n',l:'Nombre',r:1},{id:'ref',l:'Referencia'},{id:'s',l:'Nº de serie'},{id:'c',l:'Color'},{id:'q',l:'Cantidad',t:'num',d:1},{id:'d',l:'Descripción (marca, modelo, medidas...)',t:'area'},{id:'o',l:'Obra, aviso o trabajo',t:'sel',o:'obra'}];
crud('mat',{t:'Material',s:'El material que tienes en cada obra. Escanea la etiqueta con la cámara.',add:'Añadir material',f:invF,adj:'Fotos',scan:1,fo:'o',exp:1,card:invCard});
crud('her',{t:'Herramientas',s:'Las herramientas y máquinas de cada obra, con su número de serie.',add:'Añadir herramienta',f:invF,adj:'Fotos',scan:1,fo:'o',exp:1,card:invCard});
crud('aver',{t:'Averías y mantenimiento',s:'Registra problemas, diagnóstico y solución.',add:'Nueva avería',
  f:[{id:'f',l:'Fecha',t:'date',d:'hoy'},{id:'ob',l:'Obra, cliente o instalación',t:'sel',o:'obra'},{id:'eq',l:'Equipo o instalación',r:1},{id:'sint',l:'Problema o síntoma',t:'area',r:1},{id:'diag',l:'Diagnóstico',t:'area'},{id:'sol',l:'Solución',t:'area'},{id:'est',l:'Estado',t:'sel',o:[['abierta','Abierta'],['resuelta','Resuelta']],d:'abierta'}],
  adj:'Fotos o documentos',fo:'ob',fl:{f:'est',o:[['','Todas'],['abierta','Abiertas'],['resuelta','Resueltas']]},
  card:x=>'<div style="font-size:12px;color:var(--sub)">'+fdl(x.f)+(x.ob?' · '+hh(x.ob):'')+'</div><b>'+hh(x.eq)+'</b> <span style="color:'+(x.est=='resuelta'?'#2ecc8f':'var(--warn)')+';font-size:13px">'+(x.est=='resuelta'?'Resuelta ✓':'Abierta')+'</span><div class="sub" style="margin:6px 0 0"><b>Problema:</b> '+hh(x.sint)+(x.diag?'<br><b>Diagnóstico:</b> '+hh(x.diag):'')+(x.sol?'<br><b>Solución:</b> '+hh(x.sol):'')+'</div>',
  ex:[['📄 PDF','pdfAv']]});
crud('cat',{t:'Catálogo de materiales',s:'Referencias, precios y fichas técnicas. Escanea la etiqueta para rellenarlo.',add:'Nuevo material',
  f:[{id:'n',l:'Nombre',r:1},{id:'ref',l:'Referencia'},{id:'marca',l:'Marca o proveedor'},{id:'pr',l:'Precio (€)',t:'num'},{id:'d',l:'Descripción',t:'area'}],adj:'Ficha técnica (PDF o foto)',scan:1,
  card:x=>'<b>'+hh(x.n)+'</b>'+(x.pr!==''&&x.pr!=null?'<span style="float:right;color:#2ecc8f;font-weight:700">'+fmtE(+x.pr)+'</span>':'')+'<div class="sub" style="margin:4px 0 0">'+(x.ref?'Ref: '+hh(x.ref)+' · ':'')+hh(x.marca||'')+(x.d?'<br>'+hh(x.d):'')+'</div>'});
const PLC_SEED=[
{id:'s1',t:'Marcha / Paro con autoenclavamiento',p:'S7-1200',sys:1,c:`// Paro (contacto NC) y Marcha (NA) con autorretención
"Motor" := ("Marcha" OR "Motor") AND "Paro" AND NOT "Térmico";`},
{id:'s2',t:'Temporizador a la conexión (TON)',p:'S7-1500',sys:1,c:`// Crea el DB de instancia "TON_DB" de tipo TON_TIME
"TON_DB"(IN := "Marcha", PT := T#5s);
"Salida_retardada" := "TON_DB".Q;`},
{id:'s3',t:'Contador ascendente (CTU)',p:'S7-1200',sys:1,c:`"CTU_DB"(CU := "Pulsador", R := "Reset", PV := 10);
"Lleno" := "CTU_DB".Q;`},
{id:'s4',t:'Arranque estrella-triángulo',p:'S7-1200',sys:1,c:`// KM1 principal, KM2 estrella, KM3 triángulo
"TON_DB"(IN := "Marcha_activa", PT := T#6s);
"KM1" := "Marcha_activa";
"KM2" := "Marcha_activa" AND NOT "TON_DB".Q AND NOT "KM3";
"KM3" := "TON_DB".Q AND "Marcha_activa" AND NOT "KM2";
// Conviene una pausa de 50-100 ms entre estrella y triángulo.`},
{id:'s5',t:'LOGO! 8: Marcha / Paro',p:'LOGO! 8',sys:1,c:`I1 (marcha, NA) -> entrada S del bloque "Relé de autoretención (RS)"
I2 (paro, NC) -> bloque NOT -> entrada R del RS
Salida del RS -> Q1 (contactor del motor)
Consejo: el paro NC se cablea siempre; así un cable cortado también para.`},
{id:'s6',t:'LOGO! 8: Retardo a la conexión',p:'LOGO! 8',sys:1,c:`I1 -> bloque "Retardo a la conexión" (T = 05:00 s) -> Q1
La salida se activa 5 s después de pulsar I1; el tiempo se ajusta en el bloque.`},
{id:'s7',t:'TIA Portal: pasos de un proyecto nuevo',p:'TIA Portal',sys:1,c:`1. Crear proyecto > Agregar dispositivo > CPU exacta (referencia y firmware).
2. Propiedades de la CPU > PROFINET: IP del PLC y máscara.
3. Tabla de variables: entradas (%I), salidas (%Q) y marcas (%M) con nombres.
4. Programar en OB1 (KOP o SCL) y compilar hardware y software.
5. IP del PC en la misma red > Cargar en dispositivo > Pasar a RUN.`}];
crud('plc',{t:'PLC y automatismos',s:'LOGO! 8, TIA Portal, S7-1200 y S7-1500: tus programas y plantillas.',add:'Nuevo programa o nota',
  f:[{id:'t',l:'Título',r:1},{id:'p',l:'Plataforma',t:'sel',o:['LOGO! 8','S7-1200','S7-1500','TIA Portal','Otro'],d:'S7-1200'},{id:'ob',l:'Obra o cliente',t:'sel',o:'obra'},{id:'c',l:'Código, bloques o notas',t:'mono'}],
  adj:'Archivos (capturas, proyecto...)',fo:'ob',fl:{f:'p',o:[['','Todos'],['LOGO! 8','LOGO!'],['S7-1200','S7-1200'],['S7-1500','S7-1500'],['TIA Portal','TIA']]},seed:PLC_SEED,
  card:x=>'<b>'+hh(x.t)+'</b> <span class="chip2" style="margin:0 0 0 6px;padding:3px 8px">'+hh(x.p)+'</span>'+(x.sys?'<span style="font-size:12px;color:var(--sub)"> · plantilla</span>':'')+(x.ob?'<div style="font-size:12px;color:var(--sub)">'+hh(x.ob)+'</div>':'')+'<pre class="code">'+hh(x.c)+'</pre>',
  ex:[['📋 Copiar','copia']]});
const DOC_PRE='<details class="card"><summary>📋 Circuitos de vivienda (ITC-BT-25)</summary><table><tr><th>Circ.</th><th>Uso</th><th>Sección</th><th>PIA</th></tr><tr><td>C1</td><td>Iluminación</td><td>1,5 mm²</td><td>10 A</td></tr><tr><td>C2</td><td>Tomas generales y frigorífico</td><td>2,5 mm²</td><td>16 A</td></tr><tr><td>C3</td><td>Cocina y horno</td><td>6 mm²</td><td>25 A</td></tr><tr><td>C4</td><td>Lavadora, lavavajillas, termo</td><td>4 mm²</td><td>20 A</td></tr><tr><td>C5</td><td>Baño y cuarto de cocina</td><td>2,5 mm²</td><td>16 A</td></tr></table><p>Electrificación elevada: C6 alumbrado adicional (1,5 mm², 10 A), C7 tomas adicionales (2,5 mm², 16 A), C8 calefacción (6 mm², 25 A), C9 aire acondicionado (6 mm², 25 A), C10 secadora (2,5 mm², 16 A), C11 automatización (1,5 mm², 10 A).</p></details>'+
'<details class="card"><summary>🎨 Colores de los conductores</summary><p>Fases: marrón, negro y gris. Neutro: azul claro. Protección (tierra): verde-amarillo.</p></details>'+
'<details class="card"><summary>📉 Caídas de tensión máximas</summary><p>Instalaciones interiores alimentadas desde la red pública: 3 % en alumbrado y 5 % en el resto de usos. Derivación individual: 1,5 % con contadores individuales y 1 % con contadores centralizados.</p></details>'+
'<details class="card"><summary>💧 Grados de protección IP</summary><table><tr><td>IP20</td><td>Sin protección contra el agua</td></tr><tr><td>IP44</td><td>Salpicaduras</td></tr><tr><td>IP54</td><td>Polvo limitado y salpicaduras</td></tr><tr><td>IP65</td><td>Estanco al polvo y a chorros de agua</td></tr><tr><td>IP67</td><td>Inmersión temporal</td></tr></table></details>'+
'<details class="card"><summary>🔗 Normativa oficial</summary><p><a class="lk" target="_blank" href="https://www.boe.es/buscar/act.php?id=BOE-A-2002-18099">REBT · Real Decreto 842/2002</a><br><a class="lk" target="_blank" href="https://www.boe.es/buscar/act.php?id=BOE-A-2014-6084">RAT · Real Decreto 337/2014</a><br>Resumen orientativo: consulta siempre el texto oficial.</p></details>';
crud('docs',{t:'Biblioteca técnica',s:'REBT, normativa, manuales y tu documentación.',add:'Añadir documento',pre:DOC_PRE,
  f:[{id:'t',l:'Título',r:1},{id:'cat',l:'Categoría',t:'sel',o:['REBT','Normativa','Manual','Ficha técnica','Esquema','Otro'],d:'Manual'},{id:'d',l:'Notas',t:'area'}],adj:'Archivo (PDF o foto)',
  fl:{f:'cat',o:[['','Todos'],['REBT','REBT'],['Normativa','Normativa'],['Manual','Manuales'],['Ficha técnica','Fichas']]},
  card:x=>'<b>'+hh(x.t)+'</b> <span class="chip2" style="margin:0 0 0 6px;padding:3px 8px">'+hh(x.cat)+'</span>'+(x.d?'<div class="sub" style="margin:4px 0 0">'+hh(x.d)+'</div>':'')});

/* ===== INFORMES ===== */
function infAver(l,e,id){
  const b=PB(),imgs=[],lg=logoPdf();if(lg)imgs.push(lg);
  cab(b,'Informe de averías',id?'Avería':(l||'Todas las obras')+(e?' · '+(e=='abierta'?'abiertas':'resueltas'):''));
  let y=762;const nl=h=>{if(y<h+44){b.N();y=800}},pa=(x,s,t,n,bd)=>wr(t,n).forEach(q=>{nl(s+4);b.T(x,y,s,q,bd);y-=s+4});
  const A=D.aver.filter(x=>id?x.id==id:(!l||x.ob===l)&&(!e||x.est===e)).sort((a,c)=>c.f.localeCompare(a.f));
  A.forEach(x=>{pa(30,10,fdl(x.f)+' · '+x.eq+(x.ob?' · '+x.ob:'')+' · '+(x.est=='resuelta'?'RESUELTA':'ABIERTA'),95,1);pa(40,9,'Problema: '+x.sint,105);if(x.diag)pa(40,9,'Diagnóstico: '+x.diag,105);if(x.sol)pa(40,9,'Solución: '+x.sol,105);y-=8});
  if(!A.length)pa(30,10,'No hay averías con estos filtros.',95);
  return mkPdf2(b.F(),imgs)
}
async function infObra(l){
  const b=PB(),imgs=[],lg=logoPdf();if(lg)imgs.push(lg);
  const o=D.obras.find(x=>lab(x)===l),L=D.par.filter(x=>x.ob===l).sort((a,c)=>(est(a)=='ok')-(est(c)=='ok')||a.id-c.id),F=D.fotos.filter(x=>x.ob===l).sort((a,c)=>c.f.localeCompare(a.f)).slice(0,12),N=D.notas.filter(x=>x.ob===l).sort((a,c)=>a.f.localeCompare(c.f)),wk=trabMes(hoyStr().slice(0,7)).filter(x=>x.ob===l);
  cab(b,'Informe de obra',l);let y=762;
  const nl=h=>{if(y<h+44){b.N();y=800}},ln=(x,s,t,bd,col)=>{nl(s+4);b.T(x,y,s,t,bd,col);y-=s+4},pa=(x,s,t,n,col)=>wr(t,n).forEach(q=>ln(x,s,q,0,col)),sec=t=>{y-=6;nl(30);ln(30,11,t,1);b.L(30,y+8,565,y+8)};
  ln(30,10,'Tipo: '+TN[tipoDe(l)]+(o&&o.c?'   ·   Cliente: '+o.c:''));if(o&&o.u)pa(30,10,'Dirección: '+o.u,95);
  const pc=L.length?L.reduce((a,x)=>a+prog(x),0)/L.length:0;y-=4;ln(30,12,'Avance de la obra: '+Math.round(pc*100)+'%  ('+L.filter(x=>est(x)=='ok').length+' de '+L.length+' partidas completas)',1);
  b.R(30,y+2,535,7,'0.9 0.9 0.95');b.R(30,y+2,535*pc,7,'0.42 0.55 1');y-=12;
  pa(30,9,'Trabajadores este mes: '+(wk.length?wk.map(x=>x.n).join(', '):'ninguno asignado'),105);
  sec('PARTIDAS');
  L.forEach(x=>{const e=est(x);wr(x.t,90).forEach(q=>ln(30,10,q,1));ln(30,8.5,(e=='ok'?'Completa':e=='cur'?'En curso '+Math.round(prog(x)*100)+'%':'Pendiente')+(x.tipo=='q'?' · hecho '+fn(x.q)+' de '+fn(x.tot)+' '+x.u:''),0,'0.4 0.4 0.6');if(e!='ok')pa(30,8.5,'Falta: '+faltaTxt(x),110,'0.7 0.2 0.2');(x.reg||[]).slice().sort((a,c)=>a.f.localeCompare(c.f)).forEach(r=>pa(42,8,fdl(r.f)+'  '+r.t,105));y-=5});
  if(!L.length)ln(30,10,'Sin partidas.');
  [['MATERIAL EN LA OBRA',D.mat],['HERRAMIENTAS EN LA OBRA',D.her]].forEach(([t,a])=>{const q=a.filter(x=>x.o===l);if(!q.length)return;sec(t);q.forEach(x=>pa(30,9,x.n+(x.q>1?' x'+fn(x.q):'')+(x.ref?' · Ref: '+x.ref:'')+(x.s?' · Serie: '+x.s:'')+(x.c?' · Color: '+x.c:'')+(x.d?' · '+x.d:''),115))});
  if(N.length){sec('NOTAS');N.forEach(x=>pa(30,9,fdl(x.f)+'  '+x.t.replace(/\n/g,' '),110))}
  if(F.length){sec('FOTOGRAFÍAS');y-=4;let col=0;
    for(const x of F){const bin=await imgBin(x.id);if(!bin)continue;imgs.push({w:x.w||1000,h:x.h||750,bin});const idx=imgs.length;if(col==0)nl(200);
      const k=Math.min(255/(x.w||1000),165/(x.h||750)),dw=(x.w||1000)*k,dh=(x.h||750)*k;b.c+='q '+dw+' 0 0 '+dh+' '+(30+col*270)+' '+(y-dh)+' cm /Im'+idx+' Do Q\n';b.T(30+col*270,y-dh-10,7.5,(fdl(x.f)+(x.n?' · '+x.n:'')).slice(0,50),0,'0.4 0.4 0.6');
      if(col==1){y-=200;col=0}else col=1}
    if(col==1)y-=200}
  return mkPdf2(b.F(),imgs)
}
R.inf=()=>{
  scr('inf',`<h1>Informes en PDF</h1><div class="sub">Documentación técnica con tu logo y tus datos.</div>
<div class="card"><h3>🏗️ Informe de obra completo</h3><div class="sub" style="margin:0">Partidas con avances y fechas, material, herramientas, personal, notas y fotos.</div><select id="iO"></select><button class="btn pri" onclick="M.infObra()">Generar PDF de la obra</button></div>
<div class="card"><h3>🔧 Informe de averías</h3><select id="iA"></select><select id="iE" style="margin-top:8px"><option value="">Todas</option><option value="abierta">Solo abiertas</option><option value="resuelta">Solo resueltas</option></select><button class="btn pri" onclick="M.infAv()">Generar PDF de averías</button></div>
<div class="card"><h3>🔌 Informe de cuadro eléctrico</h3><select id="iC"></select><button class="btn pri" onclick="M.infCu()">Generar PDF del cuadro</button></div>`);
  const a=$('iO'),b=$('iA'),c=$('iC');etiq().forEach(x=>a.add(opt(x)));b.add(new Option('Todas las obras',''));etiq().forEach(x=>b.add(opt(x)));
  D.cuadros.forEach(x=>c.add(new Option(x.n,x.id)));if(!D.cuadros.length)c.add(new Option('(aún no hay cuadros)',''))
};
scr('inf','');
M.infObra=async()=>{toast('Generando…');share([await infObra($('iO').value)],'informe-obra-'+hoyStr()+'.pdf',['application/pdf'])};
M.infAv=()=>share([infAver($('iA').value,$('iE').value)],'informe-averias-'+hoyStr()+'.pdf',['application/pdf']);
M.infCu=()=>{const v=$('iC').value;if(!v)return toast('Primero crea un cuadro');CU=+v;M.cuPdf()};

/* ===== INTELIGENCIA ARTIFICIAL ===== */
const KEYK='fichajeIAkey',MODK='fichajeIAmodel';
const SYS='Eres un asistente técnico para un electricista instalador en España. Responde siempre en español, de forma clara y breve, con pasos y cálculos cuando haga falta. Basa tus respuestas en el REBT (Real Decreto 842/2002) y sus ITC, y en buenas prácticas. Recuerda que el resultado debe verificarse con la normativa vigente, el catálogo del fabricante y mediciones reales, y que no sustituyes a un técnico competente. Para PLC (LOGO! 8, S7-1200, S7-1500, TIA Portal) da código SCL o bloques concretos y explica cada parte.';
const IAQ=['Calcula la sección y las protecciones de una línea de ','Tengo esta avería: ','Hazme un programa en SCL para S7-1200 que ','Explícame qué dice el REBT sobre ','Revisa este esquema o esta foto y dime qué ves.'];
scr('ia',`<h1>✨ Inteligencia artificial</h1><div class="sub">Pregunta por cálculos, esquemas, fotos, averías o programación.</div>
<div class="soon" id="iaQ" style="margin:0 0 10px"></div><div class="iam" id="iaM"></div><div class="sub" id="iaFoto" style="margin:6px 0"></div>
<textarea id="iaT" placeholder="Escribe tu pregunta..." style="min-height:74px"></textarea>
<div style="display:flex;gap:8px"><label class="btn ghost fl" style="flex:1">📷 Foto<input type="file" accept="image/*" style="display:none" onchange="M.iaFoto(this)"></label><button class="btn pri" style="flex:2" onclick="M.iaEnv()">Enviar ➤</button></div>
<button class="lk" onclick="M.iaNueva()">🗑️ Nueva conversación</button>
<details class="card"><summary>🔑 Clave de API y modelo</summary><p>Para que conteste necesitas una clave de API de Anthropic (console.anthropic.com → API keys). Tiene coste por uso. Se guarda solo en este iPhone y no entra en la copia de seguridad.</p><label>Clave de API</label><input id="iaK" type="password" placeholder="sk-ant-..."><label>Modelo</label><input id="iaMo" placeholder="claude-sonnet-5-5"><button class="btn pri" onclick="M.iaKey()">Guardar</button><p>Sin clave, al enviar se copia tu pregunta para que la pegues en la app de Claude.</p></details>`);
function iaPaint(){const m=$('iaM');m.innerHTML=D.ia.h.map(x=>'<div class="bb '+x.r+'">'+hh(x.t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\n/g,'<br>')+'</div>').join('')||'<div class="sub">Haz tu primera pregunta o toca una de las ideas de arriba.</div>';m.scrollTop=m.scrollHeight}
R.ia=()=>{$('iaQ').innerHTML=IAQ.map((q,i)=>'<i onclick="M.iaP('+i+')" style="cursor:pointer">'+hh(q.length>40?q.slice(0,34)+'…':q)+'</i>').join('');$('iaK').value=localStorage.getItem(KEYK)||'';$('iaMo').value=localStorage.getItem(MODK)||'';iaPaint()};
M.iaP=i=>{$('iaT').value=IAQ[i];$('iaT').focus()};
M.iaKey=()=>{localStorage.setItem(KEYK,$('iaK').value.trim());localStorage.setItem(MODK,$('iaMo').value.trim());toast('Guardado ✓')};
M.iaNueva=()=>{D.ia.h=[];IA.img=null;$('iaFoto').textContent='';guardar();iaPaint()};
M.iaFoto=async inp=>{const f=inp.files[0];inp.value='';if(!f)return;try{const r=await comp(f,1280,.8),rd=new FileReader();rd.onload=()=>{IA.img=rd.result.split(',')[1];$('iaFoto').textContent='📷 Foto lista para enviar'};rd.readAsDataURL(r.b)}catch(e){toast('No se pudo leer la foto')}};
M.iaEnv=async()=>{
  const t=$('iaT').value.trim(),key=localStorage.getItem(KEYK);if(!t&&!IA.img)return;
  if(!key){if(navigator.clipboard&&t)navigator.clipboard.writeText(t).catch(()=>{});return toast('Sin clave de API: pregunta copiada. Pégala en la app de Claude o añade tu clave abajo.')}
  const msgs=D.ia.h.filter(x=>x.t&&x.t!='…'&&!x.t.startsWith('⚠️')).slice(-12).map(x=>({role:x.r=='u'?'user':'assistant',content:x.t}));
  while(msgs.length&&msgs[0].role!='user')msgs.shift();
  msgs.push({role:'user',content:IA.img?[{type:'image',source:{type:'base64',media_type:'image/jpeg',data:IA.img}},{type:'text',text:t||'Analiza esta foto.'}]:t});
  D.ia.h.push({r:'u',t:(IA.img?'📷 ':'')+t},{r:'a',t:'…'});$('iaT').value='';IA.img=null;$('iaFoto').textContent='';iaPaint();
  try{
    const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'content-type':'application/json','x-api-key':key,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},body:JSON.stringify({model:localStorage.getItem(MODK)||'claude-sonnet-5-5',max_tokens:1800,system:SYS,messages:msgs})});
    const j=await r.json();D.ia.h[D.ia.h.length-1].t=r.ok?(j.content||[]).map(c=>c.text||'').join('\n'):'⚠️ Error: '+((j.error&&j.error.message)||r.status)
  }catch(e){D.ia.h[D.ia.h.length-1].t='⚠️ Sin conexión o bloqueado: '+e.message}
  D.ia.h=D.ia.h.slice(-40);guardar();iaPaint()
};

/* ===== ARRANQUE ===== */
ir('hub');
setInterval(()=>heroTick(),1000);
})();
