const TERMS=['الفصل الأول','الفصل الثاني','الفصل الثالث','الفصل الرابع'];
const REG=['التسجيل الإلكتروني','التسجيل العادي'];
const ACTS=['عرض','إضافة','تعديل','حذف','اعتماد'];
const byId=id=>ADMIN.find(s=>s.id===id);
const scr=()=>byId(S.scr);
const col=(c,r,n)=>r[c.cols.indexOf(n)];
const isNone=v=>v===undefined||v===null||v===''||(Array.isArray(v)&&!v.length);
const txt=v=>esc(String(isNone(v)||v==='—'?'':v));
const val=v=>v===true?'<span class="chip ok">فعال</span>':v===false?'<span class="chip rejected">موقوف</span>':v;
const regChips=o=>['إلكتروني','عادي'].map(k=>`<span class="chip ${o['التسجيل ال'+k]?'ok':'rejected'}">${k}: ${o['التسجيل ال'+k]?'مفتوح':'مقفول'}</span>`).join(' ');
ADMIN.forEach(s=>s.rows.forEach((r,i)=>{if(s.extra&&s.extra[i])r.x={...s.extra[i]}}));
const yearRow=()=>byId('1.5').rows.find(r=>col(byId('1.5'),r,'السنة الدراسية')==='2026 / 2027');
const asObj=(c,r)=>({...Object.fromEntries(c.cols.map((k,i)=>[k,r[i]])),...r.x});

const screenRow=s=>`<button class="card tap" data-a="open" data-v="${s.id}"><div class="row"><span class="tile">${s.id}</span><div class="grow"><b>${s.ar}</b><small>${s.rows.length} سجل</small></div></div></button>`;
const backBar=(t,s)=>`<div class="bar back"><button data-a="back" aria-label="رجوع">${ic('back')}</button><div class="grow"><h2>${t}</h2>${s?`<small class="mut">${s}</small>`:''}</div></div>`;
const rowName=r=>{const i=r.findIndex(v=>typeof v==='string'&&v!=='—'&&!/^[\d/ :-]+$/.test(v));return i<0?0:i};
const recCard=(c,r,n)=>{const i=c.id==='1.2'||c.id==='1.4'?c.cols.indexOf(c.id==='1.2'?'اسم المدرسة بالعربية':'الاسم بالعربية'):rowName(r);
 const rest=r.map((v,j)=>j!==i&&typeof v!=='boolean'&&v!=='—'?v:null).filter(v=>v!==null).slice(0,3).join(' · ');
 const o=asObj(c,r),extra=c.id==='1.4'?regChips(o):c.id==='1.5'?regChips(o)+(o['السنة مقفولة']?' <span class="chip pending">مقفولة</span>':''):'';
 return `<button class="card tap" data-a="rec" data-v="${n}"><div class="row"><div class="grow"><b>${r[i]}</b><small class="one">${rest}</small>${extra?`<div style="margin-top:6px">${extra}</div>`:''}</div>${typeof r[r.length-1]==='boolean'?val(r[r.length-1]):''}</div></button>`};
const records=()=>{const c=scr();const list=c.rows.map((r,n)=>[r,n]).filter(([r])=>!S.q||r.join(' ').includes(S.q));
 if(!list.length)return empty('لا توجد نتائج');
 if(c.id==='1.2')return [...new Set(list.map(([r])=>col(c,r,'الفرع')))].map(b=>`<h3>فرع ${b}</h3>`+list.filter(([r])=>col(c,r,'الفرع')===b).map(([r,n])=>recCard(c,r,n)).join('')).join('');
 return list.map(([r,n])=>recCard(c,r,n)).join('')};
const found=()=>ADMIN.filter(s=>!S.q||s.ar.includes(S.q)).map(screenRow).join('')||empty('لا توجد شاشة بهذا الاسم');

