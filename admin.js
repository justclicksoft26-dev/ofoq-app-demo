const sch=()=>R.SCHEMA[S.scr];
const scr=()=>SCREENS.find(s=>s.id===S.scr)||{id:S.scr,ar:DB.names[S.scr],g:'3'};
const h=v=>esc(String(v??''));
const PS=8;
const byId=(sid,id)=>(sid==='6.2'?DB.audit:R.rowsOf(DB,sid)).find(r=>String(r._id)===String(id));
const act=r=>r['فعال']!==false;
const hij=v=>{const x=R.hijri(String(v||'').slice(0,10));return x?`<small class="mut">${x}</small>`:''};
function cur(){
 if(!S.f||S.f.sid!==S.scr)S.f={sid:S.scr,fv:R.defaults(DB,S.scr),q:'',state:'فعال',page:1,del:null,tab:'tree',tq:'',to:'',imp:{sid:'',file:null,items:null,err:{},bad:'',done:''},errors:[]};
 return S.f}
const rowsNow=()=>{const f=cur();return R.list(DB,S.scr,f.fv,f.q,f.state)};
const btn=(a,v,t,cls='out')=>`<button class="btn ${cls}" ${cls==='out'?'style="color:var(--p)"':''} data-a="${a}" data-v="${h(v)}">${t}</button>`;
const acts=(a)=>`<div class="btns" style="flex-wrap:wrap">${a}</div>`;
const delBtns=(a,v)=>`<p class="q">تأكيد الحذف؟</p>`+acts(btn(a,v,'موافق','')+btn('adelno','','تراجع'));

const screenRow=s=>`<button class="card tap" data-a="open" data-v="${s.id}"><div class="row"><span class="tile">${s.id}</span><div class="grow"><b>${s.ar}</b><small>${s.id==='6.2'?DB.audit.length:s.id==='3.11'?R.LOOKUPS.reduce((a,k)=>a+R.rowsOf(DB,k).length,0):R.rowsOf(DB,s.id).length} سجل</small></div></div></button>`;
const backBar=(t,s)=>`<div class="bar back"><button data-a="back" aria-label="رجوع">${ic('back')}</button><div class="grow"><h2>${t}</h2>${s?`<small class="mut">${s}</small>`:''}</div></div>`;
const found=()=>SCREENS.filter(s=>!S.q||s.ar.includes(S.q)).map(screenRow).join('')||empty('لا توجد شاشة بهذا الاسم');
const grouped=g=>R.MENU.map(([t,l])=>{const x=l.map(id=>SCREENS.find(s=>s.id===id&&s.g===g)).filter(Boolean);return x.length?`<h3>${t}</h3>`+x.map(screenRow).join(''):''}).join('');
const block=(body,top='0')=>`<section class="sec stack" style="padding-top:${top}">${body}</section>`;
const tree=(name,kids,open,extra='')=>`<details class="card" ${open?'open':''}><summary><b>${name}</b></summary>${extra}<div class="stack" style="margin-top:8px">${kids}</div></details>`;
const leaf=(name,sub)=>`<div class="card"><b>${name}</b>${sub?`<small class="mut">${sub}</small>`:''}</div>`;

function filtersHtml(){
 const f=cur(),all=sch().filters;
 const sel=x=>{const v=f.fv[x.n],o=R.filterChoices(DB,S.scr,x,f.fv),opts=v&&v!==R.ALL&&!o.includes(v)?[...o,v]:o;
  return `<label class="field"><span>${x.n}</span><select data-f="${x.n}"><option value="${R.ALL}">${R.ALL}</option>${opts.map(y=>`<option ${y===v?'selected':''}>${h(y)}</option>`).join('')}</select></label>`};
 const tree=all.filter(x=>x.t==='sel');
 return (tree.length?`<div class="ftree">${tree.map((x,i)=>(i?'<span class="fa" aria-hidden="true">‹</span>':'')+sel(x)).join('')}</div>`:'')+all.filter(x=>x.t!=='sel').map(x=>{const v=f.fv[x.n];
  if(x.t==='check')return `<label class="field sw"><span>${x.n}</span><input type="checkbox" data-f="${x.n}" ${v?'checked':''}></label>`;
  if(x.t==='text')return `<label class="field"><span>${x.n}</span><input data-f="${x.n}" value="${h(v)}"></label>`;
  if(x.t==='date')return `<label class="field"><span>${x.n}</span><input type="date" data-f="${x.n}" value="${h(v)}">${hij(v)}</label>`;
  if(x.t==='multi'){const o=R.filterChoices(DB,S.scr,x,f.fv),on=[].concat(v||[]);
   return `<details class="card"><summary>${x.n}${on.length?' ('+on.length+')':''}</summary><label class="field sw"><span>تحديد الكل</span><input type="checkbox" data-fall="${x.n}" ${o.length&&on.length===o.length?'checked':''}></label>${o.map(y=>`<label class="field sw"><span>${h(y)}</span><input type="checkbox" data-fm="${x.n}" value="${h(y)}" ${on.includes(y)?'checked':''}></label>`).join('')}</details>`}
  return ''}).join('')}

