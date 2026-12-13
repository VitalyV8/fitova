import sys,re,os
src=open(sys.argv[1],encoding='utf-8').read()
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'src-2.6')
rd=lambda f: open(os.path.join(D,f),encoding='utf-8').read()
def rep(a,b,cnt=1):
    global src
    n=src.count(a)
    assert n==cnt,(n,a[:90])
    src=src.replace(a,b)

rep("const VER = '2.5.0';","const VER = '2.6.0';")
rep("</style>\n",rd("style.css")+"</style>\n")

# старый Гантт убираем, новый в модуле
i=src.index("function gantt(p,s,list){"); j=src.index("function taskForm(p,t,isNew){")
src=src[:i]+src[j:]
rep("let planView = 'list', planWho = '', gZoom = 6, planLvl = 0;","let planView = window.innerWidth>=1000 ? 'gantt' : 'list', planWho = '', gZoom = 0, planLvl = 0;")

# модуль настройки и Гантт: после fix, до первого вызова
rep("S.projects.forEach(fix);\n","S.projects.forEach(fix);\n"+rd('setup.js')+"\n"+rd('gantt.js')+"\n")

# маршруты
rep(" if(h==='about') return {sec:'about'};"," if(h==='about') return {sec:'about'};\n if(h==='new') return {sec:'new'};")
rep(" if(!p) h = R.sec==='about' ? vAbout() : vHome();"," if(!p) h = R.sec==='about' ? vAbout() : R.sec==='new' ? vWizard() : vHome();")
rep("s==='lay'?vLay(p): vProj(p);","s==='lay'?vLay(p): s==='setup'?vSetup(p): vProj(p);")
rep("(!p && R.sec!=='about') || (!!p && (!R.sec || ['plan','reg','cost','rep'].includes(R.sec)))","(!p && R.sec!=='about') || (!!p && (!R.sec || ['plan','reg','cost','rep','setup'].includes(R.sec)))")

# новый проект открывает мастер
i=src.index("  case 'new': {"); j=src.index("  case 'demo': demo(); break;")
src=src[:i]+"  case 'new': closeSheet(); wzStart(null); break;\n"+src[j:]

# меню
rep("['pass','info','#8e8e93',['Паспорт','Charter']],","['pass','info','#8e8e93',['Паспорт','Charter']],['setup','list','#636366',['Настройка','Setup']],")
rep("[L('Управление','Governance'),['rep','st','pass','file']]","[L('Управление','Governance'),['rep','st','pass','setup','file']]")

# этапы: пройденные до старта и ненужные
rep("function curStage(p){ for(let i=0;i<STAGES.length;i++){ const g=lastGate(p,i); if(!g||g.v!=='go') return i; } return STAGES.length; }",
    "function curStage(p){ for(let i=0;i<STAGES.length;i++){ const f=p.st[STAGES[i].id]; if(f && (f.pre||f.na)) continue; const g=lastGate(p,i); if(!g||g.v!=='go') return i; } return STAGES.length; }")
rep("""  const pill = g ? (g.v==='go'?""","""  const fl = p.st[s.id];
  const pill = fl.na ? '<span class="pill">'+L('Не нужен','Not needed')+'</span>' : fl.pre && !g ? '<span class="pill g">'+L('Сделано до старта','Done before start')+'</span>' : g ? (g.v==='go'?""")
rep("""  const m = sums.find(t=>new RegExp('^('+L('Этап','Stage')+'|Stage|Этап) '+s.n.replace(/[–-]/g,'[–-]')+'\\\\b').test(t.name));""",
    """  const fl = p.st[s.id]; if(fl && (fl.pre||fl.na) && !sums.some(t=>t.stg===s.id)){ out.push([a,a,1]); return; }
  const m = sums.find(t=>t.stg===s.id) || sums.find(t=>!t.stg && new RegExp('^('+L('Этап','Stage')+'|Stage|Этап) '+s.n.replace(/[–-]/g,'[–-]')+'\\\\b').test(t.name));""")
rep("""  const pc = JXP[i] || ['pm','c1'], party = jxParty(p,pc[0]);""",
    """  const pc = p.prof && p.prof.route==='dnb' && i===1 ? ['contractor','c3'] : JXP[i] || ['pm','c1'], party = jxParty(p,pc[0]);
  if(sp[i][2]){ const fl = p.st[s.id]; rows += '<a class="jxr ok" href="#p-'+p.id+'-st-'+i+'"><span class="jxl"><b>'+(fl.na?'<i class="num">–</i>':'<i class="ok">'+ic('check')+'</i>')+'<span>'+esc(tx(s.t))+'</span></b><small>'+L('Этап ','Stage ')+esc(s.n)+' · '+(fl.na?L('не нужен','not needed'):L('сделано до старта','done before start'))+'</small></span><span class="jxt"><span class="jxa" data-h="'+esc(fl.na?L('Не нужен для этого проекта','Not needed for this project'):L('Сделано до начала работы в Fitova','Done before work in Fitova started'))+'"></span></span></a>'; return; }""")

