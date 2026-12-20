/* Mantra Production product chooser (20.12.2026). One engine for every chooser page: the page defines window.CHOOSER
   { steps:[{id,label:{en,hr},note:{en,hr},multi:bool,options:[{id,name,maker,url,img,price,qty,specs:{en,hr},pros:[{en,hr}],cons:[{en,hr}], ...}]}],
     presets:[{name:{en,hr},picks:{stepId:optionId or {optionId:qty}}}], check(picks,T)->[{level:'ok'|'warn'|'bad',text}], summary(picks,T)->[[label,value]] }
   Texts follow the page language (html lang, switched by the HR | EN buttons). */
(function(){
var C=window.CHOOSER,root=document.getElementById('chooser');if(!C||!root)return;
var picks={};
function L(){return document.documentElement.lang==='hr'?'hr':'en'}
function T(o){if(o==null)return'';if(typeof o==='string')return o;return o[L()]||o.en||''}
function kit(){return L()==='hr'?'u kompletu':'in the kit'}
function eur(n){return n==null?'':(L()==='hr'?n.toFixed(2).replace('.',',')+' €':'€'+n.toFixed(2))}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function PR(o){return C.priceOf?C.priceOf(o,picks):o.price}
function TOT(){var t=0;chosen().forEach(function(c){if(!c.o.none){var p=PR(c.o);if(p)t+=p*c.n}});return t}
function opt(step,id){for(var i=0;i<step.options.length;i++)if(step.options[i].id===id)return step.options[i];return null}
function chosen(){var out=[];C.steps.forEach(function(s){var p=picks[s.id];if(s.multi){for(var k in p){var o=opt(s,k);if(o&&p[k]>0)out.push({step:s,o:o,n:p[k]})}}else{var o=opt(s,p);if(o)out.push({step:s,o:o,n:1})}});return out}
function load(pr){picks={};C.steps.forEach(function(s){var v=pr.picks[s.id];if(s.multi){picks[s.id]={};for(var k in (v||{}))picks[s.id][k]=v[k]}else picks[s.id]=v||(s.options[0]&&s.options[0].id)})}
function card(s,o){
  var multi=!!s.multi,n=multi?(picks[s.id][o.id]||0):0,on=multi?n>0:picks[s.id]===o.id;
  var h='<div class="co'+(on?' on':'')+'" data-step="'+s.id+'" data-opt="'+o.id+'">';
  h+='<button type="button" class="pick" aria-pressed="'+on+'">'+(o.img?'<img src="'+o.img+'" alt="" loading="lazy" width="300" height="300">':'<span class="noimg"></span>')+'<span class="nm"><b>'+esc(T(o.name))+'</b>'+(o.maker?'<i>'+esc(o.maker)+'</i>':'')+'</span><span class="pr">'+(o.none?'':PR(o)===0?kit():PR(o)!=null?eur(PR(o)):(o.none?'':'<em>'+(L()==='hr'?'cijena kod proizvođača':'price at the maker')+'</em>'))+'</span></button>';
  if(multi)h+='<div class="qty"><button type="button" data-d="-1" aria-label="−">−</button><span>'+n+'</span><button type="button" data-d="1" aria-label="+">+</button></div>';
  h+='</div>';return h}
function render(){
  var h='<div class="cpre"><span>'+(L()==='hr'?'Gotove postave':'Ready setups')+'</span>';
  (C.presets||[]).forEach(function(p,i){h+='<button type="button" class="btn ghost sm" data-preset="'+i+'">'+esc(T(p.name))+'</button>'});
  h+='</div><div class="cgrid"><div class="csteps">';
  C.steps.forEach(function(s,i){
    h+='<section class="cs"><p class="kind">'+(i+1<10?'0':'')+(i+1)+' · '+esc(T(s.label))+'</p>'+(s.note?'<p class="cnote">'+T(s.note)+'</p>':'')+'<div class="copts">';
    s.options.forEach(function(o){h+=card(s,o)});h+='</div></section>'});
  h+='</div><aside class="csum" id="csum" aria-live="polite">'+summary()+'</aside></div><a class="cbar" href="#csum"><span>'+(L()==='hr'?'Ukupno':'Total')+'</span><b>'+eur(TOT())+'</b><i>'+(L()==='hr'?'Vaša postava ↓':'Your setup ↓')+'</i></a>';
  root.innerHTML=h}
function summary(){
  var ch=chosen(),total=0,missing=0,h='<p class="kind">'+(L()==='hr'?'Vaša postava':'Your setup')+'</p><ul class="cl">';
  ch.forEach(function(c){if(c.o.none)return;var p=PR(c.o);if(p!=null)total+=p*c.n;else missing++;
    h+='<li><span>'+(c.n>1?c.n+'× ':'')+(c.o.url?'<a href="'+c.o.url+'" target="_blank" rel="noopener">'+esc(T(c.o.name))+'</a>':esc(T(c.o.name)))+'</span><b>'+(p===0?kit():p!=null?eur(p*c.n):'—')+'</b></li>'});
  h+='</ul><p class="ctot"><span>'+(L()==='hr'?'Ukupno':'Total')+'</span><b>'+eur(total)+'</b></p>';
  if(missing)h+='<p class="cnote">'+(L()==='hr'?'Bez cijene za '+missing+' dio(a): cijena kod proizvođača.':missing+' part(s) without a price here: see the maker.')+'</p>';
  var rows=C.summary?C.summary(picks,T,ch):[];if(rows.length){h+='<ul class="cfacts">';rows.forEach(function(r){h+='<li><b>'+T(r[0])+'</b><span>'+T(r[1])+'</span></li>'});h+='</ul>'}
  var w=C.check?C.check(picks,T,ch):[];if(w.length){h+='<ul class="cchk">';w.forEach(function(x){h+='<li class="'+x.level+'">'+T(x.text)+'</li>'});h+='</ul>'}
  var pros=[],cons=[];ch.forEach(function(c){(c.o.pros||[]).forEach(function(p){pros.push([T(c.o.name),T(p)])});(c.o.cons||[]).forEach(function(p){cons.push([T(c.o.name),T(p)])})});
  if(pros.length||cons.length){h+='<div class="cpc"><div><p class="kind">'+(L()==='hr'?'Prednosti':'Advantages')+'</p><ul>';pros.forEach(function(p){h+='<li><i>'+esc(p[0])+'</i> '+p[1]+'</li>'});
    h+='</ul></div><div><p class="kind">'+(L()==='hr'?'Nedostaci':'Disadvantages')+'</p><ul>';cons.forEach(function(p){h+='<li><i>'+esc(p[0])+'</i> '+p[1]+'</li>'});h+='</ul></div></div>'}
  var spec=ch.filter(function(c){return c.o.specs&&!c.o.none});if(spec.length){h+='<details class="cdet"><summary>'+(L()==='hr'?'Specifikacije odabranih dijelova':'Specifications of the chosen parts')+'</summary><ul>';spec.forEach(function(c){h+='<li><b>'+esc(T(c.o.name))+'</b><span>'+T(c.o.specs)+(c.o.shop?' <a href="'+c.o.shop+'" target="_blank" rel="noopener">'+(L()==='hr'?'Trgovina':'Shop')+'</a>':'')+'</span></li>'});h+='</ul></details>'}
  return h}
function refresh(){var a=root.querySelector('.csum');if(a)a.innerHTML=summary();var bb=root.querySelector('.cbar b');if(bb)bb.textContent=eur(TOT());root.querySelectorAll('.co').forEach(function(el){var s=null;C.steps.forEach(function(x){if(x.id===el.getAttribute('data-step'))s=x});var id=el.getAttribute('data-opt'),on=s.multi?(picks[s.id][id]||0)>0:picks[s.id]===id;el.classList.toggle('on',on);el.querySelector('.pick').setAttribute('aria-pressed',on);if(s.multi)el.querySelector('.qty span').textContent=picks[s.id][id]||0})}
root.addEventListener('click',function(e){
  var b=e.target.closest('button');if(!b||!root.contains(b))return;
  if(b.hasAttribute('data-preset')){load(C.presets[+b.getAttribute('data-preset')]);refresh();return}
  var el=b.closest('.co');if(!el)return;var sid=el.getAttribute('data-step'),id=el.getAttribute('data-opt'),s=null;C.steps.forEach(function(x){if(x.id===sid)s=x});
  if(s.multi){var d=b.hasAttribute('data-d')?+b.getAttribute('data-d'):((picks[sid][id]||0)>0?-(picks[sid][id]):1);picks[sid][id]=Math.max(0,(picks[sid][id]||0)+d)}
  else picks[sid]=id;refresh()});
load(C.presets&&C.presets[0]?C.presets[0]:{picks:{}});render();
new MutationObserver(function(){render()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
