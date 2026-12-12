import sys,re
src=open(sys.argv[1],encoding='utf-8').read()
def rep(a,b,cnt=1):
    global src
    n=src.count(a)
    assert n==cnt,(n,a[:80])
    src=src.replace(a,b)

rep("const VER = '2.4.0';","const VER = '2.5.0';")

# ---------- CSS ----------
CSS = r'''
/* 2.5 */
.rag{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}
.rag .rc{display:flex;align-items:center;gap:8px;background:var(--card);border:1px solid var(--line);box-shadow:var(--shadow);border-radius:12px;padding:8px 12px;color:inherit;font-size:14px;line-height:1.3;min-width:0;flex:1 1 170px}
.rag .rc b{display:block;font-size:14px}.rag .rc small{display:block;color:var(--sub);font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rag .rc span:last-child{min-width:0}
.rag .all{flex:0 1 auto;font-weight:600}
.dot{flex:none;width:12px;height:12px;border-radius:50%;background:#c7c7cc;display:inline-block}
.dot.g{background:var(--greenb)}.dot.a{background:var(--orangeb,#ff9500)}.dot.r{background:var(--redb)}
.dots{display:flex;gap:5px;align-items:center}
.rtab{width:100%;border-collapse:separate;border-spacing:0;background:var(--card);border:1px solid var(--line);border-radius:var(--r);box-shadow:var(--shadow);overflow:hidden;font-size:15px}
.rtab th{text-align:left;font-size:12.5px;font-weight:600;color:var(--sub);padding:10px 12px;border-bottom:1px solid var(--line);background:var(--fill2);white-space:nowrap}
.rtab td{padding:10px 12px;border-bottom:1px solid var(--line);vertical-align:middle;text-align:left}
.rtab td:not(.tt){white-space:nowrap;max-width:220px;overflow:hidden;text-overflow:ellipsis}
.rtab td.tt b{display:block}
.rtab tr:last-child td{border-bottom:0}
.rtw{overflow-x:auto;border-radius:var(--r)}
@media (max-width:1279px){.rtab .dt{display:none}.rtab td:not(.tt){max-width:150px}.rtab td,.rtab th{padding:9px 8px}}
.rtab tbody tr{cursor:pointer}.rtab tbody tr:hover{background:var(--fill2)}
.rtab td.no{white-space:nowrap;font-weight:600;color:var(--sub)}
.rtab td.tt{width:46%}.rtab td.tt small{display:block;color:var(--sub);font-size:13px;margin-top:2px}
.rtab td.nw{white-space:nowrap}
.rtab .qk{padding-right:0;justify-content:flex-end}
@media (min-width:1000px){.mobonly{display:none!important}}
@media (max-width:999px){.dsk{display:none!important}}
@media (min-width:1000px){.wrap.wide .group.rgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));background:none;box-shadow:none;border:0;gap:10px;overflow:visible}.wrap.wide .group.rgrid>.row{background:var(--card);border:1px solid var(--line);border-radius:12px;box-shadow:var(--shadow)}.wrap.wide .group.rgrid>.row:after{display:none}}
.home2{display:grid;grid-template-columns:minmax(0,1fr);gap:14px;margin-top:14px;align-items:start}
@media (min-width:1000px){.home2{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}}
.home2>.card{margin:0}
details.set{margin-top:26px}
details.set>summary{cursor:pointer;font-size:20px;font-weight:700;list-style:none;display:flex;align-items:center;gap:8px;min-height:44px}
details.set>summary::-webkit-details-marker{display:none}
details.set>summary:after{content:'›';color:var(--ter);font-size:24px;transition:transform .2s}
details.set[open]>summary:after{transform:rotate(90deg)}
.hist{margin-top:8px}
.hist details{border-bottom:1px solid var(--line)}.hist details:last-child{border-bottom:0}
.hist summary{display:flex;align-items:center;gap:10px;padding:12px 16px;cursor:pointer;list-style:none;min-height:48px}
.hist summary::-webkit-details-marker{display:none}
.hist summary .tx{flex:1;min-width:0}.hist .tx b,.hist .tx small{display:block}.hist .tx small{color:var(--sub);font-size:13px}
.hist pre{white-space:pre-wrap;font:inherit;font-size:14.5px;margin:0;padding:4px 16px 14px;color:var(--sub)}
.cmp{margin-bottom:14px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:10px}
.cmp .tile span.up{color:var(--red)}.cmp .tile span.dn{color:var(--green)}
.qchips{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 0}
.qchips .btn{flex:1 1 120px;min-height:42px;font-size:15px}
'''
rep("</style>",CSS+"</style>",1) if src.count("</style>")==1 else None
assert '/* 2.5 */' in src

