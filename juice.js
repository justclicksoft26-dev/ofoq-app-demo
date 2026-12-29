Object.assign(P,{login:'<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/><path d="M4 12h11M11 8l4 4-4 4"/>',logout:'<path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4"/><path d="M9 12h11M16 8l4 4-4 4"/>',compass:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',arrow:'<path d="M19 12H5M11 6l-6 6 6 6"/>',save:'<path d="M5 4h11l3 3v13H5z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',tick:'<path d="M5 13l4 4L19 7"/>',pencil:'<path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M14 7l3 3"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c3 3 9 3 12 0v-4.500M22 9v6"/>',family:'<circle cx="8" cy="8" r="3"/><circle cx="17" cy="10" r="2.5"/><path d="M3 20c0-6 10-6 10 0M14 20c0-4.500 7-4.500 7 0"/>',board:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4M8 20h8M7 12l3-3 3 2 4-4"/>',shield:'<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',building:'<path d="M4 21V5l8-2v18M12 8h8v13M3 21h18"/><path d="M7 8h2M7 12h2M7 16h2M15 12h2M15 16h2"/>',flask:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/><path d="M8 15h8"/>',ball:'<circle cx="12" cy="12" r="9"/><path d="M12 3c-4 5-4 13 0 18M12 3c4 5 4 13 0 18M3 12h18"/>',palette:'<path d="M12 3a9 9 0 1 0 0 18c2 0 2-1.500 1.500-2.500S14 16 16 16h2c2 0 3-1.500 3-4 0-5-4-9-9-9z"/><path d="M8 10h.01M12 7h.01M16 10h.01"/>',star:'<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-3-5.4 3 1.1-6L3.2 9.4l6.100-.8z"/>',blocks:'<rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/><rect x="8" y="3" width="8" height="8" rx="2"/>',users:'<circle cx="9" cy="9" r="3.5"/><path d="M3 20c0-7 12-7 12 0M16 6a3 3 0 0 1 0 6M18 15c2 1 3 2.500 3 5"/>'});
const SOLID={home:'<path d="M12 2.500 2 11h3v9a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-9h3z"/><path class="w" d="M10 21v-6h4v6"/>',cal:'<rect x="3" y="4" width="18" height="17" rx="4"/><path class="w" d="M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 17.500h.01M12 17.500h.01"/>',task:'<rect x="4" y="3" width="16" height="19" rx="4"/><path class="w" d="M8 13l3 3 5-6M9 7h6"/>',mail:'<path d="M3 10l9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path class="w" d="M3.500 10.500L12 16l8.500-5.500M9 9h6"/>',book:'<path d="M2 4c4-1.500 7-1 10 1.500C15 3 18 2.500 22 4v15c-4-1.500-7-1-10 1.500C9 18 6 17.500 2 19z"/><path class="w" d="M12 6v13M5.500 8.500l3 .5M5.500 12l3 .5M18.500 8.500l-3 .5M18.500 12l-3 .5"/>',check:'<circle cx="12" cy="12" r="10"/><path class="w" d="M7.500 12.500l3 3 6-7"/>',grid:'<circle cx="7.500" cy="7.500" r="4.200"/><circle cx="16.500" cy="7.500" r="4.200"/><circle cx="7.500" cy="16.500" r="4.200"/><rect x="12.500" y="12.500" width="8" height="8" rx="2" transform="rotate(45 16.500 16.500)"/>',search:'<circle cx="10.500" cy="10.500" r="8"/><path class="w" d="M7 10.500a3.500 3.500 0 0 1 3.500-3.500"/><path d="M15.500 17.500l2-2 4.500 4.500-2 2z"/>',info:'<circle cx="12" cy="12" r="10"/><path class="w" d="M12 11v6M12 7.500h.01"/>',img:'<rect x="2" y="3" width="20" height="18" rx="4"/><path class="w" d="M4 18l5.500-5.500 4 4 3-3L20 17M8.500 8.500h.01"/>',form:'<path d="M4 4a2 2 0 0 1 2-2h9l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path class="w" d="M8 11h8M8 15h8M8 18.500h4"/>',phone:'<path d="M5 3h4l2 5-2.500 2a11 11 0 0 0 5.500 5.500l2-2.500 5 2v4a2 2 0 0 1-2 2C10 21 3 14 3 5a2 2 0 0 1 2-2z"/><path fill="none" style="fill:none;stroke:currentColor" d="M14 3a7 7 0 0 1 7 7M14 7a3 3 0 0 1 3 3"/>'};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const BTN={signin:'login',login:'login',guest:'compass',next:'arrow',ok:'tick',no:'x',edit:'pencil',saveok:'tick',logout:'logout',send:'send',save:'save',marks:'save',finish:'send'};
const SEG={inbox:{a:'mail',b:'bell'},week:{a:'cal',b:'book'},tasks:{a:'task',b:'quiz'}};
const CATI={all:'grid',sci:'flask',sp:'ball',art:'palette',lib:'book',cls:'board',ev:'star'};
const STG=['blocks','book','flask','cap'];
const ROLEI={student:'cap',parent:'family',teacher:'board',supervisor:'shield',manager:'star',counselor:'users',admin:'building'};
const QUICK={school:'info',gallery:'img',apply:'form',contact:'pin'};
const all=(s,r=document)=>[...r.querySelectorAll(s)];
const lead=(b,n)=>{if(n&&!b.querySelector('svg'))b.insertAdjacentHTML('afterbegin',ic(n))};
const badge=(t,n,c='')=>t.insertAdjacentHTML('beforeend',`<i class="badge ${c}">${ic(n)}</i>`);
function decorate(){
 const phone=$('.phone');
 all('[data-a]',phone).forEach(b=>{const a=b.dataset.a,v=b.dataset.v;
  if(b.matches('.btn,.loginb,.intro .skip'))lead(b,BTN[a]);
  if(b.closest('.seg'))lead(b,a==='side'?(v==='1'?'building':'users'):(SEG[S.tab]||{})[v]);
  if(b.closest('.chips'))lead(b,a==='cat'?CATI[v]:a==='stage'?STG[v]:a==='wk'?'cal':a==='cls'?'users':'');
  if(a==='pick')b.querySelector('.tile').innerHTML=ic(ROLEI[v]);
  if(b.closest('.quick')&&!b.querySelector('.pic')){const p=document.createElement('span');p.className='pic';b.prepend(p);p.append(b.querySelector('img'));p.insertAdjacentHTML('beforeend',`<i>${ic(QUICK[v])}</i>`)}
  if(a==='grp'&&!b.querySelector('.go'))b.insertAdjacentHTML('beforeend',`<i class="go">${ic('arrow')}</i>`);
  if(a==='item'&&!b.querySelector('.badge')){const i=S.items.find(x=>x.id===+v),t=b.querySelector('.tile');if(i.done&&family_())badge(t,'tick');else if(i.st==='pending')badge(t,'bell','new')}
  if(a==='thread'&&!b.querySelector('.badge')){const m=S.msgs.find(x=>x.id===+v);badge(b.querySelector('.tile'),m.unread?'mail':'tick',m.unread?'new':'')}
 });
 all('.per.done .dot',phone).forEach(d=>d.innerHTML=ic('tick'));
 const h=$('.hero h2');if(h&&/^أهلًا/.test(h.textContent)&&!h.querySelector('.wave'))h.insertAdjacentHTML('beforeend',' <span class="wave">👋</span>');
}
function count(el){
 const m=el.textContent.match(/^(\d+)(%?)$/);if(!m||calm)return;
 const end=+m[1],t0=performance.now(),run=t=>{const k=Math.min(1,(t-t0)/900);el.textContent=Math.round(end*(1-Math.pow(1-k,3)))+m[2];if(k<1)requestAnimationFrame(run)};
 requestAnimationFrame(run);
}
const LIST='.stats .card,.quick button,.sec>h3,.sec .card,.sec .station,.sec .shotc,.sec>.stack>*,.per,.seg,.chips button,.roles button,.login .field,.login .btns,.art,.intro h2,.intro p';
let seen={},news,shown='',bubbles=0;
const show=(e,i)=>{e.style.setProperty('--i',Math.min(i,11));e.classList.remove('sr');e.classList.add('rv');e.addEventListener('animationend',x=>{if(x.target===e)e.classList.remove('rv')})};
function reveal(v,sel){
 let i=0;const edge=v.getBoundingClientRect().bottom-30;
 all(sel,v).forEach(e=>{if(e.parentElement.closest('.rv,.sr'))return;if(!calm&&e.getBoundingClientRect().top>edge)e.classList.add('sr');else show(e,i++)});
}
function sweep(v){let n=0;const edge=v.getBoundingClientRect().bottom-30;all('.sr',v).forEach(e=>{if(e.getBoundingClientRect().top<=edge)show(e,n++)})}
function words(){
 const h=$('.intro h2');if(h&&!h.querySelector('.w1'))h.innerHTML=h.textContent.split(' ').map((w,i)=>`<span class="w1" style="--i:${i}">${w}</span>`).join(' ');
 const s=$('.stack>span[style]');if(s&&/^★+$/.test(s.textContent))s.innerHTML=[...s.textContent].map((c,i)=>`<i class="tw" style="--i:${i}">${c}</i>`).join('');
}
function slide(){
 const h=S.role==='guest'&&S.tab==='home'?$('#view .hs'):null;
 if(h===news?.el)return;
 clearInterval(news?.t);news=null;if(!h||calm)return;
 news={el:h,t:setInterval(()=>{const max=h.scrollWidth-h.clientWidth,at=Math.abs(h.scrollLeft);h.scrollTo({left:at>=max-8?0:-(at+240),behavior:'smooth'})},3200)};
 h.addEventListener('pointerdown',()=>clearInterval(news.t),{once:true});
}
function sheetFx(){
 const s=$('.sheet');if(!s){shown='';bubbles=0;return}
 const key=JSON.stringify([S.sheet?.t,S.sheet?.id,S.sheet?.n]),n=all('.bubble',s).length;
 if(key!==shown)s.classList.add('fresh');else{s.classList.add('still');if(n>bubbles)all('.bubble',s).at(-1).classList.add('sent')}
 shown=key;bubbles=n;
}
function juice(){
 const v=$('#view'),page=v.firstElementChild;if(!page)return;
 decorate();sheetFx();words();
 v.dataset.scr=S.phase==='app'?S.role+'-'+S.tab:S.phase;
 const screen=[S.phase,S.slide,S.role,S.tab,S.grp,S.scr].join(),content=[S.view,S.week,S.kid,S.klass,S.stage,S.cat].join();
 const moved=screen!==seen.screen,changed=moved||content!==seen.content;
 if(changed){
  if(moved){
   const order=(TABS[S.role]||[]).map(t=>t[0]),from=order.indexOf(seen.tab),to=order.indexOf(S.tab);
   const depth=(S.grp?1:0)+(S.scr?1:0);
   const cls=depth>seen.depth?'go-fwd':depth<seen.depth?'go-bwd':seen.role===S.role&&from>=0&&to>=0&&from!==to?(to>from?'go-fwd':'go-bwd'):'go-up';
   if(page.matches('div'))page.classList.add(cls);
  }
  reveal(v,moved?LIST:'.sec .card,.sec .shotc,.sec>.stack>*,.per');
  all('.stats b',v).forEach(count);
 }
 slide();
 seen={screen,content,tab:S.tab,role:S.role,depth:(S.grp?1:0)+(S.scr?1:0)};
}
function paintNav(){
 const box=$('#navbox'),tabs=S.phase==='app'?TABS[S.role]:null;
 if(!tabs){box.innerHTML='';box.dataset.r='';return}
 const fresh=box.dataset.r!==S.role;
 if(fresh){box.dataset.r=S.role;box.innerHTML=`<nav>${tabs.map(t=>`<button data-a="tab" data-v="${t[0]}"><span class="p"><svg class="ic o" viewBox="0 0 24 24">${P[t[2]]}</svg><svg class="ic f" viewBox="0 0 24 24">${SOLID[t[2]]}</svg></span><span class="t">${t[1]}</span></button>`).join('')}</nav>`;box.offsetWidth}
 const n=S.role==='guest'?{}:{inbox:S.msgs.filter(m=>m.unread).length,approve:pending().length};
 all('button',box).forEach(b=>{const k=b.dataset.v;S.tab===k?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current');let e=b.querySelector('em');if(!n[k]){e&&e.remove();return}if(!e){e=document.createElement('em');b.append(e)}e.textContent=n[k]});
}
function paintFab(){
 const box=$('#fabbox'),label=S.phase!=='app'?'':S.role==='teacher'&&(S.tab==='week'||S.tab==='tasks')?(S.tab==='week'?'تحضير':'جديد'):S.scr&&!fabOff()?'إضافة':'';
 const key=label&&S.role+label;
 if(box.dataset.k!==key){box.dataset.k=key;box.innerHTML=label?`<button class="fab" data-a="${S.scr?'add':'new'}">${ic('plus')}<span>${label}</span></button>`:''}
 const f=box.firstElementChild;if(f)f.classList.toggle('open',!!S.sheet);
}
const bits=['#C0D14A','#775591','#B3E3ED','#F2B300','#4A3560'];
function boom(){
 if(calm)return;const phone=$('.phone');
 for(let i=0;i<46;i++){const s=document.createElement('span');s.className='bit';const a=Math.random()*Math.PI*2,d=70+Math.random()*190;s.style.cssText=`left:${phone.clientWidth/2}px;top:${phone.clientHeight*.42}px;background:${bits[i%5]};--x:${Math.cos(a)*d}px;--y:${Math.sin(a)*d+90}px;--r:${Math.random()*720}deg;${i%3?'':'border-radius:50%'}`;phone.append(s);setTimeout(()=>s.remove(),1300)}
}
let wt;
function win(title,sub,score){
 $('.toast')?.remove();$('.win')?.remove();clearTimeout(wt);
 const stars=score===undefined?'':`<div class="stars">${[0,1,2].map(i=>`<i class="${i<score?'on':''}" style="--i:${i}">★</i>`).join('')}</div>`;
 $('.phone').insertAdjacentHTML('beforeend',`<div class="win" role="status"><div><svg class="big" viewBox="0 0 100 100"><circle class="track" cx="50" cy="50" r="44"/><circle class="arc" cx="50" cy="50" r="44"/><path class="tick" d="M31 52l13 13 25-29"/></svg>${stars}<b>${title}</b><small>${sub}</small></div></div>`);
 const w=$('.win'),off=()=>{w.classList.add('out');setTimeout(()=>w.remove(),260)};w.onclick=off;wt=setTimeout(off,2400);boom();
}
const after=(k,fn)=>{const o=ACT[k];ACT[k]=(v,b)=>{const ready=k==='send'?$('#apply').checkValidity():true,score=k==='finish'?QUIZ.filter((q,n)=>S.answers[n]===q[2]).length:0;const r=o(v,b);if(ready&&(k==='send'||r!==false))fn(score);return r}};
after('finish',n=>win(n===QUIZ.length?'ممتاز يا بطل!':'أحسنت',`نتيجتك ${n} من ${QUIZ.length}`,n));
after('submit',()=>win('تم تسليم الواجب','وصل إلى معلمتك'));
after('send',()=>win('اكتمل الطلب','هذه نسخة تجريبية فلم يُرسل.'));
after('ok',()=>win('تمت الموافقة','نُشر للطلاب'));
after('saveok',()=>win('تم التعديل والموافقة','نُشر للطلاب'));
after('create',()=>win('أُرسل للمشرف','بانتظار الموافقة'));
after('marks',()=>win('تم حفظ الدرجات','السادس أ'));
after('save',()=>win('تم الحفظ','حُدّثت السجلات'));
ACT.close=()=>{const s=$('.sheet');if(!s||calm){close();return}s.classList.add('out');$('.scrim').classList.add('out');$('#fabbox .fab')?.classList.remove('open');setTimeout(()=>{close();render()},230);return false};
const say=toast;
toast=t=>{say(t);$('.toast').insertAdjacentHTML('afterbegin',ic('tick'))};
document.addEventListener('pointerdown',e=>{const b=e.target.closest('.btn,.card.tap,.chips button,.seg button,.roles button,.opt,.loginb,.station,.shotc,.fab');if(!b||calm)return;const r=b.getBoundingClientRect(),z=r.width/b.offsetWidth||1,s=document.createElement('span');s.className='rip';s.style.left=(e.clientX-r.left)/z+'px';s.style.top=(e.clientY-r.top)/z+'px';b.append(s);setTimeout(()=>s.remove(),650);navigator.vibrate?.(8)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.closest('nav,.sheet'))return;const q=`[data-a="${b.dataset.a}"]`+(b.dataset.v?`[data-v="${b.dataset.v}"]`:'');queueMicrotask(()=>$('.phone '+q)?.classList.add('bop'))});
$('#view').addEventListener('scroll',e=>{const y=e.target.scrollTop,f=$('.fab');if(f)f.classList.toggle('mini',y>40);all('.hero i').forEach((c,i)=>c.style.translate=`0 ${y*(.12+i*.1)}px`);const img=$('.cover>img');if(img)img.style.translate=`0 ${y*.35}px`},{passive:true});
['ok','no'].forEach(k=>{const o=ACT[k];if(!o)return;ACT[k]=(v,b)=>{const card=b?.closest('.card');if(!card||calm)return o(v,b);card.animate([{transform:'none',opacity:1},{transform:`translateX(${k==='ok'?-110:110}%) rotate(${k==='ok'?-8:8}deg)`,opacity:0}],{duration:340,easing:'cubic-bezier(.5,0,.9,.4)',fill:'forwards'});setTimeout(()=>{o(v,b);render()},330);return false}});
let typing;
function typed(){clearInterval(typing);const i=$('[data-full]');if(!i)return;i.value=i.dataset.full;delete i.dataset.full}
document.addEventListener('focusin',e=>{if(e.target.matches('input'))typed()});
function type(){
 const i=$('.login .field input, .page .field input');if(!i||calm)return;
 const full=i.value;let n=0;clearInterval(typing);i.value='';i.dataset.full=full;
 typing=setInterval(()=>{i.value=full.slice(0,++n);if(n>=full.length)typed()},45);
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||calm)return;const a=b.dataset.a;
 if(a==='login')typed();
 if(a==='pick'||a==='side'||a==='signin')setTimeout(type,30);
 if(a==='photo'){const from=b.getBoundingClientRect();setTimeout(()=>{const img=$('.bigshot'),s=$('.sheet');if(!img)return;s.style.animation='fade .3s both';const go=()=>{const to=img.getBoundingClientRect();if(!to.width||!to.height)return;img.animate([{transformOrigin:'0 0',transform:`translate(${from.left-to.left}px,${from.top-to.top}px) scale(${from.width/to.width},${from.height/to.height})`},{transformOrigin:'0 0',transform:'none'}],{duration:480,easing:'cubic-bezier(.2,.8,.2,1)'})};img.complete?go():img.onload=go},0)}
},true);
document.addEventListener('input',e=>{const f=e.target.closest('.field');if(f)f.classList.toggle('filled',!!e.target.value)});
document.addEventListener('change',e=>{const f=e.target.closest('.field');if(f)f.classList.toggle('filled',!!e.target.value)});
$('#view').addEventListener('scroll',e=>sweep(e.target),{passive:true});
$('#view').addEventListener('scroll',e=>{const h=e.target.clientHeight,top=e.target.getBoundingClientRect().top;all('.station img',e.target).forEach(i=>{const r=i.parentElement.getBoundingClientRect();i.style.translate=`0 ${((r.top-top)/h-.5)*-22}px`})},{passive:true});
