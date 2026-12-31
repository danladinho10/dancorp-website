/* Dancorp Global Cycle Network: shared site behaviour */
(function(){
var WA='8617098929646',EMAIL='dancorpnetwork@gmail.com';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

/* theme toggle */
var root=document.documentElement,tg=$('#tg');
function lab(){if(!tg)return;var d=root.dataset.mode==='dark';tg.setAttribute('aria-label',d?'Switch to light mode':'Switch to dark mode')}
if(tg){lab();tg.addEventListener('click',function(){var m=root.dataset.mode==='dark'?'light':'dark';root.dataset.theme=m;root.dataset.mode=m;try{localStorage.setItem('dc-theme',m)}catch(e){}lab()})}

/* mobile menu */
var mb=$('#mb'),nav=$('#nav');
if(mb&&nav){mb.addEventListener('click',function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu'});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');mb.setAttribute('aria-expanded',false);mb.textContent='Menu';mb.focus()}})}

/* announcement carousel */
(function(){var sl=$$('.ann-slide');if(sl.length<2)return;var i=0,t;
 function go(d){var c=sl[i];c.classList.remove('is-on');c.classList.add('is-out');i=(i+d+sl.length)%sl.length;var n=sl[i];n.classList.remove('is-out');n.classList.add('is-on');setTimeout(function(){c.classList.remove('is-out')},500)}
 function run(){clearInterval(t);if(!reduce)t=setInterval(function(){go(1)},4500)}
 $$('.ann-nav').forEach(function(b){b.addEventListener('click',function(){go(+b.dataset.d);run()})});
 var a=$('.ann');a.addEventListener('mouseenter',function(){clearInterval(t)});a.addEventListener('mouseleave',run);a.addEventListener('focusin',function(){clearInterval(t)});run()})();

/* reveal on scroll */
if('IntersectionObserver' in window&&!reduce){var rio=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');rio.unobserve(en.target)}})},{threshold:.08});$$('.rv').forEach(function(el){rio.observe(el)})}else $$('.rv').forEach(function(el){el.classList.add('in')});

/* division tabs (home) */
(function(){var dl=$('#divlist');if(!dl)return;var btns=$$('button',dl),panels=$$('.det [role=tabpanel]'),cur=0;
 function show(i,scroll){cur=i;btns.forEach(function(b,j){b.setAttribute('aria-selected',j===i);b.tabIndex=j===i?0:-1});panels.forEach(function(p,j){p.hidden=j!==i;if(j===i)p.classList.add('swap')});
  if(scroll&&matchMedia('(max-width:860px)').matches)panels[i].scrollIntoView({behavior:'smooth',block:'start'})}
 btns.forEach(function(b,i){b.addEventListener('click',function(){show(i,true)})});
 dl.addEventListener('keydown',function(e){var k={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(!k)return;e.preventDefault();var n=(cur+k+btns.length)%btns.length;show(n,false);btns[n].focus()});
 show(0,false)})();

/* transit bars + arrival estimate */
var TR=[{n:'Express air',d:2,t:'Under 48 hours'},{n:'Standard air',d:7,t:'About 7 days'},{n:'Sea freight',d:60,t:'About 2 months'}];
var fmt=function(d){return d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',year:'numeric'})};
var pad=function(n){return String(n).padStart(2,'0')};
$$('[data-eta]').forEach(function(box){
 var bars=$('.bars',box),sd=$('input[type=date]',box),arr=$('ul',box),pick=1,bb=[];
 if(bars){bars.innerHTML=TR.map(function(m){return '<button class="bar" type="button" aria-pressed="false"><span>'+esc(m.n)+'</span><span class="tr"><span class="fl" style="width:0"></span><span class="v">'+esc(m.t)+'</span></span></button>'}).join('');
  bb=$$('.bar',bars);
  var grow=function(){bb.forEach(function(b,i){b.querySelector('.fl').style.width='calc((100% - 7.5em) * '+(TR[i].d/60)+')'})};
  if('IntersectionObserver' in window&&!reduce){var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){grow();io.disconnect()}},{threshold:.3});io.observe(bars)}else grow();
  bb.forEach(function(b,i){b.addEventListener('click',function(){pick=i;show()})})}
 var t=new Date();if(sd)sd.value=t.getFullYear()+'-'+pad(t.getMonth()+1)+'-'+pad(t.getDate());
 function show(){var p=(sd&&sd.value||'').split('-').map(Number);var base=p.length===3&&p[0]?new Date(p[0],p[1]-1,p[2]):new Date();
  bb.forEach(function(b,i){b.setAttribute('aria-pressed',i===pick)});
  if(arr)arr.innerHTML=TR.map(function(m,i){var d=new Date(base);d.setDate(d.getDate()+m.d);return '<li'+(i===pick&&bb.length?' style="color:var(--tcl)"':'')+'><b>'+esc(m.n)+'</b><span>around '+esc(fmt(d))+'</span></li>'}).join('')}
 if(sd){sd.addEventListener('change',show);sd.addEventListener('input',show)}show()});