# ---------- wide layout ----------
rep("$('#app').classList.toggle('wide',!!p && !R.sec);",
    "$('#app').classList.toggle('wide',(!p && R.sec!=='about') || (!!p && (!R.sec || ['plan','reg','cost','rep'].includes(R.sec))));")

# ---------- Diary register ----------
rep(" {k:'lessons',t:['Уроки','Lessons learned']",
 """ {k:'diary',t:['Журнал объекта','Site diary'],one:['Запись','Entry'],c:'ЖО',ce:'DAY',what:['Обход объекта: погода, люди на площадке, что сделано, кто был, замечания по безопасности, фото','Site walk: weather, people on site, work done, visitors, safety notes, photos'],lead:'super',look:'day',due:0,col:'#a2845e',
  f:[['text',['Что сделано за день','Work done today'],'ta'],['weather',['Погода','Weather'],'text'],['crew',['Людей на площадке','People on site'],'num'],['visit',['Кто был на объекте','Visitors'],'text'],['safety',['Безопасность','Safety'],'ta'],['photo',['Фото (где лежат)','Photos (where stored)'],'text']]},
 {k:'lessons',t:['Уроки','Lessons learned']""")
rep("const noDue = k => ['stake','comms','lessons','decisions'].includes(k);",
    "const noDue = k => ['stake','comms','lessons','decisions','diary'].includes(k);")
rep("const REGIC = {decisions:'check',","const REGIC = {diary:'cal',decisions:'check',")


# ---------- Registers hub ----------
rep("""Records are closed, never deleted.')+'</p><div class="group">';""","""Records are closed, never deleted.')+'</p><div class="group rgrid">';""")
rep("""h += row('#p-'+p.id+'-reg-'+r.k, r.col||'#8e8e93', 'i:'+REGIC[r.k], esc(tx(r.t)), L('Открыто ','Open ')+op.length+L(' из ',' of ')+p.reg[r.k].length, over?""",
    """const lastD = r.k==='diary' && p.reg.diary.length ? p.reg.diary.reduce((a,x)=>x.date>a?x.date:a,'') : '';
  h += row('#p-'+p.id+'-reg-'+r.k, r.col||'#8e8e93', 'i:'+REGIC[r.k], esc(tx(r.t)), r.k==='diary' ? (p.reg.diary.length ? L('Записей ','Entries ')+p.reg.diary.length+L(', последняя ',', last on ')+fd(lastD) : L('Записей пока нет','No entries yet')) : L('Открыто ','Open ')+op.length+L(' из ',' of ')+p.reg[r.k].length, over?""")

# ---------- Register table on desktop ----------
rep("""  return '<div class="row qrow"><button class="qmain" data-a="editRec" data-k="'+k+'" data-id="'+r.id+'"><span class="tx"><b>'+esc(r.no)+'. '+esc(recTitle(r))+'</b><small>'+sub+(dlc['r:'+k+':'+r.id]?' · '+ic('clip')+dlc['r:'+k+':'+r.id]:'')+'</small></span>'+extra+(di.t?'<span class="pill '+di.c+'">'+esc(di.t)+'</span>':'')+'</button>'+(closed||['risks','stake','comms','claims'].includes(k)?'':qaBtns('r:'+k+':'+r.id,p.id))+'</div>';
 }).join('')+'</div>';""",
"""  rowsT.push({r,k,closed,di,extra,qa:(closed||['risks','stake','comms','claims','diary'].includes(k)?'':qaBtns('r:'+k+':'+r.id,p.id)),clip:dlc['r:'+k+':'+r.id]||0});
  return '<div class="row qrow"><button class="qmain" data-a="editRec" data-k="'+k+'" data-id="'+r.id+'"><span class="tx"><b>'+esc(r.no)+'. '+esc(recTitle(r))+'</b><small>'+sub+(dlc['r:'+k+':'+r.id]?' · '+ic('clip')+dlc['r:'+k+':'+r.id]:'')+'</small></span>'+extra+(di.t?'<span class="pill '+di.c+'">'+esc(di.t)+'</span>':'')+'</button>'+(closed||['risks','stake','comms','claims','diary'].includes(k)?'':qaBtns('r:'+k+':'+r.id,p.id))+'</div>';
 }).join('')+'</div>'+regTable(p,def,rowsT);""")
rep("""if(list.length) h += '<div class="group">'+list.map(r=>{
  const closed = r.status===CLOSED, d = recDue(p,def,r);""","""const rowsT = [];
 if(list.length) h += '<div class="group mobonly">'+list.map(r=>{
  const closed = r.status===CLOSED, d = recDue(p,def,r);""")

