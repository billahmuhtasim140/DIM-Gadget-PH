/* DIM Gadget PH – shared behaviour. Cart/wishlist use localStorage. */
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const peso=n=>'₱'+n.toLocaleString('en-PH');
const store={get:(k)=>{try{return JSON.parse(localStorage.getItem(k))||[]}catch{return[]}},set:(k,v)=>localStorage.setItem(k,JSON.stringify(v))};
const byId=id=>PRODUCTS.find(p=>p.id===id);
function toast(m){let t=$('#toast');t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2000)}
/* Cart */
function addToCart(id,qty=1,opt={}){if(byId(id).stock==='Out of Stock')return toast('Out of stock (demo)');
 const c=store.get('cart'),k=id+'|'+(opt.color||'')+'|'+(opt.storage||''),i=c.find(x=>x.key===k);
 i?i.qty+=qty:c.push({key:k,id,qty,...opt});store.set('cart',c);updateBadge();toast('Added to cart')}
function updateBadge(){const n=store.get('cart').reduce((a,b)=>a+b.qty,0);$$('.badge').forEach(b=>b.textContent=n)}
function toggleWish(id){let w=store.get('wish');w=w.includes(id)?w.filter(x=>x!==id):[...w,id];store.set('wish',w);toast(w.includes(id)?'Saved to wishlist':'Removed from wishlist');$$('.wish[data-id="'+id+'"]').forEach(b=>b.textContent=w.includes(id)?'♥':'♡')}
/* Product card */
function card(p){const w=store.get('wish').includes(p.id),cl=p.stock==='Out of Stock'?'out':p.stock==='Limited Stock'?'lim':'';
 return `<article class="card rv"><button class="wish" data-id="${p.id}" aria-label="Wishlist">${w?'♥':'♡'}</button>
 <a href="product.html?id=${p.id}"><img src="${p.images[0]}" alt="${p.name}" loading="lazy"></a>
 <div class="b"><small>${p.brand} · ${p.category}</small><strong>${p.name}</strong>
 <div class="price">${peso(p.price)}${p.previousPrice?`<span class="old">${peso(p.previousPrice)}</span>`:''}</div>
 <span class="stock ${cl}">${p.stock}</span><small>Demo price</small>
 <div class="acts"><a class="btn o sm" href="product.html?id=${p.id}">View Details</a><button class="btn sm add" data-id="${p.id}">Add to Cart</button></div></div></article>`}
function bindCards(c=document){$$('.add',c).forEach(b=>b.onclick=()=>addToCart(b.dataset.id));$$('.wish',c).forEach(b=>b.onclick=()=>toggleWish(b.dataset.id));observe()}
function showCards(el,list){el.innerHTML=list.length?list.map(card).join(''):'<p class="sub">No products match your search.</p>';bindCards(el)}
function observe(){const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.1});$$('.rv:not(.in)').forEach(e=>io.observe(e))}
/* Header / footer shared across pages */
const PAGES=[['index.html','Home'],['products.html','Products'],['about.html','About'],['contact.html','Contact']];
function layout(){const cur=location.pathname.split('/').pop()||'index.html';
 $('#hdr').innerHTML=`<div class="demo">Concept demo – sample products, prices and availability are placeholders, not a live store.</div><div class="wrap nav"><a class="brand" href="index.html"><img src="assets/images/logo.png" alt="DIM Gadget PH logo">DIM Gadget PH</a>
 <nav><ul id="menu">${PAGES.map(([h,t])=>`<li><a href="${h}" class="${cur===h?'on':''}">${t}</a></li>`).join('')}</ul></nav>
 <div class="icons"><a class="cartlink" href="cart.html">🛒<span class="badge">0</span></a><button class="burger" aria-label="Menu" id="bg">☰</button></div></div>`;
 $('#ftr').innerHTML=`<div class="wrap"><div class="cols"><div><h4>DIM Gadget PH</h4><p>Smartphones, Apple products and electronic accessories.</p></div>
 <div><h4>Shop</h4><ul>${PAGES.map(([h,t])=>`<li><a href="${h}">${t}</a></li>`).join('')}<li><a href="cart.html">Cart</a></li></ul></div>
 <div><h4>Follow</h4><ul><li><a href="https://www.facebook.com/dimgadgetph/" target="_blank" rel="noopener">Facebook</a></li><li><a href="https://www.instagram.com/dimgadgetph/" target="_blank" rel="noopener">Instagram</a></li><li><a href="https://www.tiktok.com/@dimgadgetph" target="_blank" rel="noopener">TikTok</a></li><li><a href="https://www.youtube.com/@DIMGADGETPH" target="_blank" rel="noopener">YouTube</a></li></ul></div>
 <div><h4>Visit</h4><p>Greenhills Shopping Center, 2nd Floor, Bridgeway Shops, San Juan City, Metro Manila</p><p><a href="tel:+639175944567">+63 917 594 4567</a></p></div></div>
 <div class="copy">© <span id="yr"></span> DIM Gadget PH website concept. Product data is demo content.</div></div>`;
 $('#yr').textContent=new Date().getFullYear();
 document.body.insertAdjacentHTML('beforeend','<button id="top" aria-label="Back to top">↑</button><div id="toast"></div>');
 $('#bg').onclick=()=>$('#menu').classList.toggle('open');
 const t=$('#top');t.onclick=()=>scrollTo({top:0,behavior:'smooth'});addEventListener('scroll',()=>t.classList.toggle('show',scrollY>500));
 updateBadge();observe()}