const DATES=['تاريخ الامتحان','تاريخ انتهاء إدخال العلامات','تاريخ بداية الفصل','تاريخ نهاية الفصل','التاريخ والوقت'];
function recCard(r){
 const S_=sch(),f=cur(),cols=S_.cols.filter(c=>c!=='فعال');
 const title=cols.find(c=>/بالعربية/.test(c))||cols[0];
 const lines=cols.filter(c=>c!==title).map(c=>`<small>${c}: ${h(R.text(DB,S.scr,r,c))}</small>${DATES.includes(c)?hij(R.value(DB,S.scr,r,c)):''}`).join('');
 const head=`<div class="row"><div class="grow"><b>${h(R.text(DB,S.scr,r,title))}</b>${lines}</div>${S_.readonly||r._virtual?'':act(r)?'<span class="chip ok">فعال</span>':'<span class="chip rejected">غير فعال</span>'}</div>`;
 let foot='';
 if(S_.readonly)foot=acts(btn('aview',r._id,'عرض'));
 else if(!r._virtual)foot=f.del===r._id?delBtns('adelok',r._id):acts(btn('arec',r._id,'تعديل')+btn('atog',r._id,act(r)?'إلغاء التفعيل':'تفعيل')+btn('adel',r._id,'حذف')
  +(S.scr==='3.9'?btn('amove',r._id,'نقل إلى فرع آخر'):'')+(S.scr==='4.2'&&r['حالة الموافقة']==='بانتظار الموافقة'?btn('areject',r._id,'رفض'):'')+(S.scr==='2.1'?btn('asubs',r._id,'المواد الفرعية'):'')+(S_.copy?btn('acopyrec',r._id,'نسخ'):''));
 return `<div class="card">${head}${foot}</div>`}
function listHtml(){
 const f=cur(),all=rowsNow(),pages=Math.max(1,Math.ceil(all.length/PS)),page=Math.min(f.page,pages);
 const shown=f.print?all:all.slice((page-1)*PS,page*PS);
 return `<p class="mut">${all.length} سجل</p>`+(shown.map(recCard).join('')||empty(sch().readonly?'لا توجد سجلات':'لا توجد نتائج'))
  +(pages>1&&!f.print?`<div class="chips">${Array.from({length:pages},(_,i)=>`<button data-a="apage" data-v="${i+1}" aria-pressed="${i+1===page}">${i+1}</button>`).join('')}</div>`:'')}
function report(){
 const f=cur(),ro=sch().readonly;
 return block(`<label class="field"><input data-live="q" placeholder="بحث في السجلات" value="${h(f.q)}"></label>${filtersHtml()}${ro?'':`<div class="chips">${['الكل','فعال','غير فعال'].map(k=>`<button data-a="astate" data-v="${k}" aria-pressed="${f.state===k}">${k}</button>`).join('')}</div>`}${acts(btn('aprint','','طباعة'))}`)+`<section class="sec stack" id="list">${listHtml()}</section>`}

const emps=()=>R.EMPLOYEES.filter(e=>!cur().fv['الفرع']||cur().fv['الفرع']===R.ALL||e[2]===cur().fv['الفرع']);
const teacherRows=()=>{const f=cur(),ok=e=>!f.tq.trim()||R.label('emp',e).includes(f.tq.trim()),placed=new Set(R.rowsOf(DB,'2.5').map(r=>r['الموظف']));
 const who=e=>`<button class="card tap" data-a="ateacher" data-v="${h(e)}"><b>${e}</b><small>${R.label('emp',e).split(' - ')[0]} · ${R.loadOf(DB,e)} حصة من نصاب ${R.quota(DB,e)}</small></button>`;
 return `<h3>الإدارة العامة والمدارس</h3>`+R.choices(DB,'school',{'الفرع':f.fv['الفرع']}).map(sc=>{const l=[...new Set(R.rowsOf(DB,'2.5').filter(r=>r['المدرسة']===sc).map(r=>r['الموظف']))].filter(ok);return l.length?tree(sc,l.map(who).join(''),true):''}).join('')+tree('الإدارة العامة',emps().map(e=>e[1]).filter(e=>!placed.has(e)&&ok(e)).map(who).join(''),false)};
function teacherPage(t){
 const f=cur(),mine=rowsNow().filter(r=>r['الموظف']===t),load=R.loadOf(DB,t),max=R.quota(DB,t);
 return backBar(t,`مجموع الحصص ${load} · النصاب ${max} (حسب الجدول الدراسي)`)+block(mine.map(r=>{const p=R.findSub(DB,r['المادة الفرعية']);return `<div class="card"><b>${h(r['المادة الفرعية'])}</b><small>عدد الحصص: ${(p&&p.sub['الحصص الأسبوعية'])||'—'}</small><small>المدرسة: ${r['المدرسة']} · القسم: ${r['القسم']}</small><small>الصف: ${r['الصف']} · الشعبة: ${r['الشعبة']}</small><small>وصف المجموع: ${load} من ${max}</small>${f.del===r._id?delBtns('adelok',r._id):acts(btn('arec',r._id,'تعديل')+btn('adel',r._id,'حذف'))}</div>`}).join('')||empty('لا توجد مواد مسندة'))
  +block(`<label class="field"><span>التوزيع: نقل المواد إلى</span><select data-to><option value="">${R.PICK}</option>${emps().filter(e=>e[1]!==t).map(e=>`<option value="${h(e[1])}" ${f.to===e[1]?'selected':''}>${e[0]} - ${e[1]}</option>`).join('')}</select></label>${acts(btn('adist','','التوزيع',''))}`)}

function subsPage(m){
 const f=cur(),l=R.subRows(m,'الفرعية'),total=l.filter(act).reduce((a,x)=>a+ +x['علامة المادة الفرعية'],0);
 return backBar(m['المادة الرئيسية بالعربية'],'المواد الفرعية')+block(`<span class="chip ${total===+m['العلامة العظمى']?'ok':'pending'}">مجموع العلامات ${total} من ${m['العلامة العظمى']}</span>`+l.map((x,i)=>`<div class="card"><div class="row"><div class="grow"><b>${h(x['المادة الفرعية بالعربية'])}</b><small>الحصص الأسبوعية ${x['الحصص الأسبوعية']||'—'} · العلامة ${x['علامة المادة الفرعية']}${(x['الفصول']||[]).length?' · '+x['الفصول'].join('، '):''}</small></div>${act(x)?'<span class="chip ok">فعال</span>':'<span class="chip rejected">غير فعال</span>'}</div>${f.del==='s'+i?delBtns('asubdelok',i):acts(btn('asubedit',i,'تعديل')+btn('asubtog',i,act(x)?'إلغاء التفعيل':'تفعيل')+btn('asubdel',i,'حذف'))}</div>`).join(''))}