REGTAB = r"""
/* ---------- 2.5: реестр таблицей на компьютере ---------- */
function regTable(p,def,rows){
 if(!rows.length) return '';
 const k = def.k;
 const cols = {
  risks:[[L('Вид','Type'),r=>esc(el('rkind',r.kind))],[L('Ответ','Response'),r=>esc(el('resp',r.resp))],[L('Владелец','Owner'),r=>esc(r.owner||'')]],
  changes:[[L('Стоимость','Cost'),r=>money(r.cost,p)],[L('Дней','Days'),r=>num(r.days)?String(num(r.days)):''],[L('Владелец','Owner'),r=>esc(r.owner||'')]],
  invoices:[[L('Сумма','Amount'),r=>money(r.amount,p)],[L('Статус','Status'),r=>esc(el('inv',r.inv))],[L('Владелец','Owner'),r=>esc(r.owner||'')]],
  rfi:[[L('Кому','To'),r=>esc(r.to||'')],[L('Чертёж','Drawing'),r=>esc(r.dwg||'')],[L('Владелец','Owner'),r=>esc(r.owner||'')]],
  approvals:[[L('Вид','Type'),r=>esc(el('apkind',r.kind))],[L('Версия','Revision'),r=>esc(r.ver||'')],[L('Решение','Decision'),r=>esc(el('apdec',r.dec))]],
  letters:[[L('От кого','From'),r=>esc(r.from||'')],[L('Ответ','Reply'),r=>esc(el('yesno',r.reply))],[L('Владелец','Owner'),r=>esc(r.owner||'')]],
  claims:[[L('Пункт','Clause'),r=>esc(r.clause||'')],[L('Сумма','Amount'),r=>num(r.sum)?money(r.sum,p):''],[L('Дней','Days'),r=>num(r.days)?String(num(r.days)):'']],
  defects:[[L('Место','Location'),r=>esc(r.place||'')],[L('Ответственный','Responsible'),r=>esc(r.resp||'')]],
  permits:[[L('Орган','Authority'),r=>esc(r.org||'')],[L('Статус','Status'),r=>esc(el('pstate',r.state))],[L('Действует до','Valid until'),r=>r.valid?fd(r.valid):'']],
  longlead:[[L('Поставщик','Supplier'),r=>esc(r.sup||'')],[L('По графику','Planned'),r=>r.plan?fd(r.plan):''],[L('По факту','Actual'),r=>r.fact?fd(r.fact):'']],
  stake:[[L('Влияние','Power'),r=>String(num(r.pw))],[L('Интерес','Interest'),r=>String(num(r.in))],[L('Сейчас → нужно','Now → wanted'),r=>esc(el('eng',r.cur))+' → '+esc(el('eng',r.want))]],
  comms:[[L('Для кого','Audience'),r=>esc(r.aud||'')],[L('Способ','Channel'),r=>esc(r.chan||'')],[L('Кто готовит','Prepared by'),r=>esc(r.owner||'')]],
  diary:[[L('Погода','Weather'),r=>esc(r.weather||'')],[L('Людей','People'),r=>num(r.crew)?String(num(r.crew)):''],[L('Кто был','Visitors'),r=>esc(r.visit||'')]],
  decisions:[[L('Кто решил','Decided by'),r=>esc(r.by||'')],[L('Владелец','Owner'),r=>esc(r.owner||'')]],
  issues:[[L('Владелец','Owner'),r=>esc(r.owner||'')]],
  lessons:[[L('Этап','Stage'),r=>esc(el('where',r.where))],[L('Владелец','Owner'),r=>esc(r.owner||'')]]
 }[k] || [[L('Владелец','Owner'),r=>esc(r.owner||'')]];
 const sub2 = r => { if(k==='claims'){ const n = nextStep(p,r); return n?L('далее: ','next: ')+esc(tx(n.t).toLowerCase()):''; } if(k==='risks') return esc(cut(r.measure||'',90)); if(k==='issues') return esc(cut(r.action||'',90)); if(k==='rfi') return esc(cut(r.answer||'',90)); if(k==='diary') return esc(cut(r.safety||'',90)); return ''; };
 let h = '<div class="rtw dsk"><table class="rtab"><thead><tr><th>'+L('Номер','No.')+'</th><th>'+(k==='diary'?L('Что сделано','Work done'):L('Запись','Record'))+'</th><th class="dt">'+L('Дата','Date')+'</th>'+cols.map(c=>'<th>'+c[0]+'</th>').join('')+'<th></th><th>'+(noDue(k)?'':L('Срок','Due'))+'</th><th></th></tr></thead><tbody>';
 h += rows.map(x=>{ const r = x.r, s2 = sub2(r);
  return '<tr data-a="editRec" data-k="'+k+'" data-id="'+r.id+'"><td class="no">'+esc(r.no)+'</td><td class="tt"><b style="font-weight:500">'+esc(recTitle(r))+'</b>'+(s2||x.clip?'<small>'+s2+(x.clip?(s2?' · ':'')+ic('clip')+x.clip:'')+'</small>':'')+'</td><td class="nw dt">'+fd(r.date)+'</td>'+cols.map(c=>'<td>'+c[1](r)+'</td>').join('')+'<td class="nw">'+x.extra+'</td><td class="nw">'+(x.di.t?'<span class="pill '+x.di.c+'">'+esc(x.di.t)+'</span>':'')+'</td><td class="nw">'+x.qa+'</td></tr>';
 }).join('');
 return h+'</tbody></table></div>';
}
document.addEventListener('click',e=>{
 const tr = e.target.closest('.rtab tbody tr'); if(!tr || e.target.closest('button,a,input')) return;
 const b = document.createElement('button'); b.dataset.a = 'editRec'; b.dataset.k = tr.dataset.k; b.dataset.id = tr.dataset.id; b.style.display='none'; tr.appendChild(b); b.click(); b.remove();
});

/* ---------- 2.5: светофор статуса ---------- */
function rag(p){
 const now = today(), m = moneyCalc(p), sc = p.tasks.length ? sched(p) : null, dl = deadlines(p);
 const out = [];
 // сроки
 let sl = sc && sc.bend ? sc.slip : null, sv, st;
 if(sl==null){ if(p.pass.end){ sv = 'g'; st = L('до сдачи ','handover in ')+days(Math.max(0,diff(now,p.pass.end))); if(diff(now,p.pass.end)<0 && curStage(p)<6){ sv='r'; st=L('срок сдачи прошёл','handover date passed'); } } else { sv = ''; st = L('нет плана','no plan'); } }
 else { sv = sl<=0?'g':sl<=7?'a':'r'; st = sl<=0?L('в графике','on schedule'):L('отставание ','behind ')+days(sl); }
 out.push({k:'sched',t:L('Сроки','Schedule'),v:sv,s:st,h:'#p-'+p.id+'-plan'});
 // деньги
 let cv = '', cs2 = L('нет бюджета','no budget');
 if(m.budget){ const pct = Math.round(m.forecast/m.budget*100); cv = m.over?'r':(m.reserve>0 && m.resLeft<m.reserve*0.25)?'a':'g'; cs2 = m.over?L('прогноз выше бюджета на ','forecast over budget by ')+short(m.forecast-m.budget,p):L('прогноз ','forecast ')+pct+L('% бюджета','% of budget'); if(cv==='a') cs2 = L('резерв почти израсходован','contingency almost used'); }
 out.push({k:'cost',t:L('Деньги','Cost'),v:cv,s:cs2,h:'#p-'+p.id+'-cost'});
 // риски и проблемы
 const rk = p.reg.risks.filter(r=>r.status!==CLOSED && r.kind!=='opp'), is = p.reg.issues.filter(r=>r.status!==CLOSED);
 const hiR = rk.filter(r=>riskScore(r)>=15).length, hiI = is.filter(r=>r.impact==='high').length, mid = rk.filter(r=>riskScore(r)>=8).length;
 const rv = hiR||hiI ? 'r' : (mid||is.length) ? 'a' : 'g';
 out.push({k:'risk',t:L('Риски','Risks'),v:rv,s:hiR||hiI ? L('высоких ','high ')+(hiR+hiI) : rk.length+is.length ? L('открыто ','open ')+(rk.length+is.length)+L(', высоких нет',', none high') : L('открытых нет','none open'),h:'#p-'+p.id+'-reg-risks'});
 // сроки по реестрам и договору
 const od = dl.filter(x=>x.d<now), odf = od.filter(x=>x.f);
 out.push({k:'dl',t:L('Сроки ответов','Due dates'),v:odf.length?'r':od.length?'a':'g',s:od.length?L('просрочено ','overdue ')+od.length+(odf.length?L(', по договору ',', contract ')+odf.length:''):L('всё в срок','all on time'),h:'#p-'+p.id});
 // решения владельца
 const asks = ownerAsks(p).length;
 out.push({k:'own',t:L('Решения','Decisions'),v:asks>2?'r':asks?'a':'g',s:asks?L('ждут владельца: ','waiting for owner: ')+asks:L('ничего не ждёт','nothing waiting'),h:'#p-'+p.id+'-rep'});
 const w = out.some(x=>x.v==='r')?'r':out.some(x=>x.v==='a')?'a':'g';
 return {items:out,all:w,txt:{g:L('В норме','On track'),a:L('Есть риски','At risk'),r:L('Нужны меры','Needs action')}[w]};
}
function ragStrip(p){
 const R2 = rag(p);
 return '<div class="rag"><div class="rc all"><span class="dot '+R2.all+'"></span><span><b>'+R2.txt+'</b><small>'+L('статус проекта','project status')+'</small></span></div>'+R2.items.map(x=>'<a class="rc" href="'+x.h+'" title="'+esc(x.t+': '+x.s)+'"><span class="dot '+x.v+'"></span><span><b>'+x.t+'</b><small>'+esc(x.s)+'</small></span></a>').join('')+'</div>';
}
const ragDots = p => { const R2 = rag(p); return '<span class="dots" title="'+esc(R2.txt+'. '+R2.items.map(x=>x.t+': '+x.s).join(', '))+'">'+R2.items.map(x=>'<span class="dot '+x.v+'"></span>').join('')+'</span>'; };

/* ---------- 2.5: история отчётов ---------- */
function repSnap(p){
 const R2 = rag(p), m = moneyCalc(p), sc = p.tasks.length ? sched(p) : null, t = today(), wk = t.slice(0,4)+'-'+week(t);
 const s = {id:uid(),d:t,wk,all:R2.all,rag:R2.items.map(x=>x.v),fc:m.forecast,bud:m.budget,fin:sc?sc.end:(p.pass.end||''),risks:p.reg.risks.filter(r=>r.status!==CLOSED&&r.kind!=='opp').length,od:deadlines(p).filter(x=>x.d<t).length,asks:ownerAsks(p).length,text:($('#out')&&$('#out').value)||reportText(p)};
 p.reps = (p.reps||[]).filter(x=>x.wk!==wk); p.reps.unshift(s); p.reps = p.reps.slice(0,60);
 p.upd = Date.now(); save();
 return s;
}
function repCompare(p){
 const last = (p.reps||[]).find(x=>x.d<today()) || null; if(!last) return '';
 const m = moneyCalc(p), sc = p.tasks.length ? sched(p) : null, fin = sc?sc.end:(p.pass.end||''), now = today();
 const risks = p.reg.risks.filter(r=>r.status!==CLOSED&&r.kind!=='opp').length, od = deadlines(p).filter(x=>x.d<now).length, asks = ownerAsks(p).length;
 const ch = (a,b,f,goodDown) => { if(a===b) return '<span>'+L('без изменений','no change')+'</span>'; const up = b>a; return '<span class="'+((up===goodDown)?'up':'dn')+'">'+(up?'+':'')+f(b,a)+'</span>'; };
 const t = (lab,val,sub) => '<div class="tile"><small>'+lab+'</small><b style="font-size:20px">'+val+'</b>'+sub+'</div>';
 let h = '<h2>'+L('С прошлого отчёта, ','Since the last report, ')+fd(last.d)+'</h2><div class="cmp">';
 h += t(L('Прогноз стоимости','Cost forecast'),short(m.forecast,p),ch(last.fc,m.forecast,(b,a)=>(b<a?'-':'')+short(Math.abs(b-a),p),true));
 if(fin && last.fin) h += t(L('Окончание','Finish'),fdn(fin),ch(last.fin,fin,(b,a)=>days(diff(a,b)),true));
 h += t(L('Открытые риски','Open risks'),risks,ch(last.risks,risks,(b,a)=>String(b-a),true));
 h += t(L('Просрочено','Overdue'),od,ch(last.od,od,(b,a)=>String(b-a),true));
 h += t(L('Ждёт владельца','Waiting for owner'),asks,ch(last.asks,asks,(b,a)=>String(b-a),true));
 return h+'</div>';
}
function repHist(p){
 const list = p.reps||[]; if(!list.length) return '<h2>'+L('История отчётов','Report history')+'</h2><div class="group"><div class="empty">'+L('Отчёт попадает в историю, когда вы его копируете или сохраняете. Так видно, как менялся проект от недели к неделе.','A report is kept here when you copy or save it, so you can see how the project changed week by week.')+'</div></div>';
 return '<h2>'+L('История отчётов','Report history')+'</h2><div class="group hist">'+list.slice(0,26).map(s=>'<details><summary><span class="dot '+s.all+'"></span><span class="tx"><b>'+L('Неделя ','Week ')+esc(String(s.wk).split('-')[1]||'')+' · '+fd(s.d)+'</b><small>'+L('прогноз ','forecast ')+short(s.fc,p)+(s.fin?L(', окончание ',', finish ')+fd(s.fin):'')+L(', рисков ',', risks ')+s.risks+'</small></span><span class="dots">'+(s.rag||[]).map(v=>'<span class="dot '+v+'"></span>').join('')+'</span></summary><pre>'+esc(s.text||'')+'</pre></details>').join('')+'</div>';
}
function repPage(p){
 const R2 = rag(p), m = moneyCalc(p), e = evm(p), txt = ($('#out')&&$('#out').value)||reportText(p);
 const col = {g:'#34c759',a:'#ff9500',r:'#ff3b30','':'#c7c7cc'};
 const dot = v => '<span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:'+col[v||'']+';margin-right:8px;vertical-align:-1px"></span>';
 return '<!DOCTYPE html><html lang="'+S.lang+'"><head><meta charset="utf-8"><title>'+esc(p.name)+'</title><style>body{font:15px/1.5 -apple-system,system-ui,Segoe UI,Roboto,sans-serif;color:#1c1c1e;max-width:820px;margin:32px auto;padding:0 24px}h1{font-size:26px;margin:0}h2{font-size:17px;margin:24px 0 8px}.sub{color:#6e6e73}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.c{border:1px solid #e5e5ea;border-radius:10px;padding:10px 12px}.c small{display:block;color:#6e6e73;font-size:12px}.c b{font-size:18px}table{width:100%;border-collapse:collapse}td{padding:7px 4px;border-bottom:1px solid #e5e5ea}pre{white-space:pre-wrap;font:inherit;margin:0}@media print{body{margin:0}}</style></head><body>'
  +'<h1>'+esc(p.name)+'</h1><div class="sub">'+L('Отчёт владельцу','Owner report')+' · '+L('неделя ','week ')+week(today())+' · '+fdn(today())+'</div>'
  +'<h2>'+dot(R2.all)+R2.txt+'</h2><table>'+R2.items.map(x=>'<tr><td>'+dot(x.v)+'<b>'+x.t+'</b></td><td>'+esc(x.s)+'</td></tr>').join('')+'</table>'
  +'<h2>'+L('Цифры','Key figures')+'</h2><div class="grid"><div class="c"><small>'+L('Бюджет','Budget')+'</small><b>'+short(m.budget,p)+'</b></div><div class="c"><small>'+L('Прогноз','Forecast')+'</small><b>'+short(m.forecast,p)+'</b></div><div class="c"><small>'+L('Оплачено','Paid')+'</small><b>'+short(m.paid,p)+'</b></div>'+(e?'<div class="c"><small>CPI</small><b>'+(e.cpi==null?NA():f2(e.cpi))+'</b></div><div class="c"><small>SPI</small><b>'+(e.spi==null?NA():f2(e.spi))+'</b></div><div class="c"><small>EAC</small><b>'+(e.eac==null?NA():short(e.eac,p))+'</b></div>':'')+'</div>'
  +'<h2>'+L('Отчёт','Report')+'</h2><pre>'+esc(txt)+'</pre><p class="sub" style="margin-top:28px;font-size:12px">Fitova '+VER+'. '+L('Чтобы получить PDF, откройте файл и выберите Печать, затем Сохранить как PDF.','To get a PDF, open this file and choose Print, then Save as PDF.')+'</p></body></html>';
}
document.addEventListener('click',e=>{
 const t = e.target.closest('[data-r25]'); if(!t) return;
 const p = P(); if(!p) return;
 const a = t.dataset.r25;
 if(a==='snap'){ repSnap(p); toast(L('Отчёт сохранён в историю','Report saved to history')); rerender(); }
 else if(a==='page'){ repSnap(p); saveFile('Fitova '+safeName(L('Отчёт','Report'))+' '+safeName(p.name)+' '+today()+'.html',repPage(p),'text/html'); }
 else if(a==='copy'){ const o = $('#out'); if(!o) return; repSnap(p); const txt = o.value; (navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(txt):Promise.reject()).then(()=>toast(L('Скопировано и сохранено в историю','Copied and saved to history'))).catch(()=>{ o.focus(); o.select(); try{ document.execCommand('copy'); toast(L('Скопировано','Copied')); }catch(_){ toast(L('Выделите текст и скопируйте','Select the text and copy it')); } }); }
});
"""
rep("/* ---------- Отчёт ---------- */", REGTAB+"\n/* ---------- Отчёт ---------- */")