const card=(a,v,title,sub,side='')=>`<button class="card tap" data-a="${a}" data-v="${v}"><div class="row"><div class="grow"><b>${title}</b><small>${sub}</small></div>${side}</div></button>`;
const mains=()=>byId('2.1').subjects;
const subsAll=()=>mains().flatMap(m=>m.subs.map(x=>({...x,ref:x,main:m,label:m.ar+' - '+x.ar})));
const load=n=>byId('2.5').rows.filter(r=>col(byId('2.5'),r,'الموظف')===n).reduce((a,r)=>a+ +(col(byId('2.5'),r,'عدد الحصص')||0),0);
const listPage=(t,sub,body)=>backBar(t,sub)+`<section class="sec stack" style="padding-top:0">${body}</section>`;
function special(){
 const c=scr();
 if(c.id==='2.1'){const m=mains()[S.main];
  if(!m)return listPage(c.ar,'المواد الرئيسية',mains().map((x,i)=>card('main',i,x.ar,`${x.subs.length} مواد فرعية · العظمى ${x.max}`)).join(''));
  const total=m.subs.reduce((a,x)=>a+ +x.mark,0);
  return listPage(m.ar,'المواد الفرعية',`<div class="card row"><div class="grow"><b>${m.ar}</b><small>ساعات الشهادة ${m.hours} · العظمى ${m.max} · الصغرى ${m.min}</small></div><button class="btn out" style="color:var(--p)" data-a="editmain">تعديل</button></div><span class="chip ${total===+m.max?'ok':'pending'}">مجموع العلامات ${total} من ${m.max}</span>`+m.subs.map((x,i)=>card('sub',i,x.ar,`الحصص الأسبوعية ${x.weekly||'—'} · العلامة ${x.mark}${x.terms.length?' · '+x.terms.join('، '):''}`)).join(''))}
 if(c.id==='2.3'){const s=subsAll().find(x=>x.id===S.main);
  if(!s)return listPage(c.ar,'اختر المادة الفرعية',mains().map(m=>`<h3>${m.ar}</h3>`+m.subs.map(x=>card('main',x.id,x.ar,`${x.crit.length} معايير · العلامة ${x.mark}`)).join('')).join(''));
  const total=s.ref.crit.reduce((a,k)=>a+ +k[1],0);
  return listPage(s.label,'المعايير',`<span class="chip">${total} من ${s.mark}</span>`+(s.ref.crit.map((k,i)=>card('crit',i,k[0],`درجة المعيار ${k[1]}${k[2]?' · '+k[2]:''}${k[3]?' · رصد المعلم '+k[3]:''}`)).join('')||empty('لا توجد معايير')))}
 const t=S.main,names=Object.keys(c.teachers);
 if(!t)return listPage(c.ar,'المعلمون',names.map(n=>card('main',n,n,`${load(n)} حصة من نصاب ${c.teachers[n]}`)).join(''));
 const mine=c.rows.filter(r=>col(c,r,'الموظف')===t);
 return listPage(t,`مجموع الحصص ${load(t)} · النصاب ${c.teachers[t]} (حسب الجدول الدراسي)`,mine.map(r=>`<div class="card row"><div class="grow"><b>${col(c,r,'المادة الفرعية')}</b><small>${col(c,r,'الصف')} · شعبة ${col(c,r,'الشعبة')}</small></div><span class="chip">${col(c,r,'عدد الحصص')||'—'} حصص</span></div>`).join('')||empty('لا توجد مواد مسندة'));
}
const SPECIAL=['2.1','2.3','2.5'];
const fabOff=()=>(S.scr==='2.3'&&!subsAll().some(x=>x.id===S.main))||(S.scr==='2.5'&&!S.main);
function admin(){
 if(S.scr&&SPECIAL.includes(S.scr))return special();
 if(S.scr)return backBar(scr().ar,`${scr().id} · ${scr().rows.length} سجل`)+(S.scr==='1.2'?`<section class="sec" style="padding-top:0"><p class="mut">الشركة ← الفرع ← المدرسة ← المنهج ← نوع المنهج</p></section>`:'')+`<section class="sec" style="padding-top:0"><label class="field"><input id="find" data-live="records" placeholder="بحث في السجلات" value="${esc(S.q)}"></label></section><section class="sec stack" id="list">${records()}</section>`;
 if(S.tab==='search')return title('بحث عن شاشة')+`<section class="sec" style="padding-top:0"><label class="field"><input id="find" data-live="found" placeholder="اسم الشاشة" value="${esc(S.q)}"></label></section><section class="sec stack" id="list">${found()}</section>`;
 if(S.grp){const g=GROUPS.find(x=>x[0]===S.grp);return backBar(g[1],g[2])+`<section class="sec stack" style="padding-top:0">${ADMIN.filter(s=>s.g===S.grp).map(screenRow).join('')}</section>`}
 return hero('إدارة البيانات الأساسية')+stats([[ADMIN.length,'شاشة'],[ADMIN.reduce((a,s)=>a+s.rows.length,0),'سجل'],[GROUPS.length,'محطات']])+sec('المحطات',`<div class="stack">${GROUPS.map((g,i)=>`<button class="station" data-a="grp" data-v="${g[0]}"><img src="${img(g[3])}" alt=""><span><small>المحطة ${i+1}</small><b>${g[1]}</b><small>${ADMIN.filter(s=>s.g===g[0]).length} شاشة</small></span></button>`).join('')}</div>`);
}