function extras(){
 const f=cur(),id=S.scr,rows=rowsNow();
 if(id==='1.2'){const bs=[...new Set(rows.map(r=>r['الفرع']))];return block(`<h3>الهيكل</h3>`+tree('الإدارة العامة',bs.map(b=>tree('فرع '+b,rows.filter(r=>r['الفرع']===b).map(r=>leaf(r['اسم المدرسة بالعربية'],r['المدير'])).join(''),true)).join(''),true))}
 if(id==='1.4'){return block(`<h3>الهيكل</h3>`+[...new Set(rows.map(r=>r['المدرسة']))].map(sc=>tree(sc,rows.filter(r=>r['المدرسة']===sc).map(r=>tree('الصف '+r[R.AR],[...new Set(R.subRows(r,'الروابط').map(x=>x['نوع المنهج']))].map(t=>tree(t,R.subRows(r,'الروابط').filter(x=>x['نوع المنهج']===t).map(x=>tree(x['المنهج'],R.sectionsOf(DB,r).filter(act).map(c=>leaf('شعبة '+c['الشعبة بالعربية'],c['نوع الشعبة']+' · السعة '+c['سعة الشعبة'])).join(''),true)).join(''),true)).join(''))).join(''),false)).join(''))}
 if(id==='2.3'){const p=R.findSub(DB,f.fv['المادة الفرعية']);if(!p)return'';const sum=R.rowsOf(DB,'2.3').filter(r=>act(r)&&r['المادة الفرعية']===p.label).reduce((a,r)=>a+ +r['درجة المعيار'],0);return block(`<span class="chip">${p.label}: ${sum} من ${p.sub['علامة المادة الفرعية']}</span>`+acts(btn('acopy','','نسخ المعايير')))}
 if(id==='2.5')return block(`<label class="field"><input data-live="teach" placeholder="ابحث عن موظف بالرقم أو الاسم" value="${h(f.tq)}"></label>`)+`<section class="sec stack" id="teach">${teacherRows()}</section>`;
 if(id==='2.7')return block(`<label class="field"><span>استيراد</span><input type="file" data-file="exam" accept=".xlsx,.csv,.txt"></label>${f.errors.length?`<div class="card">${f.errors.map(x=>`<small>${h(x)}</small>`).join('')}</div>`:''}`);
 if(id==='2.9'){return block(`<h3>المجموعات</h3>`+[...new Set(rows.map(r=>r['اسم المجموعة بالعربية']))].map(g=>{const m=rows.filter(r=>r['اسم المجموعة بالعربية']===g),days=new Set(m.flatMap(r=>[].concat(r['اليوم'])));return tree(g,`<div class="card"><b>الأيام</b>${R.DAYS.map((d,i)=>days.has(d)?`<small>${i+1}. ${d}</small>`:'').join('')}</div><div class="card"><b>الحصص</b>${[...m].sort((a,b)=>R.PERIODS.indexOf(a['الحصة'])-R.PERIODS.indexOf(b['الحصة'])).map(r=>`<small>${r['الحصة']}: ${r['الوقت من']} - ${r['الوقت إلى']}</small>`).join('')}</div>`)}).join(''))}
 if(id==='2.10'){const links=R.gradeLinks(DB,{'الفرع':f.fv['الفرع'],'المدرسة':f.fv['المدرسة']}),depts=[...new Set(links.map(l=>l.school+' · '+l.dept+' - '+l.type))];
  return block([...new Set(rows.map(r=>r['مجموعة الأوقات']))].map(g=>{const on=rows.filter(r=>r['مجموعة الأوقات']===g).map(r=>r.key);return tree(g,depts.map(d=>`<div class="card"><b>${d}</b>${links.filter(l=>l.school+' · '+l.dept+' - '+l.type===d).map(l=>`<label class="field sw"><span>${l.grade}</span><input type="checkbox" disabled ${on.includes(l.key)?'checked':''}></label>`).join('')}</div>`).join(''))}).join(''))}
 if(id==='3.1')return block(`<h3>الدول والمدن</h3>`+DB.countries.map(c=>tree(c,R.rowsOf(DB,'3.1').filter(r=>r['الدولة']===c).map(r=>leaf(r['اسم المدينة بالعربية'],r['اسم المدينة بالإنجليزية'])).join(''),false,f.del==='c'+c?delBtns('acountryok',c):acts(btn('acountry',c,'حذف')))).join(''));
 return ''}

function importPage(){
 const m=cur().imp,items=m.items,count=x=>items.filter(y=>y.flags.includes(x)).length;
 return block(`<label class="field"><span>التكويد *</span><select data-imp><option value="">${R.PICK}</option>${R.importable(DB).map(k=>`<option value="${k}" ${m.sid===k?'selected':''}>${DB.names[k]}</option>`).join('')}</select>${m.err.sid?`<small class="no">${m.err.sid}</small>`:''}</label><label class="field"><span>ملف القوائم *</span><input type="file" data-file="imp" accept=".xlsx,.csv,.txt">${m.file?`<small class="mut">${h(m.file.name)}</small>`:''}${m.err.file?`<small class="no">${m.err.file}</small>`:''}</label>${acts(btn('aanalyze','','تحليل',''))}${m.bad?`<p class="chip rejected">${m.bad}</p>`:''}${m.done?`<div class="card"><b>${m.done}</b></div>`:''}`)
  +(items?block(`<div class="card">${[[items.length,'السجلات'],[count('مكرر'),'المكرر'],[count('اسم متشابه'),'الأسماء المتشابهة'],[count('خطأ إملائي'),'الأخطاء الإملائية'],[count('قيمة تجريبية'),'القيم التجريبية']].map(([v,l])=>`<div class="kv"><span>${l}</span><b>${v}</b></div>`).join('')}</div>`+items.map((x,i)=>`<div class="card"><b>${h(x.ar||'—')}</b><small>${h(x.en||'—')}</small>${x.flags.map(y=>`<span class="chip pending">${y}</span>`).join(' ')}<label class="field"><span>إجراء السجل</span><select data-act="${i}"><option value="">${R.PICK}</option>${R.actionsFor(x).map(a=>`<option ${x.action===a?'selected':''}>${a}</option>`).join('')}</select></label></div>`).join('')+acts(btn('aimport','','استيراد',''))):'')}