# ---------- Report page ----------
rep("""let h = '<h1>'+L('Недельный отчёт','Weekly report')+'</h1><p class="lead">'+L('Собирается сам из паспорта, этапов и реестров. Нужно только указать отставание и процент выполнения.','Built from the charter, stages and registers. You only enter the delay and percent complete.')+'</p>';""",
"""let h = '<h1>'+L('Недельный отчёт','Weekly report')+'</h1><p class="lead">'+L('Собирается сам из паспорта, этапов и реестров. Светофор считается по графику, деньгам, рискам, просрочкам и решениям владельца.','Built from the charter, stages and registers. The traffic lights come from the schedule, cost, risks, overdue items and owner decisions.')+'</p>'+ragStrip(p)+repCompare(p);""")
rep("""h += '<div class="btns two"><button class="btn" data-a="copy">'+L('Скопировать','Copy')+'</button><button class="btn sec" data-a="saveOut" data-n="'+L('Отчёт','Report')+'">'+L('Сохранить файл','Save file')+'</button></div>';
 return h;""","""h += '<div class="btns two"><button class="btn" data-r25="copy">'+L('Скопировать','Copy')+'</button><button class="btn sec" data-r25="page">'+ic('down')+L('Страница для печати и PDF','Printable page and PDF')+'</button></div><div class="btns"><button class="btn sec" data-r25="snap">'+L('Сохранить в историю без отправки','Save to history only')+'</button></div>';
 h += repHist(p);
 return h;""")