/* CBM calculator */
var CONT=[['20ft container',33],['40ft container',67]];
$$('[data-cbm]').forEach(function(box){
 var g=$('.gauges',box);if(g)g.innerHTML=CONT.map(function(c){return '<div class="gauge"><div class="hd"><b>'+esc(c[0])+'</b><span></span></div><div class="tk"><i></i></div></div>'}).join('');
 var ins=$$('input',box),out=$('[data-out]',box),gs=$$('.gauge',box);
 function calc(){var v=ins.map(function(i){return Math.max(0,parseFloat(i.value)||0)});var tot=v[0]*v[1]*v[2]/1e6*(v[3]===undefined?1:v[3]);
  out.textContent=tot<10?tot.toFixed(2):tot.toFixed(1);
  gs.forEach(function(el,i){var pc=tot/CONT[i][1]*100;el.querySelector('i').style.width=Math.min(100,pc)+'%';el.querySelector('.hd span').textContent=pc>100?(tot/CONT[i][1]).toFixed(1)+' containers':(pc<1&&pc>0?'under 1':Math.round(pc))+'% full'})}
 ins.forEach(function(i){i.addEventListener('input',calc)});calc()});

/* chargeable weight calculator (air) */
$$('[data-vol]').forEach(function(box){
 var ins=$$('input',box),o=$$('[data-o]',box);
 function calc(){var v=ins.map(function(i){return Math.max(0,parseFloat(i.value)||0)});var n=v[4]||0;
  var vol=v[0]*v[1]*v[2]/6000*n,act=v[3]*n,ch=Math.max(vol,act);
  var f=function(x){return x<100?x.toFixed(1):Math.round(x).toLocaleString('en-GB')};
  o[0].textContent=f(act);o[1].textContent=f(vol);o[2].textContent=f(ch);
  var w=$('[data-which]',box);if(w)w.textContent=ch===0?'':(vol>act?'Volume decides the price for these cartons, so packing tighter saves money.':'Actual weight decides the price for these cartons.')}
 ins.forEach(function(i){i.addEventListener('input',calc)});calc()});

/* process step highlight (home) */
(function(){var sl=$('#steps');if(!sl||!('IntersectionObserver' in window))return;var lis=$$('li',sl);lis[0].classList.add('cur');
 var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){lis.forEach(function(l){l.classList.remove('cur')});en.target.classList.add('cur')}})},{rootMargin:'-45% 0px -45% 0px'});lis.forEach(function(l){io.observe(l)})})();

/* shipping ruler (home) */
(function(){var ruler=$('#ruler');if(!ruler)return;var pos=function(d){return Math.log(d)/Math.log(60)*100};
 var modes=[{n:'Express air',d:2,t:'Under 48 hours',p:'For urgent stock, samples and items that need to land fast.'},{n:'Standard air',d:7,t:'About 7 days',p:'For regular restocks that need a good balance of speed and cost.'},{n:'Sea freight',d:60,t:'About 2 months',p:'For bulk and heavy cargo at the lowest cost.'}];
 var ticks=[[1,'Ships','first'],[7,'1 week',''],[30,'1 month',''],[60,'2 months','end']];
 ruler.insertAdjacentHTML('beforeend',ticks.map(function(t){return '<div class="tick '+t[2]+'" style="left:'+pos(t[0])+'%"><span>'+t[1]+'</span></div>'}).join('')+modes.map(function(m,i){return '<button class="mk'+(i===2?' last':'')+'" type="button" style="left:'+pos(m.d)+'%" aria-pressed="false"><b>'+esc(m.n)+'</b><i></i><em></em></button>'}).join(''));
 var mks=$$('.mk',ruler),si=$('#shipinfo');
 function show(i){mks.forEach(function(b,j){b.setAttribute('aria-pressed',j===i)});var m=modes[i];si.innerHTML='<div class="t swap">'+esc(m.t)+'</div><div class="swap"><p>'+esc(m.n)+' from China to Lagos. '+esc(m.p)+'</p><p class="note">Freight is billed only after your goods land.</p></div>'}
 mks.forEach(function(b,i){b.addEventListener('click',function(){show(i)})});show(1)})();