function screenPage(){
 const s=scr(),f=cur();
 if(S.scr==='6.1')return backBar(s.ar,s.id)+importPage();
 if(S.scr==='2.1'&&S.main!==null){const m=byId('2.1',S.main);if(m)return subsPage(m)}
 if(S.scr==='2.5'&&S.main!==null)return teacherPage(S.main);
 const head=backBar(s.ar,`${S.lkp?"3.11":s.id} · ${s.id==='6.2'?DB.audit.length:R.rowsOf(DB,s.id).length} سجل`);
 if(S.lkp)return head+`<section class="sec stack"><label class="field"><span>القائمة</span><select data-lk>${R.LOOKUPS.map(k=>`<option value="${k}" ${S.scr===k?'selected':''}>${DB.names[k]}</option>`).join('')}</select></label></section>`+report();
 if(S.scr==='2.5'||S.scr==='2.3'||S.scr==='2.7')return head+extras()+report();
 return head+report()+extras()}

const fabOff=()=>S.scr==='6.1'||S.scr==='6.2';
function admin(){
 if(S.scr)return screenPage();
 if(S.tab==='search')return title('بحث عن شاشة')+block(`<label class="field"><input data-live="found" placeholder="اسم الشاشة" value="${h(S.q)}"></label>`)+`<section class="sec stack" id="found">${found()}</section>`;
 if(S.grp){const g=GROUPS.find(x=>x[0]===S.grp);return backBar(g[1],g[2])+block(grouped(S.grp))}
 return hero('إدارة البيانات الأساسية')+stats([[SCREENS.reduce((a,s)=>a+R.rowsOf(DB,s.id).length,DB.audit.length),'سجل'],[GROUPS.length,'محطات']])+sec('المحطات',`<div class="stack">${GROUPS.map((g,i)=>`<button class="station" data-a="grp" data-v="${g[0]}"><img src="${img(g[3])}" alt=""><span><small>المحطة ${i+1}</small><b>${g[1]}</b></span></button>`).join('')}</div>`);
}

const err=m=>m?`<small class="no">${m}</small>`:'';
function matrix(v){
 return GROUPS.map(g=>`<details><summary>${g[1]}</summary>${SCREENS.filter(s=>s.g===g[0]).map(s=>`<p class="q">${s.ar}</p><div style="display:flex;flex-wrap:wrap;gap:10px">${R.ACTS.map((a,i)=>`<label><input type="checkbox" data-p="${s.id}-${i}" ${v&&v[s.id+'-'+i]?'checked':''}> ${a}</label>`).join('')}</div>`).join('')}</details>`).join('')}
function fieldHtml(f,v,key,kind,values,e){
 const a=`data-${kind}="${h(key)}"`,lab=`<span>${f.n}${f.req?' *':''}</span>`;
 const wrap=x=>`<label class="field">${lab}${x}${err(e)}</label>`,group=x=>`<div class="field">${lab}${x}${err(e)}</div>`;
 const check=(x,on,t)=>`<label class="field sw"><span>${t}</span><input type="checkbox" data-${kind}m="${h(key)}" value="${h(x)}" ${on?'checked':''}></label>`;
 if(f.t==='sw')return `<label class="field sw"><span>${f.n}</span><input type="checkbox" ${a} ${v?'checked':''}></label>${err(e)}`;
 if(f.t==='sel'){const o=R.choices(DB,f.src,values),all=R.isEmpty(v)||o.includes(v)?o:[...o,v];return wrap(`<select ${a}><option value="">${R.PICK}</option>${all.map(x=>`<option ${String(x)===String(v)?'selected':''}>${h(x)}</option>`).join('')}</select>`)}
 if(f.t==='radio')return group(R.choices(DB,f.src,values).map(o=>`<label><input type="radio" name="${h(key)}" ${a} value="${h(o)}" ${String(v)===o?'checked':''}> ${o}</label> `).join(''));
 if(f.t==='find'){const id='dl'+f.src;return wrap(`<input ${a} list="${id}" value="${h(v)}" placeholder="${f.src==='emp'?'ابحث بالرقم أو الاسم':'ابحث بالاسم'}" autocomplete="off"><datalist id="${id}">${R.choices(DB,f.src,values).map(o=>`<option value="${h(o)}">${h(R.label(f.src,o))}</option>`).join('')}</datalist>`)}
 if(f.t==='multi'||f.t==='checks'){const arr=v||[],o=R.choices(DB,f.src,values);return group((f.all&&o.length?`<label class="field sw"><span>تحديد الكل</span><input type="checkbox" data-${kind}all="${h(key)}" ${o.every(x=>arr.includes(x))?'checked':''}></label>`:'')+[...o,...arr.filter(x=>!o.includes(x))].map(x=>check(x,arr.includes(x),h(R.label(f.src,x)))).join('')||'<small class="mut">لا توجد سجلات</small>')}
 if(f.t==='grades'){const links=R.gradeLinks(DB,values),on=v||[];return group([...new Set(links.map(l=>l.school+' · '+l.dept+' - '+l.type))].map(d=>`<p class="q">${d}</p>`+links.filter(l=>l.school+' · '+l.dept+' - '+l.type===d).map(l=>check(l.key,on.includes(l.key),l.grade)).join('')).join(''))}
 if(f.t==='optsel')return group(`<label class="field sw"><span>${f.n}</span><input type="checkbox" data-opt="${h(key)}" ${v?'checked':''}></label>`+(v?`<select ${a}>${R.choices(DB,f.src).map(o=>`<option ${o===v?'selected':''}>${o}</option>`).join('')}</select>`:''));
 if(f.t==='matrix')return group(matrix(v));
 if(f.t==='area')return wrap(`<textarea rows="3" ${a}>${h(v)}</textarea>`);
 if(f.t==='days')return wrap(`<input readonly ${a} value="${h(v)}" placeholder="يُحسب تلقائيًا">`);
 const type=f.t==='time'?'time':f.t==='date'?'date':f.t==='pass'?'password':'text';
 const mode=f.t==='num'||f.t==='int'?'inputmode="decimal"':f.t==='nid'?'inputmode="numeric"':f.t==='mail'?'inputmode="email"':f.t==='tel'?'inputmode="tel"':'';
 return wrap(`<input ${a} type="${type}" ${mode} ${f.t==='pass'?'autocomplete="new-password"':''} ${f.ltr?'dir="ltr"':''} ${f.ph?`placeholder="${f.ph}"`:''} value="${h(v==='invalid'?'':v)}">${f.t==='date'?hij(v):''}${f.t==='nid'?'<small class="mut">السعودي يبدأ بـ 1، والمقيم برقم أكبر من 1</small>':''}`)}

