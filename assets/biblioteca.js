/* Cloudflare Web Analytics: home e índices de saga */
(function () {
  if (location.hostname !== 'libros.javiergarias.es') return;
  if (document.querySelector('script[data-cf-beacon]')) return;
  const beacon = document.createElement('script');
  beacon.type = 'module';
  beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  beacon.setAttribute('data-cf-beacon', JSON.stringify({token: 'cd509569ade048819c962c9a5fadfa5c'}));
  document.head.appendChild(beacon);
})();

document.addEventListener('DOMContentLoaded',()=>{
'use strict';
const allCatalog=window.ATLAS||[], index=window.ATLAS_INDEX||{}, $=id=>document.getElementById(id);
const sagaId=document.body.dataset.saga||'', base=document.body.dataset.root||'./', sagaMode=Boolean(sagaId);
const catalog=sagaMode?allCatalog.filter(s=>s.id===sagaId):allCatalog;
const currentSaga=sagaMode?catalog[0]:null;
const e=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,' ').trim();
const pkey=(s,b)=>s.id+'/'+b.id, url=(s,b)=>base+s.id+'/'+(b?b.id+'/':'');
const books=catalog.flatMap(s=>s.books.map(b=>({s,b,d:index[pkey(s,b)]})));
const types={Personajes:'Personajes',Criaturas:'Criaturas','Facciones':'Facciones','Facciones y política':'Facciones','Países y territorios':'Lugares','Lugares y provincias':'Lugares',Lugares:'Lugares','Mecánicas':'Mecánicas','Habilidades y magia':'Poderes y magia','Dioses y chamanismo':'Poderes y magia',Objetos:'Objetos','Historia y cronología':'Historia y cronología',Misterios:'Misterios','Instituciones y grupos':'Instituciones y grupos','Conceptos y conflictos':'Conceptos y conflictos'};
const cover=(s,b)=>b.cover?'<img class="cover" src="'+base+'assets/covers/'+e(b.cover)+'" alt="Portada de '+e(b.title)+'" loading="lazy">':'<div class="cover provisional '+e(s.theme)+'"><span class="art">'+e(s.symbol)+'</span><span class="title">'+e(b.title)+'</span></div>';
const status=b=>b.disponible?'Guía disponible':b.indice?'Índice disponible':b.publication||'Guía pendiente';
function saved(d){if(!d)return null;try{const raw=localStorage.getItem(d.key);if(raw===null||raw.trim()===''||!Number.isFinite(Number(raw)))return null;return Math.min(d.max,Math.max(0,Math.floor(Number(raw))));}catch{return null}}
const transient=new Map();
const progress=d=>d?(transient.has(d.key)?transient.get(d.key):saved(d)):null;
function safeLimit(s,b,d){const n=progress(d);if(n!==null)return n;if(b.n===1)return 0;return s.books.filter(x=>x.n<b.n).every(x=>{const prev=index[pkey(s,x)];return prev&&progress(prev)===prev.max;})?0:-1}
function chapter(s,b,d,n){if(d.labels&&d.labels[n]!==undefined)return d.labels[n];if(n===0)return 'Sin empezar';if(s.id==='imperio-del-vampiro'&&b.n===1&&n===d.max)return 'Amanecer';if(s.id==='carl-el-mazmorrero'){if(b.n===1&&n===d.max)return 'Epílogo';if(b.n>1&&n===d.max)return 'Relato extra';if(b.n>1&&n===d.max-1)return 'Epílogo';if(b.n===6)return n===1?'Prólogo':'Capítulo '+(n-1)}return 'Capítulo '+n}
function progressChoices(s,b,d){const current=progress(d);return '<option value=""'+(current===null?' selected':'')+'>Sin indicar avance</option>'+Array.from({length:d.max+1},(_,n)=>'<option value="'+n+'"'+(current===n?' selected':'')+'>'+e(chapter(s,b,d,n))+(n===d.max?' · Terminado':'')+'</option>').join('')}
function bookCard(s,b){const d=index[pkey(s,b)];return '<article class="home-book '+e(s.theme)+'"><a href="'+url(s,b)+'">'+cover(s,b)+'</a><div><div class="eyebrow">Libro '+b.n+'</div><h4><a href="'+url(s,b)+'">'+e(b.title)+'</a></h4><span class="book-state">'+e(status(b))+'</span><p class="description">'+e(b.description)+'</p><a class="book-a" href="'+url(s,b)+'">'+(b.disponible?'Abrir enciclopedia':b.indice?'Abrir índice':'Abrir ficha')+' →</a></div>'+(d?'<div class="read-control"><label class="progress-label" for="read-'+e(d.key)+'">Mi avance</label><select id="read-'+e(d.key)+'" data-progress="'+e(pkey(s,b))+'">'+progressChoices(s,b,d)+'</select></div>':'')+'</article>'}
function renderSagas(){const selected=$('scope').value;
if(sagaMode){$('sagas').innerHTML=currentSaga?'<div class="home-books">'+currentSaga.books.filter(b=>!selected||selected===b.id).map(b=>bookCard(currentSaga,b)).join('')+'</div>':'<div class="empty">Saga no encontrada.</div>';return;}const old=new Set([...document.querySelectorAll('.saga-box[open]')].map(x=>x.dataset.saga));$('sagas').innerHTML=catalog.filter(s=>!selected||s.id===selected).map(s=>'<details class="saga-box '+e(s.theme)+'" data-saga="'+e(s.id)+'" '+(old.has(s.id)||selected===s.id?'open':'')+'><summary><div class="saga-stack">'+s.books.slice(0,2).map(b=>cover(s,b)).join('')+'</div><div class="saga-summary"><div class="meta">'+e(s.author)+' · '+e(s.genre)+'</div><h3>'+e(s.title)+'</h3><div class="meta">'+s.books.length+' libros · <span class="n-guides">'+s.books.filter(b=>b.disponible).length+' enciclopedias</span></div></div><span class="chev" aria-hidden="true">⌄</span></summary><div class="saga-inner"><div class="saga-intro"><p>'+e(s.description)+'</p><a class="btn secondary" href="'+url(s)+'">Índice de la saga →</a></div><div class="home-books">'+s.books.map(b=>bookCard(s,b)).join('')+'</div></div></details>').join('')}
$('hero-covers').innerHTML=(sagaMode?(currentSaga?.books||[]).slice(0,3).map(b=>cover(currentSaga,b)):catalog.slice(0,3).map(s=>cover(s,s.books[0]))).join('');
$('library-count').textContent=(sagaMode?'':catalog.length+' sagas · ')+books.filter(x=>x.b.disponible).length+' enciclopedias';
$('index-count').textContent=books.some(x=>x.d)?books.reduce((n,x)=>n+(x.d?.entries.length||0),0).toLocaleString('es-ES')+' fichas indexadas':'Índice de contenidos no cargado';
$('scope').insertAdjacentHTML('beforeend',(sagaMode?(currentSaga?.books||[]).map(b=>'<option value="'+e(b.id)+'">Libro '+b.n+' · '+e(b.title)+'</option>'):catalog.map(s=>'<option value="'+e(s.id)+'">'+e(s.title)+'</option>')).join(''));
['Sagas y libros','Personajes','Criaturas','Lugares','Facciones','Poderes y magia','Mecánicas','Objetos','Historia y cronología','Misterios','Instituciones y grupos','Conceptos y conflictos','Relaciones','Ilustraciones y mapas'].forEach(t=>$('kind').insertAdjacentHTML('beforeend','<option>'+e(t)+'</option>'));
renderSagas();
document.addEventListener('change',ev=>{const el=ev.target;if(!el.dataset.progress)return;const d=index[el.dataset.progress];const previous=progress(d);if(el.value===''){transient.set(d.key,null);try{localStorage.removeItem(d.key)}catch{}}else{const n=Number(el.value);transient.set(d.key,n);try{localStorage.setItem(d.key,String(n))}catch{}} if(progress(d)!==previous)renderSearch(true)});
let shown=24, currentRows=[];
function queryMatch(q,t){const n=norm(t);return q.every(w=>n.includes(w))}
function rank(title,aliases,q){const t=norm(title),joined=q.join(' ');if(t===joined)return 100;if(aliases.some(a=>norm(a)===joined))return 98;if(t.startsWith(joined))return 89;if(t.includes(joined))return 80;if(queryMatch(q,title))return 70;if(queryMatch(q,aliases.join(' ')))return 65;return 30}
function find(q){const scope=$('scope').value,kind=$('kind').value,all=$('all-spoilers').checked;const rows=[];
const add=(r)=>{if(!kind||kind===r.type)rows.push(r)};
for(const s of catalog){if(sagaMode||(scope&&s.id!==scope))continue;if(queryMatch(q,[s.title,s.author,s.genre,s.description].join(' ')))add({s,title:s.title,type:'Sagas y libros',desc:s.description,score:rank(s.title,[],q)+10,link:url(s),kind:'saga'});}
for(const {s,b,d} of books){if(scope&&(sagaMode?b.id!==scope:s.id!==scope))continue;
 if(queryMatch(q,[b.title,s.title,s.author,b.description].join(' ')))add({s,b,title:b.title,type:'Sagas y libros',desc:b.description,score:rank(b.title,[],q)+8,link:url(s,b),kind:'book'});
 if(!d)continue;const safe=safeLimit(s,b,d),limit=all?d.max:safe;if(limit<0)continue;
 const byId=new Map(d.entries.map(x=>[x.id,x]));
 for(const f of d.entries){const updates=f.updates.filter(u=>u.n<=limit);if(!updates.length)continue;
 const known=norm([f.title,...updates.map(u=>u.tag+' '+u.text)].join(' '));
 const aliases=(f.aliases||[]).filter(a=>all||limit===d.max||known.includes(norm(a)));
 const candidates=updates.filter(u=>queryMatch(q,[f.title,...aliases,f.category,u.tag,u.text].join(' ')));if(!candidates.length)continue;
 const best=candidates[candidates.length-1],unlocked=best.n<=safe&&f.updates[0].n<=safe;
 add({s,b,title:f.title,type:types[f.category]||f.category,category:f.category,desc:best.text,tag:best.tag,notes:updates,score:rank(f.title,aliases,q),link:url(s,b)+(d.anchor&&unlocked?'#'+encodeURIComponent(f.id):''),n:best.n,d,locked:!unlocked||updates.some(u=>u.n>safe),kind:'entry'});
 }
 for(const t of d.timeline){if(t.n>limit||!queryMatch(q,t.title+' '+t.desc+' cronología'))continue;add({s,b,title:t.title,type:'Historia y cronología',desc:t.desc,n:t.n,d,score:rank(t.title,[],q)-8,locked:t.n>safe,link:url(s,b),kind:'timeline'})}
 for(const r of d.edges){const a=byId.get(r.a),z=byId.get(r.b);if(!a||!z||r.n>limit||a.updates[0].n>limit||z.updates[0].n>limit)continue;const title=a.title+' · '+z.title;if(!queryMatch(q,title+' '+r.label))continue;add({s,b,title,type:'Relaciones',desc:r.label,n:r.n,d,score:rank(title,[],q)-15,locked:r.n>safe,link:url(s,b)+(d.anchor&&r.n<=safe?'#'+encodeURIComponent(a.id):''),kind:'relation'})}
 for(const g of d.gallery||[]){if(g.n>limit||!queryMatch(q,g.title+' '+g.kind))continue;add({s,b,title:g.title,type:'Ilustraciones y mapas',desc:g.kind,n:g.n,d,score:rank(g.title,[],q)-7,locked:g.n>safe,link:url(s,b),kind:'gallery'})}
 }
 return rows.sort((a,b)=>b.score-a.score||(a.b?.n||0)-(b.b?.n||0)||a.title.localeCompare(b.title,'es'));
}
function resultCard(r){const origin=r.b?r.b.title:r.s.author;const step=r.d?chapter(r.s,r.b,r.d,r.n):'';let detail='';if(r.notes&&r.notes.length>1)detail='<details class="entry-details"><summary>Ver ficha completa ('+r.notes.length+' notas)</summary>'+r.notes.map(u=>'<p><strong>'+e(u.tag)+'</strong> <span class="chapter-list">· '+e(chapter(r.s,r.b,r.d,u.n))+'</span><br>'+e(u.text)+'</p>').join('')+'</details>';
 return '<article class="result-card '+e(r.s.theme)+'"><div class="result-origin">'+(r.b?.cover?'<img src="'+base+'assets/covers/'+e(r.b.cover)+'" alt="" loading="lazy">':'')+'<span>'+e(r.s.title)+(r.b?' · Libro '+r.b.n+'<br>'+e(origin):' · '+e(origin))+'</span></div><div class="result-type">'+e(r.category||r.type)+(r.locked?' <span class="locked">· Contenido no desbloqueado</span>':'')+'</div><h3>'+e(r.title)+'</h3>'+(step?'<div class="chapter-list">'+e(step)+(r.tag?' · '+e(r.tag):'')+'</div>':'')+'<p>'+e(r.desc)+'</p>'+detail+'<a class="open-guide" href="'+e(r.link)+'">'+(r.kind==='saga'?'Abrir saga':r.link.includes('#')?'Abrir ficha en el libro':'Abrir libro')+' →</a></article>'}
function paint(){const q=$('query').value.trim();const root=$('search-results');root.hidden=!q; $('library').hidden=!!q;if(!q)return;let html='<div class="result-head"><h2>Resultados</h2><span class="muted">'+currentRows.length.toLocaleString('es-ES')+' resultados'+(currentRows.length>shown?' · '+shown+' visibles':'')+'</span></div>';
 if(!currentRows.length){html+='<div class="empty"><strong>No hay coincidencias visibles.</strong><p>'+($('all-spoilers').checked?'Prueba otra palabra o categoría.':'Prueba otra palabra o revisa tu avance de lectura. El contenido bloqueado no se muestra.')+'</p><button class="btn secondary" id="back-library">'+(sagaMode?'Volver a los libros':'Volver a mis sagas')+'</button></div>'}
 else html+='<div class="result-list">'+currentRows.slice(0,shown).map(resultCard).join('')+'</div>'+(currentRows.length>shown?'<div class="more"><button id="load-more" class="btn secondary">Ver más resultados</button></div>':'');
 root.innerHTML=html; $('load-more')?.addEventListener('click',()=>{shown+=24;paint()});$('back-library')?.addEventListener('click',clearSearch);
}
function renderSearch(reset=true){const raw=$('query').value.trim();$('clear').hidden=!raw;if(reset)shown=24;currentRows=raw?find(norm(raw).split(' ').filter(Boolean)):[];paint()}
function clearSearch(){$('query').value='';renderSearch();$('query').focus()}
$('query').addEventListener('input',()=>renderSearch());$('clear').addEventListener('click',clearSearch);
$('scope').addEventListener('change',()=>{renderSagas();renderSearch()});$('kind').addEventListener('change',()=>renderSearch());
$('all-spoilers').addEventListener('change',()=>{if($('all-spoilers').checked&&!confirm('Esta búsqueda puede revelar acontecimientos de libros y capítulos que aún no hayas leído. ¿Quieres continuar?'))$('all-spoilers').checked=false;const all=$('all-spoilers').checked;$('safety').classList.toggle('warn',all);$('safety').textContent=all?'⚠ Búsqueda sin filtro de spoilers. No modifica tu avance.':'🔒 Solo contenido desbloqueado según tu avance. Puedes actualizarlo en la lista de libros.';renderSearch()});
window.addEventListener('pageshow',()=>{transient.clear();renderSagas();renderSearch()});window.addEventListener('storage',()=>{transient.clear();renderSagas();renderSearch()});
});