# ---------- Overview ----------
rep("""+'</p></div><div class="tb">'+(AI?'<button class="tbb" data-ai="chip" data-c="today">'+ic('spark')+L('План на сегодня','Plan for today')+'</button>':'')+'<button class="tbb pri" data-ui="upload">'+ic('up')+L('Загрузить','Upload')+'</button></div></div>';
 h += journey(p);""","""+'</p></div>'+(AI?'<div class="tb"><button class="tbb pri" data-ai="chip" data-c="today">'+ic('spark')+L('План на сегодня','Plan for today')+'</button></div>':'')+'</div>';
 h += ragStrip(p);
 h += journey(p);""")
rep("""cards.push(gc+'</div>');""","""if(!sc) cards.push(gc+'</div>');""")
rep("""bc += '<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-bottom:12px">'""","""bc += '<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-bottom:6px">'""")
rep("""cards.push(bc+'</div>');""","""cards.push(bc.replace('<div class="mini">','<small style="display:block;color:var(--sub);font-size:12.5px;margin:0 0 6px">'+L('По статьям: прогноз / бюджет','By line: forecast / budget')+'</small><div class="mini">')+'</div>');""")
OLDQA = "h += '<h2>'+L('Быстро добавить','Quick add')+'</h2><div class=\"qa\">"
assert src.count(OLDQA)==1
i = src.index(OLDQA); j = src.index("\n",i); qa_line = src[i:j]
src = src[:i]+src[j+1:]
qa_line = qa_line.replace("</div>';","<button class=\"btn sec\" data-a=\"qa\" data-k=\"diary\">'+ic('plus')+L('Запись в журнал','Diary entry')+'</button></div>';")
qa_new = qa_line.replace("h += '<h2>'+L('Быстро добавить','Quick add')+'</h2><div class=\"qa\">","h += '<div class=\"qchips\">").replace('class="btn sec"','class="btn sec"')
rep("""h += '</div></div>';
 const dl = deadlines(p), now = today(), wk = addDays(now,7);""","""h += '</div></div>';
 """+qa_new+"""
 const dl = deadlines(p), now = today(), wk = addDays(now,7);""")