const ACTIVE={n:'فعال',t:'sw'};
const subVal=(f,x)=>f.t==='sw'?(x?'مفتوح':'مقفول'):Array.isArray(x)?x.join('، ')||'—':R.isEmpty(x)?'—':x;
function subList(d){
 const s=S.sheet,l=R.subRows(s.v,d.key),ed=s.ed&&s.ed.key===d.key?s.ed:null;
 return `<h3>${d.title}</h3>${err(s.errs['sub:'+d.key])}${l.map((x,i)=>`<div class="card"><small>${d.fields.map(f=>`${f.n}: ${h(subVal(f,x[f.n]))}`).join(' · ')}${d.toggle&&!act(x)?' · غير فعال':''}</small>${s.del===d.key+i?delBtns('arowdelok',d.key+'|'+i):acts(btn('arowedit',d.key+'|'+i,'تعديل')+(d.toggle?btn('arowtog',d.key+'|'+i,act(x)?'إلغاء التفعيل':'تفعيل'):'')+(d.order&&i?btn('arowup',d.key+'|'+i,'▲'):'')+(d.order&&i<l.length-1?btn('arowdown',d.key+'|'+i,'▼'):'')+btn('arowdel',d.key+'|'+i,'حذف'))}</div>`).join('')}`
  +(ed?(d.toggle?[...d.fields,ACTIVE]:d.fields).map(f=>fieldHtml(f,ed.row[f.n],f.n,'s',{...s.v,...ed.row},ed.errs[f.n])).join('')+acts(btn('arowsave','',ed.i<0?'إضافة إلى القائمة':'تعديل','')+btn('arowcancel','','إلغاء')):acts(btn('arowadd',d.key,'إضافة')))}