const days=(a,b)=>a&&b&&b>=a?Math.round((new Date(b)-new Date(a))/864e5)+1:'';
const opts=f=>f.n==='الفصول'?TERMS.slice(0,+(asObj(byId('1.5'),yearRow())['عدد الفصول'])||2):f.o||[];
const boxes=(f,v,attr)=>`<div class="field"><span>${f.n}${f.req?' *':''}</span>${opts(f).map(o=>`<label class="field sw"><span>${o}</span><input type="checkbox" ${attr} value="${o}" ${(v||[]).includes(o)?'checked':''}></label>`).join('')}</div>`;
function fieldHtml(f,v,key,kind){
 const a=`data-${kind}="${key}"`,lab=`<span>${f.n}${f.req?' *':''}</span>`;
 if(f.t==='sw')return `<label class="field sw"><span>${f.n}</span><input type="checkbox" ${a} ${v?'checked':''}></label>`;
 if(f.t==='multi'&&(f.n==='الأدوار'||f.n==='الفصول'))return boxes(f,v,`data-${kind}m="${key}"`);
 if(f.t==='sel'||f.t==='multi')return `<label class="field">${lab}<select ${a}><option value="">اختر</option>${[...new Set([...opts(f),v].filter(x=>!isNone(x)&&x!=='—'))].map(o=>`<option ${String(o)===String(v)?'selected':''}>${o}</option>`).join('')}</select></label>`;
 if(f.t==='area')return `<label class="field">${lab}<textarea rows="3" ${a}>${txt(v)}</textarea></label>`;
 const type=f.t==='num'?'number':f.t==='time'?'time':f.t==='date'?'date':f.t==='file'?'file':f.t==='pass'?'password':'text';
 return `<label class="field">${lab}<input ${a} type="${type}" ${f.t==='nid'?'inputmode="numeric"':''} ${f.t==='pass'?'autocomplete="new-password"':''} value="${f.t==='file'?'':txt(v)}">${f.t==='nid'?'<small class="mut">السعودي يبدأ بـ 1، والمقيم برقم أكبر من 1</small>':''}</label>`;
}
function matrix(d){
 const on=(id,i)=>d._p?.[id+'-'+i]??(i===0);
 return `<div class="field"><span>الصلاحيات *</span>${GROUPS.map(g=>`<details><summary>${g[1]}</summary>${ADMIN.filter(s=>s.g===g[0]).map(s=>`<p class="q">${s.ar}</p><div style="display:flex;flex-wrap:wrap;gap:10px">${ACTS.map((h,i)=>`<label><input type="checkbox" data-p="${s.id}-${i}" ${on(s.id,i)?'checked':''}> ${h}</label>`).join('')}</div>`).join('')}</details>`).join('')}</div>`;
}
const draftOf=(c,n)=>{const r=n<0?null:c.rows[n],d={'فعال':true,...(r?asObj(c,r):{})};
 Object.keys(d).forEach(k=>{if(d[k]==='—')d[k]=''});
 if(typeof d['الأدوار']==='string')d['الأدوار']=d['الأدوار']?d['الأدوار'].split('، '):[];
 d._n=r&&r.n?JSON.parse(JSON.stringify(r.n)):{};d._p={...(d._p||{})};return d};
