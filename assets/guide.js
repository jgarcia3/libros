(()=>{'use strict';
const d=window.REFERENCIAS, main=document.querySelector('#guide');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const key='atlas-reading-'+d.id;let limit=0;
try{limit=Math.min(d.chapters.length,Math.max(0,Number(localStorage.getItem(key))||0))}catch{}
const groups=['Personajes','Lugares','Facciones','Conceptos'];
main.innerHTML='<nav class="crumb"><a href="../../">Biblioteca</a> / <a href="../">'+esc(d.saga)+'</a> / '+esc(d.title)+'</nav><section class="subhero '+d.theme+'"><img class="cover" src="../../assets/covers/'+esc(d.cover)+'" alt="Portada del libro"><div><div class="eyebrow">Índice de referencias · '+esc(d.author)+'</div><h1>'+esc(d.title)+'</h1><p>Encuentra nombres, lugares, organizaciones y conceptos mencionados hasta tu punto de lectura.</p></div></section><section class="reader-control"><div><h2>¿Hasta dónde has leído?</h2><p>Selecciona el último capítulo terminado. El contenido posterior permanece oculto.</p></div><label class="sr-only" for="progress">Último capítulo terminado</label><select id="progress"><option value="0">Todavía no he empezado</option>'+d.chapters.map((c,i)=>'<option value="'+(i+1)+'">'+esc(c)+'</option>').join('')+'</select><div class="meter"><span id="meter"></span></div><span class="status ready" id="progress-label"></span></section><div class="search" role="search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg><input id="query" type="search" placeholder="Busca un nombre, lugar, facción…" aria-label="Buscar referencias"><button id="clear" type="button" aria-label="Borrar búsqueda" hidden>×</button></div><div class="filters" id="filters"></div><div id="count" class="muted" aria-live="polite"></div><div id="entries"></div><p class="note">Índice inicial elaborado a partir de menciones en el EPUB. Una mención no implica presencia física ni confirma todas las relaciones; las coincidencias pueden ser ambiguas. Las fichas detalladas se ampliarán individualmente. No contiene extractos del libro ni resúmenes de eventos posteriores.</p>';
const progress=document.querySelector('#progress'),query=document.querySelector('#query'),clear=document.querySelector('#clear'),entries=document.querySelector('#entries'),filters=document.querySelector('#filters');let active='Todas';
progress.value=String(limit);
const render=()=>{
const q=norm(query.value.trim());clear.hidden=!q;
document.querySelector('#meter').style.width=(limit/d.chapters.length*100)+'%';
document.querySelector('#progress-label').textContent=limit?'Referencias visibles hasta '+d.chapters[limit-1]:'Avance sin seleccionar · no se muestran referencias';
let rows=d.records.filter(r=>r.chapters[0]<=limit);
filters.innerHTML=['Todas',...groups].map(g=>'<button type="button" data-filter="'+g+'" aria-pressed="'+(g===active)+'">'+g+'</button>').join('');
rows=rows.filter(r=>(active==='Todas'||r.category===active)&&norm([r.name,r.description,...r.aliases].join(' ')).includes(q));
document.querySelector('#count').textContent=rows.length+' referencias visibles';
entries.innerHTML=groups.map(g=>{const list=rows.filter(r=>r.category===g).sort((a,b)=>a.name.localeCompare(b.name,'es'));if(!list.length)return '';return '<details class="category" '+(q||active!=='Todas'?'open':'')+'><summary><span>'+g+'</span><span class="muted">'+list.length+' referencias</span></summary><div class="ref-grid">'+list.map(r=>'<details class="ref"><summary>'+esc(r.name)+'</summary>'+(!/^Nombre propio|^Nombre que|^Nombre de un personaje/.test(r.description)?'<p>'+esc(r.description)+'</p>':'')+'<span class="status">Primera mención localizada: '+esc(d.chapters[r.chapters[0]-1])+'</span><div class="ref-chapters"><span>Menciones localizadas</span><div>'+r.chapters.filter(i=>i<=limit).map(i=>'<span class="chapter-chip">'+esc(d.chapters[i-1])+'</span>').join('')+'</div></div></details>').join('')+'</div></details>'}).join('')||'<div class="empty">'+(!limit?'Selecciona tu avance para empezar a explorar.':'No se han encontrado resultados hasta tu punto de lectura.')+'</div>';
};
progress.addEventListener('change',()=>{limit=Number(progress.value);try{localStorage.setItem(key,String(limit))}catch{}render()});
query.addEventListener('input',render);clear.addEventListener('click',()=>{query.value='';render();query.focus()});
filters.addEventListener('click',e=>{const b=e.target.closest('button');if(b){active=b.dataset.filter;render()}});
render();
})();