function preview(text){const sample={'اسم_الطالب':'ياسين','اسم_ولي_الأمر':'أحمد','الصف':'الأول','التاريخ':'الخميس','المبلغ':'1500','المدة':'أسبوع'};return h(text).replace(/\{([^{}]+)\}/g,(m,k)=>sample[k]||m)}
const saveBtn=(a,t='حفظ')=>acts(btn(a,'',t,'')+`<button class="btn out" style="color:var(--p)" data-a="close">إلغاء</button>`);
function recordSheet(s){
 if(s.kind==='sub')return `<h3>${s.i<0?'إضافة':'تعديل'} مادة فرعية</h3>`+[...R.SCHEMA['2.1'].subs[0].fields,ACTIVE].map(f=>fieldHtml(f,s.v[f.n],f.n,'d',{...s.parent,...s.v},s.errs[f.n])).join('')+saveBtn('asubsave');
 if(s.kind==='move')return `<h3>نقل إلى فرع آخر</h3><p class="mut">${h(s.r[R.AR])}</p>`+[{n:'الفرع',t:'sel',req:1,src:'branch'},{n:'سبب الانتقال',t:'sel',req:1,src:'transfer'}].map(f=>fieldHtml(f,s.v[f.n],f.n,'d',{},s.errs[f.n])).join('')+saveBtn('amovesave');
 if(s.kind==='reject')return `<h3>رفض</h3><p class="mut">${h(s.r['نوع المحتوى'])}</p>`+fieldHtml({n:'سبب الرفض',t:'area',req:1},s.v['سبب الرفض'],'سبب الرفض','d',{},s.errs['سبب الرفض'])+saveBtn('arejectsave','رفض');
 if(s.kind==='copy'){const c={'الفرع':s.v['الفرع'],'الصف':s.v['الصف']};
  const sel=(n,l,k,first)=>`<label class="field"><span>${n}</span><select data-d="${n}">${first}${R.choices(DB,k,c).map(g=>`<option ${s.v[n]===g?'selected':''}>${h(g)}</option>`).join('')}</select></label>`;
  return `<h3>نسخ المعايير</h3>`+sel('الفرع','','branch',`<option value="">${R.PICK}</option>`)+sel('الصف','','grade',`<option value="">${R.PICK}</option>`)+sel('المادة الفرعية','','subsubject','<option value="">نفس المواد</option>')+saveBtn('acopysave')}
 if(s.kind==='view')return `<h3>مقارنة القيم</h3><p class="mut">${s.r['التكويد']} · ${h(s.r['السجل'])} · ${s.r['العملية']}</p>`+['القيمة قبل','القيمة بعد'].map(k=>`<div class="card"><b>${k}</b>${(s.r[k]||'—').split('، ').map(x=>`<small>${h(x)}</small>`).join('')}</div>`).join('')+`<p class="mut">${s.r['المستخدم']} · ${s.r.at}</p>${hij(s.r.at)}`;
 const sid=s.sid,C=R.SCHEMA[sid],v=s.v,e=s.errs;
 const locked=sid==='1.5'&&!!(s.r&&s.r['السنة مقفولة']);
 const field=f=>{if(f.when&&v[f.when[0]]!==f.when[1])return '';const x=fieldHtml(f,v[f.n],f.n,'d',v,e[f.n]);return sid==='1.5'&&s.r&&s.r._marks&&['نظام ترقيم الشعب'].includes(f.n)?`<fieldset disabled style="border:0;padding:0;margin:0;min-width:0">${x}</fieldset>`:x};
 const active=fieldHtml(ACTIVE,v['فعال']!==false,'فعال','d',v);
 let body;
 if(sid==='1.5'){const n=+v['عدد الفصول']||0;
  body=C.fields.filter(f=>!C.options.includes(f.n)).map(field).join('')+(n?'':'<p class="mut">اختر «عدد الفصول» أولًا</p>')
   +Array.from({length:n},(_,i)=>{const t=(v.terms||[])[i]||{};return `<h3>الفصل ${R.ORD[i]}</h3>`+C.termFields.map(f=>fieldHtml(f,f.t==='days'?R.days(t):t[f.n],f.n+'#'+i,'t',v,e[f.n+'#'+i])).join('')}).join('')
   +'<h3>خيارات التفعيل</h3>'+C.fields.filter(f=>C.options.includes(f.n)).map(field).join('')+active}
 else if(C.tabs){const kids=sid==='3.10'?v['الأبناء']||[]:[],names=[...C.tabs.map(t=>t[0]),...kids.map(k=>k.split(' ')[0])];
  body=`<div class="chips">${names.map((t,i)=>`<button data-a="atab" data-v="${i}" aria-pressed="${s.tab===i}">${t}</button>`).join('')}</div>`;
  if(s.tab<C.tabs.length)body+=C.tabs[s.tab][1].map(n=>field(C.fields.find(f=>f.n===n))).join('')+(s.tab===0?active:'');
  else{const kid=R.rowsOf(DB,'3.9').find(x=>x[R.AR]===kids[s.tab-C.tabs.length]);if(kid)body+=`<div class="card">${[R.AR,'الجنسية','النوع','الصف','الشعبة','حالة الطالب'].map(c=>`<div class="kv"><span>${c}</span><b>${h(R.text(DB,'3.9',kid,c))}</b></div>`).join('')}</div>`}}
 else body=C.fields.map(field).join('')+(sid==='4.11'?`<div class="chips">${R.VARS.map(x=>`<button data-a="avar" data-v="${x}">${x.replace(/_/g,' ')}</button>`).join('')}</div><div class="bubble" id="preview">${preview(v['نص الرسالة'])}</div>`:'')+active;
 const head=sid==='2.3'?`<p class="mut">المادة الفرعية: ${h(v['المادة الفرعية']||'—')}</p>`:`<p class="mut">${DB.names[sid]}</p>`;
 return `<h3>${s.r?'تعديل سجل':'إضافة سجل'}</h3>${head}${locked?'<p class="chip pending">السنة الدراسية مقفولة، ولا يمكن تعديلها</p>':''}<fieldset ${locked?'disabled':''} style="border:0;padding:0;margin:0;min-width:0">${body}${(C.subs||[]).map(subList).join('')}</fieldset>`+(locked?'':saveBtn('asave'));
}
const formSheet=()=>'';

const redraw=()=>{const y=$('.sheet')?.scrollTop||0;render();const n=$('.sheet');if(n){n.style.animation=$('.scrim').style.animation='none';n.scrollTop=y}};
const openSheet=o=>{S.sheet={t:'rec',errs:{},tab:0,ed:null,del:null,...o}};
const openRec=r=>openSheet({sid:S.scr,r,v:R.draft(DB,S.scr,r,cur().fv)});
const done=m=>{close();render();win(m,DB.names[S.scr]||'');return false};
const bad=errors=>{S.sheet.errs=errors;toast(Object.values(errors)[0])};
const subMain=()=>byId('2.1',S.main);
const store=(m,next,msg)=>{R.storeSubs(DB,'2.1',m,next);toast(msg)};
const openSub=i=>{const m=subMain();openSheet({kind:'sub',i,parent:m,v:i<0?R.subBlank(DB,'2.1','الفرعية',m):{...R.subRows(m,'الفرعية')[i]}})};
const at=v=>{const [key,i]=v.split('|');return{key,i:+i,d:R.SCHEMA[S.sheet.sid].subs.find(x=>x.key===key)}};
const reorder=(v,step)=>{const {key,i}=at(v),l=[...R.subRows(S.sheet.v,key)];[l[i],l[i+step]]=[l[i+step],l[i]];S.sheet.v={...S.sheet.v,subs:{...S.sheet.v.subs,[key]:l}}};

