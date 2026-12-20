/* Navigation, progress and self-test marks. No libraries. */
const CH=[
["01-what-eeg-measures.html","What EEG measures","Where the signal comes from and how small it is"],
["02-electrodes.html","Electrodes and reference","The 10-20 map, and why every channel is a difference"],
["03-frequency-bands.html","Waves, bands and ERPs","Delta to gamma, sampling, and averaging"],
["04-artifacts.html","Eye and muscle artifacts","Signals that look like brain but aren't"],
["05-cleaning.html","Filtering, windows and ICA","Turning a messy recording into usable data"],
["06-features-models.html","Features and models","From band power to neural networks"],
["07-fair-testing.html","Fair testing and leakage","Why many high accuracies are wrong"],
["08-reading-results.html","Reading results","Balanced accuracy, intervals and p-values"],
["09-epoc-x.html","The Emotiv EPOC X","The headset, its limits and good recording habits"],
["10-say-it-out-loud.html","Say it out loud","Ready explanations, hard questions and safe claims"],
["glossary.html","Glossary and flashcards","Every term in plain and proper words"]];
const store={get(k,d){try{return JSON.parse(localStorage.getItem('eeg:'+k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem('eeg:'+k,JSON.stringify(v))}catch(e){}}};
const el=(t,a={},...c)=>{const e=document.createElement(t);for(const k in a){if(k.startsWith('on'))e.addEventListener(k.slice(2),a[k]);else if(k==='html')e.innerHTML=a[k];else e.setAttribute(k,a[k])}e.append(...c);return e};
const here=location.pathname.split('/').pop()||'index.html';
document.addEventListener('DOMContentLoaded',()=>{
 const th=store.get('theme',null);if(th)document.documentElement.dataset.theme=th;
 const side=document.querySelector('.side'),done=store.get('done',{});
 const ol=el('ol');
 CH.forEach(([f,t],i)=>{const a=el('a',{href:f},el('span',{class:'n'},i<10?String(i+1):'A'),t);if(f===here)a.setAttribute('aria-current','page');if(done[f])a.append(el('span',{class:'tick','aria-label':'finished'},'✓'));ol.append(el('li',{},a))});
 const menu=el('button',{class:'menu','aria-expanded':'false',onclick(){const o=side.classList.toggle('open');menu.setAttribute('aria-expanded',o)}},'Chapters');
 const tb=el('button',{onclick(){const d=document.documentElement,dark=d.dataset.theme?d.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;d.dataset.theme=dark?'light':'dark';store.set('theme',d.dataset.theme);dispatchEvent(new Event('themechange'))}},'Light / dark');
 side.append(el('div',{class:'top'},el('a',{class:'brand',href:'index.html'},'EEG from zero'),menu),el('nav',{'aria-label':'Chapters'},ol,el('div',{class:'tools'},tb)));
 // quiz marks
 const marks=store.get('marks',{});
 document.querySelectorAll('details.q').forEach((d,i)=>{const id=here+'#'+(i+1);d.id='q'+(i+1);
  const g=el('button',{},'I got it'),r=el('button',{},'Revise later');
  const paint=()=>{g.setAttribute('aria-pressed',marks[id]?.s==='ok');r.setAttribute('aria-pressed',marks[id]?.s==='again')};
  const put=s=>{marks[id]={s,t:Date.now(),q:d.querySelector('summary').textContent};store.set('marks',marks);paint()};
  g.onclick=()=>put('ok');r.onclick=()=>put('again');paint();d.querySelector('div').append(el('div',{class:'mark'},g,r))});
 // chapter footer
 const i=CH.findIndex(c=>c[0]===here),main=document.querySelector('main');
 if(i>=0){const f=el('button',{},''),paint=()=>{f.textContent=done[here]?'Finished ✓':'Mark as finished';f.setAttribute('aria-pressed',!!done[here])};
  f.onclick=()=>{if(done[here])delete done[here];else done[here]=1;store.set('done',done);paint()};paint();
  const n=el('div',{class:'pn'});n.append(i?el('a',{class:'btn',href:CH[i-1][0]},'← '+CH[i-1][1]):el('a',{class:'btn',href:'index.html'},'← Home'),f);if(CH[i+1])n.append(el('a',{class:'btn main',href:CH[i+1][0]},CH[i+1][1]+' →'));main.append(n)}
 const toc=document.querySelector('.toc');
 if(toc)CH.forEach(([f,t,d],i)=>toc.append(el('li',{},el('a',{href:f},el('span',{},i<10?String(i+1):'A'),el('strong',{},t+(done[f]?' ✓':'')),el('span',{},d)))));
 const rv=document.querySelector('#revise');
 if(rv){const L=Object.entries(marks).filter(([,m])=>m.s==='again').sort((a,b)=>a[1].t-b[1].t);
  rv.replaceChildren(L.length?el('ul',{},...L.map(([id,m])=>{const days=Math.floor((Date.now()-m.t)/864e5);return el('li',{},el('a',{href:id.replace('#','#q')},m.q),` (marked ${days?days+' day'+(days>1?'s':'')+' ago':'today'})`)})):el('p',{},'Nothing yet. When you press "Revise later" under a question, it will wait for you here.'))}
 if(location.hash){const t=document.querySelector(location.hash);if(t&&t.tagName==='DETAILS'){t.open=true;t.scrollIntoView()}}
});