rep("""if(sc) h += kt(H+'-plan','gantt','#ff3b30',L('Окончание','Finish')""","""if(sc) h += kt(H+'-plan','gantt','#ff3b30',L('Окончание','Finish')""")

# ---------- Home ----------
rep("""+ringSvg(pr.done/Math.max(1,pr.all)*100,st?'var(--redb)':'var(--greenb)')+'</div>'""","""+ringSvg(pr.done/Math.max(1,pr.all)*100,st?'var(--redb)':'var(--greenb)')+'</div><div style="display:flex;align-items:center;gap:8px;font-size:13.5px;color:var(--sub)">'+ragDots(p)+'<span>'+rag(p).txt+'</span></div>'""")
rep("""  h += '<div class="dash">'+'<div class="card"><h3><span class="hl">'+ic('cal')+L('Ближайшие сроки','Upcoming deadlines')+'</span></h3>'+dlList(soon(all),true,10)+'</div>'+pc+'</div>';""",
"""  const asksAll = ps.filter(p=>!stopped(p)).flatMap(p=>ownerAsks(p).map(t=>({p,t})));
  const askCard = '<div class="card"><h3><span class="hl">'+ic('people')+L('Ждёт решения владельца','Waiting for the owner')+'</span>'+(asksAll.length?'<span class="pill o">'+asksAll.length+'</span>':'')+'</h3>'+(asksAll.length?'<div class="group">'+asksAll.slice(0,8).map(x=>'<a class="row" href="#p-'+x.p.id+'-rep"><span class="tx"><b>'+esc(x.t)+'</b>'+(ps.length>1?'<small>'+esc(x.p.name)+'</small>':'')+'</span><span class="chev">›</span></a>').join('')+'</div>':'<div class="empty">'+ic('check')+L('Решений не ждёт','No decisions waiting')+'</div>')+'</div>';
  h += '<div class="home2">'+'<div class="card"><h3><span class="hl">'+ic('cal')+L('Ближайшие сроки','Upcoming deadlines')+'</span></h3>'+dlList(soon(all),true,10)+'</div><div style="display:grid;gap:14px">'+askCard+pc+'</div></div>';""")