const subList=(c,d,k)=>{const g=c.subs[k],list=d._n[g.name]||[],open=S.sheet.open===k;
 return `<div class="field"><span>${g.title}</span>${list.map((x,i)=>`<div class="card row"><div class="grow"><small>${g.fields.map(f=>f.t==='sw'?`${f.n}: ${x[f.n]?'مفتوح':'مقفول'}`:x[f.n]).filter(Boolean).join(' · ')}</small></div><button class="btn out" data-a="subdel" data-v="${k}-${i}" aria-label="حذف">✕</button></div>`).join('')}
 ${open?g.fields.map(f=>fieldHtml(f,S.sheet.sd[f.n],f.n,'s')).join('')+`<div class="btns"><button class="btn" data-a="subadd" data-v="${k}">إضافة إلى القائمة</button></div>`:`<div class="btns"><button class="btn out" style="color:var(--p)" data-a="subopen" data-v="${k}">إضافة</button></div>`}</div>`};
function recordSheet(s){
 const c=scr(),d=s.d,head=`<h3>${s.n<0?'إضافة سجل':'تعديل سجل'}</h3><p class="mut">${c.ar}</p>`;
 const locked=c.id==='1.5'&&s.n>=0&&!!asObj(c,c.rows[s.n])['السنة مقفولة'];
 const field=(f,key=f.n)=>f.t==='matrix'?matrix(d):fieldHtml(f,d[key],key,'d');
 let body;
 if(c.id==='1.5'){const F=c.fields,a=F.findIndex(f=>f.n==='معلومات كل فصل'),b=F.findIndex(f=>f.n==='خيارات التفعيل');
  body=F.slice(0,a).filter(f=>f.n!=='معلومات السنة').map(f=>field(f)).join('')
  +Array.from({length:+d['عدد الفصول']||2},(_,i)=>`<h3>${TERMS[i]}</h3>`+F.slice(a+1,b).map(f=>f.n==='عدد أيام الفصل'?`<label class="field"><span>${f.n}</span><input readonly data-days="${i}" value="${days(d['تاريخ بداية الفصل#'+i],d['تاريخ نهاية الفصل#'+i])}" placeholder="يُحسب تلقائيًا"></label>`:field(f,f.n+'#'+i)).join('')).join('')
  +'<h3>خيارات التفعيل</h3>'+F.slice(b+1).map(f=>field(f)).join('')}
 else body=c.fields.map(f=>field(f)).join('')+(c.subs||[]).map((g,k)=>subList(c,d,k)).join('');
 const on=c.cols.includes('فعال')&&!c.fields.some(f=>f.n==='فعال')?fieldHtml({n:'فعال',t:'sw'},d['فعال'],'فعال','d'):'';
 return head+(locked?'<p class="chip pending">السنة الدراسية مقفولة، ولا يمكن تعديلها</p>':'')+`<fieldset ${locked?'disabled':''} style="border:0;padding:0;margin:0;min-width:0">${body}${on}</fieldset>`+(locked?'':'<div class="btns"><button class="btn" data-a="save">حفظ</button></div>');
}
const need=(f,v)=>f.req&&isNone(v)?`${f.t==='sel'||f.t==='multi'?'يجب اختيار':'يجب إدخال'} «${f.n}»`:'';
const fail=m=>{toast(m);return false};
function saveRecord(){
 const c=scr(),{n,d}=S.sheet;
 const F=c.fields,a=F.findIndex(f=>f.n==='معلومات كل فصل'),b=F.findIndex(f=>f.n==='خيارات التفعيل'),nsem=+d['عدد الفصول']||2;
 for(const [k,f] of F.entries()){
  if(f.t==='matrix'||(f.t==='pass'&&n>=0))continue;
  const keys=c.id==='1.5'&&k>a&&k<b?Array.from({length:nsem},(_,i)=>f.n+'#'+i):[f.n];
  for(const key of keys){const m=need(f,d[key]);if(m)return fail(m)}}
 const nid=String(d['رقم الهوية أو الإقامة']||'');
 if(nid){const saudi=(d['الجنسية']||d['جنسية الأب والأبناء'])==='سعودي';
  if(saudi&&!/^1\d*$/.test(nid))return fail('رقم هوية السعودي يبدأ بـ 1');
  if(!saudi&&!d['بدون إقامة']&&!/^[2-9]\d*$/.test(nid))return fail('رقم الإقامة يبدأ برقم أكبر من 1')}
 if(c.id==='1.5')for(let i=0;i<nsem;i++){const x=d['تاريخ بداية الفصل#'+i],y=d['تاريخ نهاية الفصل#'+i];if(x&&y&&y<x)return fail('تاريخ النهاية يجب أن يكون بعد تاريخ البداية')}
 if(c.id==='1.4'){const y=asObj(byId('1.5'),yearRow()),shut=REG.find(k=>d[k]&&!y[k]);if(shut)return fail(shut+' للصف لا يُفتح وهو مقفول على مستوى السنة الدراسية')}
 const x={...d};delete x['كلمة المرور'];delete x._n;
 if(c.id==='1.5'){x['تاريخ بداية الفصل']=d['تاريخ بداية الفصل#0']||d['تاريخ بداية الفصل'];x['تاريخ نهاية الفصل']=d['تاريخ نهاية الفصل#'+(nsem-1)]||d['تاريخ نهاية الفصل']}
 if(c.id==='4.14')x['الصلاحيات']=ADMIN.reduce((t,s)=>t+ACTS.filter((h,i)=>d._p[s.id+'-'+i]??(i===0)).length,0)+' صلاحية';
 const r=c.cols.map(k=>{const v=x[k];if(k==='فعال'||REG.includes(k))return !!v;return isNone(v)?'—':Array.isArray(v)?v.join('، '):esc(String(v))});
 r.x=x;r.n=d._n;
 if(c.id==='1.4'&&r.n['الشعب'])r.n['الشعب'].forEach(s=>REG.forEach(k=>{if(!d[k])s[k]=false}));
 const isYear=c.id==='1.5'&&n>=0&&c.rows[n]===yearRow();
 if(n<0)c.rows.unshift(r);else c.rows[n]=r;
 if(isYear){const g=byId('1.4');REG.forEach(k=>{if(r.x[k])return;g.rows.forEach(row=>{const i=g.cols.indexOf(k);row[i]=false;if(row.x)row.x[k]=false;(row.n?.['الشعب']||[]).forEach(s=>s[k]=false)})})}
 S.q='';close();toast('تم الحفظ');
}

