/* Navigation, reading settings, progress and self-tests. No libraries. Everything is saved only in this browser. */
const CH=[
["01-what-eeg-measures.html","What EEG measures","Where the signal comes from and how small it is","The signal"],
["02-electrodes.html","Electrodes and reference","The 10-20 map, and why every channel is a difference"],
["03-frequency-bands.html","Waves, bands and ERPs","Delta to gamma, sampling, spectra and averaging"],
["04-artifacts.html","Eye and muscle artifacts","Signals that look like brain but aren't","From recording to result"],
["05-cleaning.html","Filtering, windows and ICA","Turning a messy recording into usable data, with code"],
["06-features-models.html","Features and models","From band power to neural networks"],
["07-fair-testing.html","Fair testing and leakage","Why many high accuracies are wrong"],
["08-reading-results.html","Reading results","Balanced accuracy, intervals, p-values and power"],
["09-mental-states.html","What EEG can say about the mind","Workload, stress, sleep, depression: evidence and limits","Using it for real"],
["10-planning-a-study.html","Planning your own study","Design, consent, order effects and how many people"],
["11-epoc-x.html","Your Emotiv EPOC X","Owner's guide: fitting, recording, export, fixes"],
["12-say-it-out-loud.html","Say it out loud","Pitches, hard questions and safe claims"],
["glossary.html","Glossary and flashcards","Every term in plain and proper words"]];
const GL=CH.length-1;
const store={get(k,d){try{return JSON.parse(localStorage.getItem('eeg:'+k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem('eeg:'+k,JSON.stringify(v))}catch(e){}}};
const el=(t,a={},...c)=>{const e=document.createElement(t);for(const k in a){if(k.startsWith('on'))e.addEventListener(k.slice(2),a[k]);else if(k==='html')e.innerHTML=a[k];else e.setAttribute(k,a[k])}e.append(...c);return e};
const here=location.pathname.split('/').pop()||'index.html',root=document.documentElement;
document.addEventListener('DOMContentLoaded',()=>{
 const side=document.querySelector('.side'),main=document.querySelector('main'),done=store.get('done',{}),i=CH.findIndex(c=>c[0]===here);
 /* chapter list, with the sections of the open chapter */
 const heads=i>=0?[...main.querySelectorAll('h2')]:[],secs=el('ol',{class:'secs'}),links=heads.map((h,k)=>{h.id=h.id||'s'+(k+1);const a=el('a',{href:'#'+h.id},h.textContent);secs.append(el('li',{},a));return a});
 const ol=el('ol');
 CH.forEach(([f,t],k)=>{const a=el('a',{href:f},el('span',{class:'n'},k<GL?String(k+1):'A'),t),li=el('li',{},a);if(done[f])a.append(el('span',{class:'tick','aria-label':'finished'},'✓'));if(k===i){a.setAttribute('aria-current','page');li.append(secs)}ol.append(li)});
 const menu=el('button',{class:'menu','aria-expanded':'false'},'Chapters'),open=o=>{side.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
 menu.onclick=()=>open(!side.classList.contains('open'));secs.onclick=()=>open(false);
 side.append(el('div',{class:'top'},el('a',{class:'brand',href:'index.html'},'EEG from zero'),menu),el('p',{class:'sub'},Object.keys(done).filter(f=>CH.some(c=>c[0]===f)).length+' of '+CH.length+' finished'),el('nav',{'aria-label':'Chapters'},ol));
 /* reading settings */
 const panel=el('div',{class:'panel'});panel.hidden=true;
 const aa=el('button',{'aria-expanded':'false','aria-label':'Reading settings',title:'Reading settings'},'Aa');
 const show=o=>{panel.hidden=!o;aa.setAttribute('aria-expanded',o)};aa.onclick=()=>show(panel.hidden);
 const seg=(name,key,opts,apply)=>{const cur=()=>store.get(key,opts[0][0]),B=opts.map(([v,t])=>el('button',{type:'button',onclick(){store.set(key,v);apply(v);paint()}},t)),paint=()=>B.forEach((b,k)=>b.setAttribute('aria-pressed',opts[k][0]===cur()));paint();return el('fieldset',{},el('legend',{},name),el('div',{class:'seg'},...B))};
 const attr=(n,def)=>v=>{if(v===def)delete root.dataset[n];else root.dataset[n]=v;dispatchEvent(new Event('themechange'))};
 panel.append(seg('Colours','theme',[['auto','Auto'],['light','Light'],['dark','Dark']],attr('theme','auto')),seg('Text size','size',[['m','Normal'],['s','Small'],['l','Large'],['xl','Largest']],attr('size','m')),seg('Letters','font',[['serif','Book'],['sans','Plain']],attr('font','serif')),seg('Focus','focus',[['off','Show menu'],['on','Text only']],v=>root.classList.toggle('focus',v==='on')),el('p',{},'Light is easier for long reading. Use dark in a dim room.'));
 document.body.append(el('div',{class:'tools'},aa,panel));
 document.addEventListener('click',e=>{if(!panel.hidden&&!e.target.closest('.tools'))show(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!panel.hidden){show(false);aa.focus()}open(false)}});
 /* reading position */
 const bar=el('div',{id:'bar','aria-hidden':'true'});document.body.prepend(bar);let wait=0;
 const pos=()=>{wait=0;const m=root.scrollHeight-innerHeight,p=m>0?scrollY/m:0;if(i>=0)bar.style.width=p*100+'%';let n=-1;heads.forEach((h,k)=>{if(h.getBoundingClientRect().top<150)n=k});links.forEach((a,k)=>a.classList.toggle('now',k===n));if(i>=0&&i<GL&&scrollY>200)store.set('last',{f:here,y:p,s:n>=0?heads[n].id:'',t:n>=0?heads[n].textContent:''})};
 addEventListener('scroll',()=>{if(!wait)wait=requestAnimationFrame(pos)},{passive:true});pos();
 /* figure numbers */
 if(i>=0&&i<GL){let k=0;main.querySelectorAll('figure .ft').forEach(f=>f.prepend(el('span',{class:'fn'},`Figure ${i+1}.${++k}`)))}
 /* quick checks */
 main.querySelectorAll('.qc').forEach(q=>q.querySelectorAll('li').forEach(li=>{const why=li.querySelector('i'),ok=li.hasAttribute('data-ok'),b=el('button',{type:'button'});why.remove();b.append(...li.childNodes);const fb=el('p',{class:'fb'},el('b',{},ok?'Right. ':'Not quite. '));fb.append(...why.childNodes);fb.hidden=true;fb.setAttribute('role','status');b.onclick=()=>{q.querySelectorAll('li').forEach(x=>{x.className='';x.lastChild.hidden=true});li.className=ok?'yes':'no';fb.hidden=false};li.append(b,fb)}));
 /* pitch lines you can cover and practise */
 main.querySelectorAll('.say').forEach(s=>{const h=s.querySelector('h3'),b=el('button',{type:'button','aria-pressed':'false'},'Cover and try');b.onclick=()=>{const c=s.classList.toggle('cover');b.setAttribute('aria-pressed',c);b.textContent=c?'Show the words':'Cover and try'};h.append(b)});
 /* code */
 main.querySelectorAll('pre').forEach(p=>{const t=p.textContent;p.firstElementChild.innerHTML=p.firstElementChild.innerHTML.replace(/(^|\s)(#[^\n]*)/g,'$1<span class="c">$2</span>');const b=el('button',{type:'button'},'Copy');b.onclick=async()=>{try{await navigator.clipboard.writeText(t);b.textContent='Copied'}catch(e){b.textContent='Press Ctrl/Cmd C'}setTimeout(()=>b.textContent='Copy',1600)};p.append(b);p.tabIndex=0});
 /* videos: nothing is loaded from YouTube's player until pressed */
 main.querySelectorAll('.vid').forEach(v=>{const id=v.dataset.yt,t=v.querySelector('strong').textContent,b=el('button',{type:'button',class:'shot','aria-label':'Play video: '+t},el('img',{src:`https://i.ytimg.com/vi/${id}/hqdefault.jpg`,alt:'',loading:'lazy'}),el('span',{},`▶ Play (${v.dataset.len})`));
  b.onclick=()=>b.replaceWith(el('iframe',{src:`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`,title:t,allow:'autoplay; encrypted-media; picture-in-picture; fullscreen',allowfullscreen:'',referrerpolicy:'strict-origin-when-cross-origin'}));
  v.prepend(b);v.querySelector('.cap').append(el('p',{},el('a',{href:'https://www.youtube.com/watch?v='+id,target:'_blank',rel:'noopener'},'Open on YouTube')))});
 /* quiz marks */
 const marks=store.get('marks',{});
 document.querySelectorAll('details.q').forEach((d,k)=>{const id=here+'#'+(k+1);d.id='q'+(k+1);
  const g=el('button',{type:'button'},'I got it'),r=el('button',{type:'button'},'Revise later');
  const paint=()=>{g.setAttribute('aria-pressed',marks[id]?.s==='ok');r.setAttribute('aria-pressed',marks[id]?.s==='again')};
  const put=s=>{marks[id]={s,t:Date.now(),q:d.querySelector('summary').textContent};store.set('marks',marks);paint()};
  g.onclick=()=>put('ok');r.onclick=()=>put('again');paint();d.querySelector('div').append(el('div',{class:'mark'},g,r))});
 /* chapter footer */
 if(i>=0){const f=el('button',{type:'button'},''),paint=()=>{f.textContent=done[here]?'Finished ✓':'Mark as finished';f.setAttribute('aria-pressed',!!done[here])};
  f.onclick=()=>{if(done[here])delete done[here];else done[here]=1;store.set('done',done);paint()};paint();
  const n=el('div',{class:'pn'});n.append(i?el('a',{class:'btn',href:CH[i-1][0]},'← '+CH[i-1][1]):el('a',{class:'btn',href:'index.html'},'← Home'),f);if(CH[i+1])n.append(el('a',{class:'btn main',href:CH[i+1][0]},CH[i+1][1]+' →'));main.append(n)}
 /* home page */
 const toc=document.querySelector('.toc');
 if(toc){CH.forEach(([f,t,d,g],k)=>{if(g)toc.append(el('li',{class:'g'},g));toc.append(el('li',{},el('a',{href:f},el('span',{},k<GL?String(k+1):'A'),el('strong',{},t+(done[f]?' ✓':'')),el('span',{},d))))});
  const last=store.get('last',null),go=document.querySelector('#go'),c=last&&CH.find(c=>c[0]===last.f);if(c){go.href=last.f+(last.s?'#'+last.s:'');go.textContent='Continue: '+c[1]+(last.t?', “'+last.t+'”':'')}}
 const rv=document.querySelector('#revise');
 if(rv){const L=Object.entries(marks).filter(([id,m])=>m.s==='again'&&CH.some(c=>c[0]===id.split('#')[0])).sort((a,b)=>a[1].t-b[1].t);
  rv.replaceChildren(L.length?el('ul',{},...L.map(([id,m])=>{const days=Math.floor((Date.now()-m.t)/864e5);return el('li',{},el('a',{href:id.replace('#','#q')},m.q),` (marked ${days?days+' day'+(days>1?'s':'')+' ago':'today'})`)})):el('p',{},'Nothing yet. When you press "Revise later" under a question, it waits for you here.'))}
 if(location.hash){const t=document.getElementById(location.hash.slice(1));if(t){if(t.tagName==='DETAILS')t.open=true;t.scrollIntoView()}}
});
