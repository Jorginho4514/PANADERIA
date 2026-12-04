<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="color-scheme" content="only light">
<meta name="format-detection" content="telephone=no">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<title>Pedidos por encargo · Panadería</title>
<meta name="theme-color" content="#FAF8F5">
<link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🥖</text></svg>">
<link href="https://fonts.googleapis.com/css2?family=Fraunces:wght@600;800&display=swap" rel="stylesheet">
<style>
:root{--bg:#FAF8F5;--card:#fff;--ink:#3b2414;--mut:#7a6350;--line:#e8d5aa;--ok:#4f6a2a;--okt:#fff;--warn:#a23b2a}
*{box-sizing:border-box}
body{margin:0;-webkit-tap-highlight-color:transparent;padding-top:env(safe-area-inset-top);background:var(--bg);color:var(--ink);font:16px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif;padding-bottom:calc(40px + env(safe-area-inset-bottom))}
h1,h2,h3{font-family:Fraunces,Georgia,serif;margin:0}
.wrap{max-width:560px;margin:0 auto;padding:0 14px}
header{background:var(--ink);color:#fdf3dc;padding:18px 0 0}
header h1{font-size:26px;font-weight:800}
header p{margin:2px 0 12px;opacity:.75;font-size:14px}
.tabs{display:flex;gap:6px}
.tabs button{flex:1;padding:12px;border:0;border-radius:12px 12px 0 0;background:#5a3a24;color:#fdf3dc;font:600 15px system-ui;cursor:pointer}
.tabs button.on{background:var(--bg);color:var(--ink)}
section{display:none;padding-top:16px}section.on{display:block}
.card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px;margin-bottom:12px}
h2{font-size:21px;margin:18px 0 10px}
.info{border-left:5px solid var(--ok)}
.info b{display:block;font-family:Fraunces,Georgia,serif;font-size:17px}
.chips{display:flex;flex-wrap:wrap;gap:8px}
.chip{padding:9px 13px;border-radius:999px;border:1.5px solid var(--line);background:var(--card);font:600 14px system-ui;color:var(--ink);cursor:pointer;text-transform:capitalize}
.chip.on{background:var(--ink);color:#fdf3dc;border-color:var(--ink)}
.prod{display:flex;gap:12px;align-items:center}
.ic{font-size:40px;width:64px;height:64px;display:grid;place-items:center;background:#f6e4b8;border-radius:14px;flex:none}
.pi{flex:1;min-width:0}.pi b{font-size:16px}.pi small{display:block;color:var(--mut);line-height:1.3}
.pr{font-weight:700;margin-top:3px}
.qty{display:flex;align-items:center;gap:8px}
.qty button{width:38px;height:38px;border-radius:50%;border:1.5px solid var(--ink);background:#fff;font:700 20px system-ui;color:var(--ink);cursor:pointer}
.qty button.p{background:var(--ink);color:#fdf3dc}
.qty span{min-width:20px;text-align:center;font-weight:700}
label{display:block;font-weight:600;font-size:14px;margin:10px 0 4px}
input,select{width:100%;padding:12px;border:1.5px solid var(--line);border-radius:10px;background:#fff;font:16px system-ui;color:var(--ink)}
input[type=checkbox]{width:auto}
.seg{display:flex;gap:8px}.seg .chip{flex:1;text-align:center;border-radius:10px}
.row{display:flex;justify-content:space-between;gap:10px;padding:3px 0}
.tot{border-top:2px dashed var(--line);margin-top:8px;padding-top:8px;font:800 22px Fraunces,Georgia,serif}
.btn{width:100%;padding:15px;border:0;border-radius:12px;background:var(--ok);color:var(--okt);font:700 17px system-ui;cursor:pointer;margin-top:10px}
.btn:disabled{opacity:.45}.btn.sec{background:#fff;color:var(--ink);border:1.5px solid var(--ink)}
.err{color:var(--warn);font-weight:600;margin-top:8px}
.big{text-align:center;padding:30px 10px}.big .ic{margin:0 auto 10px;font-size:54px;width:90px;height:90px;border-radius:50%;background:#dfe9c8}
.pe{display:grid;grid-template-columns:50px 1fr 1fr 80px;gap:6px;margin-bottom:10px}
.pe input{padding:9px}.pe .f{grid-column:1/-1;display:flex;gap:10px;align-items:center;font-size:14px}
.pe .f button{margin-left:auto;background:none;border:0;color:var(--warn);font-weight:600}
.ord.done{opacity:.6}.ord .tag{font-size:13px;font-weight:700;color:var(--ok)}
.sum td{padding:5px 0}.sum td:last-child{text-align:right;font-weight:700}
.sum td:first-child{font:700 20px Fraunces,Georgia,serif;width:60px}
.ok{color:var(--ok);font-weight:700}
.del{display:block;margin:10px auto 0;background:none;border:0;color:var(--mut);font:13px system-ui;text-decoration:underline;cursor:pointer;padding:6px}
</style>
</head>
<body>
<header><div class="wrap">
  <h1>Panadería artesanal</h1><p>Pedidos por encargo, horneados para ti</p>
  <div class="tabs"><button class="on" data-t="c">Hacer pedido</button><button data-t="b">Panadero</button></div>
</div></header>

<main class="wrap">
<!-- CLIENTE -->
<section id="c" class="on">
  <div id="form">
    <div class="card info"><b id="hornea">Cargando…</b><span id="limite"></span></div>
    <h2>Elige el día de entrega</h2>
    <div class="chips" id="days"></div>
    <h2>Menú</h2>
    <div id="menu"></div>
    <h2>Tus datos</h2>
    <div class="card">
      <label for="nm">Nombre</label><input id="nm" autocomplete="name">
      <label for="ph">Teléfono / WhatsApp</label><input id="ph" type="tel" inputmode="tel" autocomplete="tel">
      <label>¿Cómo lo recibes?</label>
      <div class="seg"><button class="chip on" data-m="recoge">Recojo en punto</button><button class="chip" data-m="domicilio">Domicilio</button></div>
      <div id="adw" hidden><label for="ad">Dirección de entrega</label><input id="ad" autocomplete="street-address"></div>
    </div>
    <h2>Resumen</h2>
    <div class="card" id="sum"></div>
    <div class="err" id="err"></div>
    <button class="btn" id="go" disabled>Confirmar pedido</button>
  </div>
  <div id="done" hidden></div>
</section>

<!-- PANADERO -->
<section id="b">
  <div id="login" class="card">
    <h2 style="margin-top:0">Entrar</h2>
    <label for="pw">Contraseña</label><input id="pw" type="password">
    <div class="err" id="lerr"></div>
    <button class="btn" id="lgo">Entrar</button>
  </div>
  <div id="panel" hidden>
    <h2 style="margin-top:0">Pedidos del día</h2>
    <input type="date" id="bd">
    <div id="prod" class="card" style="margin-top:12px"></div>
    <div id="ords"></div>

    <h2>Días de horneado</h2>
    <div class="card">
      <div class="chips" id="bdays"></div>
      <label for="bh">Hora límite (del día anterior)</label><select id="bh"></select>
    </div>
    <h2>Productos y precios</h2>
    <div class="card" id="bp"></div>
    <button class="btn sec" id="addp">+ Agregar producto</button>
    <button class="btn" id="save">Guardar cambios</button>
    <div class="ok" id="saved"></div>
  </div>
</section>
</main>

<script>
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>'$'+Number(n||0).toLocaleString('es-CO');
const DN=['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
const hr=h=>`${h%12||12}:00 ${h<12?'a. m.':'p. m.'}`;
const now=()=>Date.now()-5*36e5; // hora de Colombia
const dl=(d,h)=>Date.parse(d+'T00:00:00Z')-864e5+h*36e5;
const lab=d=>new Date(d+'T12:00:00Z').toLocaleDateString('es-CO',{weekday:'long',day:'numeric',month:'short',timeZone:'UTC'});
async function api(b){
  const r=await fetch('/api/app',b?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)}:{});
  const j=await r.json().catch(()=>({}));
  if(!r.ok)throw new Error(j.error||'No se pudo conectar.');
  return j;
}
let cfg,qty={},date='',mode='recoge',pw=sessionStorage.pw||'',orders=[];

$$('.tabs button').forEach(b=>b.onclick=()=>{
  $$('.tabs button').forEach(x=>x.classList.toggle('on',x===b));
  $$('section').forEach(s=>s.classList.toggle('on',s.id===b.dataset.t));
  if(b.dataset.t==='b'&&pw)enter();
});

/* ---------- CLIENTE ---------- */
function validDates(){
  const out=[];
  for(let i=0;i<=21&&out.length<6;i++){
    const d=new Date(now()+i*864e5),ds=d.toISOString().slice(0,10);
    if(cfg.days.includes(d.getUTCDay())&&now()<dl(ds,cfg.hour))out.push(ds);
  }
  return out;
}
function drawClient(){
  const ds=validDates();
  $('#hornea').textContent='Horneamos: '+(cfg.days.length?[...cfg.days].sort().map(d=>DN[d]).join(', '):'sin días habilitados');
  $('#limite').textContent=`Encargos hasta las ${hr(cfg.hour)} del día anterior.`;
  if(!ds.includes(date))date=ds[0]||'';
  $('#days').innerHTML=ds.length?ds.map(d=>`<button class="chip ${d===date?'on':''}" data-d="${d}">${esc(lab(d))}</button>`).join(''):'<div class="card">Por ahora no hay días abiertos para encargos.</div>';
  $$('#days .chip').forEach(c=>c.onclick=()=>{date=c.dataset.d;drawClient()});
  const ps=cfg.products.filter(p=>p.active);
  $('#menu').innerHTML=ps.map(p=>`<div class="card prod"><div class="ic">${esc(p.icon)}</div>
    <div class="pi"><b>${esc(p.name)}</b><small>${esc(p.desc)}</small><div class="pr">${money(p.price)}</div></div>
    <div class="qty"><button data-id="${p.id}" data-s="-1" aria-label="Quitar uno">−</button><span>${qty[p.id]||0}</span><button class="p" data-id="${p.id}" data-s="1" aria-label="Agregar uno">+</button></div></div>`).join('');
  $$('#menu .qty button').forEach(b=>b.onclick=()=>{
    const id=b.dataset.id;qty[id]=Math.max(0,Math.min(99,(qty[id]||0)+ +b.dataset.s));drawClient();
  });
  const lines=ps.filter(p=>qty[p.id]);
  const total=lines.reduce((s,p)=>s+qty[p.id]*p.price,0);
  $('#sum').innerHTML=lines.length?lines.map(p=>`<div class="row"><span>${qty[p.id]} × ${esc(p.name)}</span><span>${money(qty[p.id]*p.price)}</span></div>`).join('')+`<div class="row tot"><span>Total a pagar</span><span>${money(total)}</span></div>`:'<span style="color:var(--mut)">Agrega productos con el botón +</span>';
  $('#go').disabled=!lines.length||!date;
}
$$('.seg .chip').forEach(c=>c.onclick=()=>{mode=c.dataset.m;$$('.seg .chip').forEach(x=>x.classList.toggle('on',x===c));$('#adw').hidden=mode!=='domicilio'});
$('#go').onclick=async()=>{
  $('#err').textContent='';$('#go').disabled=true;$('#go').textContent='Enviando…';
  try{
    const r=await api({a:'order',name:$('#nm').value,phone:$('#ph').value,mode,addr:$('#ad').value,date,items:Object.entries(qty).map(([id,q])=>({id,q}))});
    const o=r.order;
    $('#form').hidden=true;$('#done').hidden=false;
    $('#done').innerHTML=`<div class="big"><div class="ic">✓</div><h2>¡Pedido recibido, ${esc(o.name)}!</h2><p>Lo horneamos para el <b>${esc(lab(o.date))}</b>.</p></div>
    <div class="card">${o.items.map(i=>`<div class="row"><span>${i.q} × ${esc(i.n)}</span><span>${money(i.q*i.p)}</span></div>`).join('')}
    <div class="row tot"><span>Total a pagar</span><span>${money(o.total)}</span></div>
    <p style="margin:10px 0 0;color:var(--mut)">${o.mode==='domicilio'?'Domicilio en: '+esc(o.addr):'Recoges en el punto de entrega.'}<br>Te contactaremos al ${esc(o.phone)} si hace falta algo.</p></div>
    <button class="btn sec" id="again">Hacer otro pedido</button>`;
    $('#again').onclick=()=>{qty={};$('#form').hidden=false;$('#done').hidden=true;drawClient()};
  }catch(e){$('#err').textContent=e.message}
  $('#go').textContent='Confirmar pedido';drawClient();
};

/* ---------- PANADERO ---------- */
async function enter(){
  try{
    const r=await api({a:'list',pw});
    orders=r.orders;sessionStorage.pw=pw;
    $('#login').hidden=true;$('#panel').hidden=false;
    if(!$('#bd').value)$('#bd').value=defDate();
    drawBaker();
  }catch(e){pw='';sessionStorage.removeItem('pw');$('#login').hidden=false;$('#panel').hidden=true;if($('#pw').value)$('#lerr').textContent=e.message}
}
$('#lgo').onclick=()=>{pw=$('#pw').value;enter()};
$('#pw').onkeydown=e=>{if(e.key==='Enter')$('#lgo').click()};
$('#bd').onchange=drawOrders;

function defDate(){
  const t=new Date(now()).toISOString().slice(0,10);
  const up=orders.map(o=>o.date).filter(d=>d>=t).sort()[0];
  if(up)return up;
  for(let i=0;i<14;i++){const d=new Date(now()+i*864e5);if(cfg.days.includes(d.getUTCDay()))return d.toISOString().slice(0,10)}
  return t;
}
function drawOrders(){
  const d=$('#bd').value,os=orders.filter(o=>o.date===d).sort((a,b)=>a.t-b.t);
  const tot={};os.forEach(o=>o.items.forEach(i=>tot[i.n]=(tot[i.n]||0)+i.q));
  const sold=os.reduce((s,o)=>s+o.total,0),paid=os.filter(o=>o.done).reduce((s,o)=>s+o.total,0);
  $('#prod').innerHTML=os.length?`<h3 style="margin-bottom:8px">A hornear</h3><table class="sum">${Object.entries(tot).map(([n,q])=>`<tr><td>${q}×</td><td>${esc(n)}</td></tr>`).join('')}</table>
  <div class="row tot"><span>Total vendido</span><span>${money(sold)}</span></div><div class="row"><span>Ya cobrado</span><span class="ok">${money(paid)}</span></div>`:'<span style="color:var(--mut)">No hay pedidos para este día.</span>';
  $('#ords').innerHTML=os.map(o=>`<div class="card ord ${o.done?'done':''}"><div class="row"><b>${esc(o.name)}</b><span class="tag">${o.done?'Entregado/Pagado':''}</span></div>
    <a href="https://wa.me/57${esc(o.phone.replace(/\D/g,'').replace(/^57/,''))}">${esc(o.phone)}</a>
    <div>${o.items.map(i=>`${i.q} × ${esc(i.n)}`).join('<br>')}</div>
    <div style="color:var(--mut)">${o.mode==='domicilio'?'Domicilio: '+esc(o.addr):'Recoge en punto'}</div>
    <div class="row"><b>${money(o.total)}</b></div>
    <button class="btn ${o.done?'sec':''}" data-id="${o.id}">${o.done?'Desmarcar':'Marcar Entregado/Pagado'}</button>
    <button class="del" data-del="${o.id}" data-n="${esc(o.name)}">Eliminar pedido</button></div>`).join('');
  $$('#ords .btn').forEach(b=>b.onclick=async()=>{
    try{await api({a:'done',pw,id:b.dataset.id});orders=(await api({a:'list',pw})).orders;drawOrders()}catch(e){alert(e.message)}
  });
  $$('#ords .del').forEach(b=>b.onclick=async()=>{
    if(!confirm('¿Eliminar el pedido de '+b.dataset.n+'? Esta acción no se puede deshacer.'))return;
    try{await api({a:'del',pw,id:b.dataset.del});orders=(await api({a:'list',pw})).orders;drawOrders()}catch(e){alert(e.message)}
  });
}
let ed;
function drawBaker(){
  ed=JSON.parse(JSON.stringify(cfg));drawOrders();drawEd();
  $('#bh').innerHTML=[...Array(24).keys()].map(h=>`<option value="${h}">${hr(h)}</option>`).join('');
  $('#bh').value=ed.hour;$('#bh').onchange=()=>ed.hour=+$('#bh').value;
}
function drawEd(){
  $('#bdays').innerHTML=DN.map((n,i)=>`<button class="chip ${ed.days.includes(i)?'on':''}" data-i="${i}">${n}</button>`).join('');
  $$('#bdays .chip').forEach(c=>c.onclick=()=>{const i=+c.dataset.i;ed.days=ed.days.includes(i)?ed.days.filter(x=>x!==i):[...ed.days,i];drawEd()});
  $('#bp').innerHTML=ed.products.map((p,i)=>`<div class="pe">
    <input value="${esc(p.icon)}" data-k="icon" data-i="${i}" aria-label="Icono"><input value="${esc(p.name)}" data-k="name" data-i="${i}" aria-label="Nombre">
    <input value="${esc(p.desc)}" data-k="desc" data-i="${i}" aria-label="Descripción"><input type="number" inputmode="numeric" value="${p.price}" data-k="price" data-i="${i}" aria-label="Precio">
    <div class="f"><label style="margin:0"><input type="checkbox" ${p.active?'checked':''} data-k="active" data-i="${i}"> Disponible</label><button data-del="${i}">Eliminar</button></div></div>`).join('');
  $$('#bp input').forEach(el=>el.oninput=()=>{const p=ed.products[+el.dataset.i],k=el.dataset.k;p[k]=k==='active'?el.checked:k==='price'?+el.value||0:el.value});
  $$('#bp [data-del]').forEach(b=>b.onclick=()=>{ed.products.splice(+b.dataset.del,1);drawEd()});
}
$('#addp').onclick=()=>{ed.products.push({id:'p'+Date.now().toString(36),icon:'🥖',name:'Nuevo producto',desc:'',price:5000,active:true});drawEd()};
$('#save').onclick=async()=>{
  try{await api({a:'save',pw,cfg:ed});cfg=JSON.parse(JSON.stringify(ed));drawClient();$('#saved').textContent='Guardado ✓';setTimeout(()=>$('#saved').textContent='',2500)}
  catch(e){$('#saved').textContent=e.message}
};

api().then(c=>{cfg=c;drawClient()}).catch(()=>{$('#hornea').textContent='No se pudo cargar el menú. Intenta de nuevo.'});
</script>
</body>
</html>