const openForm=(title,kind,fields,d={},i=-1)=>{S.sheet={t:'form',title,kind,fields,d,i}};
const formSheet=s=>`<h3>${s.title}</h3>`+s.fields.map(f=>f.n==='عدد الحصص'?`<label class="field"><span>عدد الحصص</span><input readonly data-periods value="${subsAll().find(x=>x.label===s.d['المادة الفرعية'])?.weekly||''}" placeholder="من الحصص الأسبوعية للمادة"></label>`:fieldHtml(f,s.d[f.n],f.n,'d')).join('')+`<div class="btns"><button class="btn" data-a="save">حفظ</button></div>`;
const curMain=()=>mains()[S.main];
function mainForm(m){openForm(m?'تعديل مادة رئيسية':'إضافة مادة رئيسية','main',byId('2.1').fields,m?{'المادة الرئيسية بالعربية':m.ar,'المادة الرئيسية بالإنجليزية':m.en,'ساعات الشهادة':m.hours,'العلامة العظمى':m.max,'العلامة الصغرى':m.min,'تحتسب في المعدل':m.gpa,'صفر المادة':m.zero}:{})}
function subForm(i){const x=i<0?null:curMain().subs[i];openForm(x?'تعديل مادة فرعية':'إضافة مادة فرعية','sub',byId('2.1').subs[0].fields,x?{'المادة الفرعية بالعربية':x.ar,'المادة الفرعية بالإنجليزية':x.en,'الحصص الأسبوعية':x.weekly,'علامة المادة الفرعية':x.mark,'الفصول':[...x.terms]}:{},i)}
function critForm(i){const k=i<0?null:subsAll().find(x=>x.id===S.main).ref.crit[i];openForm(k?'تعديل معيار':'إضافة معيار','crit',byId('2.3').fields,k?{'المعيار':k[0],'درجة المعيار':k[1],'المعيار الفرعي':k[2],'درجة رصد المعلم':k[3]}:{},i)}
function assignForm(){openForm('إسناد مادة','assign',[{n:'المادة الفرعية',t:'sel',req:true,o:subsAll().map(x=>x.label)},{n:'الصف',t:'sel',req:true,o:[...new Set(byId('1.4').rows.map(r=>col(byId('1.4'),r,'الاسم بالعربية')))]},{n:'الشعبة',t:'sel',req:true,o:['أ','ب','ج','د']},{n:'عدد الحصص',t:'num'}])}
function saveForm(){
 const {kind,fields,d,i}=S.sheet;
 for(const f of fields){const m=need(f,d[f.n]);if(m)return fail(m);if(f.t==='num'&&f.n!=='عدد الحصص'&&!isNone(d[f.n])&&!(+d[f.n]>0))return fail(`يجب أن يكون «${f.n}» رقمًا أكبر من صفر`)}
 const t=k=>esc(String(d[k]??''));
 if(kind==='main'){
  if(+d['العلامة العظمى']<=+d['العلامة الصغرى'])return fail('العلامة العظمى يجب أن تكون أكبر من الصغرى');
  const editing=S.main!==null&&curMain();const m=editing||{subs:[]};
  Object.assign(m,{ar:t('المادة الرئيسية بالعربية'),en:t('المادة الرئيسية بالإنجليزية'),hours:+d['ساعات الشهادة'],max:+d['العلامة العظمى'],min:+d['العلامة الصغرى'],gpa:!!d['تحتسب في المعدل'],zero:!!d['صفر المادة']});
  m.subs.forEach(x=>{if(x.auto){x.ar=m.ar;x.en=m.en;x.mark=m.max}});
  if(!m.subs.length)m.subs.push({id:'a'+Date.now(),ar:m.ar,en:m.en,weekly:'',mark:m.max,terms:[],crit:[],auto:true});
  if(!editing){mains().unshift(m);S.main=0;byId('2.1').rows.unshift([m.ar,m.en,m.hours,m.max,m.min,true])}}
 if(kind==='sub'){const m=curMain(),old=i<0?null:m.subs[i];
  if(m.subs.filter(x=>x!==old&&!x.auto).reduce((a,x)=>a+ +x.mark,0)+ +d['علامة المادة الفرعية']>+m.max)return fail('مجموع علامات المواد الفرعية يتجاوز علامة المادة الرئيسية');
  const o={ar:t('المادة الفرعية بالعربية'),en:t('المادة الفرعية بالإنجليزية'),weekly:t('الحصص الأسبوعية'),mark:+d['علامة المادة الفرعية'],terms:d['الفصول']||[],auto:false};
  if(old)Object.assign(old,o);else m.subs=[...m.subs.filter(x=>!x.auto),{id:'s'+Date.now(),crit:[],...o}]}
 if(kind==='crit'){const s=subsAll().find(x=>x.id===S.main),list=s.ref.crit;
  if(list.reduce((a,k,j)=>a+(j===i?0:+k[1]),0)+ +d['درجة المعيار']>+s.mark)return fail('مجموع علامات المعايير يتجاوز علامة المادة');
  const k=[t('المعيار'),+d['درجة المعيار'],t('المعيار الفرعي'),t('درجة رصد المعلم')];if(i<0){list.push(k);byId('2.3').rows.push([k[0],k[1],k[2]||'—',k[3]||'—',true])}else list[i]=k}
 if(kind==='assign'){const c=byId('2.5'),sub=subsAll().find(x=>x.label===d['المادة الفرعية']);
  if(c.rows.some(r=>col(c,r,'المادة الفرعية')===d['المادة الفرعية']&&col(c,r,'الصف')===d['الصف']&&col(c,r,'الشعبة')===d['الشعبة']))return fail('المادة مسندة لهذه الشعبة من قبل');
  if(load(S.main)+ +(sub.weekly||0)>c.teachers[S.main])return fail('مجموع الحصص أكبر من النصاب');
  c.rows.push([S.main,d['المادة الفرعية'],d['الصف'],d['الشعبة'],sub.weekly,true])}
 close();toast('تم الحفظ');
}