/* number tiles count-up (home) */
if('IntersectionObserver' in window&&!reduce){var tio=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;tio.unobserve(e.target);var b=e.target,v=b.dataset.v,m=v&&v.match(/^(\d+)(.*)$/);if(!m)return;var n=+m[1],t0=performance.now();var f=function(t){var k=Math.min(1,(t-t0)/900);b.textContent=Math.round(n*(1-Math.pow(1-k,3)))+m[2];if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)})},{threshold:.6});$$('.tile b[data-v]').forEach(function(b){tio.observe(b)})}

/* quote request form */
(function(){var f=$('#quote');if(!f)return;var out=$('#out',f);
 var q=new URLSearchParams(location.search),svc=q.get('service'),sel=$('#f-svc',f);
 if(svc&&sel){$$('option',sel).forEach(function(o){if(o.value===svc)sel.value=svc})}
 var v=function(id){var e=$('#'+id,f);return e?e.value.trim():''};
 f.addEventListener('submit',function(e){e.preventDefault();var bad=[];
  ['f-name','f-prod'].forEach(function(id){var el=$('#'+id,f),l=el.closest('label');if(!el.value.trim()){bad.push(el);l.classList.add('bad')}else l.classList.remove('bad')});
  var ph=$('#f-phone',f);if(ph){var pl=ph.closest('label'),pv=ph.value.replace(/[\s()-]/g,'');if(pv&&!/^\+?\d{7,15}$/.test(pv)){bad.push(ph);pl.classList.add('bad')}else pl.classList.remove('bad')}
  if(bad.length){out.style.display='block';out.textContent='Please check the highlighted fields.';bad[0].focus();return}
  var msg=['Hello Dancorp, I would like a quote.','Name: '+v('f-name'),v('f-biz')&&'Business: '+v('f-biz'),v('f-phone')&&'Phone: '+v('f-phone'),sel&&'Service: '+sel.value,'Product: '+v('f-prod'),v('f-qty')&&'Quantity: '+v('f-qty'),v('f-price')&&'Target price: \u20a6'+v('f-price'),$('#f-ship',f)&&'Shipping: '+v('f-ship'),v('f-city')&&'Delivery city: '+v('f-city'),v('f-note')&&'Notes: '+v('f-note')].filter(Boolean).join('\n');
  out.style.display='block';
  out.innerHTML='<b>Your request is ready to send.</b><pre>'+esc(msg)+'</pre><div class="row"><a class="btn solid" href="https://wa.me/'+WA+'?text='+encodeURIComponent(msg)+'" target="_blank" rel="noopener">Send on WhatsApp</a><a class="btn" href="mailto:'+EMAIL+'?subject='+encodeURIComponent('Quote request from '+v('f-name'))+'&body='+encodeURIComponent(msg)+'">Send by email</a><button type="button" class="btn" data-copy>Copy</button></div>';
  var cp=$('[data-copy]',out);cp.onclick=function(){if(navigator.clipboard)navigator.clipboard.writeText(msg).then(function(){cp.textContent='Copied'}).catch(function(){cp.textContent='Select the text to copy'})};
  if(window.gtag)gtag('event','generate_lead')})})();

