(function(){
const C=window.EKOS_SHOP,$=s=>document.querySelector(s),app=$('#app');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const eur=n=>Number(n).toLocaleString('it-IT',{style:'currency',currency:'EUR'});
const img=u=>!u?'':/^https?:/.test(u)?u:(C.SITE||'https://ekoscoatings.it')+'/'+u.replace(/^\//,'');
const sb=C.SUPABASE_URL?supabase.createClient(C.SUPABASE_URL,C.SUPABASE_ANON_KEY):null;
let S={vat_rate:'22',shipping_flat:'9.99',free_shipping_over:''},cats=[];
const cart={get(){try{return JSON.parse(localStorage.getItem('ekos_cart')||'[]')}catch(e){return[]}},
 set(c){try{localStorage.setItem('ekos_cart',JSON.stringify(c))}catch(e){}this.badge()},
 badge(){$('#cartn').textContent=this.get().reduce((a,i)=>a+i.qty,0)},
 add(v,q){const c=this.get(),x=c.find(i=>i.id===v.id);x?x.qty=Math.min(x.qty+q,v.stock):c.push({id:v.id,qty:Math.min(q,v.stock),name:v.pname,label:v.label,price:v.price_net,slug:v.pslug,stock:v.stock,im:v.im});this.set(c)}};
const wish={get(){try{return JSON.parse(localStorage.getItem('ekos_wish')||'[]')}catch(e){return[]}},has(id){return this.get().includes(id)},
 toggle(id){let w=this.get();w=w.includes(id)?w.filter(x=>x!==id):[...w,id];try{localStorage.setItem('ekos_wish',JSON.stringify(w))}catch(e){}this.badge();return w.includes(id)},
 badge(){const n=this.get().length,e=document.getElementById('wn');if(e){e.textContent=n;e.style.display=n?'':'none'}}};
const QV={};
const card=p=>{QV[p.id]=p;const vs=(p.variants||[]).filter(v=>v.price_net!=null),min=vs.length?Math.min(...vs.map(v=>v.price_net)):null,im=(p.images||[])[0],promo=vs.some(v=>v.compare_at);
 return `<a class="card" href="#/prodotto/${esc(p.slug)}"><div class="im"><button type="button" class="hrt${wish.has(p.id)?' on':''}" data-w="${esc(p.id)}" aria-label="Aggiungi ai preferiti" title="Preferiti"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 20.5s-8-4.9-8-10.6A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 2.9c0 5.7-8 10.6-8 10.6z"/></svg></button>${p.is_new?'<span class="badge b1">Novità</span>':promo?'<span class="badge b2">Promo</span>':''}${im?`<img loading="lazy" src="${esc(img(im))}" alt="${esc(p.name)}">`:'<span class="noimg">EKOS<br>COATINGS</span>'}</div><div class="tx"><small class="cat">${esc(p.categories?.name||'')}</small><b>${esc(p.name)}</b><small>${esc(p.short_desc||'')}</small><div class="buy"><div class="price">${min!=null?`<span>da</span> ${eur(min)}<em> IVA incl.</em>`:'Prezzo su richiesta'}</div></div>${vs.length===1&&vs[0].stock>0?`<button class="qa" data-id="${esc(p.id)}">Aggiungi al carrello</button>`:`<span class="qa o">${min!=null?'Scegli confezione':'Scopri'}</span>`}</div></a>`};
document.addEventListener('click',e=>{const b=e.target.closest('.qa[data-id]');if(!b)return;e.preventDefault();e.stopPropagation();const p=QV[b.dataset.id],v=(p.variants||[]).filter(x=>x.price_net!=null)[0];if(!v)return;cart.add({...v,pname:p.name,pslug:p.slug,im:(p.images||[])[0]||''},1);b.textContent='Aggiunto ✓';b.classList.add('ok');openDrawer();setTimeout(()=>{b.textContent='Aggiungi al carrello';b.classList.remove('ok')},1600)},true);
document.addEventListener('click',e=>{const h=e.target.closest('[data-w]');if(!h)return;e.preventDefault();e.stopPropagation();const on=wish.toggle(h.dataset.w);document.querySelectorAll('[data-w="'+h.dataset.w+'"]').forEach(x=>{x.classList.toggle('on',on);if(x.dataset.t)x.querySelector('span').textContent=on?'Nei preferiti':'Aggiungi ai preferiti'});if(location.hash==='#/preferiti'&&!on)preferiti()},true);
document.addEventListener('click',e=>{const a=e.target.closest('[data-sc]');if(!a)return;e.preventDefault();const t=document.getElementById(a.dataset.sc);if(t)t.scrollIntoView({behavior:'smooth',block:'start'})});
function openDrawer(){let d=document.getElementById('dr');if(!d){d=document.createElement('div');d.id='dr';d.innerHTML='<div class="dbg" data-x></div><aside class="dp" role="dialog" aria-label="Carrello"></aside>';document.body.appendChild(d);d.addEventListener('click',e=>{if(e.target.closest('[data-x]'))d.classList.remove('on')});document.addEventListener('keydown',e=>{if(e.key==='Escape')d.classList.remove('on')})}
 const c=cart.get(),t=totals(c),n=c.reduce((a,i)=>a+i.qty,0),fs=parseFloat(S.free_shipping_over)||0,left=fs-(t.sub-t.d);
 d.querySelector('.dp').innerHTML=`<div class="dh"><b>Carrello (${n})</b><button type="button" data-x aria-label="Chiudi">×</button></div>${fs?`<div class="dfs">${left>0?`Ti mancano <b>${eur(left)}</b> per la spedizione gratuita`:'<b>Spedizione gratuita</b> sul tuo ordine'}<span><i style="width:${Math.min(100,Math.max(0,(t.sub-t.d)/fs*100))}%"></i></span></div>`:''}<div class="di">${c.map(i=>`<div class="d1">${i.im?`<img src="${esc(img(i.im))}" alt="">`:'<span></span>'}<div><b>${esc(i.name)}</b><small>${esc(i.label)}</small><em>${i.qty} × ${eur(i.price)}</em></div><strong>${eur(i.qty*i.price)}</strong></div>`).join('')||'<p>Il carrello è vuoto.</p>'}</div><div class="df"><div class="dt"><span>Subtotale (IVA incl.)</span><b>${eur(t.sub)}</b></div><small>Spedizione e codice sconto al checkout.</small><a class="btn" href="#/checkout" data-x>Vai al checkout</a><a class="btn o" href="#/carrello" data-x>Vedi il carrello</a></div>`;
 d.classList.add('on')}
const catsBar=cur=>`<div class="cats"><a href="#/" class="${!cur?'on':''}">Tutti</a>${cats.map(c=>`<a href="#/categoria/${esc(c.slug)}" class="${cur===c.slug?'on':''}">${esc(c.name)}</a>`).join('')}</div>`;
const SEL='*,variants(*),categories(name,slug)';
function setup(){app.innerHTML=`<div class="msg err" style="margin-top:30px"><b>Shop non ancora configurato.</b> Compila <code>config.js</code> con i dati del progetto Supabase (vedi README).</div>`}
async function home(){
 const {data:ps}=await sb.from('products').select(SEL).eq('active',true).order('name');
 const all=ps||[],buy=p=>(p.variants||[]).some(v=>v.price_net!=null&&v.stock>0);
 const top=[...all.filter(p=>p.bestseller),...all.filter(p=>p.featured&&!p.bestseller),...all.filter(p=>buy(p)&&!p.bestseller&&!p.featured)].slice(0,8);
 const news=all.filter(p=>p.is_new),promo=all.filter(p=>(p.variants||[]).some(v=>v.compare_at));
 const blk=(t,a,sub,more)=>a.length?`<section class="sec"><div class="sh"><div><span class="ey">${sub}</span><h2>${t}</h2></div>${more?`<a class="all" href="${more}">Vedi tutto →</a>`:''}</div><div class="grid">${a.slice(0,8).map(card).join('')}</div></section>`:'';
 const tiles=cats.map(c=>{const k=all.filter(x=>x.category_id===c.id),p=k.find(x=>(x.images||[])[0]);return k.length?`<a class="ct" href="#/categoria/${esc(c.slug)}"><span class="ci">${p?`<img loading="lazy" src="${esc(img(p.images[0]))}" alt="">`:''}</span><b>${esc(c.name)}</b><small>${k.length} prodott${k.length===1?'o':'i'}</small><em>Acquista →</em></a>`:''}).join('');
 const rows=cats.map(c=>{const k=all.filter(x=>x.category_id===c.id);return k.length?blk(esc(c.name),k,'Gamma','#/categoria/'+c.slug):''}).join('');
 const free=S.free_shipping_over?`Spedizione gratuita oltre ${eur(S.free_shipping_over)}`:`Spedizione ${eur(S.shipping_flat)}`;
 const hi=top.filter(p=>(p.images||[])[0]).slice(0,3).map(p=>`<a href="#/prodotto/${esc(p.slug)}" class="vp"><img src="${esc(img(p.images[0]))}" alt="${esc(p.name)}"></a>`).join('');
 app.innerHTML=`<section class="vh"><div class="vh1"><span class="tg">Ordina online</span><h1>Tutto per la posa<br>e la <em>finitura</em></h1><p>Microcementi, resine, pitture e impermeabilizzanti. Scegli la confezione, aggiungi al carrello e ricevi l'ordine in tutta Italia.</p><div class="cta"><a class="btn" href="#/" data-sc="top-seller">Acquista ora</a><a class="btn w" href="#/" data-sc="cat-tiles">Sfoglia le categorie</a></div>${hi?`<div class="vps">${hi}</div>`:''}</div>
 <div class="vh2"><a class="vg" href="#/" data-sc="top-seller"><small>Spedizione</small><b>${S.free_shipping_over?'Gratis oltre '+eur(S.free_shipping_over):(parseFloat(S.shipping_flat)?eur(S.shipping_flat):'Gratuita')}</b><span>Consegna in tutta Italia</span></a><a class="vk" href="tel:+393792208055"><small>Assistenza tecnica</small><b>+39 379 220 8055</b><span>Ti aiutiamo a scegliere</span></a></div></section>
 <div id="top-seller">${blk('I nostri top seller',top,'Più richiesti')}</div>
 ${tiles?`<section class="sec" id="cat-tiles"><div class="sh"><div><span class="ey">Acquista per categoria</span><h2>Le nostre categorie</h2></div></div><div class="cts">${tiles}</div></section>`:''}
 ${blk('Novità',news,'Appena arrivati')}${blk('Promozioni',promo,'Offerte')}
 <div class="usp"><div><b>Acquisto semplice</b><small>Scegli, aggiungi al carrello, paga</small></div><div><b>${free}</b><small>Consegna in tutta Italia</small></div><div><b>Assistenza tecnica</b><small>+39 379 220 8055</small></div><div><b>Produttore diretto</b><small>Ekos srl · Gela</small></div></div>
 <div id="prodotti">${rows}</div>
 <section class="sec"><div class="sh"><div><span class="ey">Perché EKOS Coatings</span><h2>Tutto quello che serve per il tuo cantiere</h2></div></div>
 <div class="svc"><div><b>Pagamenti sicuri</b><p>Carta, Apple Pay, Google Pay, Revolut Pay, Klarna e Satispay tramite Stripe, oppure bonifico bancario.</p></div><div><b>Spedizioni</b><p>${free} in tutta Italia, con tariffa fissa di ${eur(S.shipping_flat)} sotto soglia.</p></div><div><b>Schede tecniche e di sicurezza</b><p>Scarica TDS e SDS dalla pagina di ogni prodotto.</p></div><div><b>Consulenza dell'ufficio tecnico</b><p>Cicli di applicazione, quantità e compatibilità tra prodotti.</p></div></div></section>
 <section class="help"><div><span class="ey">Hai bisogno di aiuto nella scelta?</span><h2>Il nostro ufficio tecnico ti affianca</h2><p>Per cicli di applicazione, quantità e compatibilità tra prodotti. Rivolto a privati, applicatori, imprese e rivendite.</p></div><div class="cta"><a class="btn" href="mailto:info@ekoscoatings.it">Scrivici</a><a class="btn w" href="tel:+393792208055">+39 379 220 8055</a></div></section>`;
 document.title='EKOS Coatings · Microcementi, resine e pitture'}
function listing(title,ps,o={}){
 const mp=p=>{const v=(p.variants||[]).filter(x=>x.price_net!=null);return v.length?Math.min(...v.map(x=>+x.price_net)):null};
 const ok=p=>(p.variants||[]).some(v=>v.price_net!=null&&v.stock>0),pro=p=>(p.variants||[]).some(v=>v.compare_at);
 const R={a:[0,20],b:[20,50],c:[50,100],d:[100,1e9]},RL={all:'Tutti i prezzi',a:'Fino a 20 €',b:'20 – 50 €',c:'50 – 100 €',d:'Oltre 100 €'};
 const cs=[...new Map(ps.filter(p=>p.categories?.name).map(p=>[p.category_id,p.categories.name]))];
 const st={sort:'name',pr:'all',stock:false,promo:false,nw:false,cat:new Set(),n:24};
 const so={name:(a,b)=>a.name.localeCompare(b.name,'it'),asc:(a,b)=>(mp(a)??1e9)-(mp(b)??1e9),desc:(a,b)=>(mp(b)??-1)-(mp(a)??-1),nw:(a,b)=>(b.is_new?1:0)-(a.is_new?1:0)||a.name.localeCompare(b.name,'it')};
 const view=()=>ps.filter(p=>{if(st.stock&&!ok(p))return false;if(st.promo&&!pro(p))return false;if(st.nw&&!p.is_new)return false;if(st.cat.size&&!st.cat.has(p.category_id))return false;if(st.pr!=='all'){const m=mp(p);if(m==null||m<R[st.pr][0]||m>=R[st.pr][1])return false}return true}).sort(so[st.sort]);
 const catBox=o.cats!==false&&cs.length>1?`<fieldset><legend>Categoria</legend>${cs.map(([id,n])=>`<label class="ck"><input type="checkbox" name="cat" value="${esc(id)}"><span>${esc(n)}</span><i>${ps.filter(p=>p.category_id===id).length}</i></label>`).join('')}</fieldset>`:'';
 app.innerHTML=`<p class="bc"><a href="#/">Home</a> › ${esc(o.crumb||title)}</p><h1 class="lt">${esc(title)}</h1>
 <div class="lst"><form class="flt" id="flt" onsubmit="return false">${catBox}
 <fieldset><legend>Prezzo</legend>${Object.entries(RL).map(([k,l])=>`<label class="ck"><input type="radio" name="pr" value="${k}" ${k==='all'?'checked':''}><span>${l}</span></label>`).join('')}</fieldset>
 <fieldset><legend>Disponibilità e offerte</legend><label class="ck"><input type="checkbox" name="stock"><span>Solo disponibili</span></label><label class="ck"><input type="checkbox" name="promo"><span>In promozione</span></label><label class="ck"><input type="checkbox" name="nw"><span>Novità</span></label></fieldset>
 <button type="reset" class="rst" id="rst">Azzera filtri</button></form>
 <section><div class="lbar"><button type="button" class="btn o fbtn" id="fb">Filtri</button><span id="cnt"></span><label class="so">Ordina per <select id="so"><option value="name">Nome A–Z</option><option value="asc">Prezzo crescente</option><option value="desc">Prezzo decrescente</option><option value="nw">Novità</option></select></label></div>
 <div class="grid" id="lg"></div><div id="more" class="more"></div></section></div>`;
 const draw=()=>{const v=view();$('#cnt').textContent=v.length+(v.length===1?' prodotto':' prodotti');$('#lg').innerHTML=v.slice(0,st.n).map(card).join('')||'<p>Nessun prodotto con questi filtri.</p>';$('#more').innerHTML=v.length>st.n?`<button class="btn o" id="mb">Mostra altri (${v.length-st.n})</button>`:'';const m=$('#mb');if(m)m.onclick=()=>{st.n+=24;draw()}};
 const rd=()=>{const f=$('#flt');st.pr=(f.querySelector('[name=pr]:checked')||{}).value||'all';st.stock=!!f.stock?.checked;st.promo=!!f.promo?.checked;st.nw=!!f.nw?.checked;st.cat=new Set([...f.querySelectorAll('[name=cat]:checked')].map(x=>x.value));st.n=24;draw()};
 $('#flt').addEventListener('change',rd);$('#rst').onclick=()=>setTimeout(rd,0);
 $('#so').onchange=e=>{st.sort=e.target.value;draw()};$('#fb').onclick=()=>$('#flt').classList.toggle('open');draw()}
async function preferiti(){
 const ids=wish.get();
 if(!ids.length)return app.innerHTML='<p class="bc"><a href="#/">Home</a> › Preferiti</p><h1 class="lt">I tuoi preferiti</h1><div class="empty"><p>Non hai ancora salvato nessun prodotto. Tocca il cuore su un prodotto per ritrovarlo qui.</p><a class="btn" href="#/catalogo">Sfoglia i prodotti</a></div>';
 const {data:ps}=await sb.from('products').select(SEL).eq('active',true).in('id',ids).order('name');
 listing('I tuoi preferiti',ps||[],{crumb:'Preferiti',cats:false});app.insertAdjacentHTML('beforeend','<p class="wnote">I preferiti sono salvati su questo dispositivo.</p>');document.title='Preferiti · EKOS Coatings'}
async function bundleFor(p){
 const box=document.getElementById('bundle');if(!box)return;
 let ids=(p.pairs||[]).slice(0,3),title='Abbinamenti consigliati',sub='Completa il tuo acquisto';
 if(!ids.length){const {data}=await sb.rpc('bought_together',{pid:p.id});ids=(data||[]).map(x=>x.product_id);title='Spesso acquistati insieme';sub='Scelti da altri clienti'}
 if(!ids.length)return;
 const {data:ps}=await sb.from('products').select(SEL).in('id',ids).eq('active',true);
 const items=[p,...ids.map(i=>(ps||[]).find(x=>x.id===i)).filter(Boolean)].map(q=>({q,vs:(q.variants||[]).filter(v=>v.active&&v.price_net!=null&&v.stock>0).sort((a,b)=>a.position-b.position)})).filter(x=>x.vs.length);
 if(items.length<2||items[0].q.id!==p.id)return;
 box.innerHTML=`<section class="sec bnd"><div class="sh"><div><span class="ey">${sub}</span><h2>${title}</h2></div></div><div class="bl">${items.map((x,k)=>`<div class="bi"><label class="ck"><input type="checkbox" data-k="${k}" checked><span class="bn">${esc(x.q.name)}</span></label><div class="bim">${(x.q.images||[])[0]?`<img src="${esc(img(x.q.images[0]))}" alt="">`:''}</div><select data-v="${k}" aria-label="Confezione">${x.vs.map(v=>`<option value="${v.id}">${esc(v.label)} — ${eur(v.price_net)}</option>`).join('')}</select></div>`).join('')}<div class="bt"><small>Totale selezionati (IVA incl.)</small><b id="bsum"></b><button class="btn" id="badd">Aggiungi selezionati al carrello</button></div></div></section>`;
 const cur=()=>items.map((x,k)=>{const on=box.querySelector(`[data-k="${k}"]`).checked,v=x.vs.find(y=>y.id===box.querySelector(`[data-v="${k}"]`).value);return{x,on,v}});
 const sum=()=>{const c=cur().filter(i=>i.on);$('#bsum').textContent=eur(c.reduce((a,i)=>a+Number(i.v.price_net),0));$('#badd').disabled=!c.length};
 const vs0=document.getElementById('vs'),s0=box.querySelector('[data-v="0"]');
 if(vs0&&s0){if([...s0.options].some(o=>o.value===vs0.value))s0.value=vs0.value;vs0.addEventListener('change',()=>{if([...s0.options].some(o=>o.value===vs0.value)){s0.value=vs0.value;sum()}})}
 box.addEventListener('change',sum);sum();
 $('#badd').onclick=()=>{cur().filter(i=>i.on).forEach(i=>cart.add({...i.v,pname:i.x.q.name,pslug:i.x.q.slug,im:i.v.image||(i.x.q.images||[])[0]||''},1));openDrawer()}}
async function category(slug){
 const c=cats.find(x=>x.slug===slug);if(!c)return app.innerHTML='<p>Categoria non trovata.</p>';
 const {data:ps}=await sb.from('products').select(SEL).eq('active',true).eq('category_id',c.id).order('name');
 listing(c.name,ps||[],{cats:false});document.title=c.name+' · EKOS Coatings'}
async function catalogo(){
 const {data:ps}=await sb.from('products').select(SEL).eq('active',true).order('name');
 listing('Tutti i prodotti',ps||[]);document.title='Tutti i prodotti · EKOS Coatings'}
async function find(q){
 const t=q.replace(/[%,()]/g,' ').trim();
 const {data:ps}=await sb.from('products').select(SEL).eq('active',true).or(`name.ilike.%${t}%,short_desc.ilike.%${t}%,code.ilike.%${t}%`).order('name');
 listing('Risultati per “'+q+'”',ps||[],{crumb:'Ricerca'})}
async function product(slug){
 const {data:p}=await sb.from('products').select(SEL).eq('slug',slug).eq('active',true).maybeSingle();
 if(!p)return app.innerHTML='<p style="margin-top:30px">Prodotto non trovato.</p>';
 const vs=(p.variants||[]).filter(v=>v.active).sort((a,b)=>a.position-b.position),ims=p.images||[];
 const li=a=>(a||[]).length?`<ul class="sp">${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'';
 const buyable=vs.filter(v=>v.price_net!=null),two=!!(p.opt1_name&&buyable.some(v=>v.opt1));
 app.innerHTML=`<p style="margin-top:24px;font-size:12px"><a href="#/">Home</a> / ${p.categories?`<a href="#/categoria/${esc(p.categories.slug)}">${esc(p.categories.name)}</a> / `:''}${esc(p.name)}</p>
 <div class="pd"><div><div class="main">${ims[0]?`<img id="mi" src="${esc(img(ims[0]))}" alt="${esc(p.name)}">`:''}</div><div class="thumbs">${ims.length>1?ims.map(u=>`<img src="${esc(img(u))}" alt="" onclick="document.getElementById('mi').src=this.src">`).join(''):''}</div></div>
 <div><h1>${esc(p.name)}</h1>${p.code?`<small>Codice: ${esc(p.code)}</small>`:''}<p>${esc(p.short_desc||'')}</p>
 ${buyable.length?(two?`<input type="hidden" id="vs"><label>${esc(p.opt1_name)}</label><div class="row"><select id="o1">${(p.opt2_name?[...new Set(buyable.map(v=>v.opt1))].map(o=>`<option>${esc(o)}</option>`):buyable.map(v=>`<option value="${esc(v.opt1)}">${esc(v.opt1)} — ${eur(v.price_net)}${v.stock<1?' (esaurito)':''}</option>`)).join('')}</select></div>${/^Colore/.test(p.opt1_name)&&buyable.every(v=>v.image)?`<div class="swg">${[...new Map(buyable.map(v=>[v.opt1,v])).values()].map(v=>`<button type="button" data-o="${esc(v.opt1)}" title="${esc(v.opt1)}"><img src="${esc(img(v.image))}" alt="${esc(v.opt1)}"></button>`).join('')}</div>`:''}${p.opt2_name?`<label>${esc(p.opt2_name)}</label><div class="row"><select id="o2"></select></div>`:''}`:`<label>Confezione</label><div class="row"><select id="vs">${buyable.map(v=>`<option value="${v.id}">${esc(v.label)} — ${eur(v.price_net)} ${v.stock<1?' (esaurito)':''}</option>`).join('')}</select></div>`)+`
 <div id="pp" class="price" style="font-size:22px"></div><div id="av" style="font-size:13px;color:var(--mut)"></div>
 <div class="row"><input type="number" id="qty" min="1" value="1" aria-label="Quantità"><button class="btn" id="add">Aggiungi al carrello</button></div><div id="am"></div>`
 :`<div class="msg">Prezzo e disponibilità su richiesta. <a href="mailto:info@ekoscoatings.it?subject=Richiesta ${encodeURIComponent(p.name)}">Scrivici</a></div>`}
 <button type="button" class="wbtn${wish.has(p.id)?' on':''}" data-w="${esc(p.id)}" data-t="1"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 20.5s-8-4.9-8-10.6A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 2.9c0 5.7-8 10.6-8 10.6z"/></svg><span>${wish.has(p.id)?'Nei preferiti':'Aggiungi ai preferiti'}</span></button><div class="dl">${p.tds_url?`<a href="${esc(img(p.tds_url))}" target="_blank" rel="noopener">Scheda tecnica (PDF)</a>`:''}${p.sds_url?`<a href="${esc(img(p.sds_url))}" target="_blank" rel="noopener">Scheda di sicurezza (PDF)</a>`:''}</div></div></div>
 <div id="bundle"></div><div id="tabs"></div>${p.long_desc?`<h2>Descrizione</h2><p>${esc(p.long_desc)}</p>`:''}${(p.features||[]).length?`<h2>Caratteristiche principali</h2>${li(p.features)}`:''}${(p.uses||[]).length?`<h2>Destinazioni d'uso</h2>${li(p.uses)}`:''}${(p.application||[]).length?`<h2>Modalità di applicazione</h2>${li(p.application)}`:''}`;
 document.title=(p.seo_title||p.name+' · EKOS Coatings');
 relatedFor(p);
 let m=document.querySelector('meta[name=description]');if(m)m.content=p.seo_desc||p.short_desc||'';
 document.querySelectorAll('script[data-ld]').forEach(x=>x.remove());
 if(buyable.length){const s=document.createElement('script');s.type='application/ld+json';s.dataset.ld=1;
  s.textContent=JSON.stringify({'@context':'https://schema.org','@type':'Product',name:p.name,description:p.short_desc,sku:p.code||undefined,image:ims.map(u=>new URL(img(u),location.origin).href),brand:{'@type':'Brand',name:'EKOS Coatings'},
  offers:buyable.map(v=>({'@type':'Offer',sku:v.sku||undefined,priceCurrency:'EUR',price:v.price_net,priceSpecification:{'@type':'PriceSpecification',price:v.price_net,priceCurrency:'EUR',valueAddedTaxIncluded:true},availability:v.stock>0?'https://schema.org/InStock':'https://schema.org/OutOfStock',url:location.href}))});document.head.appendChild(s)}
 if(!buyable.length)return;
 const upd=()=>{const v=buyable.find(x=>x.id===$('#vs').value);if(v.image&&$('#mi'))$('#mi').src=img(v.image);$('#pp').innerHTML=(v.compare_at?`<s>${eur(v.compare_at)}</s>`:'')+eur(v.price_net)+' <small style="font-size:12px">IVA '+S.vat_rate+'% inclusa</small>';
  $('#av').textContent=v.stock>0?(v.stock>10?'Disponibile':'Disponibili: '+v.stock+' pz'):'Non disponibile';$('#add').disabled=v.stock<1;$('#qty').max=v.stock};
 const sync=()=>{const a=$('#o1').value,l=buyable.filter(v=>v.opt1===a),o2=$('#o2');let b=o2?o2.value:'';if(o2){o2.innerHTML=l.map(v=>`<option value="${esc(v.opt2||'')}">${esc(v.opt2||'')} — ${eur(v.price_net)}${v.stock<1?' (esaurito)':''}</option>`).join('');if(l.some(v=>v.opt2===b))o2.value=b;b=o2.value}const v=l.find(x=>!o2||(x.opt2||'')===b)||l[0];$('#vs').value=v.id;app.querySelectorAll('.swg button').forEach(b=>b.classList.toggle('on',b.dataset.o===a));upd()};
 if(two){app.querySelectorAll('.swg button').forEach(b=>b.onclick=()=>{$('#o1').value=b.dataset.o;sync()});$('#o1').onchange=sync;if($('#o2'))$('#o2').onchange=sync;sync()}else{$('#vs').onchange=upd;upd()}bundleFor(p);
 $('#add').onclick=()=>{const v=buyable.find(x=>x.id===$('#vs').value),q=Math.max(1,parseInt($('#qty').value)||1);cart.add({...v,pname:p.name,pslug:p.slug,im:v.image||ims[0]||''},q);$('#am').innerHTML='<div class="msg">Aggiunto al carrello. <a href="#/carrello">Vai al carrello</a></div>';openDrawer()}}
async function relatedFor(p){if(!p.category_id)return;const {data}=await sb.from('products').select(SEL).eq('active',true).eq('category_id',p.category_id).neq('id',p.id).limit(4);
 if(data&&data.length&&app.querySelector('#tabs'))app.querySelector('#tabs').outerHTML=`<section class="sec"><div class="sh"><div><span class="ey">Dalla stessa categoria</span><h2>Potrebbe interessarti</h2></div></div><div class="grid">${data.map(card).join('')}</div></section>`;}
function totals(c,disc){
 const sub=c.reduce((a,i)=>a+i.price*i.qty,0),d=Math.min(disc||0,sub),free=S.free_shipping_over&&(sub-d)>=parseFloat(S.free_shipping_over),
 ship=c.length?(free?0:parseFloat(S.shipping_flat)):0,base=sub-d+ship,r=parseFloat(S.vat_rate)/100,vat=base-base/(1+r);return{sub,d,ship,vat,total:base}}
const tot=t=>`<table class="tot" style="width:100%"><tr><td>Subtotale</td><td style="text-align:right">${eur(t.sub)}</td></tr>${t.d?`<tr><td>Sconto</td><td style="text-align:right">−${eur(t.d)}</td></tr>`:''}<tr><td>Spedizione</td><td style="text-align:right">${t.ship?eur(t.ship):'Gratuita'}</td></tr><tr><td>di cui IVA ${S.vat_rate}%</td><td style="text-align:right">${eur(t.vat)}</td></tr><tr><td>Totale</td><td style="text-align:right">${eur(t.total)}</td></tr></table>`;
const stp=n=>`<div class="steps">${['Carrello','Dati e pagamento','Conferma'].map((t,i)=>`<span class="${i+1===n?'on':i+1<n?'dn':''}"><i>${i+1}</i>${t}</span>`).join('')}</div>`;
const trust=`<ul class="trust"><li>Pagamento sicuro con carta, Apple Pay, Google Pay, Revolut Pay, Klarna, Satispay o bonifico</li><li>Spedizione in tutta Italia</li><li>Assistenza tecnica: +39 379 220 8055</li></ul>`;
function cartPage(){const c=cart.get();
 if(!c.length)return app.innerHTML='<h1 style="margin-top:30px">Il tuo carrello</h1><p>Il carrello è vuoto.</p><a class="btn" href="#/">Vai ai prodotti</a>';
 app.innerHTML=`${stp(1)}<h1>Il tuo carrello</h1><div class="two"><table class="t cartt"><tr><th>Prodotto</th><th>Prezzo</th><th>Q.tà</th><th></th></tr>${c.map((i,k)=>`<tr><td><div class="ci2">${i.im?`<img src="${esc(img(i.im))}" alt="">`:'<span></span>'}<div><a href="#/prodotto/${esc(i.slug)}">${esc(i.name)}</a><br><small>${esc(i.label)}</small></div></div></td><td>${eur(i.price)}</td><td><input type="number" min="1" max="${i.stock}" value="${i.qty}" data-k="${k}" style="width:70px"></td><td><button class="btn o" data-d="${k}" style="padding:6px 12px">✕</button></td></tr>`).join('')}</table>
 <div class="box">${tot(totals(c))}<p style="font-size:12px;color:var(--mut)">Codice sconto e spedizione al checkout.</p><a class="btn" href="#/checkout" style="display:block;text-align:center">Procedi al checkout</a>${trust}<p style="text-align:center;margin:10px 0 0"><a href="#/" style="font-size:12px">← Continua gli acquisti</a></p></div></div>`;
 app.querySelectorAll('input[data-k]').forEach(e=>e.onchange=()=>{const c=cart.get(),i=c[e.dataset.k];i.qty=Math.max(1,Math.min(parseInt(e.value)||1,i.stock));cart.set(c);cartPage()});
 app.querySelectorAll('[data-d]').forEach(e=>e.onclick=()=>{const c=cart.get();c.splice(e.dataset.d,1);cart.set(c);cartPage()})}
async function checkout(){const c=cart.get();if(!c.length)return location.hash='#/carrello';
 const {data:{session}}=await sb.auth.getSession();let pr={};if(session){const {data}=await sb.from('profiles').select('*').eq('id',session.user.id).maybeSingle();pr=data||{}}
 const a=pr.address||{},f=(n,l,v,w)=>`<div class="${w?'w':''}"><label>${l}</label><input name="${n}" value="${esc(v||'')}" ${w===2?'':'required'}></div>`;
 app.innerHTML=`${stp(2)}<h1>Checkout</h1>${session?'':'<p><a href="#/account">Accedi o registrati</a> per salvare indirizzi e storico ordini, oppure continua come ospite.</p>'}
 <form id="co" class="two"><div class="box"><h3>Contatti e spedizione</h3><div class="f2">${f('email','Email',session?.user.email,1)}${f('name','Nome e cognome / Ragione sociale',pr.full_name)}${f('phone','Telefono',pr.phone)}${f('line1','Indirizzo',a.line1,1)}${f('city','Città',a.city)}${f('zip','CAP',a.zip)}${f('prov','Provincia',a.prov)}${f('country','Paese',a.country||'Italia')}${f('vat','P. IVA (opzionale)',pr.vat_number,2)}${f('sdi','Codice SDI / PEC (opzionale)',pr.sdi,2)}</div><label>Note per l'ordine</label><textarea name="note" rows="2"></textarea>
 <h3 style="margin-top:20px">Pagamento</h3><label style="text-transform:none;font-size:14px;color:var(--ink)"><input type="radio" name="pm" value="card" checked style="width:auto"> Carta, Apple Pay, Google Pay, Revolut Pay, Klarna o Satispay (pagamento sicuro con Stripe)</label><label style="text-transform:none;font-size:14px;color:var(--ink)"><input type="radio" name="pm" value="bank" style="width:auto"> Bonifico bancario</label></div>
 <div class="box"><h3>Riepilogo</h3>${c.map(i=>`<div style="display:flex;justify-content:space-between;font-size:14px"><span>${i.qty} × ${esc(i.name)} ${esc(i.label)}</span><span>${eur(i.qty*i.price)}</span></div>`).join('')}<hr style="border:0;border-top:1px solid var(--line)"><label>Codice sconto</label><input name="code" placeholder="Codice"><div id="tt" style="margin-top:12px">${tot(totals(c))}</div><p style="font-size:12px;color:var(--mut)">Il totale definitivo è calcolato dal server all'invio.</p><div id="em"></div><label style="text-transform:none;font-size:13px;color:var(--ink);display:flex;gap:8px;align-items:flex-start;margin:10px 0"><input type="checkbox" name="acc" required style="width:auto;margin-top:3px"><span>Ho letto e accetto le <a href="#/info/condizioni" target="_blank">condizioni di vendita</a> e l'<a href="#/info/privacy" target="_blank">informativa sulla privacy</a>.</span></label><button class="btn" style="width:100%" id="go">Conferma ordine</button>${trust}</div></form>`;
 $('#co').onsubmit=async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target)),b=$('#go');b.disabled=true;b.textContent='Invio…';
  const ad={name:d.name,phone:d.phone,line1:d.line1,city:d.city,zip:d.zip,prov:d.prov,country:d.country,vat:d.vat,sdi:d.sdi};
  const h={'Content-Type':'application/json',apikey:C.SUPABASE_ANON_KEY};if(session)h.Authorization='Bearer '+session.access_token;
  try{const r=await fetch(C.SUPABASE_URL+'/functions/v1/create-order',{method:'POST',headers:h,body:JSON.stringify({email:d.email,items:c.map(i=>({variant_id:i.id,qty:i.qty})),ship_address:ad,payment_method:d.pm,discount_code:d.code||null,note:d.note})}),j=await r.json();
   if(!r.ok)throw new Error(j.error||'Errore');cart.set([]);if(j.url)return location.href=j.url;
   sessionStorage.setItem('bank',JSON.stringify(j.bank));location.hash='#/grazie/'+j.order}catch(x){$('#em').innerHTML='<div class="msg err">'+esc(x.message)+'</div>';b.disabled=false;b.textContent='Conferma ordine'}}}
function thanks(n){let b=null;try{b=JSON.parse(sessionStorage.getItem('bank'))}catch(e){}
 app.innerHTML=`${stp(3)}<h1>Grazie per il tuo ordine n. ${esc(n)}</h1><div class="msg">Ti abbiamo inviato una email di conferma.</div>${b?`<div class="box"><h3>Dati per il bonifico</h3><p>Intestatario: <b>${esc(b.holder)}</b><br>IBAN: <b>${esc(b.iban)}</b><br>Importo: <b>${eur(b.total)}</b><br>Causale: <b>${esc(b.causale)}</b></p><p>L'ordine sarà evaso dopo l'accredito.</p></div>`:'<p>Il pagamento con carta è in conferma: lo stato dell\'ordine si aggiorna in pochi istanti.</p>'}<a class="btn" href="#/">Torna allo shop</a>`}
async function account(){const {data:{session}}=await sb.auth.getSession();
 if(!session){app.innerHTML=`<h1 style="margin-top:30px">Account</h1><div class="two"><form class="box" id="li"><h3>Accedi</h3><label>Email</label><input name="e" type="email" required><label>Password</label><input name="p" type="password" required><div id="m1"></div><p><button class="btn">Accedi</button></p><a href="#" id="fg">Password dimenticata?</a></form><form class="box" id="rg"><h3>Registrati</h3><label>Email</label><input name="e" type="email" required><label>Password (min. 8)</label><input name="p" type="password" minlength="8" required><div id="m2"></div><p><button class="btn o">Crea account</button></p></form></div>`;
  $('#li').onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target),{error}=await sb.auth.signInWithPassword({email:f.get('e'),password:f.get('p')});error?$('#m1').innerHTML='<div class="msg err">Credenziali non valide</div>':account()};
  $('#rg').onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target),{error}=await sb.auth.signUp({email:f.get('e'),password:f.get('p'),options:{emailRedirectTo:location.origin+location.pathname}});$('#m2').innerHTML=error?'<div class="msg err">'+esc(error.message)+'</div>':'<div class="msg">Controlla la tua email per confermare la registrazione.</div>'};
  $('#fg').onclick=async e=>{e.preventDefault();const m=prompt('Email del tuo account:');if(m){await sb.auth.resetPasswordForEmail(m,{redirectTo:location.origin+location.pathname});alert('Se l\'account esiste, riceverai una email.')}};return}
 const {data:pr}=await sb.from('profiles').select('*').eq('id',session.user.id).maybeSingle(),{data:os}=await sb.from('orders').select('*').order('created_at',{ascending:false});
 const a=pr?.address||{};
 app.innerHTML=`<h1 style="margin-top:30px">Il mio account</h1><p>${esc(session.user.email)} · <a href="#" id="lo">Esci</a>${pr?.is_admin?' · <a href="admin.html">Pannello amministratore</a>':''}</p><div class="two"><div><h2>Storico ordini</h2>${(os||[]).length?`<table class="t"><tr><th>N.</th><th>Data</th><th>Stato</th><th>Totale</th></tr>${os.map(o=>`<tr><td>${o.number}</td><td>${new Date(o.created_at).toLocaleDateString('it-IT')}</td><td>${esc(o.status.replace(/_/g,' '))}</td><td>${eur(o.total)}</td></tr>`).join('')}</table>`:'<p>Nessun ordine.</p>'}</div>
 <form class="box" id="pf"><h3>Dati e indirizzo</h3><label>Nome / Ragione sociale</label><input name="full_name" value="${esc(pr?.full_name)}"><label>Telefono</label><input name="phone" value="${esc(pr?.phone)}"><label>Indirizzo</label><input name="line1" value="${esc(a.line1)}"><div class="f2"><div><label>Città</label><input name="city" value="${esc(a.city)}"></div><div><label>CAP</label><input name="zip" value="${esc(a.zip)}"></div></div><label>P. IVA</label><input name="vat_number" value="${esc(pr?.vat_number)}"><label>SDI / PEC</label><input name="sdi" value="${esc(pr?.sdi)}"><p><button class="btn">Salva</button> <span id="ps"></span></p></form></div>`;
 $('#lo').onclick=async e=>{e.preventDefault();await sb.auth.signOut();account()};
 $('#pf').onsubmit=async e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));await sb.from('profiles').update({full_name:f.full_name,phone:f.phone,vat_number:f.vat_number,sdi:f.sdi,address:{line1:f.line1,city:f.city,zip:f.zip}}).eq('id',session.user.id);$('#ps').textContent='Salvato'}}
function info(k){const L=(window.LEGAL||{})[k];if(!L)return home();document.title=L.t+' – EKOS Coatings';app.innerHTML=`<div class="legal"><p class="crumb"><a href="#/">Home</a> › ${esc(L.t)}</p><h1>${esc(L.t)}</h1>${L.h}</div>`}
async function route(){
 if(!sb)return setup();const h=location.hash.replace(/^#\/?/,'').split('/'),[a,b]=h;window.scrollTo(0,0);
 try{if(!a)await home();else if(a==='categoria')await category(b);else if(a==='prodotto')await product(b);else if(a==='catalogo')await catalogo();else if(a==='preferiti')await preferiti();else if(a==='cerca')await find(decodeURIComponent(b||''));else if(a==='carrello')cartPage();else if(a==='checkout')await checkout();else if(a==='grazie')thanks(b);else if(a==='account')await account();else if(a==='info')info(b);else await home()}
 catch(e){app.innerHTML='<div class="msg err" style="margin-top:30px">Errore di caricamento. Riprova più tardi.</div>';console.error(e)}}
window.Shop={search(f){const q=f.q.value.trim();if(q)location.hash='#/cerca/'+encodeURIComponent(q);return false}};
(async()=>{cart.badge();wish.badge();if(!sb)return setup();
 const [{data:st},{data:ct}]=await Promise.all([sb.from('settings').select('*'),sb.from('categories').select('*').order('position').order('name')]);
 (st||[]).forEach(x=>S[x.key]=x.value);cats=ct||[];
 const fr=S.free_shipping_over?`Spedizione gratuita oltre ${eur(S.free_shipping_over)}`:`Spedizione a tariffa fissa ${eur(S.shipping_flat)}`;
 $('#ann').innerHTML=`<span>${fr}</span><span>Carta, Apple Pay, Google Pay, Revolut Pay, Klarna, Satispay o bonifico</span><span>Consulenza tecnica: +39 379 220 8055</span>`;
 $('#catnav').innerHTML=`<a href="#/catalogo">Tutti i prodotti</a>${cats.map(c=>`<div class="mm"><a href="#/categoria/${esc(c.slug)}">${esc(c.name)}</a><div class="mmp" data-c="${c.id}"></div></div>`).join('')}<a href="#/cerca/kit">Kit</a>`;
 sb.from('products').select('name,slug,category_id').eq('active',true).order('name').then(({data})=>{(data||[]).forEach(p=>{const m=document.querySelector('.mmp[data-c="'+p.category_id+'"]');if(m)m.insertAdjacentHTML('beforeend',`<a href="#/prodotto/${esc(p.slug)}">${esc(p.name)}</a>`)});document.querySelectorAll('.mmp').forEach(m=>{const c=cats.find(x=>String(x.id)===m.dataset.c);if(!c)return;if(!m.children.length)m.closest('.mm').classList.add('nomm');else m.insertAdjacentHTML('beforeend',`<a class="va" href="#/categoria/${esc(c.slug)}">Vedi tutto →</a>`)})});
 window.addEventListener('hashchange',route);route()})();
})();
