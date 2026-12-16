/* Vistas de mapa: estructura y procesos, a partir del árbol y los datos del panel. */
(() => {
 const comp=['1M5_-zEtFZiMfESlLXKpJnAHoM7rRkIay','1C6AIzoYKTKXdbuzMHxyJQaDnMJaN3Sh4','1Rq7FuB4VS7zUI3msqbwdtDU4Pmlc3gke','19m5soilvjrqXVw9WYZGkf9yHIaYXahny'];
 const url=id=>id&&/^C00[1-4]$/.test(id)?'https://drive.google.com/file/d/'+comp[Number(id.slice(1))-1]+'/view':/^\d{3}$/.test(id||'')?'https://drive.google.com/file/d/'+A23IDS[Number(id)-1]+'/view':null;
 window.driveProceso=url;
 const host=document.getElementById('mapa-enfoque');
 const legacy=document.querySelector('.canvasCard');
 ['.cbar','.objbar','#xcap','.mapwrap'].forEach(sel=>{const e=legacy.querySelector(sel);if(e)e.style.display='none'});
 const classic=legacy.querySelector('.mapwrap');
 let mode='estructura',focus=ROOT,detail=null;
 const rootName=n=>n.rama!==undefined?n.name:n.pid?(P[n.pid]?P[n.pid].code:'PR-ADMI-'+n.pid)+' · '+n.name:n.name;
 const isArea=n=>!!n && (n.id==='ci'||n.id==='cn'||n.id==='alm'||/^xm\d+_\d+$/.test(n.id)||/^v[abc]$/.test(n.id)||legalYrrhh.some(d=>n.par===d));
 const level=n=>n.id==='root'?'Empresa':n.pid||n.rama!==undefined||/^(xq|vp)/.test(n.id)?'Proceso':isArea(n)?'Área':n.depth===1?'Dirección':'Departamento';
 const hist={id:'mapa-admi010',pid:'010',name:'Controlar tickets de estacionamiento',sub:'Referencia histórica integrada en ADMI-021 · validar',kids:[],par:BY.xm0_1,depth:4,dash:true};
 const pend={id:'mapa-pendiente',name:'Ubicación pendiente',sub:'Clasificación por confirmar',kids:[],par:BY.adm,depth:2,dash:true};
 const sim={id:'mapa-admi022',pid:'022',name:'Gestionar las máquinas de simulación',sub:'Pendiente de levantamiento y ubicación',kids:[],par:pend,depth:3,dash:true};
 pend.kids=[sim];BY[hist.id]=hist;BY[pend.id]=pend;BY[sim.id]=sim;
 const childList=n=>{if(mode==='estructura'&&isArea(n))return [];let kids=(n.kids||[]).filter(x=>!x.bpmn);if(mode==='procesos'&&n.id==='xm0_1')kids=kids.concat(hist);if(mode==='procesos'&&n.id==='adm')kids=kids.concat(pend);return kids};
 const areaPeople=n=>{if(n.id==='ci')return 'Sabrina y Diego, según el levantamiento de Compras Internacionales.';const persons=[...new Set((n.kids||[]).filter(c=>c.pid&&P[c.pid]).flatMap(c=>resNames(c.pid)))];return persons.length?'Personas vinculadas a procesos del área: '+persons.join(', ')+'. La responsabilidad del área como tal está por confirmar.':'No consta una asignación confirmada del área en el mapa; pendiente de validar.'};
 function path(n){const a=[];for(let x=n;x;x=x.par)a.unshift(x);return a}
 function safe(s){return esc(String(s||''))}
 function card(n,central=false){
  const lvl=level(n),kids=childList(n),special=n.id==='ci'?'Sabrina y Diego · responsables de Compras Internacionales':isArea(n)?'Responsable del área: por confirmar':'';
  const color=n.pal?'var('+n.pal+')':n.key?'var(--l-'+n.key+')':'var(--yellow)';
  return `<div class="focus-card ${central?'focus-current':''} ${central&&n.id==='root'?'focus-root':''} ${n.dash?'focus-pending':''}" style="--focus-color:${color}" data-node="${safe(n.id)}" role="button" tabindex="0" aria-label="${central?'Unidad actual: ':'Abrir: '}${safe(rootName(n))}"><span class="focus-level">${safe(lvl)}</span><strong>${safe(rootName(n))}</strong><span class="focus-sub">${safe(n.sub||special||(kids.length?kids.length+' unidades':n.rama!==undefined?(n.dash?'Pendiente':'Doble clic para abrir'):'Sin información adicional'))}</span>${n.pid&&n.rama===undefined&&url(n.pid)?`<a href="${url(n.pid)}" target="_blank" rel="noopener noreferrer" class="focus-link" data-link>Documento y diagrama ↗</a>`:''}</div>`;
 }
 function render(){
  if(mode==='estructura'||mode==='procesos'){
   classic.style.display='';
   const info=detail&&isArea(detail)?`<div class="focus-detail" aria-live="polite"><h3>${safe(detail.name)}</h3><p><b>Objetivo o alcance registrado:</b> ${safe(OBJ[detail.id]||detail.desc||'Pendiente de definir y validar.')}</p><p><b>Responsables y participantes:</b> ${safe(areaPeople(detail))}</p><p class="sub">Pendiente de contrastar con las personas del área.</p></div>`:'';
   host.innerHTML=`<div class="focus-head"><div><h2>Mapa de la organización</h2><div class="sub">${mode==='estructura'?'Haz clic para abrir las ramas. Doble clic en un área para ver su objetivo y responsables.':'Doble clic en una unidad para centrarla y abrir sus ramas; doble clic en un proceso para abrir su ficha.'}</div></div><div class="focus-tabs" role="tablist" aria-label="Vistas del mapa"><button role="tab" data-mode="estructura" aria-selected="${mode==='estructura'}" class="${mode==='estructura'?'selected':''}">Estructural</button><button role="tab" data-mode="procesos" aria-selected="${mode==='procesos'}" class="${mode==='procesos'?'selected':''}">Procesos</button></div></div>${info}`;
   host.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{if(mode===b.dataset.mode)return;mode=b.dataset.mode;window.modoMapaProcesos=mode==='procesos';detail=null;closeAll(ROOT);if(mode==='estructura')open.ops=1;render();if(mode==='procesos')centrar(ROOT)});
   layout();return;
  }
  classic.style.display='none';
  const chain=path(focus),children=childList(focus);
  const back=focus.par?`<button class="btn" data-back>← Volver a ${safe(focus.par.name)}</button>`:'';
  const half=Math.ceil(children.length/2),left=children.slice(0,half).map(n=>card(n)).join(''),right=children.slice(half).map(n=>card(n)).join('');
  const info=detail&&isArea(detail)?`<div class="focus-detail" aria-live="polite"><h3>${safe(detail.name)}</h3><p><b>Objetivo o alcance registrado:</b> ${safe(OBJ[detail.id]||detail.desc||'Pendiente de definir y validar.')}</p><p><b>Responsables y participantes:</b> ${safe(areaPeople(detail))}</p><p class="sub">La descripción u objetivo propuesto y las responsabilidades deben contrastarse con las personas del área.</p></div>`:'';
  host.innerHTML=`<div class="focus-head"><div><h2>Mapa de la organización</h2><div class="sub">Doble clic o Enter para entrar. En estructura, abre un área para ver su objetivo y responsables.</div></div><div class="focus-tabs" role="tablist" aria-label="Vistas del mapa"><button role="tab" data-mode="estructura" aria-selected="${mode==='estructura'}" class="${mode==='estructura'?'selected':''}">Estructural</button><button role="tab" data-mode="procesos" aria-selected="${mode==='procesos'}" class="${mode==='procesos'?'selected':''}">Procesos</button></div></div><div class="focus-toolbar">${back}<button class="btn" data-home>Inicio</button><nav aria-label="Ruta del mapa" class="focus-breadcrumb">${chain.map((n,i)=>`<button data-route="${safe(n.id)}">${safe(n.name)}</button>${i<chain.length-1?' <span>›</span> ':''}`).join('')}</nav></div><div class="focus-canvas"><div class="focus-branch focus-left">${left}</div><div class="focus-center">${card(focus,true)}</div><div class="focus-branch focus-right">${right}</div>${children.length?'':'<div class="focus-empty">No hay unidades adicionales registradas en este nivel.</div>'}</div>${info}<p class="sub focus-note">${mode==='procesos'?'Los procesos con archivo abren su documento y diagrama en Drive. ADMI-010 se conserva en la vista de 23 actividades como referencia integrada en ADMI-021; ADMI-022 sigue sin ubicación confirmada.':'Las áreas y sus responsables se muestran según el mapa y sus fuentes; donde falta confirmación se indica expresamente.'}</p>`;
  host.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;detail=null;if(mode==='estructura'){while(focus.par&&(focus.pid||focus.rama!==undefined||focus.id==='mapa-pendiente'||focus.id.startsWith('xq')||focus.id.startsWith('vp')))focus=focus.par;if(isArea(focus))detail=focus}render()});
  host.querySelector('[data-home]').onclick=()=>{focus=ROOT;detail=null;render()};
  const bk=host.querySelector('[data-back]');if(bk)bk.onclick=()=>{focus=focus.par;detail=null;render()};
  host.querySelectorAll('[data-route]').forEach(b=>b.onclick=()=>{focus=BY[b.dataset.route];detail=null;render()});
  host.querySelectorAll('[data-node]').forEach(e=>{
   const act=()=>{const n=BY[e.dataset.node];if(!n)return;if(mode==='estructura'&&isArea(n)){focus=n;detail=n;render();return}if(mode==='procesos'&&n.rama!==undefined){openWin(n.pid,n.rama);return}if(mode==='procesos'&&n.pid&&n===focus&&P[n.pid]){openWin(n.pid,0);return}if(n.kids&&n.kids.length){focus=n;detail=null;render();return}if(n.pid&&P[n.pid]){openWin(n.pid,0);return}if(n.pid){focus=n;detail=null;render();return}detail=n;render()};
   e.ondblclick=ev=>{if(ev.target.closest('[data-link]'))return;act()};e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();act()}};
  });
  host.querySelectorAll('[data-link]').forEach(a=>a.onclick=e=>e.stopPropagation());
 }
 function svgNode(e){for(const r of live.values())if(r.g.contains(e.target))return r.n;return null}
 function centrar(n){const sc=document.getElementById('sc');requestAnimationFrame(()=>{sc.scrollTo({left:Math.max(0,(n.tx-VB.minX)*VB.scale-sc.clientWidth/2+10),top:Math.max(0,(n.ty-VB.minY)*VB.scale-sc.clientHeight/2+18),behavior:'smooth'})})}
 function activate(n){
  if(!n)return;
  if(mode==='estructura'){if(isArea(n)){detail=n;render()}return}
  if(n.rama!==undefined){openWin(n.pid,n.rama);return}
  if(n.pid&&P[n.pid]){openWin(n.pid,0);return}
  if(n.proj){openITWin(n.proj);return}
  if(n.kids&&n.kids.length){closeAll(ROOT);for(let x=n;x;x=x.par)open[x.id]=true;setObj(n);layout();centrar(n)}
 }
 gN.addEventListener('click',e=>{const n=svgNode(e);if((mode==='estructura'&&(isArea(n)||n?.id==='mkt'))||(mode==='procesos'&&n)){e.stopImmediatePropagation();e.preventDefault()}},true);
 gN.addEventListener('dblclick',e=>{const n=svgNode(e);if((mode==='estructura'&&isArea(n))||(mode==='procesos'&&n)){e.stopImmediatePropagation();e.preventDefault();activate(n)}},true);
 gN.addEventListener('keydown',e=>{const n=svgNode(e);if(((mode==='estructura'&&isArea(n))||(mode==='procesos'&&n))&&(e.key==='Enter'||e.key===' ')){e.stopImmediatePropagation();e.preventDefault();activate(n)}},true);
 render();
})();