/* Page logic */
const pages={
index(){const f=(sel,list)=>showCards($(sel),list);
 $('#cats').innerHTML=CATEGORIES.map(c=>`<a class="cat rv" href="products.html?cat=${encodeURIComponent(c)}">${c}</a>`).join('');
 f('#best',PRODUCTS.slice(0,4));f('#new',PRODUCTS.slice(8,12));f('#apple',PRODUCTS.filter(p=>p.brand==='Apple').slice(0,4));observe()},
products(){const g=$('#list'),q=$('#q'),c=$('#cat'),b=$('#brand'),s=$('#sort');
 c.innerHTML='<option value="">All categories</option>'+CATEGORIES.map(x=>`<option>${x}</option>`).join('');
 b.innerHTML='<option value="">All brands</option>'+[...new Set(PRODUCTS.map(p=>p.brand))].map(x=>`<option>${x}</option>`).join('');
 c.value=new URLSearchParams(location.search).get('cat')||'';
 const run=()=>{let l=PRODUCTS.filter(p=>(!c.value||p.category===c.value)&&(!b.value||p.brand===b.value)&&p.name.toLowerCase().includes(q.value.toLowerCase()));
  if(s.value==='lo')l.sort((x,y)=>x.price-y.price);if(s.value==='hi')l.sort((x,y)=>y.price-x.price);showCards(g,l);$('#count').textContent=l.length+' products (demo)'};
 [q,c,b,s].forEach(e=>e.oninput=run);g.innerHTML='<div class="skel"></div>'.repeat(4);setTimeout(run,250)},
product(){const p=byId(new URLSearchParams(location.search).get('id'));const el=$('#pd');
 if(!p){el.innerHTML='<p>Product not found. <a href="products.html" style="color:var(--a)">Back to products</a></p>';return}
 document.title=p.name+' | DIM Gadget PH';let col=p.colors[0],st=p.storage[0],q=1;
 el.innerHTML=`<div class="two pd"><div><div class="main"><img id="mi" src="${p.images[0]}" alt="${p.name}"></div><div class="thumbs">${p.images.map((i,n)=>`<img src="${i}" class="${n?'':'on'}" alt="view ${n+1}">`).join('')}</div></div>
 <div><small style="color:var(--m)">${p.brand} · ${p.category}</small><h1 style="font-size:2.4rem">${p.name}</h1>
 <p class="price" style="font-size:1.6rem;margin:10px 0">${peso(p.price)}${p.previousPrice?`<span class="old">${peso(p.previousPrice)}</span>`:''}</p><small>Demo price – unverified</small>
 <p class="sub" style="margin:14px 0">${p.description}</p><span class="stock">${p.stock}</span>
 <h4 style="margin-top:18px">Color</h4><div class="opts" id="oc">${p.colors.map((x,i)=>`<button class="opt ${i?'':'on'}">${x}</button>`).join('')}</div>
 <h4>Storage</h4><div class="opts" id="os">${p.storage.map((x,i)=>`<button class="opt ${i?'':'on'}">${x}</button>`).join('')}</div>
 <div class="qty"><button id="m">−</button><span id="n">1</span><button id="pl">+</button></div>
 <p style="margin-top:20px"><button class="btn" id="ad">Add to Cart</button></p>
 <table>${Object.entries(p.specs).map(([k,v])=>`<tr><td>${k}</td><td>${v}</td></tr>`).join('')}</table></div></div>`;
 $$('.thumbs img').forEach(t=>t.onclick=()=>{$('#mi').src=t.src;$$('.thumbs img').forEach(x=>x.classList.remove('on'));t.classList.add('on')});
 const pick=(id,fn)=>$$('#'+id+' .opt').forEach(b=>b.onclick=()=>{$$('#'+id+' .opt').forEach(x=>x.classList.remove('on'));b.classList.add('on');fn(b.textContent)});
 pick('oc',v=>col=v);pick('os',v=>st=v);
 $('#m').onclick=()=>$('#n').textContent=q=Math.max(1,q-1);$('#pl').onclick=()=>$('#n').textContent=++q;
 $('#ad').onclick=()=>addToCart(p.id,q,{color:col,storage:st});
 showCards($('#rel'),PRODUCTS.filter(x=>x.category===p.category&&x.id!==p.id).concat(PRODUCTS.filter(x=>x.category!==p.category)).slice(0,4))},
cart(){const draw=()=>{const c=store.get('cart'),box=$('#items');
 if(!c.length){box.innerHTML='<p class="sub">Your cart is empty.</p>';$('#sum').style.display='none';return}$('#sum').style.display='';
 box.innerHTML=c.map((i,n)=>{const p=byId(i.id);return `<div class="row"><img src="${p.images[0]}" alt=""><div><strong>${p.name}</strong><br><small>${i.color||''} ${i.storage||''}</small></div>
 <div class="qty"><button data-d="-1" data-n="${n}">−</button><span>${i.qty}</span><button data-d="1" data-n="${n}">+</button></div><div><strong>${peso(p.price*i.qty)}</strong><br><a href="#" data-r="${n}" style="color:var(--a);font-size:.85rem">Remove</a></div></div>`}).join('');
 $('#tot').textContent=peso(c.reduce((a,i)=>a+byId(i.id).price*i.qty,0));$('#cnt').textContent=c.reduce((a,i)=>a+i.qty,0);
 $$('[data-d]').forEach(b=>b.onclick=()=>{const c=store.get('cart');c[b.dataset.n].qty=Math.max(1,c[b.dataset.n].qty+ +b.dataset.d);store.set('cart',c);updateBadge();draw()});
 $$('[data-r]').forEach(b=>b.onclick=e=>{e.preventDefault();const c=store.get('cart');c.splice(b.dataset.r,1);store.set('cart',c);updateBadge();draw()})};draw()},
checkout(){const c=store.get('cart');$('#os').innerHTML=c.length?c.map(i=>`<p>${byId(i.id).name} × ${i.qty} — ${peso(byId(i.id).price*i.qty)}</p>`).join(''):'<p>Your cart is empty.</p>';
 $('#tot').textContent=peso(c.reduce((a,i)=>a+byId(i.id).price*i.qty,0));
 $('#co').onsubmit=e=>{e.preventDefault();if(validate(e.target))$('#res').textContent='Demo only: no order was placed and no payment was taken. Backend integration is required for real orders.'}},
contact(){$('#cf').onsubmit=e=>{e.preventDefault();if(validate(e.target))$('#res').textContent='Demo only: this form is not connected to a server yet, so nothing was sent. Please call or message us instead.'}}};
function validate(f){let ok=true;$$('[required]',f).forEach(i=>{const e=i.nextElementSibling;let m='';
 if(!i.value.trim())m='Required';else if(i.type==='email'&&!/^\S+@\S+\.\S+$/.test(i.value))m='Invalid email';else if(i.type==='tel'&&!/^[+\d\s-]{7,}$/.test(i.value))m='Invalid phone';
 if(e&&e.classList.contains('err'))e.textContent=m;if(m)ok=false});return ok}
document.addEventListener('DOMContentLoaded',()=>{layout();const pg=document.body.dataset.page;pages[pg]&&pages[pg]()});