rep("""h += '<h2>'+L('Настройки','Settings')+'</h2><div class="group">""","""h += '<details class="set"'+(ps.length?'':' open')+'><summary>'+L('Настройки и файлы','Settings and files')+'</summary><div class="group">""")
rep("""h += '<div class="group" style="margin-top:22px">'+row('#about','#8e8e93','i:help',L('Правила и стандарты','Rules and standards')""","""h += '</details><div class="group" style="margin-top:22px">'+row('#about','#8e8e93','i:help',L('Правила и стандарты','Rules and standards')""")

# ---------- Sidebar groups ----------
rep("""  h += '<div class="sg" title="'+esc(p.name)+'">'+esc(p.name)+'</div>';
  h += SECS.map(x=>it(H+(x[0]?'-'+x[0]:''),sico(x[0],'si'),tx(x[3]),sec===x[0],badge(x[0]))).join('');""",
"""  h += '<div class="sg" title="'+esc(p.name)+'">'+esc(p.name)+'</div>';
  const SG = [[null,['','plan','cost','reg','fidic','meet']],[L('Документы','Documents'),['docs','contract','lay','tpl']],[L('Управление','Governance'),['rep','st','pass','file']]];
  const byK = Object.fromEntries(SECS.map(x=>[x[0],x]));
  h += SG.map(g=>(g[0]?'<div class="sg sg2">'+g[0]+'</div>':'')+g[1].filter(k=>byK[k]).map(k=>{ const x = byK[k]; return it(H+(x[0]?'-'+x[0]:''),sico(x[0],'si'),tx(x[3]),sec===x[0],badge(x[0])); }).join('')).join('');""")