Object.assign(ACT,{
 skip:()=>{if(S.phase!=='splash')return false;S.phase='intro'},next:()=>{if(S.slide<SLIDES.length-1)S.slide++;else ACT.guest()},
 guest:()=>{S.phase='app';S.role='guest';S.tab='home';close()},signin:()=>{S.role=null;S.phase='login'},logout:()=>{ACT.guest();S.scr=S.grp=S.main=null},
 login:()=>{const u=$('#f-user').value.trim().toLowerCase();if($('#f-pass').value!=='Justclick84_'||!(u==='admin'||ROLES[u])){toast('اسم المستخدم أو كلمة المرور غير صحيحة');return false}if(u!=='admin'){sessionStorage.setItem('hz_portal_user',u);location.replace('portal/index.html');return false}S.phase='app';S.role=u;S.tab='home';S.view='a';S.week=1;S.scr=S.grp=S.main=null;S.q=''},
 tab:v=>{S.tab=v;S.view='a';S.week=1;S.scr=S.grp=S.main=null;S.q=''},
 stage:v=>{S.stage=+v},cat:v=>{S.cat=v},grp:v=>{S.grp=v},open:v=>{S.lkp=v==='3.11';S.scr=S.lkp?R.LOOKUPS[0]:v;S.q='';S.main=null;S.f=null},
 back:()=>{if(S.scr&&S.main!==null)S.main=null;else if(S.scr)S.scr=null;else S.grp=null;S.q='';if(!S.scr)S.f=null},
 photo:(v,b)=>{S.sheet={t:'photo',p:v,n:b.dataset.t}},
 send:()=>{const f=$('#apply');if(!f.reportValidity())return false;f.reset();toast('اكتمل الطلب. هذه نسخة تجريبية فلم يُرسل.');return false},
 add:()=>{if(S.scr==='2.1'&&S.main!==null)return openSub(-1);openRec(null);if(S.scr==='2.5'&&S.main!==null)S.sheet.v['الموظف']=S.main},
 arec:v=>openRec(byId(S.scr,v)),
 atog:v=>{toast(R.toggle(DB,S.scr,byId(S.scr,v)))},
 adel:v=>{cur().del=+v},adelno:()=>{cur().del=null;if(S.sheet)S.sheet.del=null},
 adelok:v=>{const x=R.remove(DB,S.scr,byId(S.scr,v));cur().del=null;toast(x.msg)},
 astate:v=>{cur().state=v;cur().page=1},apage:v=>{cur().page=+v},
 aprint:()=>{cur().print=true;render();window.print();cur().print=false},
 asave:()=>{const s=S.sheet,e=R.validate(DB,s.sid,s.v,s.r);if(Object.keys(e).length){const C=R.SCHEMA[s.sid];if(C.tabs){const i=C.tabs.findIndex(t=>t[1].includes(Object.keys(e)[0]));if(i>=0)s.tab=i}return bad(e)}return done(R.save(DB,s.sid,s.v,s.r))},
 atab:v=>{S.sheet.tab=+v},
 avar:v=>{S.sheet.v['نص الرسالة']=(S.sheet.v['نص الرسالة']||'')+' {'+v+'}'},
 arowadd:v=>{S.sheet.ed={key:v,i:-1,row:R.subBlank(DB,S.sheet.sid,v,S.sheet.v),errs:{}}},
 arowedit:v=>{const {key,i}=at(v);S.sheet.ed={key,i,row:{...R.subRows(S.sheet.v,key)[i]},errs:{}}},
 arowcancel:()=>{S.sheet.ed=null},
 arowsave:()=>{const s=S.sheet,d=s.ed,e=R.subErrors(DB,s.sid,d.key,d.row,s.v,d.i,s.r);if(Object.keys(e).length){d.errs=e;toast(Object.values(e)[0]);return}s.v=R.putSub(s.v,d.key,d.row,d.i);s.errs['sub:'+d.key]='';s.ed=null},
 arowtog:v=>{const {key,i}=at(v),r=R.subRows(S.sheet.v,key)[i];S.sheet.v=R.putSub(S.sheet.v,key,{...r,'فعال':!act(r)},i)},
 arowup:v=>reorder(v,-1),arowdown:v=>reorder(v,1),
 arowdel:v=>{const {key,i}=at(v);S.sheet.del=key+i},
 arowdelok:v=>{const {key,i}=at(v),s=S.sheet,m=R.subBlocked(DB,s.sid,key,s.v,R.subRows(s.v,key)[i]);s.del=null;if(m){toast(m);return}s.v=R.dropSub(s.v,key,i);s.ed=null},
 asubs:v=>{S.main=v},
 asubedit:v=>openSub(+v),
 asubsave:()=>{const s=S.sheet,m=subMain(),e=R.subErrors(DB,'2.1','الفرعية',s.v,m,s.i,m);if(Object.keys(e).length)return bad(e);const msg=s.i<0?'تم الحفظ بنجاح':'تم التعديل بنجاح';R.storeSubs(DB,'2.1',m,R.putSub(m,'الفرعية',s.v,s.i));return done(msg)},
 asubtog:v=>{const m=subMain(),r=R.subRows(m,'الفرعية')[+v],on=!act(r);store(m,R.putSub(m,'الفرعية',{...r,'فعال':on},+v),on?'تم التفعيل':'تم إلغاء التفعيل')},
 asubdel:v=>{cur().del='s'+v},
 asubdelok:v=>{const m=subMain(),x=R.subBlocked(DB,'2.1','الفرعية',m,R.subRows(m,'الفرعية')[+v]);cur().del=null;if(x){toast(x);return}store(m,R.dropSub(m,'الفرعية',+v),'تم الحذف بنجاح')},
 ateacher:v=>{S.main=v;cur().to=''},
 adist:()=>{const f=cur(),x=R.redistribute(DB,S.main,f.to);toast(x.msg);if(!x.warn){S.main=f.to;f.to=''}},
 amove:v=>openSheet({kind:'move',r:byId('3.9',v),v:{}}),
 amovesave:()=>{const s=S.sheet,x=R.transfer(DB,s.r,s.v['الفرع'],s.v['سبب الانتقال']);if(x.errors)return bad(x.errors);return done(x.msg)},
 areject:v=>openSheet({kind:'reject',r:byId('4.2',v),v:{}}),
 arejectsave:()=>{const s=S.sheet,x=R.reject(DB,s.r,s.v['سبب الرفض']);if(x.errors)return bad(x.errors);return done(x.msg)},
 aview:v=>openSheet({kind:'view',r:byId('6.2',v),v:{}}),
 acopy:()=>openSheet({kind:'copy',v:{'الفرع':cur().fv['الفرع']===R.ALL?'':cur().fv['الفرع']}}),
 acopysave:()=>{const x=R.copyCriteriaTo(DB,cur().fv,S.sheet.v);if(x.warn){toast(x.msg);return}return done(x.msg)},
 acopyrec:v=>openSheet({sid:S.scr,r:null,v:R.copyDraft(DB,S.scr,byId(S.scr,v))}),
 acountry:v=>{cur().del='c'+v},
 acountryok:v=>{const x=R.removeCountry(DB,v);cur().del=null;toast(x.msg)},
 aanalyze:async()=>{const m=cur().imp;m.items=null;m.bad=m.done='';m.err={};if(!m.sid)m.err.sid='يجب اختيار «التكويد»';if(!m.file)m.err.file='يجب إدخال «ملف القوائم»';
  if(m.err.sid||m.err.file){toast(m.err.sid||m.err.file);render();return}
  try{const t=await R.parseTable(await m.file.arrayBuffer(),m.file.name),l=R.analyze(DB,m.sid,t);if(!l.length)throw new Error('empty');m.items=l}catch{m.bad=R.BADFILE;toast(R.BADFILE)}render()},
 aimport:()=>{const m=cur().imp,x=R.importRows(DB,m.sid,m.items);toast(x.msg);if(x.errors)return;m.done=x.msg;m.items=null;m.file=null}
});
document.addEventListener('input',e=>{const t=e.target,d=t.dataset,live=d.live;
 if(live==='found'){S.q=t.value;$('#found').innerHTML=found();return}
 if(live==='q'){cur().q=t.value;cur().page=1;$('#list').innerHTML=listHtml();return}
 if(live==='teach'){cur().tq=t.value;$('#teach').innerHTML=teacherRows();return}
 if(d.lk!==undefined){S.scr=t.value;S.f=null;render();return}
 if(d.fm!==undefined){const a=[].concat(cur().fv[d.fm]||[]);cur().fv[d.fm]=t.checked?[...a,t.value]:a.filter(x=>x!==t.value);cur().page=1;render();return}
 if(d.fall!==undefined){const x=sch().filters.find(y=>y.n===d.fall);cur().fv[d.fall]=t.checked?R.filterChoices(DB,S.scr,x,cur().fv):[];cur().page=1;render();return}
 if(d.f!==undefined){cur().fv[d.f]=t.type==='checkbox'?t.checked:t.value;cur().page=1;if(t.tagName==='INPUT'&&t.type==='text')$('#list').innerHTML=listHtml();else if(t.type!=='date')render();return}
 if(d.imp!==undefined){const m=cur().imp;m.sid=t.value;m.items=null;m.bad=m.done='';m.err={};render();return}
 if(d.act!==undefined){cur().imp.items[+d.act].action=t.value;return}
 if(d.to!==undefined){cur().to=t.value;return}
 const s=S.sheet;if(!s||!s.v)return;
 const val=t.type==='checkbox'?t.checked:t.value;
 const many=(o,k)=>{o[k]=t.checked?[...(o[k]||[]),t.value]:(o[k]||[]).filter(x=>x!==t.value)};
 const set=(k,x)=>{if(s.kind)s.v={...s.v,[k]:x};else s.v=R.change(DB,s.sid,s.v,k,x);s.errs[k]=''};
 if(d.d!==undefined){set(d.d,val);if(t.tagName==='SELECT'||t.type==='radio')redraw();else if($('#preview')&&d.d==='نص الرسالة')$('#preview').innerHTML=preview(val)}
 if(d.dm!==undefined){many(s.v,d.dm);s.errs[d.dm]=''}
 if(d.dall!==undefined){const f=R.SCHEMA[s.sid].fields.find(x=>x.n===d.dall);s.v[d.dall]=t.checked?R.choices(DB,f.src,s.v):[];s.errs[d.dall]='';redraw()}
 if(d.opt!==undefined){set(d.opt,t.checked?R.choices(DB,'transportCenter')[0]:'');redraw()}
 if(d.p!==undefined)s.v['الصلاحيات']={...s.v['الصلاحيات'],[d.p]:t.checked};
 if(d.t!==undefined){const [n,i]=d.t.split('#');s.v.terms[+i]={...s.v.terms[+i],[n]:t.value};s.errs[d.t]='';const o=$(`[data-t="عدد أيام الفصل#${i}"]`);if(o)o.value=R.days(s.v.terms[+i])}
 if(d.s!==undefined&&s.ed){s.ed.row[d.s]=val;s.ed.errs[d.s]=''}
 if(d.sm!==undefined&&s.ed)many(s.ed.row,d.sm);
});
document.addEventListener('change',async e=>{const t=e.target,d=t.dataset;
 if(d.f!==undefined&&t.type==='date'){render();return}
 if(d.file==='imp'){const m=cur().imp;m.file=t.files[0]||null;m.items=null;m.bad=m.done='';m.err={};render();return}
 if(d.file==='exam'&&t.files[0]){const f=cur();try{const x=R.importExams(DB,await R.parseTable(await t.files[0].arrayBuffer(),t.files[0].name),f.fv);f.errors=x.errors;render();toast(x.msg)}catch{f.errors=[R.BADFILE];render();toast(R.BADFILE)}}
});