/* photo search: home upload -> /photo-search results -> /product page */
(function(){
 var KI='dc_pq_img',KR='dc_pq_res',WAB='https://wa.me/'+WA+'?text=';
 var ss={get:function(k){try{return sessionStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{sessionStorage.setItem(k,v);return true}catch(e){return false}},drop:function(k){try{sessionStorage.removeItem(k)}catch(e){}}};
 var naira=function(n){return '\u20a6'+Math.round(n).toLocaleString('en-NG')};
 var shrink=function(file){return new Promise(function(ok,no){var u=URL.createObjectURL(file),im=new Image();im.onload=function(){var w=im.naturalWidth,h=im.naturalHeight,m=900,qq=.82,o;for(var k=0;k<8;k++){var sc=Math.min(1,m/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.round(w*sc);c.height=Math.round(h*sc);var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);o=c.toDataURL('image/jpeg',qq);if(o.length*.75<95000)break;if(qq>.55)qq-=.1;else m=Math.round(m*.8)}URL.revokeObjectURL(u);ok(o)};im.onerror=function(){URL.revokeObjectURL(u);no()};im.src=u})};
 var preview=function(box,d){$$('img',box).forEach(function(e){e.parentNode.removeChild(e)});var pv=new Image();pv.src=d;pv.alt='Your photo';box.insertBefore(pv,$('b',box));var sv=$('svg',box);if(sv)sv.style.display='none'};
 var dnd=function(box,fi){['dragenter','dragover'].forEach(function(t){box.addEventListener(t,function(e){e.preventDefault();box.classList.add('over')})});['dragleave','drop'].forEach(function(t){box.addEventListener(t,function(){box.classList.remove('over')})});box.addEventListener('drop',function(e){e.preventDefault();if(e.dataTransfer.files.length){fi.files=e.dataTransfer.files;fi.dispatchEvent(new Event('change'))}})};

 /* home: pick a photo, then open the results page */
 var hf=$('#pqfile');
 if(hf){var go=$('#pqgo'),hm=$('#pqmsg'),hd=$('#pqdrop'),img=null;dnd(hd,hf);
  hf.addEventListener('change',function(){var f=hf.files&&hf.files[0];if(!f)return;hm.textContent='Preparing your photo...';
   shrink(f).then(function(d){img=d;preview(hd,d);go.disabled=false;hm.textContent='Photo ready. Tap Find matching products.'}).catch(function(){hm.textContent='That file could not be read. Try a JPG or PNG photo.'})});
  go.addEventListener('click',function(){if(!img)return;ss.drop(KR);if(ss.set(KI,img))location.href='/photo-search';else hm.textContent='Your browser blocked this. Open the photo search page and upload the photo there.'})}

 /* results page */
 var pf=$('#psfile');
 if(pf){var pm=$('#psmsg'),pr=$('#psres'),pd=$('#psdrop');dnd(pd,pf);
  var card=function(x){var inner='<img src="'+esc(x.img)+'" alt="" loading="lazy" referrerpolicy="no-referrer"><div><b>'+esc(x.title)+'</b>'+(x.ngn?'<strong>From '+naira(x.ngn)+'</strong>':'<strong>Ask for a price</strong>')+(x.moq?'<span>Minimum order '+esc(String(x.moq))+'</span>':'')+'</div>';
   return x.t?'<a class="psi" href="/product?t='+encodeURIComponent(x.t)+'">'+inner+'</a>':'<div class="psi">'+inner+'</div>'};
  var show=function(j){var it=(j.items||[]);if(!it.length){pm.textContent='We could not find a close match. Send the photo on WhatsApp and we will look for you.';pr.innerHTML='';return}
   pm.textContent=it.length+(it.length===1?' match':' matches')+(j.priced?', with estimated product prices in naira. Tap one for details.':'. Tap one for details and a price on WhatsApp.');pr.innerHTML=it.map(card).join('')};
  var run=function(d){preview(pd,d);pm.textContent='Searching factory listings...';pr.innerHTML='<div class="psload"></div><div class="psload"></div><div class="psload"></div>';
   fetch('/api/quote',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({image:d.split(',')[1]})}).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()}).then(function(j){ss.set(KR,JSON.stringify(j));show(j)})
   .catch(function(){pr.innerHTML='';pm.textContent='Photo search is not available right now. Send the photo on WhatsApp and we will quote you in naira.'})};
  pf.addEventListener('change',function(){var f=pf.files&&pf.files[0];if(!f)return;pm.textContent='Preparing your photo...';shrink(f).then(function(d){ss.set(KI,d);ss.drop(KR);run(d)}).catch(function(){pm.textContent='That file could not be read. Try a JPG or PNG photo.'})});
  var si=ss.get(KI),sr=ss.get(KR);
  if(si&&sr){preview(pd,si);try{show(JSON.parse(sr))}catch(e){run(si)}}else if(si)run(si)}

 /* quote list, kept in this browser only */
 var KL='dc_quote_list';
 var lget=function(){try{var a=JSON.parse(localStorage.getItem(KL)||'[]');return Array.isArray(a)?a:[]}catch(e){return[]}};
 var lset=function(a){try{localStorage.setItem(KL,JSON.stringify(a.slice(0,30)));return true}catch(e){return false}};
 var lcount=function(){var n=lget().length;$$('[data-listn]').forEach(function(e){e.textContent='('+n+')'})};
 lcount();
 var dimTxt=function(pk){if(!pk)return '';var o=[];if(pk.kg)o.push(pk.kg+' kg');if(pk.l&&pk.w&&pk.h)o.push(pk.l+' \u00d7 '+pk.w+' \u00d7 '+pk.h+' cm');return o.join(', ')};

 /* product page */
 var pp=$('#prod');
 if(pp){var msg=$('#prmsg'),t=new URLSearchParams(location.search).get('t');
  var fail=function(){msg.innerHTML='We could not load this product. <a href="/photo-search">Go back to the results</a> or send the photo on WhatsApp.'};
  if(!t){fail();return}
  fetch('/api/product?t='+encodeURIComponent(t)).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()}).then(function(p){
   document.title=p.title.slice(0,60)+' | Dancorp';$('#ptitle').textContent=p.title;
   var main=$('#pmain'),th=$('#pthumbs');
   main.innerHTML=p.imgs.map(function(u,i){return '<img src="'+esc(u)+'" alt="'+(i?'':esc(p.title))+'" referrerpolicy="no-referrer"'+(i?' loading="lazy"':'')+'>'}).join('');
   th.innerHTML=p.imgs.length>1?p.imgs.map(function(u,i){return '<button type="button" aria-label="Photo '+(i+1)+'"><img src="'+esc(u)+'" alt="" loading="lazy" referrerpolicy="no-referrer"></button>'}).join(''):'';
   $$('button',th).forEach(function(b,i){b.addEventListener('click',function(){main.scrollTo({left:main.clientWidth*i,behavior:'smooth'})})});
   var unit=p.unit&&/^[a-z ]+$/i.test(p.unit)?p.unit:'piece',sel={},cur=null;
   var priceHtml=function(){var lo=p.ngnMin,hi=p.ngnMax;if(cur&&cur.ngn){lo=cur.ngn;hi=null}
    var h=lo?'<b>'+naira(lo)+(hi&&hi>lo?' to '+naira(hi):'')+'</b><span>estimated price per '+esc(unit)+(cur&&cur.ngn?', for the options you picked':'')+'</span>':'<b>Ask for a price</b>';
    if(p.moq)h+='<em>Minimum order '+esc(String(p.moq))+'</em>';$('#pprice').innerHTML=h};
   var dimHtml=function(){var pk=(cur&&cur.pack)||p.pack,rows=[];
    if(pk&&pk.kg)rows.push(['Package weight',pk.kg+' kg']);
    if(pk&&pk.l&&pk.w&&pk.h)rows.push(['Package size',pk.l+' \u00d7 '+pk.w+' \u00d7 '+pk.h+' cm']);
    if(p.origin)rows.push(['Ships from',p.origin+', China']);
    var d=$('#pdim');d.innerHTML=rows.map(function(r){return '<div><dt>'+esc(r[0])+'</dt><dd>'+esc(r[1])+'</dd></div>'}).join('');d.hidden=!rows.length};
   var findSku=function(){var ks=Object.keys(sel);if(!p.skus||!p.skus.length||ks.length<(p.options||[]).length)return null;
    var want=ks.map(function(k){return p.options[k].values[sel[k]].k});
    for(var i=0;i<p.skus.length;i++){var parts=p.skus[i].k.split(';');if(want.every(function(w){return parts.indexOf(w)>=0}))return p.skus[i]}return null};
   priceHtml();dimHtml();if(p.moq>1){$('#pqty').value=p.moq;$('#pqty').min=p.moq}
   if(p.tiers&&p.tiers.length>1)$('#ptiers').innerHTML='<div class="ptier">'+p.tiers.map(function(x){return '<div><b>'+naira(x.ngn)+'</b><span>from '+x.from+'</span></div>'}).join('')+'</div>';
   $('#popts').innerHTML=(p.options||[]).map(function(o,oi){return '<div class="popt"><p><b>'+esc(o.name)+'</b><span data-sel="'+oi+'"></span></p><div class="pchips">'+o.values.map(function(v,vi){return '<button type="button" aria-pressed="false" data-o="'+oi+'" data-v="'+vi+'">'+(v.img?'<img src="'+esc(v.img)+'" alt="" loading="lazy" referrerpolicy="no-referrer">':'')+'<span>'+esc(v.name)+'</span></button>'}).join('')+'</div></div>'}).join('');
   var qty=function(){var n=parseInt($('#pqty').value,10);return n>0?n:1};
   var optText=function(){return Object.keys(sel).map(function(k){return p.options[k].name+': '+p.options[k].values[sel[k]].name}).join(', ')};
   var estNow=function(){return cur&&cur.ngn?cur.ngn:p.ngnMin};
   var setWa=function(){var o=optText(),e=estNow(),pk=(cur&&cur.pack)||p.pack;
    var tx='Hello Dancorp, I want a quote for this product: '+p.title+'.'+(o?' Options: '+o+'.':'')+' Quantity: '+qty()+'.'+(e?' Estimate shown: '+naira(e)+' each.':'')+(dimTxt(pk)?' Package: '+dimTxt(pk)+'.':'')+' Product page: '+location.href;
    $('#pwa').href=WAB+encodeURIComponent(tx)};
   $$('#popts button').forEach(function(b){b.addEventListener('click',function(){var o=+b.dataset.o,v=+b.dataset.v;$$('#popts button[data-o="'+o+'"]').forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');sel[o]=v;$('[data-sel="'+o+'"]').textContent=p.options[o].values[v].name;
     var vi=p.options[o].values[v].img;if(vi){var im=$('img',main);if(im){im.src=vi;main.scrollTo({left:0})}}cur=findSku();priceHtml();dimHtml();setWa()})});
   $('#pqty').addEventListener('input',setWa);
   setWa();
   $('#padd').addEventListener('click',function(){var a=lget(),pk=(cur&&cur.pack)||p.pack,b=$('#padd');
    a.push({title:p.title.slice(0,160),img:p.imgs[0],opts:optText(),qty:qty(),ngn:estNow()||null,dim:dimTxt(pk),url:location.href});
    if(lset(a)){lcount();b.textContent='Added to your list';setTimeout(function(){b.textContent='Add to my quote list'},2200)}else b.textContent='Your browser blocked the list'});
   var rows=(p.props||[]).map(function(r){return '<tr><th>'+esc(r[0])+'</th><td>'+esc(r[1])+'</td></tr>'});
   if(rows.length)$('#pdet').innerHTML='<div class="prose"><h2>Product details</h2><div class="tbl"><table><tbody>'+rows.join('')+'</tbody></table></div><p class="pqnote">Details come from the factory listing and are translated automatically. We confirm them before you order.</p></div>';
   msg.hidden=true;pp.hidden=false}).catch(fail)}

 /* quote list page */
 var ql=$('#ql');
 if(ql){var qm=$('#qlmsg'),qa=$('#qlact');
  var draw=function(){var a=lget();lcount();
   if(!a.length){ql.innerHTML='';qa.hidden=true;qm.innerHTML='Your list is empty. <a href="/photo-search">Search with a photo</a> and tap Add to my quote list on any product.';return}
   qm.textContent=a.length+(a.length===1?' product':' products')+' in your list.';qa.hidden=false;
   ql.innerHTML=a.map(function(x,i){return '<div class="qli"><img src="'+esc(x.img||'')+'" alt="" loading="lazy" referrerpolicy="no-referrer"><div><a href="'+esc(/^https:\/\/dancorpnetwork\.com\/product\?t=[\w-]+$|^\/product\?t=[\w-]+$/.test(x.url||'')?x.url:'/photo-search')+'"><b>'+esc(x.title)+'</b></a>'+(x.opts?'<span>'+esc(x.opts)+'</span>':'')+'<span>Quantity '+esc(String(x.qty||1))+(x.ngn?' · estimate '+naira(x.ngn)+' each':'')+'</span>'+(x.dim?'<span>Package '+esc(x.dim)+'</span>':'')+'</div><button type="button" class="btn" data-rm="'+i+'" aria-label="Remove '+esc(x.title.slice(0,40))+'">Remove</button></div>'}).join('');
   $$('[data-rm]',ql).forEach(function(b){b.addEventListener('click',function(){var a=lget();a.splice(+b.dataset.rm,1);lset(a);draw()})});
   var tx='Hello Dancorp, I want a quote for these products:\n'+a.map(function(x,i){return (i+1)+'. '+x.title+(x.opts?' ('+x.opts+')':'')+', quantity '+(x.qty||1)+(x.ngn?', estimate '+naira(x.ngn)+' each':'')+'. '+x.url}).join('\n');
   $('#qlwa').href=WAB+encodeURIComponent(tx)};
  $('#qlclear').addEventListener('click',function(){lset([]);draw()});
  draw()}

})();

$$('[data-yr]').forEach(function(e){e.textContent=new Date().getFullYear()});
})();