rep(".rag{display:flex;","#side>*{flex-shrink:0}\n.sg2{margin-top:12px;font-weight:500}\n.rag{display:flex;")

# ---------- Demo: diary and a previous report ----------
rep(""" S.projects.push(p); save(); go('p-'+p.id);""",""" add('diary',{text:L('Демонтаж старых перегородок на 3 этаже завершён, начата разметка','Strip-out of old partitions on level 3 finished, setting out started'),weather:L('Ясно, 27 °C','Clear, 27 °C'),crew:14,visit:L('Проектировщик','Designer'),safety:L('Замечаний нет','No observations'),date:addDays(t,-1)});
 add('diary',{text:L('Вывоз мусора, проверка инженерных стояков','Waste removal, check of MEP risers'),weather:L('Ясно, 28 °C','Clear, 28 °C'),crew:9,visit:'',safety:L('Каска не у всех посетителей, сделано замечание','Not all visitors wore helmets, told the contractor'),date:t});
 { const m0 = moneyCalc(p), sc0 = p.tasks.length ? sched(p) : null, d0 = addDays(t,-7); p.reps = [{id:uid(),d:d0,wk:d0.slice(0,4)+'-'+week(d0),all:'a',rag:['g','g','a','a','a'],fc:m0.forecast-45000,bud:m0.budget,fin:sc0?sc0.end:(p.pass.end||''),risks:2,od:0,asks:1,text:L('Отчёт прошлой недели (пример)','Last week report (example)')}]; }
 S.projects.push(p); save(); go('p-'+p.id);""")

open(sys.argv[2],'w',encoding='utf-8').write(src)
print('ok')