# план и статьи из ответов, если они есть
rep("function seedPlan(p){\n","function seedPlan(p){\n if(p.prof){ seedPlanProf(p); return; }\n")
rep("function seedCost(p){\n","function seedCost(p){\n if(p.prof){ const b0 = num(p.pass.budget)*(1-num(p.pass.resP)/100); profLines(p.prof).forEach(l=>p.cost.push({id:uid(),name:tx(l[0]),budget:Math.round(b0*l[1]/100),committed:'',fc:'',note:''})); return; }\n")

# вид проекта словами
rep("esc(el('type',p.type))+', '+scale(p).t.toLowerCase()+L(' проект',' project')","esc(profLabel(p))+(p.prof?'':', '+scale(p).t.toLowerCase()+L(' проект',' project'))")
rep("esc(el('type',p.type))+', '+(st?","esc(profLabel(p))+', '+(st?")
rep("esc(el('type',x.type)),()=>go('p-'+x.id)","esc(profLabel(x)),()=>go('p-'+x.id)")
rep("L('Тип: ','Type: ')+el('type',p.type)","L('Тип: ','Type: ')+profLabel(p)")

# паспорт: вместо выбора типа ссылка на настройку
rep("""h += '<h2>'+L('Тип проекта','Project type')+'</h2><div class="group" style="padding:12px">'+seg('type',p.type,eopts('type'))+'</div>';""",
    """h += '<h2>'+L('Вид проекта','Project type')+'</h2><div class="group"><a class="row" href="#p-'+p.id+'-setup"><span class="tx"><b>'+esc(profLabel(p))+'</b><small>'+(p.prof?L('Из ответов настройки. Изменить можно там.','From the setup answers. Change it there.'):L('Ответьте на вопросы настройки, чтобы Fitova пересчитала этапы, сроки и бюджет','Answer the setup questions so Fitova recalculates stages, dates and budget'))+'</small></span><span class="chev">›</span></a></div>';""")

# помощник создаёт проект через те же ответы
rep("execute:i=>{ const p2 = blankProject({name:String(i.name).slice(0,120),type:E.type[i.type]?i.type:'office'}); if(isoOk(i.start)) p2.pass.start = i.start; if(isoOk(i.end)) p2.pass.end = i.end; if(num(i.budget)>0) p2.pass.budget = num(i.budget); if(i.goal) p2.pass.goal = String(i.goal); if(i.scope) p2.pass.scope = String(i.scope); if(FORMS.includes(i.form)) p2.pass.form = i.form; seedPlan(p2); if(p2.pass.budget) seedCost(p2);",
    "execute:i=>{ const p2 = blankProject({name:String(i.name).slice(0,120)}); const pr = profDefault(); pr.name = p2.name; const tm = {fitout:['fitout','other'],office:['fitout','office'],residence:['refurb','home'],relocation:['move','office'],newbuild:['newb','other'],other:['other','other']}[i.type]||['fitout','office']; pr.work = PF.work[i.work]?i.work:tm[0]; pr.use = PF.use[i.use]?i.use:tm[1]; if(PF.loc[i.loc]) pr.loc = i.loc; if(num(i.area)>0) pr.area = num(i.area); if(isoOk(i.start)) pr.start = i.start; if(isoOk(i.end)) pr.target = i.end; if(num(i.budget)>0){ pr.bmode = 'known'; pr.budget = num(i.budget); } if(FORMS.includes(i.form)) pr.form = i.form; if(i.goal) p2.pass.goal = String(i.goal); if(i.scope) p2.pass.scope = String(i.scope); p2.prof = pr; profBuild(p2);")
rep("properties:{name:{type:'string'},type:{type:'string',enum:Object.keys(E.type)},",
    "properties:{name:{type:'string'},type:{type:'string',enum:Object.keys(E.type)},work:{type:'string',enum:Object.keys(PF.work)},use:{type:'string',enum:Object.keys(PF.use)},loc:{type:'string',enum:Object.keys(PF.loc)},area:{type:'number',description:'square metres'},")

# пример тоже с ответами, без пересборки
rep(" S.projects.push(p); save(); go('p-'+p.id);\n}"," p.prof = Object.assign(profDefault(),{name:p.name,work:'fitout',cond:'cata',use:'office',loc:'dm',area:1800,people:120,fin:'med',occ:true,have:{brief:true,site:true},route:'trad',form:'FIDIC Red 2017',start:p.pass.start,target:p.pass.end,why:'move',bmode:'known',budget:p.pass.budget,cur:'AED',made:p.pass.start});\n S.projects.push(p); save(); go('p-'+p.id);\n}")