const redraw=()=>{const y=$('.sheet')?.scrollTop||0;render();const n=$('.sheet');if(n){n.style.animation=$('.scrim').style.animation='none';n.scrollTop=y}};
Object.assign(ACT,{
 skip:()=>{if(S.phase!=='splash')return false;S.phase='intro'},next:()=>{if(S.slide<SLIDES.length-1)S.slide++;else ACT.guest()},
 guest:()=>{S.phase='app';S.role='guest';S.tab='home';close()},signin:()=>{S.role=null;S.phase='login'},logout:()=>{ACT.guest();S.scr=S.grp=S.main=null},
 login:()=>{S.phase='app';S.role=S.pick;S.tab='home';S.view='a';S.week=1;S.scr=S.grp=S.main=null;S.q=''},
 tab:v=>{S.tab=v;S.view='a';S.week=1;S.scr=S.grp=S.main=null;S.q=''},
 stage:v=>{S.stage=+v},cat:v=>{S.cat=v},grp:v=>{S.grp=v},open:v=>{S.scr=v;S.q='';S.main=null},
 back:()=>{if(S.scr&&S.main!==null)S.main=null;else if(S.scr)S.scr=null;else S.grp=null;S.q=''},
 photo:(v,b)=>{S.sheet={t:'photo',p:v,n:b.dataset.t}},
 rec:v=>{S.sheet={t:'rec',n:+v,d:draftOf(scr(),+v)}},
 add:()=>{if(S.scr==='2.1')S.main===null?mainForm():subForm(-1);else if(S.scr==='2.3')critForm(-1);else if(S.scr==='2.5')assignForm();else S.sheet={t:'rec',n:-1,d:draftOf(scr(),-1)}},
 main:v=>{S.main=S.scr==='2.1'?+v:v},editmain:()=>mainForm(curMain()),sub:v=>subForm(+v),crit:v=>critForm(+v),
 subopen:v=>{S.sheet.open=+v;S.sheet.sd={}},
 subdel:v=>{const [k,i]=v.split('-').map(Number);S.sheet.d._n[scr().subs[k].name].splice(i,1)},
 subadd:v=>{const g=scr().subs[+v],x=S.sheet.sd;
  for(const f of g.fields){const m=need(f,x[f.n]);if(m)return fail(m)}
  if(x['سعة الشعبة']&&!(+x['سعة الشعبة']>0))return fail('يجب أن تكون السعة رقمًا أكبر من صفر');
  const shut=g.name==='الشعب'&&REG.find(k=>x[k]&&!S.sheet.d[k]);if(shut)return fail(shut+' للشعبة لا يُفتح وهو مقفول على مستوى الصف');
  (S.sheet.d._n[g.name]=S.sheet.d._n[g.name]||[]).push(Object.fromEntries(Object.entries(x).map(([k,v])=>[k,typeof v==='string'?esc(v):v])));S.sheet.open=null},
 save:()=>S.sheet.t==='form'?saveForm():saveRecord(),
 send:()=>{const f=$('#apply');if(!f.reportValidity())return false;f.reset();toast('اكتمل الطلب. هذه نسخة تجريبية فلم يُرسل.');return false}
});
document.addEventListener('input',e=>{const t=e.target,live=t.dataset.live;
 if(live){S.q=t.value;$('#list').innerHTML=live==='records'?records():found();return}
 const s=S.sheet;if(!s||!s.d)return;
 const {d:k,s:sk,dm,sm,p}=t.dataset,v=t.type==='checkbox'?t.checked:t.value;
 const many=(o,key)=>{o[key]=t.checked?[...(o[key]||[]),t.value]:(o[key]||[]).filter(x=>x!==t.value)};
 if(k)s.d[k]=v;if(sk)s.sd[sk]=v;if(dm)many(s.d,dm);if(sm)many(s.sd,sm);if(p)s.d._p[p]=t.checked;
 if(k==='عدد الفصول')redraw();
 if(k==='المادة الفرعية'&&$('[data-periods]'))$('[data-periods]').value=subsAll().find(x=>x.label===v)?.weekly||'';
 if(k&&/^تاريخ (بداية|نهاية) الفصل#/.test(k)){const i=k.split('#')[1],o=$(`[data-days="${i}"]`);if(o)o.value=days(s.d['تاريخ بداية الفصل#'+i],s.d['تاريخ نهاية الفصل#'+i])}
});