# реестры: основа, сейчас и позже
i=src.index("function vRegs(p){"); j=src.index("let regFilter = 'open';")
src=src[:i]+r"""function vRegs(p){
 nav(L('Реестры','Registers'),['p-'+p.id,L('Проект','Project')]);
 let h = '<h1>'+L('Реестры','Registers')+'</h1><p class="lead">'+L('У каждой записи номер, дата, владелец, срок и статус. Записи не удаляются, а закрываются.','Every record has a number, date, owner, due date and status. Records are closed, never deleted.')+'</p>';
 const rw = r => { const op = p.reg[r.k].filter(x=>x.status!==CLOSED), rs = regState(p,r.k);
  const over = op.filter(x=>{ const d=recDue(p,r,x); return !noDue(r.k) && d && diff(today(),d)<0; }).length;
  const lastD = r.k==='diary' && p.reg.diary.length ? p.reg.diary.reduce((a,x)=>x.date>a?x.date:a,'') : '';
  const sub = r.k==='diary' ? (p.reg.diary.length ? L('Записей ','Entries ')+p.reg.diary.length+L(', последняя ',', last on ')+fd(lastD) : L('Записей пока нет','No entries yet')) : L('Открыто ','Open ')+op.length+L(' из ',' of ')+p.reg[r.k].length;
  const why = REGWHY[r.k] ? tx(REGWHY[r.k]) : '';
  return row('#p-'+p.id+'-reg-'+r.k, r.col||'#8e8e93', 'i:'+REGIC[r.k], esc(tx(r.t)), (rs.on?sub+' · ':'')+esc(rs.na? rs.na : !rs.on ? L('Понадобится с ','Needed from ')+stageNameAt(rs.w) : why), over?'<span class="pill r">'+L('просрочено ','overdue ')+over+'</span>':'').replace('class="row"','class="row'+(rs.on?'':' off')+'"'); };
 const pm = REG.filter(r=>(REGB[r.k]||{}).s==='pm'), ct = REG.filter(r=>(REGB[r.k]||{}).s!=='pm');
 const now = ct.filter(r=>regState(p,r.k).on), later = ct.filter(r=>!regState(p,r.k).on);
 h += '<h2>'+L('Управление проектом, PMBOK 8','Project management, PMBOK 8')+'</h2><div class="group rgrid">'+pm.map(rw).join('')+'</div>';
 h += '<h2>'+L('Договор и объект','Contract and site')+'</h2><div class="group rgrid">'+now.map(rw).join('')+'</div>';
 if(later.length) h += '<h2>'+L('Понадобятся позже','Needed later')+'</h2><p class="lead" style="font-size:15px;margin-top:-4px">'+L('Включатся сами, когда проект дойдёт до нужного этапа. Открыть можно и сейчас.','They switch on when the project reaches the stage. You can open them now too.')+'</p><div class="group rgrid">'+later.map(rw).join('')+'</div>';
 h += '<p class="foot" style="text-align:left">'+L('Откуда список: семь реестров из PMBOK 8 (решения, риски, проблемы, изменения, стороны, коммуникации, уроки) и девять из практики администрирования строительного договора (FIDIC, NEC, JCT): счета, письма, RFI, согласования, претензии, журнал объекта, разрешения, долгие поставки, замечания.','Where the list comes from: seven registers from PMBOK 8 (decisions, risks, issues, changes, stakeholders, communications, lessons) and nine from construction contract administration practice (FIDIC, NEC, JCT): invoices, letters, RFIs, submittals, claims, site diary, permits, long lead items, snags.')+'</p>';
 return h;
}

"""+src[j:]

# 2.6.1: черновик мастера, новое меню
rep("const VER = '2.6.0';","const VER = '2.6.1';")
i=src.index("function side(){"); j=src.index("document.addEventListener('click',e=>{\n const t = e.target.closest('[data-ui]');")
src=src[:i]+src[j:]
src=src.replace(rd('gantt.js')+"\n",rd('gantt.js')+"\n"+rd('nav.js')+"\n",1)
rep(""" $('#nav').innerHTML = (back ? '<button class="back\"""",""" $('#nav').innerHTML = '<button class="hmb" data-nav="open" aria-label="'+L('Меню','Menu')+'">'+ic('sidebar')+'</button>'+(back ? '<button class="back\"""")
rep(""" if(!canStore) h += '<div class="note warn">'+L('Браузер не даёт сохранять данные на этом устройстве.""",""" h += draftCard();
 if(!canStore) h += '<div class="note warn">'+L('Браузер не даёт сохранять данные на этом устройстве.""")

# 2.6.2: сроки по Дубаю, смена бюджета
rep("const VER = '2.6.1';","const VER = '2.6.2';")
src=src.replace(rd('nav.js')+"\n",rd('nav.js')+"\n"+rd('budget.js')+"\n",1)
rep("Calculated from the registers.')+'</p>';","Calculated from the registers.')+'</p>'+budBar(p);")

open(sys.argv[2],'w',encoding='utf-8').write(src)
print('ok',len(src))
