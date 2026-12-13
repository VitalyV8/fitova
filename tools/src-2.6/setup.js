/* ---------- 2.6: настройка проекта. Сначала всё известное, из ответов строится этапы, план, бюджет, реестры, разрешения и риски ---------- */
const PF = {
 work:{
  fitout:['Отделка помещения','Fit-out of a space','Пустое помещение (shell and core или Cat A) превращаем в готовое к работе. Так делают большинство офисов, магазинов и ресторанов.','An empty unit (shell and core or Cat A) becomes a space ready to use. Most offices, shops and restaurants.'],
  refurb:['Ремонт действующего','Refurbishment','Помещение или дом уже используются: разбираем старое и делаем заново.','A space or home already in use: strip out the old and redo it.'],
  newb:['Новое здание','New building','Строим с нуля: вилла, офисное здание, склад.','Building from the ground up: villa, office building, warehouse.'],
  move:['Только переезд','Move only','Помещение уже готово. Нужны мебель, ИТ и сам переезд, без стройки.','The space is already finished. Furniture, IT and the move itself, no construction.'],
  other:['Другое','Other','Что-то иное. Получите общий плейбук.','Something else. You get the general playbook.']},
 cond:{
  shell:['Голый бетон (shell and core)','Shell and core','Только каркас и стояки: нет потолков, полов, разводки кондиционирования. Больше всего работ.','Bare structure and risers: no ceilings, floors or air conditioning distribution. Most work.'],
  cata:['Базовая отделка (Cat A)','Cat A','Есть фальшпол или стяжка, потолок, свет, кондиционирование. Добавляем перегородки, отделку, мебель, ИТ (это Cat B).','Raised floor or screed, ceiling, lighting and air conditioning in place. You add partitions, finishes, furniture and IT (this is Cat B).'],
  used:['Отделка прежнего арендатора','Previous fit-out','Старую отделку надо разобрать или переделать.','The old fit-out has to be stripped out or adapted.']},
 use:{office:['Офис','Office'],home:['Дом: вилла или квартира','Home: villa or apartment'],retail:['Магазин или шоурум','Shop or showroom'],fnb:['Ресторан или кафе','Restaurant or café'],hotel:['Гостиница','Hotel'],health:['Клиника','Clinic or healthcare'],edu:['Школа или детский сад','School or nursery'],indus:['Склад или производство','Warehouse or industrial'],other:['Другое','Other']},
 loc:{
  dm:['Дубай, материк (Dubai Municipality)','Dubai mainland (Dubai Municipality)','Dubai Municipality'],
  dda:['Дубай, зона DDA (Media City, Internet City, Design District и др.)','Dubai, DDA zone (Media City, Internet City, Design District and others)','Dubai Development Authority (DDA)'],
  trakhees:['Дубай, зона Trakhees (Jebel Ali Free Zone, Palm Jumeirah и др.)','Dubai, Trakhees zone (Jebel Ali Free Zone, Palm Jumeirah and others)','Trakhees'],
  dmcc:['Дубай, DMCC (Jumeirah Lakes Towers)','Dubai, DMCC (Jumeirah Lakes Towers)','DMCC'],
  difc:['Дубай, DIFC','Dubai, DIFC','DIFC Authority'],
  dfz:['Дубай, другая свободная зона','Dubai, other free zone','free zone authority'],
  auh:['Абу-Даби','Abu Dhabi','municipality'],
  uae:['Другой эмират','Other emirate','municipality'],
  intl:['За пределами ОАЭ','Outside the UAE','local authority']},
 fin:{basic:['Простой','Basic','Простые прочные материалы, стандартная мебель.','Simple durable finishes, standard furniture.'],med:['Стандарт','Standard','Хорошее качество, как в большинстве корпоративных офисов.','Good quality, like most corporate offices.'],high:['Высокий','High','Дорогие материалы, мебель на заказ, больше аудио и видео.','Premium materials, bespoke joinery, more audio visual.'],lux:['Люкс','Luxury','Лучшие материалы и индивидуальный дизайн везде.','Top end materials and bespoke design throughout.']},
 route:{
  trad:['Сначала проект, потом тендер, потом стройка','Design, then tender, then build','Проектировщика нанимаем первым, полный проект отдаём подрядчикам на цену. Цена самая надёжная, срок самый долгий.','Designers are hired first, the full design goes to contractors for a price. Best price certainty, longest time.'],
  dnb:['Проектирование и стройка у одного подрядчика','Design and build','После короткого задания один подрядчик проектирует и строит. Быстрее, но меньше контроля над проектом.','After a short brief one contractor designs and builds. Faster, less control over the design.'],
  cm:['Пакетами внахлёст','Packages, overlapped','Работы разыгрываются пакетами, пока проект ещё дорабатывается (construction management). Быстрее всего, цена известна позже всего.','Works are tendered in packages while design continues (construction management). Fastest, cost known last.'],
  direct:['Напрямую с мастерами','Direct with trades','Небольшие работы: нанимаете мастеров сами, без формального тендера.','Small works: you hire the trades yourself, no formal tender.']},
 have:{brief:['Задание написано','Brief written'],site:['Помещение или участок есть (аренда подписана или своё)','Space or site secured (lease signed or owned)'],concept:['Концепция готова','Concept design done'],design:['Рабочий проект готов','Detailed design done'],permits:['Разрешения получены','Permits received'],contractor:['Подрядчик выбран','Contractor appointed'],works:['Работы уже идут','Works already started']},
 why:{none:['Нет жёсткой даты','No fixed date'],lease:['Начало аренды или конец льготного периода','Lease start or end of rent-free period'],move:['Переезд или конец старой аренды','Move or end of the old lease'],open:['Открытие или запуск бизнеса','Opening or business launch'],other:['Другая причина','Other reason']}
};
const pf = (k,v,i) => { const x = PF[k] && PF[k][v]; return x ? (i===2 ? (EN()?x[3]:x[2]) : tx(x)) : ''; };
const FINF = {fitout:{basic:.65,med:1,high:1.4,lux:2},newb:{basic:.85,med:1,high:1.6,lux:2.6}};
/* Ставки AED за м², всё включено, без земли и НДС. src: где взято */
const RATE = {
 fitout:{office:7500,fnb:9000,retail:6000,hotel:9000,health:12000,edu:6500,indus:2500,home:4000,other:6000},
 newb:{office:6200,home:4200,hotel:6500,indus:4000,retail:9750,fnb:7000,health:9000,edu:6000,other:6000}
};
const RSRC = {
 fitout:{office:'JLL, EMEA fit-out cost guide 2026: medium office €1,960/m² (≈ AED 7,900). Turner & Townsend, Office fit-out cost guide 2026: Dubai and Abu Dhabi AED 11,077/m² medium',home:'',retail:'',fnb:'',hotel:'',health:'',edu:'',indus:'',other:''},
 newb:{office:'Turner & Townsend, UAE market intelligence 2025: CBD office AED 6,200',home:'Knight Frank Q2 2025: villa AED 4,200 standard, 11,000 high end',hotel:'Turner & Townsend, UAE 2025: 3 star AED 6,500, 5 star AED 10,500',indus:'Turner & Townsend, UAE 2025: warehouse AED 4,000',retail:'Turner & Townsend, UAE 2025: showroom AED 9,750',fnb:'',health:'',edu:'',other:''}
};
const FX = {AED:1,USD:1/3.6725,SAR:3.75/3.6725};
function profDefault(){ return {v:1,name:'',desc:'',work:'fitout',cond:'cata',use:'office',loc:'dm',area:'',unit:'m2',people:'',fin:'med',occ:true,have:{},route:'trad',form:'tbd',start:today(),target:'',why:'none',bmode:'est',budget:'',cur:'AED',band:'mid',team:{owner:'',pm:'',designer:'',contractor:''}}; }
const m2of = pr => { const a = num(pr.area); return pr.unit==='ft2' ? a*0.092903 : a; };
const hasP = (pr,k) => !!(pr.have||{})[k];
/* Что уже сделано: одно следует из другого */
function profNorm(pr){
 const h = pr.have = pr.have||{};
 if(h.works){ h.contractor = true; h.site = true; }
 if(h.design) h.concept = true;
 if(h.concept) h.brief = true;
 if(h.works && pr.route==='trad') { h.design = true; h.concept = true; h.brief = true; }
 if(pr.work==='move'){ delete h.concept; delete h.design; }
 if(pr.work!=='fitout') pr.cond = pr.work==='refurb' ? 'used' : pr.cond;
 return pr;
}
/* Длительности этапов в днях. Модель: корень из площади, поправки на состояние, класс отделки, назначение и схему. Основа: CBRE (1985 м²: 16 недель проект, 28 недель закупки и стройка), K2 Space, Westgate Dubai */
function profDur(pr){
 const A = Math.max(50,m2of(pr)||(pr.use==='home'?250:pr.work==='newb'?2000:800)), k = Math.sqrt(A/1000), w = pr.work;
 let d;
 if(w==='newb') d = {s01:4+2*k,s23:16+10*k,s4:8+2*k,s5:Math.min(200,30+25*k),s6:4+2*k};
 else if(w==='move') d = {s01:2+k,s23:0,s4:3+2*k,s5:2+3*k,s6:1+k};
 else { const q = Math.pow(A/1000,.4); d = {s01:2+q,s23:4+4*q,s4:4+1.5*q,s5:6+6*q,s6:1+q}; }
 const ff = {basic:.9,med:1,high:1.15,lux:1.35}[pr.fin]||1;
 if(w!=='move'){ d.s23 *= ff; d.s5 *= ff; }
 if(w==='fitout' && pr.cond==='shell'){ d.s5 *= 1.25; d.s23 *= 1.1; }
 if(w==='refurb' || (w==='fitout' && pr.cond==='used')) d.s5 += 1+k;
 const uf = {health:1.3,hotel:1.2,fnb:1.15,indus:.8}[pr.use]||1; if(w!=='move') d.s5 *= uf;
 if(pr.route==='dnb' && w!=='move'){ d.s01 += Math.min(6,d.s23*.3); d.s23 *= .6; d.s4 *= .8; }
 if(pr.route==='direct'){ d.s4 = 1+k; }
 if(pr.route==='cm' && w!=='move'){ d.s4 *= .6; }
 const o = {}; Object.keys(d).forEach(s=>{ o[s] = Math.round(d[s]*7); });
 if(hasP(pr,'concept') && !hasP(pr,'design') && o.s23) o.s23 = Math.round(o.s23*.6);
 return o;
}
/* Какие этапы уже пройдены до Fitova и какие не нужны */
function profStages(pr){
 const h = pr.have||{}, out = {};
 if(pr.work==='move') out.s23 = 'na';
 if(h.brief && h.site) out.s01 = 'pre';
 if(pr.route!=='dnb' && h.design) out.s23 = 'pre';
 if(h.contractor) out.s4 = 'pre';
 if(pr.route==='dnb' && h.works) out.s23 = 'pre';
 return out;
}
function profRate(pr){
 const w = pr.work==='refurb'||pr.work==='other' ? 'fitout' : pr.work, cur = pr.cur||'AED', fx = FX[cur];
 if(w==='move'){
  const ppl = num(pr.people), a = m2of(pr);
  if(!ppl && !a) return null;
  const mid = ppl ? ppl*3000 : a*350;
  return {per:ppl?'person':'m2',rate:ppl?3000:350,mid,lo:mid*.75,hi:mid*1.4,src:L('Оценка по опыту: около 3 000 AED на человека или 350 AED за м² (мебель, ИТ, переезд). Опубликованного ориентира нет','Rule of thumb: about AED 3,000 per person or AED 350 per m² (furniture, IT, the move). No published benchmark'),fx,cur};
 }
 const a = m2of(pr); if(!a) return null;
 let r = (RATE[w]||RATE.fitout)[pr.use] || RATE.fitout.other;
 r *= (FINF[w]||FINF.fitout)[pr.fin]||1;
 if(w==='fitout'){ if(pr.cond==='shell') r *= 1.3; else if(pr.cond==='used'||pr.work==='refurb') r *= 1.1; }
 const src = (RSRC[w]||{})[pr.use] || L('Оценка по опыту для ОАЭ, опубликованного ориентира под это назначение нет','UAE rule of thumb, no published benchmark for this use');
 const mid = r*a;
 return {per:'m2',rate:r,mid,lo:mid*.8,hi:mid*1.25,src,fx,cur};
}
/* Резерв на непредвиденное по зрелости проекта: меньше известно, больше резерв */
function profCont(pr){ const h = pr.have||{}; return h.contractor ? 5 : h.design ? 7 : h.concept ? 10 : 15; }
const profContWhy = pr => { const h = pr.have||{}; return h.contractor ? L('подрядчик уже выбран, цена известна','contractor appointed, price known') : h.design ? L('рабочий проект готов, точность сметы около ±10%','detailed design done, estimate accuracy about ±10%') : h.concept ? L('есть концепция, точность сметы около ±20%','concept done, estimate accuracy about ±20%') : L('проекта ещё нет, точность сметы около ±25–30%','no design yet, estimate accuracy about ±25–30%'); };
function profLines(pr){
 const w = pr.work, u = pr.use;
 if(w==='move') return [[['Перевозчик и логистика','Movers and logistics'],25],[['Мебель','Furniture'],30],[['ИТ и связь','IT and telecoms'],25],[['Возврат старого помещения в исходное состояние','Reinstatement of the old premises'],12],[['Управление проектом','Project management'],8]];
 if(w==='newb') return [[['Проектирование и консультанты','Design and consultants'],8],[['Подготовка участка и фундаменты','Enabling works and substructure'],12],[['Каркас и фасад','Structure and envelope'],32],[['Отделка','Finishes'],14],[['Инженерные сети','MEP services'],24],[['Благоустройство','External works and landscaping'],5],[['Разрешения и подключение сетей','Permits and utility connections'],3],[['Управление проектом и технадзор','Project management and supervision'],2]];
 if(u==='home') return [[['Проектирование','Design'],7],[['Демонтаж и общестрой','Strip-out and civil works'],10],[['Отделка и столярка','Finishes and joinery'],36],[['Инженерные сети','MEP services'],22],[['Кухня и санузлы','Kitchen and bathrooms'],12],[['Мебель и декор','Furniture and décor'],8],[['Разрешения и согласования','Permits and NOCs'],2],[['Технадзор','Supervision'],3]];
 if(u==='fnb') return [[['Проектирование и консультанты','Design and consultants'],7],[['Строительные работы и отделка','Construction and finishes'],30],[['Инженерные сети и вытяжка кухни','MEP and kitchen extract'],28],[['Кухонное оборудование','Kitchen equipment'],15],[['Мебель','Furniture'],8],[['ИТ, звук, кассы','IT, AV and POS'],4],[['Разрешения и согласования','Permits and approvals'],3],[['Управление проектом и технадзор','Project management and supervision'],5]];
 if(u==='retail') return [[['Проектирование и консультанты','Design and consultants'],7],[['Витрина и отделка','Shopfront and finishes'],38],[['Инженерные сети','MEP services'],22],[['Торговое оборудование','Fixtures and display'],18],[['ИТ, звук, охрана','IT, AV and security'],6],[['Разрешения и согласования','Permits and approvals'],3],[['Управление проектом и технадзор','Project management and supervision'],6]];
 return [[['Проектирование и консультанты','Design and consultants'],8],[['Строительные работы и отделка','Construction and finishes'],30],[['Инженерные сети','MEP services'],26],[['Мебель (FF&E)','Furniture (FF&E)'],14],[['ИТ, звук и видео, охрана','IT, AV and security'],12],[['Разрешения и сборы','Authority fees and permits'],3],[['Управление проектом и технадзор','Project management and supervision'],7]];
}
const profLinesSrc = pr => pr.work==='move'||pr.work==='newb'||['home','fnb','retail'].includes(pr.use) ? L('Доли по опыту для ОАЭ. Поправьте после сметы.','UAE rule of thumb shares. Adjust after the cost estimate.') : L('JLL 2026: инженерия, ИТ, звук и охрана больше 40%, мебель около 14%. Местные данные: сборы и разрешения 5–10%.','JLL 2026: MEP, IT, AV and security over 40%, furniture about 14%. Local guidance: fees and approvals 5–10%.');
/* Реестры: основа, когда нужен, нужен ли этому проекту */
const REGB = {
 decisions:{s:'pm',w:0},risks:{s:'pm',w:0},issues:{s:'pm',w:0},changes:{s:'pm',w:0},stake:{s:'pm',w:0},comms:{s:'pm',w:0},lessons:{s:'pm',w:0},
 invoices:{s:'ct',w:0},letters:{s:'ct',w:0},permits:{s:'ct',w:0},longlead:{s:'ct',w:1},rfi:{s:'ct',w:2},approvals:{s:'ct',w:3},claims:{s:'ct',w:3},diary:{s:'ct',w:3},defects:{s:'ct',w:4}
};
const REGWHY = {
 decisions:['PMBOK 8: журнал решений. Чтобы через полгода было видно, кто, что и почему решил.','PMBOK 8: decision log. So that months later you can see who decided what and why.'],
 risks:['PMBOK 8: реестр рисков, домен «Риски».','PMBOK 8: risk register, Risk domain.'],
 issues:['PMBOK 8: журнал проблем. Риск, который случился, переходит сюда.','PMBOK 8: issue log. A risk that happened moves here.'],
 changes:['PMBOK 8: журнал изменений. По договору это вариации и распоряжения.','PMBOK 8: change log. Under the contract these are variations and instructions.'],
 stake:['PMBOK 8: реестр заинтересованных сторон, домен «Заинтересованные стороны».','PMBOK 8: stakeholder register, Stakeholders domain.'],
 comms:['PMBOK 8: план коммуникаций. Ритм совещаний и отчётов.','PMBOK 8: communications plan. Rhythm of meetings and reports.'],
 lessons:['PMBOK 8: реестр уроков, пополняется на каждой контрольной точке.','PMBOK 8: lessons learned register, updated at each stage gate.'],
 invoices:['Управление стоимостью: счета и платежи по статьям бюджета.','Cost control: invoices and payments against budget lines.'],
 letters:['Администрирование договора: входящие и исходящие письма со сроком ответа.','Contract administration: incoming and outgoing letters with reply dates.'],
 permits:['Разрешения и инспекции органов и управляющей компании.','Authority and building management permits and inspections.'],
 longlead:['Позиции с долгим сроком изготовления: мебель, оборудование, инженерия.','Items with long manufacturing times: furniture, equipment, MEP plant.'],
 rfi:['Администрирование договора: вопросы подрядчика и участников тендера.','Contract administration: questions from the contractor and bidders.'],
 approvals:['Администрирование договора: материалы, образцы, чертежи подрядчика.','Contract administration: materials, samples, shop drawings.'],
 claims:['Договор (FIDIC, NEC, JCT и другие): уведомления и претензии со сроками.','Contract (FIDIC, NEC, JCT and others): notices and claims with time bars.'],
 diary:['Практика стройки: ежедневная запись на объекте. Главное доказательство при спорах.','Site practice: daily record on site. Key evidence in disputes.'],
 defects:['Приёмка и гарантия: замечания при сдаче и дефекты в гарантийный период.','Handover and defects period: snags at handover and defects later.']
};
/* Нужен ли реестр этому проекту: '' да, иначе причина */
function regNA(p,k){
 const pr = p.prof; if(!pr) return '';
 if(k==='claims' && (pr.route==='direct' || pr.work==='move')) return L('Нет договора с подрядчиком по стандартной форме','No standard form construction contract');
 if((k==='rfi'||k==='approvals'||k==='diary') && pr.work==='move') return L('Нет строительных работ','No construction works');
 if(k==='defects' && pr.work==='move') return '';
 return '';
}
function regState(p,k){
 const b = REGB[k]||{s:'ct',w:0}, na = regNA(p,k), has = (p.reg[k]||[]).length>0;
 if(!p.prof) return {on:true,na:'',w:b.w,s:b.s};
 if(has) return {on:true,na:'',w:b.w,s:b.s};
 if(na) return {on:false,na,w:b.w,s:b.s};
 const order = ['s01','s23','s4','s5','s6','s7'], cs = curStage(p), cur = cs<STAGES.length ? order.indexOf(STAGES[cs].id) : 9;
 return {on:cur>=b.w,na:'',w:b.w,s:b.s};
}
const stageNameAt = w => { const s = STAGES.find(x=>x.id===['s01','s23','s4','s5','s6','s7'][w]); return s ? L('этап ','stage ')+s.n+' '+tx(s.t).toLowerCase() : ''; };
/* Разрешения по месту */
function profPermits(pr){
 if(pr.work==='move') return [];
 const lc = pr.loc||'intl', auth = (PF.loc[lc]||PF.loc.intl)[2], uae = lc!=='intl', out = [];
 const A = (ru,en,org) => out.push([L(ru,en),org]);
 if(pr.work==='newb'){
  if(uae){ A('План участка (affection plan) и согласование концепции','Affection plan and concept approval',auth); A('Разрешение на строительство','Building permit',auth); A('Согласование пожарной безопасности','Fire and life safety approval','Dubai Civil Defence'.replace('Dubai ',lc==='auh'?'':lc==='uae'?'':'Dubai ')); A('Подключение электричества и воды','Power and water connection',lc==='auh'||lc==='uae'?L('Энергокомпания','Utility company'):'DEWA'); A('Сертификат о завершении строительства','Building completion certificate',auth); }
  else { A('Разрешение на строительство','Building permit',L('Местный орган','Local authority')); A('Согласование пожарной безопасности','Fire safety approval',L('Пожарная служба','Fire authority')); A('Подключение сетей','Utility connections',L('Энергокомпании','Utility companies')); A('Разрешение на ввод в эксплуатацию','Occupancy certificate',L('Местный орган','Local authority')); }
  return out;
 }
 if(uae){
  A(pr.use==='home'?'Разрешение управляющей компании или девелопера на ремонт (NOC)':'Разрешение владельца здания на отделку (NOC)',pr.use==='home'?'Community or developer NOC for the works':'Landlord NOC for the fit-out',pr.use==='home'?L('Управляющая компания','Community management'):L('Владелец здания','Building owner'));
  A('Разрешение на отделку и согласование чертежей','Fit-out permit and drawing approval',auth);
  A('Согласование пожарной безопасности','Fire and life safety approval',lc==='auh'||lc==='uae'?L('Гражданская оборона','Civil Defence'):'Dubai Civil Defence');
  A('Увеличение мощности, если нужно больше электричества','Load increase, only if more power is needed',lc==='auh'||lc==='uae'?L('Энергокомпания','Utility company'):'DEWA');
  if(pr.use==='fnb') A('Согласование пищевой безопасности','Food safety approval',L('Муниципалитет','Municipality'));
  if(pr.use==='health') A('Согласование органа здравоохранения','Health authority approval',lc==='auh'?'DoH':'DHA');
  A('Сертификат о завершении отделки','Fit-out completion certificate',auth);
 } else {
  A('Разрешение владельца здания','Landlord consent',L('Владелец здания','Building owner'));
  A('Разрешение на работы, если требуется','Building permit if required',L('Местный орган','Local authority'));
  A('Согласование пожарной безопасности','Fire safety approval',L('Пожарная служба','Fire authority'));
 }
 return out;
}
/* Риски из ответов. Каждый с причиной */
function profRisks(pr,x){
 const out = [], R_ = (ru,en,p,i,mru,men) => out.push({text:L(ru,en),p,i,measure:L(mru,men)});
 if(x.tight>0) R_('Срок короче обычного для такого проекта на '+Math.round(x.tight/7)+' нед.','Target date is '+Math.round(x.tight/7)+' weeks shorter than typical for this project',4,4,'Совместить проектирование и закупки, заказать долгие позиции заранее, рассмотреть «проектирование и стройка у одного подрядчика».','Overlap design and procurement, order long lead items early, consider design and build.');
 if(x.lowBudget) R_('Бюджет ниже ориентира по рынку','Budget is below the market benchmark',4,4,'Проверить объём и класс отделки до проектирования, получить оценку сметчика.','Check scope and finish level before design, get a cost consultant estimate.');
 if(!hasP(pr,'design') && pr.work!=='move') R_('Смета неточная, пока нет проекта','Cost estimate is uncertain until the design is done',3,3,'Резерв '+profCont(pr)+'%, смета на концепции и на рабочем проекте.','Contingency '+profCont(pr)+'%, estimate at concept and at detailed design.');
 if(pr.occ && pr.work!=='newb' && pr.work!=='move') R_('Правила здания ограничивают шумные работы и доступ','Building rules restrict noisy works and access',4,2,'Получить правила здания до тендера, заложить ночные смены в график и цену.','Get the building rules before tender, include night shifts in the programme and price.');
 if(pr.work!=='other') R_('Долгие поставки задержат сдачу','Long lead items delay handover',3,4,'Список долгих позиций на проектировании, заказ сразу после утверждения образцов.','List long lead items during design, order right after samples are approved.');
 if(pr.route==='dnb') R_('Качество проекта при схеме «проектирование и стройка»','Design quality under design and build',3,3,'Подробное задание заказчика, проверка проекта подрядчика по этапам.','Detailed employer requirements, staged review of the contractor design.');
 if(pr.route==='cm') R_('Итоговая цена известна поздно','Final cost is known late',4,3,'Пакеты с жёстким лимитом, прогноз итоговой стоимости каждый месяц.','Packages with firm limits, monthly final cost forecast.');
 if(pr.work==='move'||pr.use==='office'&&pr.work!=='newb') R_('Перерыв в работе компании при переезде','Business disruption during the move',3,4,'План переезда по отделам, ИТ переносится в выходные, проверка в понедельник.','Move plan by department, IT moved over a weekend, Monday check.');
 if(pr.work==='newb') R_('Задержка подключения электричества и воды','Delay in power and water connection',3,4,'Подать заявку на подключение на этапе проектирования.','Apply for the connection during design.');
 if(pr.loc!=='intl' && pr.work!=='move') R_('Согласования органов займут больше времени','Authority approvals take longer than planned',3,3,'Подать полный пакет сразу, назначить ответственного за согласования.','Submit a complete package first time, name one person to chase approvals.');
 if(pr.why!=='none' && pr.target) R_('Дата сдачи привязана к внешнему событию','Handover date is tied to an outside event',3,5,'Вехи с запасом, еженедельная проверка критического пути.','Milestones with float, weekly critical path check.');
 return out;
}
/* Задачи плана по виду работ: [этап, [[ru,en,доля,параллельно с]]] */
function profPlanT(pr){
 const w = pr.work, uae = pr.loc!=='intl', strip = w==='refurb'||(w==='fitout'&&pr.cond==='used');
 if(w==='move') return {
  s01:[['Задание на переезд и численность','Move brief and headcount',.4],['Требования к помещению и ИТ','Space and IT requirements',.3],['Бюджет и график переезда','Budget and move schedule',.3]],
  s4:[['Выбор перевозчика, мебели и ИТ','Select movers, furniture and IT suppliers',.6],['Заказы и договоры','Orders and contracts',.4]],
  s5:[['Мебель и ИТ в новом помещении','Furniture and IT installation',.5],['Подготовка переезда: маркировка, упаковка','Move preparation: labelling and packing',.3],['Переезд','Move weekend',.2]],
  s6:[['Запуск и список замечаний','Go live and snag list',.6],['Сдача старого помещения','Old premises handover',.4]]};
 const o = {
  s01:[['Паспорт проекта и задание','Charter and project brief',.4],[strip?'Обследование и объём демонтажа':'Обследование объекта',strip?'Condition survey and strip-out scope':'Site survey',.3],['Бюджет и укрупнённый график','Budget and master schedule',.3]],
  s23:[['Концепция','Concept design',.3],['Рабочий проект и спецификации','Detailed design and specifications',.5],['Смета и ведомость объёмов','Cost estimate and BOQ',.2],[uae?'Согласования здания и органов':'Согласования','Building and authority approvals',.3,'par']],
  s4:[['Тендерный пакет и рассылка','Tender package and issue',.35],['Оценка предложений и переговоры','Bid evaluation and negotiation',.4],['Договор, гарантии, страховки','Contract, bonds, insurance',.25]],
  s5:[['Мобилизация','Mobilisation',.08]].concat(strip?[['Демонтаж','Strip-out',.1]]:[]).concat([['Перегородки, потолки, черновые инженерные сети','Partitions, ceilings and MEP first fix',.42],['Чистовая отделка и инженерия','Finishes and MEP second fix',.35],['Заказ мебели и оборудования','Order furniture and equipment',.55,'ll'],['Монтаж мебели, ИТ и оборудования','Furniture, IT and equipment installation',.15,'end']]),
  s6:[['Пусконаладка и испытания','Testing and commissioning',.4]].concat(uae?[['Инспекции органов и сертификат','Authority inspections and completion certificate',.3]]:[]).concat([['Осмотр и закрытие замечаний','Snagging and handover',.4]])
 };
 if(w==='newb'){
  o.s01[1] = ['Участок и геология','Site and ground investigation',.3];
  o.s23 = [['Концепция','Concept design',.3],['Согласование концепции органами','Authority concept approval',.25,'par'],['Рабочий проект и спецификации','Detailed design and specifications',.5],['Смета и ведомость объёмов','Cost estimate and BOQ',.2],['Разрешение на строительство','Building permit',.3,'par']];
  o.s5 = [['Мобилизация','Mobilisation',.05],['Подготовка участка и фундаменты','Enabling works and substructure',.2],['Каркас','Structure',.3],['Фасад и кровля','Envelope and roof',.2],['Инженерные сети и отделка','MEP and finishes',.3],['Благоустройство','External works',.1,'end']];
  o.s6 = [['Пусконаладка и испытания','Testing and commissioning',.35],['Подключение сетей','Utility connections',.3,'par'],['Инспекции органов и сертификат','Authority inspections and completion certificate',.3],['Осмотр и закрытие замечаний','Snagging and handover',.35]];
 }
 if(pr.use==='office'||w==='move') o.s6.push(['Переезд сотрудников','Staff move in',.2]);
 if(pr.route==='direct') o.s4 = [['Цены от мастеров и выбор','Quotes from trades and selection',.7],['Договорённости и аванс','Agreements and advance',.3]];
 if(pr.route==='dnb'){ o.s01.push(['Требования заказчика для подрядчика','Employer requirements for the contractor',.3]); o.s23 = [['Проект подрядчика: концепция','Contractor design: concept',.4],['Проект подрядчика: рабочий','Contractor design: detailed',.6],[uae?'Согласования здания и органов':'Согласования','Building and authority approvals',.35,'par']]; }
 return o;
}
function profOrder(pr){ return pr.route==='dnb' && pr.work!=='move' ? ['s01','s4','s23','s5','s6'] : ['s01','s23','s4','s5','s6']; }
/* Строим план из ответов. Этапы, пройденные до Fitova или не нужные, пропускаем */
function seedPlanProf(p){
 const pr = p.prof, D = profDur(pr), ST = profStages(pr), T = profPlanT(pr), start = pr.start||today();
 p.tasks = []; let prev = null, first = true, cmConcept = null;
 profOrder(pr).forEach(sid=>{
  if(ST[sid] || !D[sid] || !T[sid]) return;
  const s = STAGES.find(x=>x.id===sid), Dd = Math.max(3,D[sid]);
  const sum = {id:uid(),name:L('Этап ','Stage ')+s.n+'. '+tx(s.t),par:'',pred:[],pct:0,stg:sid};
  p.tasks.push(sum);
  let items = T[sid].slice();
  if(sid==='s23' && hasP(pr,'concept') && pr.route!=='dnb') items = items.filter(x=>x[1]!=='Concept design');
  if(sid==='s5' && hasP(pr,'works')) items = items.filter(x=>x[1]!=='Mobilisation');
  const seq = items.filter(x=>!x[3]||x[3]==='end'), tot = seq.reduce((a,x)=>a+x[2],0)||1;
  let last = prev, chain = [], ends = []; const entry = prev;
  items.forEach(it=>{
   const t = {id:uid(),name:EN()?it[1]:it[0],par:sum.id,dur:Math.max(1,Math.round(Dd*it[2]/(it[3]&&it[3]!=='end'?1:tot))),pred:[],pct:0,who:''};
   if(it[3]==='par'){ t.pred = chain.length ? [chain[Math.max(0,chain.length-2)]] : (last?[last]:[]); if(!t.pred.length) t.start = start; ends.push(t.id); }
   else if(it[3]==='ll'){ t.pred = entry?[entry]:[]; if(!t.pred.length) t.start = start; t.dur = Math.max(14,Math.round(Dd*it[2])); }
   else if(it[3]==='end'){ const ll = p.tasks.find(x=>x.par===sum.id && x.name===(EN()?'Order furniture and equipment':'Заказ мебели и оборудования')); t.pred = [chain[chain.length-1]].concat(ll?[ll.id]:[]).filter(Boolean); ends.push(t.id); }
   else { if(last) t.pred = [last]; else t.start = start; chain.push(t.id); last = t.id; }
   if(first && !t.pred.length && !t.start) t.start = start;
   p.tasks.push(t);
   if(sid==='s23' && it[1]==='Concept design') cmConcept = t.id;
  });
  first = false;
  const endIds = [last].concat(ends).concat(p.tasks.filter(x=>x.par===sum.id && x.name===(EN()?'Furniture, IT and equipment installation':'Монтаж мебели, ИТ и оборудования')).map(x=>x.id)).filter((v,i,a)=>v&&a.indexOf(v)===i);
  const msName = sid==='s6' ? (pr.work==='move'?L('Переезд завершён','Move complete'):L('Акт приёмки','Taking-over certificate')) : L('Контрольная точка ','Stage gate ')+s.n;
  const ms = {id:uid(),name:msName,par:sum.id,ms:true,pred:endIds,pct:0};
  p.tasks.push(ms); prev = ms.id;
  if(pr.route==='cm' && sid==='s23' && cmConcept) prev = cmConcept;
 });
 SC = null;
 return p;
}
/* Всё из ответов: паспорт, этапы, план, бюджет, реестры. silent: для предпросмотра */
function profBuild(p,opt){
 opt = opt||{}; const pr = profNorm(p.prof); const x = {};
 p.name = pr.name || p.name;
 p.type = pr.work==='move' ? 'relocation' : pr.work==='newb' ? 'newbuild' : pr.use==='office' ? 'office' : pr.use==='home' ? 'residence' : pr.work==='other' ? 'other' : 'fitout';
 p.pass.model = pr.route==='dnb' ? 'dnb' : 'sep';
 p.pass.form = pr.form==='tbd' ? (p.pass.form||'FIDIC Red 2017') : pr.form;
 p.pass.cur = pr.cur||'AED';
 p.pass.start = pr.start||today();
 if(!p.pass.scope) p.pass.scope = profScope(pr);
 const ST = profStages(pr);
 STAGES.forEach(s=>{ const st = p.st[s.id]; delete st.pre; delete st.na; if(ST[s.id]==='pre') st.pre = 1; if(ST[s.id]==='na') st.na = 1; });
 if(opt.plan!==false){ seedPlanProf(p); }
 const sc = p.tasks.length ? sched(p) : null, D = profDur(pr);
 x.typ = profOrder(pr).filter(s=>!ST[s]).reduce((a,s)=>a+(D[s]||0),0);
 x.end = sc && sc.end ? sc.end : addDays(p.pass.start,x.typ);
 p.pass.end = pr.target || x.end;
 x.tight = pr.target && x.end>pr.target ? diff(pr.target,x.end) : 0;
 p.pass.resP = profCont(pr);
 const rt = profRate(pr);
 x.rate = rt;
 if(pr.bmode==='known' && num(pr.budget)>0){ p.pass.budget = num(pr.budget); if(rt && rt.fx){ x.lowBudget = num(pr.budget)*(1-p.pass.resP/100) < rt.lo*rt.fx; } }
 else if(rt && rt.fx){ const base = rt[pr.band==='lo'?'lo':pr.band==='hi'?'hi':'mid']*rt.fx; p.pass.budget = Math.round(base/(1-p.pass.resP/100)/1000)*1000; }
 if(opt.cost!==false){ p.cost = []; if(num(p.pass.budget)>0){ const base = num(p.pass.budget)*(1-num(p.pass.resP)/100); profLines(pr).forEach(l=>p.cost.push({id:uid(),name:tx(l[0]),budget:Math.round(base*l[1]/100),committed:'',fc:'',note:''})); } }
 const tm = pr.team||{}; Object.keys(tm).forEach(r=>{ const v = String(tm[r]||'').trim(); if(!v) return; const m = p.pass.team.find(t=>t.role===r); if(m){ if(r==='designer'||r==='contractor'){ if(!m.org) m.org = v; } else if(!m.name) m.name = v; } });
 if(opt.seeds!==false){
  const has = (k,t) => p.reg[k].some(r=>String(r.text||'').toLowerCase()===String(t).toLowerCase());
  const s23 = sc ? (()=>{ const sm = p.tasks.find(t=>t.stg==='s23'); return sm && sc.T[sm.id] ? sc.T[sm.id].ef : ''; })() : '';
  profPermits(pr).forEach(a=>{ if(has('permits',a[0])) return; pushRec(p,REGK.permits,newRec(p,REGK.permits,{text:a[0],org:a[1],state:hasP(pr,'permits')?'got':'prep',due:s23||addDays(p.pass.start,60)})); });
  profRisks(pr,x).forEach(r=>{ if(has('risks',r.text)) return; pushRec(p,REGK.risks,newRec(p,REGK.risks,{text:r.text,kind:'threat',p:r.p,i:r.i,resp:'mitigate',measure:r.measure})); });
 }
 p.prof.made = p.prof.made || today();
 SC = null;
 return x;
}
function profScope(pr){
 const a = m2of(pr), ar = a ? fmtN(Math.round(pr.unit==='ft2'?num(pr.area):a))+(pr.unit==='ft2'?' sq ft':' m²') : '';
 return [pf('work',pr.work), pr.work==='fitout'?pf('cond',pr.cond):'', pf('use',pr.use), ar, num(pr.people)?pr.people+L(' человек',' people'):'', L('отделка: ','finish: ')+pf('fin',pr.fin).toLowerCase()].filter(Boolean).join(', ');
}
function profLabel(p){
 const pr = p.prof; if(!pr) return el('type',p.type);
 const a = m2of(pr), w = pr.work, U = {office:['офис','Office'],home:['дом','Home'],retail:['магазин','Shop'],fnb:['ресторан','Restaurant'],hotel:['гостиница','Hotel'],health:['клиника','Clinic'],edu:['школа','School'],indus:['склад','Warehouse'],other:['другое','Other']}, u = tx(U[pr.use]||U.other);
 const what = w==='move' ? (EN()?u+' move':'Переезд: '+u) : w==='newb' ? (EN()?'New build: '+u.toLowerCase():'Новое здание: '+u) : (EN() ? u+(w==='refurb'?' refurbishment':' fit-out') : (w==='refurb'?'Ремонт: ':'Отделка: ')+u);
 return what+(a?', '+fmtN(Math.round(pr.unit==='ft2'?num(pr.area):a))+(pr.unit==='ft2'?' sq ft':' m²'):'');
}
/* Почему так: список «что получилось и откуда» */
function profBasis(p){
 const pr = p.prof; if(!pr) return [];
 const D = profDur(pr), ST = profStages(pr), rt = profRate(pr), out = [], A = (t,v,why) => out.push([t,v,why]);
 const wk = d => Math.round(d/7)+L(' нед.',' wk');
 A(L('Вид проекта','Project type'), esc(profLabel(p)), L('Из ваших ответов: вид работ ','From your answers: work ')+qt(pf('work',pr.work))+L(' и назначение ',' and use ')+qt(pf('use',pr.use))+'.');
 const ord = profOrder(pr).map(s=>{ const st = STAGES.find(x=>x.id===s); return tx(st.t)+' '+(ST[s]==='pre'?L('(уже сделано)','(already done)'):ST[s]==='na'?L('(не нужен)','(not needed)'):wk(D[s])); });
 A(L('Этапы и порядок','Stages and order'), ord.join(' → '), (pr.route==='dnb'?L('Схема «проектирование и стройка»: подрядчик выбирается до проекта. ','Design and build: the contractor is chosen before the design. '):'')+(Object.keys(ST).length?L('Пройденные этапы отмечены по ответу «что уже сделано». ','Stages already done come from your answer on what exists. '):'')+L('Длительности по площади ','Durations from the area ')+(m2of(pr)?fmtN(Math.round(m2of(pr)))+' m²':L('(не указана, взята типовая)','(not given, a typical one is used)'))+(pr.work==='move'?L('. Оценка по опыту: переезд 2–4 месяца.','. Rule of thumb: a move takes 2 to 4 months.'):pr.work==='newb'?L(', классу отделки и назначению. Оценка по опыту для ОАЭ: стройка виллы около года, здания от 1,5 до 3 лет.',', finish level and use. UAE rule of thumb: a villa takes about a year to build, a building 1.5 to 3 years.'):L(', классу отделки и назначению. Ориентиры по Дубаю: офис 100–280 м² это 10–16 недель от утверждения проекта до сдачи, от 465 м² с мебелью на заказ 20–28 недель (Officemaster). Офис 4 000 м² у нас выходит около 9 месяцев с проектом и тендером.',', finish level and use. Dubai benchmarks: a 100–280 m² office takes 10–16 weeks from design sign-off to handover, 465 m² and up with bespoke joinery 20–28 weeks (Officemaster). A 4,000 m² office comes out at about 9 months here including design and tender.')));
 const tot = profOrder(pr).filter(s=>!ST[s]).reduce((a,s)=>a+(D[s]||0),0);
 A(L('Сдача','Handover'), fd(p.pass.end), pr.target ? (L('Ваша дата. ','Your date. ')+(pr.why!=='none'?L('Причина: ','Reason: ')+pf('why',pr.why).toLowerCase()+'. ':'')+L('Обычный срок для такого проекта около ','A typical duration for this project is about ')+wk(tot)+'.') : L('Своей даты нет, поэтому сдача посчитана: старт плюс обычный срок ','No fixed date, so handover is calculated: start plus a typical ')+wk(tot)+'.');
 if(pr.bmode==='known' && num(pr.budget)>0) A(L('Бюджет','Budget'), money(pr.budget,p), L('Ваша цифра. ','Your figure. ')+(rt&&rt.fx?L('Для сравнения, рынок: ','For comparison, the market: ')+short(rt.lo*rt.fx,p)+' – '+short(rt.hi*rt.fx,p)+'. ':''));
 else if(rt && rt.fx) A(L('Бюджет','Budget'), money(p.pass.budget,p), L('Оценка: ','Estimate: ')+(rt.per==='person'?fmtN(num(pr.people))+L(' чел. × ',' people × '):fmtN(Math.round(m2of(pr)))+' m² × ')+fmtN(Math.round(rt.rate*rt.fx))+' '+(pr.cur||'AED')+(rt.per==='person'?L(' за человека',' per person'):L(' за м²',' per m²'))+L(' плюс резерв. ',' plus contingency. ')+L('Источник: ','Source: ')+esc(rt.src)+'.');
 else A(L('Бюджет','Budget'), num(p.pass.budget)?money(p.pass.budget,p):L('не задан','not set'), rt&&!rt.fx?L('Ориентиры есть только в AED, USD и SAR. Введите бюджет сами.','Benchmarks exist only in AED, USD and SAR. Enter the budget yourself.'):L('Нет площади для оценки. Укажите площадь или бюджет.','No area to estimate from. Enter the area or a budget.'));
 A(L('Резерв','Contingency'), profCont(pr)+'%', L('Чем меньше готово, тем больше резерв: ','The less is done, the larger the contingency: ')+profContWhy(pr)+'.');
 A(L('Статьи бюджета','Budget lines'), profLines(pr).map(l=>tx(l[0])+' '+l[1]+'%').join(', '), profLinesSrc(pr));
 const pm = profPermits(pr); if(pm.length) A(L('Разрешения','Permits'), pm.map(x=>x[0]).join(', '), L('По месту: ','From the location: ')+pf('loc',pr.loc)+L('. Порядок для ОАЭ: сначала разрешение владельца здания, потом орган, пожарная безопасность, в конце сертификат. Проверьте у органа.','. UAE order: landlord NOC first, then the authority, fire safety, completion certificate last. Confirm with the authority.'));
 A(L('Реестры','Registers'), REG.filter(r=>regState(p,r.k).on).length+L(' сейчас, ',' now, ')+REG.filter(r=>!regState(p,r.k).on && !regState(p,r.k).na).length+L(' позже по этапам',' later by stage'), L('Семь из PMBOK 8 (решения, риски, проблемы, изменения, стороны, коммуникации, уроки) нужны всегда. Остальные из практики администрирования договора и стройки включаются, когда до них доходит проект.','Seven come from PMBOK 8 (decisions, risks, issues, changes, stakeholders, communications, lessons) and are always on. The others come from contract and site practice and switch on when the project reaches them.'));
 return out;
}
/* ---------- Мастер ---------- */
let WZ = null;
const WZSTEPS = () => [L('Что за проект','What'),L('Где и какой','Where and size'),L('Что уже есть','What exists'),L('Сроки','Dates'),L('Деньги','Money'),L('Договор и команда','Contract and team'),L('Проверка','Review')];
function wzStart(p){
 if(p){ if(S.draftE && S.draftE.pid===p.id) WZ = S.draftE; else { const pr = JSON.parse(JSON.stringify(p.prof || profFromProject(p))); WZ = {pr,step:p.prof?6:0,pid:p.id}; } }
 else WZ = S.draft && S.draft.pr ? S.draft : {pr:profDefault(),step:0,pid:null};
 go('new');
}
/* Черновик мастера хранится на устройстве при каждом изменении: можно уйти и вернуться */
function wzSave(){ if(!WZ) return; WZ.at = Date.now(); if(WZ.pid) S.draftE = WZ; else S.draft = WZ; saveLocal(); }
function wzDrop(){ if(WZ && WZ.pid) delete S.draftE; else delete S.draft; WZ = null; saveLocal(); }
function profFromProject(p){
 const pr = profDefault(); pr.name = p.name;
 pr.work = p.type==='newbuild'?'newb':p.type==='relocation'?'move':p.type==='other'?'other':'fitout';
 pr.use = p.type==='residence'?'home':'office';
 pr.route = p.pass.model==='dnb'?'dnb':'trad'; pr.form = p.pass.form||'tbd'; pr.cur = p.pass.cur||'AED';
 pr.start = p.pass.start||today(); pr.target = p.pass.end||'';
 if(num(p.pass.budget)>0){ pr.bmode = 'known'; pr.budget = num(p.pass.budget); }
 return pr;
}
function wzTmp(){
 const pr = JSON.parse(JSON.stringify(WZ.pr));
 const t = blankProject({name:pr.name||L('Новый проект','New project')}); t.prof = pr; t.reg.comms = [];
 const x = profBuild(t); return {t,x};
}
const wzOpt = (k,v,title,sub,on) => '<button type="button" class="wzo'+(on?' on':'')+'" data-wz="'+k+'" data-v="'+esc(v)+'"><b>'+esc(title)+'</b>'+(sub?'<small>'+esc(sub)+'</small>':'')+'</button>';
const wzOpts = (k,keys,cur,desc) => '<div class="wzg">'+keys.map(v=>wzOpt(k,v,pf(k,v),desc?pf(k,v,2):'',cur===v)).join('')+'</div>';
const wzIn = (k,label,val,o) => { o = o||{}; return '<label class="fld"><span>'+label+'</span>'+(o.ta?'<textarea data-wzi="'+k+'" rows="'+(o.rows||3)+'" placeholder="'+esc(o.ph||'')+'">'+esc(val||'')+'</textarea>':'<input type="'+(o.type||'text')+'" data-wzi="'+k+'"'+(o.num?' inputmode="decimal" data-n="1"':'')+' value="'+esc(o.num?fmtN(val):(val||''))+'" placeholder="'+esc(o.ph||'')+'">')+(o.hint?'<div class="hint">'+o.hint+'</div>':'')+'</label>'; };
function vWizard(){
 if(!WZ) WZ = S.draft && S.draft.pr ? S.draft : {pr:profDefault(),step:0,pid:null};
 const pr = profNorm(WZ.pr), st = WZ.step, steps = WZSTEPS(), ep = WZ.pid ? S.projects.find(x=>x.id===WZ.pid) : null;
 nav(ep?L('Настройка проекта','Project setup'):L('Новый проект','New project'), ep?['p-'+ep.id,L('Проект','Project')]:['',L('Проекты','Projects')]);
 let h = '<div class="hero"><div><h1>'+(ep?L('Настройка проекта','Project setup'):L('Новый проект','New project'))+'</h1><p class="lead">'+L('Введите всё, что уже известно. Чего не знаете, пропускайте. Этапы, сроки, план, бюджет, реестры, разрешения и риски Fitova построит из ответов и покажет, откуда каждая цифра.','Enter everything you already know. Skip what you do not know. Fitova builds the stages, dates, plan, budget, registers, permits and risks from your answers and shows where every figure comes from.')+'</p><p class="wzsave">'+ic('check')+L('Ответы сохраняются сами. Можно уйти и вернуться, ничего не пропадёт.','Answers save automatically. You can leave and come back, nothing is lost.')+(WZ.pr.name||WZ.step||Object.keys(WZ.pr.have||{}).length?' <button type="button" class="lnk" data-wza="reset">'+L('Начать заново','Start over')+'</button>':'')+'</p></div></div>';
 h += '<div class="wzsteps">'+steps.map((s,i)=>'<button type="button" class="'+(i===st?'on':i<st?'ok':'')+'" data-wza="step" data-v="'+i+'"><i>'+(i<st?ic('check'):i+1)+'</i><span>'+esc(s)+'</span></button>').join('')+'</div>';
 let b = '';
 if(st===0){
  b += '<div class="group">'+wzIn('name',L('Название','Name'),pr.name,{ph:L('Например, офис на 12 этаже','For example, level 12 office')})+'</div>';
  if(AI) b += '<h2>'+L('Опишите своими словами','Describe it in your own words')+'</h2><div class="group">'+wzIn('desc',L('Что, где, площадь, сроки, бюджет, что уже готово. Помощник заполнит ответы, вы проверите.','What, where, area, dates, budget, what is ready. The assistant fills in the answers, you check them.'),pr.desc,{ta:1,rows:4})+'<div style="padding:0 16px 14px"><button type="button" class="btn sec" data-wza="ai">'+ic('spark')+L('Заполнить из описания','Fill in from the description')+'</button></div></div>';
  b += '<h2>'+L('Какие работы','What kind of work')+'</h2>'+wzOpts('work',Object.keys(PF.work),pr.work,1);
  if(pr.work==='fitout') b += '<h2>'+L('В каком состоянии помещение сейчас','What condition is the space in now')+'</h2>'+wzOpts('cond',Object.keys(PF.cond),pr.cond,1);
  b += '<h2>'+L('Для чего','What is it for')+'</h2>'+wzOpts('use',Object.keys(PF.use),pr.use,0);
  b += '<p class="foot" style="text-align:left">'+L('Это два разных вопроса: «офис» это назначение, а «отделка» это вид работ. Офис бывает и отделкой, и новым зданием, и переездом.','These are two separate questions: office is the use, fit-out is the kind of work. An office can be a fit-out, a new building or a move.')+'</p>';
 }
 if(st===1){
  b += '<h2>'+L('Где','Where')+'</h2><div class="group"><label class="fld"><span>'+L('Место определяет, какие разрешения нужны и у кого','The location decides which permits are needed and from whom')+'</span><select data-wzs="loc">'+Object.keys(PF.loc).map(k=>'<option value="'+k+'"'+(pr.loc===k?' selected':'')+'>'+esc(pf('loc',k))+'</option>').join('')+'</select></label></div>';
  b += '<h2>'+L('Размер','Size')+'</h2><div class="group">'+wzIn('area',L('Площадь','Area'),pr.area,{num:1,ph:pr.use==='home'?'250':'1200',hint:L('Если не знаете точно, укажите примерно. От площади считаются сроки и бюджет.','An approximate figure is fine. Dates and budget are calculated from it.')})+'<div class="fld"><span>'+L('Единицы','Units')+'</span>'+'<div class="seg">'+[['m2','m²'],['ft2','sq ft']].map(o=>'<button type="button" data-wz="unit" data-v="'+o[0]+'" class="'+(pr.unit===o[0]?'on':'')+'">'+o[1]+'</button>').join('')+'</div></div>'+(['office','edu','health','other'].includes(pr.use)||pr.work==='move'?wzIn('people',L('Сколько человек','How many people'),pr.people,{num:1,ph:'120'}):'')+'</div>';
  if(pr.work!=='move') b += '<h2>'+L('Класс отделки','Finish level')+'</h2>'+wzOpts('fin',Object.keys(PF.fin),pr.fin,1);
  if(pr.work!=='newb' && pr.work!=='move') b += '<h2>'+L('Здание работает во время работ','The building is in use during the works')+'</h2><div class="wzg">'+wzOpt('occ','1',L('Да','Yes'),L('Соседи, управляющая компания, правила по шуму и доступу','Neighbours, building management, rules on noise and access'),!!pr.occ)+wzOpt('occ','0',L('Нет','No'),L('Здание пустое или отдельное','The building is empty or standalone'),!pr.occ)+'</div>';
 }
 if(st===2){
  b += '<p class="lead">'+L('Отметьте, что уже сделано до сегодняшнего дня. Эти этапы Fitova не будет планировать заново.','Tick what is already done as of today. Fitova will not plan these stages again.')+'</p><div class="wzg">'+Object.keys(PF.have).filter(k=>!(pr.work==='move'&&(k==='concept'||k==='design'))).map(k=>'<button type="button" class="wzo chkb'+(hasP(pr,k)?' on':'')+'" data-wz="have" data-v="'+k+'"><span class="box">'+CHECK+'</span><b>'+esc(pf('have',k))+'</b></button>').join('')+'</div>';
  b += '<p class="foot" style="text-align:left">'+L('Одно следует из другого: если готов рабочий проект, значит есть и концепция, и задание.','One implies the other: a detailed design means the concept and brief exist too.')+'</p>';
 }
 if(st===3){
  b += '<div class="group">'+wzIn('start',L('Старт работы в Fitova','Start in Fitova'),pr.start,{type:'date'})+wzIn('target',L('Объект нужен готовым к','Space must be ready by'),pr.target,{type:'date',hint:L('Оставьте пустым, если жёсткой даты нет. Тогда Fitova посчитает обычный срок.','Leave empty if there is no fixed date. Fitova then calculates a typical duration.')})+'</div>';
  if(pr.target) b += '<h2>'+L('Почему именно эта дата','Why this date')+'</h2>'+wzOpts('why',Object.keys(PF.why),pr.why,0);
 }
 if(st===4){
  const rt = profRate(pr), cur = pr.cur||'AED';
  b += '<div class="group"><label class="fld"><span>'+L('Валюта','Currency')+'</span><select data-wzs="cur">'+['AED','USD','EUR','GBP','SAR','₽'].map(c=>'<option'+(c===cur?' selected':'')+'>'+c+'</option>').join('')+'</select></label></div>';
  b += '<h2>'+L('Бюджет','Budget')+'</h2><div class="wzg">'+wzOpt('bmode','known',L('Бюджет уже есть','I have a budget'),L('Введу сумму','I will enter the amount'),pr.bmode==='known')+wzOpt('bmode','est',L('Оцените по рынку','Estimate from the market'),L('По площади, назначению и классу отделки','From area, use and finish level'),pr.bmode!=='known')+'</div>';
  if(pr.bmode==='known') b += '<div class="group mt">'+wzIn('budget',L('Бюджет вместе с резервом, ','Budget including contingency, ')+cur,pr.budget,{num:1})+'</div>';
  if(rt && rt.fx){
   const f = v => short(v*rt.fx,{pass:{cur}});
   b += '<h2>'+L('Ориентир по рынку, без резерва','Market benchmark, before contingency')+'</h2><div class="wzg">'+[['lo',L('Экономно','Lean'),f(rt.lo)],['mid',L('Средне','Typical'),f(rt.mid)],['hi',L('С запасом','Generous'),f(rt.hi)]].map(o=>pr.bmode==='known'?'<div class="wzo"><b>'+o[2]+'</b><small>'+o[1]+'</small></div>':wzOpt('band',o[0],o[2],o[1],(pr.band||'mid')===o[0])).join('')+'</div><p class="foot" style="text-align:left">'+L('Ставка ','Rate ')+fmtN(Math.round(rt.rate*rt.fx))+' '+cur+(rt.per==='person'?L(' на человека',' per person'):L(' за м²',' per m²'))+L(', всё включено, без НДС. ',', all in, excluding VAT. ')+esc(rt.src)+'.</p>';
  } else if(rt && !rt.fx) b += '<div class="note mt">'+L('Ориентиры есть в AED, USD и SAR. Для ','Benchmarks exist in AED, USD and SAR. For ')+esc(cur)+L(' введите бюджет сами.',' enter the budget yourself.')+'</div>';
  else b += '<div class="note mt">'+L('Для оценки нужна площадь на шаге «Где и какой».','The estimate needs the area from the Where and size step.')+'</div>';
  b += '<div class="note mt">'+L('Резерв на непредвиденное: ','Contingency: ')+'<b>'+profCont(pr)+'%</b>, '+profContWhy(pr)+'.</div>';
 }
 if(st===5){
  b += '<h2>'+L('Как выбираем подрядчика','How the contractor is engaged')+'</h2>'+wzOpts('route',Object.keys(PF.route),pr.route,1);
  b += '<div class="group mt"><label class="fld"><span>'+L('Форма договора','Contract form')+'</span><select data-wzs="form"><option value="tbd"'+(pr.form==='tbd'?' selected':'')+'>'+L('Ещё не решили','Not decided yet')+'</option>'+eopts('form').map(o=>'<option value="'+esc(o[0])+'"'+(pr.form===o[0]?' selected':'')+'>'+esc(o[1])+'</option>').join('')+'</select><div class="hint">'+L('От формы зависят сроки уведомлений и претензий.','The form sets notice and claim periods.')+'</div></label></div>';
  b += '<h2>'+L('Кто уже известен','Who is known')+'</h2><div class="group">'+wzIn('team.owner',roleName('owner'),pr.team.owner)+wzIn('team.pm',roleName('pm'),pr.team.pm)+wzIn('team.designer',L('Проектировщик, компания','Designer, company'),pr.team.designer)+wzIn('team.contractor',L('Подрядчик, компания','Contractor, company'),pr.team.contractor)+'</div>';
 }
 if(st===6){
  const {t,x} = wzTmp(), bs = profBasis(t);
  b += '<p class="lead">'+L('Вот что получится. Справа причина и источник. Любую цифру можно поправить потом.','This is what you get. The reason and source are next to each item. Any figure can be changed later.')+'</p>';
  b += journey(t);
  b += '<div class="group mt bas">'+bs.map(r=>'<div class="row" style="cursor:default"><span class="tx"><small>'+r[0]+'</small><b>'+r[1]+'</b><small>'+r[2]+'</small></span></div>').join('')+'</div>';
  const pm = t.reg.permits, rk = t.reg.risks;
  b += '<h2>'+L('Риски с самого начала, ','Risks from the start, ')+rk.length+'</h2><div class="group">'+rk.map(r=>srow(esc(recTitle(r)),esc(r.measure),'<span class="pill '+riskCls(riskScore(r),r)+'">'+riskScore(r)+'</span>')).join('')+'</div>';
  if(pm.length) b += '<h2>'+L('Разрешения, ','Permits, ')+pm.length+'</h2><div class="group">'+pm.map(r=>srow(esc(r.text),esc(r.org))).join('')+'</div>';
  b += '<h2>'+L('План, ','Plan, ')+t.tasks.filter(z=>!z.ms&&z.par).length+L(' задач',' tasks')+'</h2><div class="group">'+t.tasks.filter(z=>!z.par).map(z=>{ const s = sched(t).T[z.id]; return srow(esc(z.name),fd(s.es)+' → '+fd(s.ef)+' · '+Math.round((diff(s.es,s.ef)+1)/7)+L(' нед.',' wk')); }).join('')+'</div>';
  SC = null;
  if(ep) b += '<h2>'+L('Что обновить в проекте','What to update in the project')+'</h2><div class="group">'+[['plan',L('Пересобрать план','Rebuild the plan'),ep.tasks.some(z=>num(z.pct)>0)||ep.base?L('В плане уже есть выполнение или базовый план, он заменится','The plan already has progress or a baseline, it will be replaced'):''],['cost',L('Пересобрать статьи бюджета','Rebuild budget lines'),(ep.reg.invoices||[]).length?L('Есть счета, их привязка к статьям потеряется','There are invoices, their line links will be lost'):''],['seeds',L('Добавить недостающие разрешения и риски','Add missing permits and risks'),'']].map(o=>{ const on = (WZ.ap||{})[o[0]]!==false && !((WZ.ap||{})[o[0]]===undefined && o[2]); return '<button type="button" class="chk'+(on?' on':'')+'" data-wz="ap" data-v="'+o[0]+'"><span class="box">'+CHECK+'</span><span class="tx"><b>'+o[1]+'</b>'+(o[2]?'<small>'+o[2]+'</small>':'')+'</span></button>'; }).join('')+'</div>';
 }
 let side = '';
 if(st<6){ const {t,x} = wzTmp(); SC = null; const rt = x.rate; const ST = profStages(t.prof), D = profDur(t.prof);
  side = '<div class="card wzpv"><h3><span class="hl">'+ic('spark')+L('Получается','So far')+'</span></h3>'+
   '<div class="wzk"><small>'+L('Сдача','Handover')+' <button type="button" class="lnk" data-wza="step" data-v="3">'+L('изменить','change')+'</button></small><b>'+fd(t.pass.end)+'</b><span>'+(x.tight?'<span class="cr">'+L('короче обычного на ','shorter than typical by ')+Math.round(x.tight/7)+L(' нед.',' wk')+'</span>':L('обычно ','typically ')+Math.round(x.typ/7)+L(' нед. от старта',' wk from start'))+'</span></div>'+
   '<div class="wzk"><small>'+L('Бюджет','Budget')+' <button type="button" class="lnk" data-wza="step" data-v="4">'+L('изменить','change')+'</button></small><b>'+(num(t.pass.budget)?short(t.pass.budget,t):L('нужна площадь','needs the area'))+'</b><span>'+L('резерв ','contingency ')+t.pass.resP+'%'+(x.lowBudget?' · <span class="cr">'+L('ниже рынка','below market')+'</span>':'')+'</span></div>'+
   '<div class="mini">'+profOrder(t.prof).map(s=>{ const S_ = STAGES.find(z=>z.id===s); return '<div class="wzst"><span>'+esc(tx(S_.t))+'</span><small>'+(ST[s]==='pre'?L('сделано','done'):ST[s]==='na'?L('не нужен','not needed'):Math.round(D[s]/7)+L(' нед.',' wk'))+'</small></div>'; }).join('')+'</div>'+
   '<p class="foot" style="text-align:left;margin:8px 0 0">'+t.reg.permits.length+L(' разрешений, ',' permits, ')+t.reg.risks.length+L(' рисков, ',' risks, ')+t.tasks.filter(z=>!z.ms&&z.par).length+L(' задач',' tasks')+'</p></div>';
 }
 h += '<div class="wzw"><div class="wzm">'+b+'<div class="btns two wzb">'+(st>0?'<button type="button" class="btn sec" data-wza="back">'+L('Назад','Back')+'</button>':'<a class="btn sec" href="#'+(ep?'p-'+ep.id:'')+'">'+L('Отмена','Cancel')+'</a>')+(st<6?'<button type="button" class="btn" data-wza="next">'+L('Дальше','Next')+'</button>':'<button type="button" class="btn" data-wza="done">'+(ep?L('Применить','Apply'):L('Создать проект','Create project'))+'</button>')+'</div></div>'+(side?'<div class="wzs">'+side+'</div>':'')+'</div>';
 return h;
}
function wzSet(k,v){
 const pr = WZ.pr;
 if(k==='have'){ pr.have = pr.have||{}; if(pr.have[v]){ delete pr.have[v]; if(v==='brief'){ delete pr.have.concept; delete pr.have.design; } if(v==='concept') delete pr.have.design; if(v==='contractor') delete pr.have.works; } else pr.have[v] = true; return; }
 if(k==='ap'){ WZ.ap = WZ.ap||{}; const cur = document.querySelector('[data-wz="ap"][data-v="'+v+'"]'); WZ.ap[v] = !(cur && cur.classList.contains('on')); return; }
 if(k==='occ'){ pr.occ = v==='1'; return; }
 if(k.startsWith('team.')){ pr.team[k.slice(5)] = v; return; }
 pr[k] = v;
 if(k==='work' && v==='newb') pr.occ = false;
}
document.addEventListener('click',e=>{
 const t = e.target.closest('[data-wz],[data-wza]'); if(!t) return;
 if(t.dataset.wza==='discard'){ delete S.draft; if(WZ && !WZ.pid) WZ = null; saveLocal(); rerender(); toast(L('Черновик удалён','Draft deleted')); return; }
 if(!WZ) return;
 if(t.dataset.wza==='reset'){ sheet(L('Начать заново','Start over'),'<p class="lead" style="margin-top:6px">'+L('Все ответы в этом черновике будут стёрты.','All answers in this draft will be cleared.')+'</p>',()=>{ const pid = WZ.pid; wzDrop(); closeSheet(); if(pid){ const p = S.projects.find(x=>x.id===pid); if(p) wzStart(p); else go(''); } else { WZ = {pr:profDefault(),step:0,pid:null}; render(); } },L('Стереть','Clear')); return; }
 if(t.dataset.wz){ wzSet(t.dataset.wz,t.dataset.v); wzSave(); rerender(); return; }
 const a = t.dataset.wza;
 if(a==='next'){ WZ.step = Math.min(6,WZ.step+1); wzSave(); render(); window.scrollTo(0,0); }
 if(a==='back'){ WZ.step = Math.max(0,WZ.step-1); wzSave(); render(); window.scrollTo(0,0); }
 if(a==='step'){ WZ.step = +t.dataset.v; wzSave(); render(); window.scrollTo(0,0); }
 if(a==='ai') wzAI(t);
 if(a==='done') wzDone();
});
document.addEventListener('input',e=>{
 const t = e.target; if(!WZ || !t.dataset.wzi) return;
 const k = t.dataset.wzi, v = t.value;
 if(k.startsWith('team.')) WZ.pr.team[k.slice(5)] = v; else WZ.pr[k] = t.dataset.n ? (v.trim()===''?'':num(v)) : v;
 if(k==='target' && !v) WZ.pr.why = 'none';
 wzSave(); clearTimeout(wzT); wzT = setTimeout(wzSide,250);
});
document.addEventListener('change',e=>{
 const t = e.target; if(!WZ) return;
 if(t.dataset.wzs){ WZ.pr[t.dataset.wzs] = t.value; wzSave(); rerender(); }
 else if(t.dataset.wzi && (t.type==='date')) rerender();
 else if(t.dataset.wzi && t.dataset.n){ t.value = fmtN(WZ.pr[t.dataset.wzi]); }
});
let wzT = null;
function wzSide(){ const box = $('.wzs'); if(!box || R.sec!=='new') return; const tmp = document.createElement('div'); tmp.innerHTML = vWizard(); const ns = tmp.querySelector('.wzs'); if(ns) box.innerHTML = ns.innerHTML; }
async function wzAI(btn){
 const d = String(WZ.pr.desc||'').trim(); if(!AI || !d){ toast(L('Сначала опишите проект','Describe the project first')); return; }
 btn.disabled = true; btn.innerHTML = ic('spark')+L('Читаю…','Reading…');
 try {
  const keys = k => Object.keys(PF[k]).join('|');
  const j = await AI.json('You fill in a construction project setup form from the owner description. Today is '+today()+'. Return only JSON with the fields you can tell from the text, leave out the rest: {"name":"short project name","work":"'+keys('work')+'","cond":"'+keys('cond')+'","use":"'+keys('use')+'","loc":"'+keys('loc')+'","area":number,"unit":"m2|ft2","people":number,"fin":"'+keys('fin')+'","occ":true,"have":{"brief":true,"site":true,"concept":true,"design":true,"permits":true,"contractor":true,"works":true},"route":"'+keys('route')+'","form":"'+Object.keys(E.form).join('|')+'|tbd","start":"YYYY-MM-DD","target":"YYYY-MM-DD","why":"'+keys('why')+'","budget":number,"cur":"AED|USD|EUR|GBP|SAR","team":{"owner":"","pm":"","designer":"company","contractor":"company"}}. work: fitout is turning an empty unit into a usable space, refurb is redoing a space in use, newb is a new building, move is relocation into a ready space. cond: shell is shell and core, cata is Cat A. In have, include only items the text says are done.\n<description>\n'+d.slice(0,6000)+'\n</description>',{modelTier:'default'});
  const pr = WZ.pr;
  if(j && typeof j==='object'){
   ['name','work','cond','use','loc','unit','fin','route','form','why','cur','start','target'].forEach(k=>{ const v = j[k]; if(v==null||v==='') return; if(PF[k] && !PF[k][v]) return; if(k==='form' && v!=='tbd' && !E.form[v]) return; if((k==='start'||k==='target') && !/^\d{4}-\d\d-\d\d$/.test(v)) return; pr[k] = v; });
   ['area','people'].forEach(k=>{ if(num(j[k])>0) pr[k] = num(j[k]); });
   if(num(j.budget)>0){ pr.budget = num(j.budget); pr.bmode = 'known'; }
   if(typeof j.occ==='boolean') pr.occ = j.occ;
   if(j.have && typeof j.have==='object') Object.keys(PF.have).forEach(k=>{ if(j.have[k]===true) pr.have[k] = true; });
   if(j.team && typeof j.team==='object') ['owner','pm','designer','contractor'].forEach(k=>{ if(j.team[k]) pr.team[k] = String(j.team[k]).slice(0,120); });
   wzSave(); toast(L('Ответы заполнены. Проверьте каждый шаг','Answers filled in. Check each step'));
  }
 } catch(e) { toast(L('Не получилось прочитать описание','Could not read the description')); }
 rerender();
}
function wzDone(){
 const pr = profNorm(WZ.pr);
 if(WZ.pid){
  const p = S.projects.find(x=>x.id===WZ.pid); if(!p){ WZ = null; go(''); return; }
  const snap = JSON.stringify(p), ap = WZ.ap||{};
  const def = k => ap[k]!==undefined ? ap[k] : !(k==='plan' ? (p.tasks.some(z=>num(z.pct)>0)||p.base) : k==='cost' ? (p.reg.invoices||[]).length>0 : false);
  p.prof = pr;
  profBuild(p,{plan:def('plan'),cost:def('cost'),seeds:def('seeds')});
  if(!def('plan')){ SC = null; }
  SC = null; delete S.draftE; save(); WZ = null; go('p-'+p.id+'-setup'); toastUndo(L('Проект обновлён','Project updated'),p.id,snap);
  return;
 }
 const p = blankProject({name:pr.name||L('Новый проект','New project')});
 p.prof = pr; profBuild(p);
 S.projects.push(p); delete S.draft; save(); WZ = null; go('p-'+p.id);
 toast(L('Проект создан. Откуда каждая цифра, видно в разделе «Настройка»','Project created. Where every figure comes from is in Setup'));
}
/* Раздел «Настройка»: ответы и откуда что взялось */
function vSetup(p){
 nav(L('Настройка','Setup'),['p-'+p.id,L('Проект','Project')]);
 let h = '<h1>'+L('Настройка проекта','Project setup')+'</h1>';
 if(!p.prof){
  h += '<p class="lead">'+L('Проект создан до появления настройки. Ответьте на вопросы, и Fitova пересчитает этапы, сроки, бюджет, разрешения и риски. Перед заменой плана и бюджета спросит.','This project was created before setup existed. Answer the questions and Fitova recalculates stages, dates, budget, permits and risks. It asks before replacing the plan and budget.')+'</p><div class="btns"><button class="btn" data-wza0="1">'+L('Ответить на вопросы','Answer the questions')+'</button></div>';
  return h;
 }
 const pr = p.prof;
 h += '<p class="lead">'+L('Ваши ответы и что из них получилось. Если что-то изменилось, поменяйте ответы, Fitova пересчитает.','Your answers and what was built from them. If something changed, update the answers and Fitova recalculates.')+'</p>';
 const ans = [[L('Работы','Work'),pf('work',pr.work)+(pr.work==='fitout'?', '+pf('cond',pr.cond):'')],[L('Назначение','Use'),pf('use',pr.use)],[L('Место','Location'),pf('loc',pr.loc)],[L('Площадь','Area'),num(pr.area)?fmtN(pr.area)+(pr.unit==='ft2'?' sq ft':' m²'):L('не указана','not given')],[L('Класс отделки','Finish level'),pr.work==='move'?NA():pf('fin',pr.fin)],[L('Уже сделано','Already done'),Object.keys(pr.have||{}).filter(k=>pr.have[k]).map(k=>pf('have',k)).join(', ')||L('ничего','nothing')],[L('Схема','Route'),pf('route',pr.route)],[L('Форма договора','Contract form'),pr.form==='tbd'?L('ещё не решили','not decided yet'):el('form',pr.form)],[L('Нужно готовым к','Ready by'),pr.target?fd(pr.target)+(pr.why!=='none'?', '+pf('why',pr.why).toLowerCase():''):L('жёсткой даты нет','no fixed date')]];
 h += '<h2>'+L('Ответы','Answers')+'</h2><div class="group">'+ans.map(a=>srow(esc(a[1]),esc(a[0]))).join('')+'</div><div class="btns"><button class="btn" data-wza0="1">'+L('Изменить ответы','Change answers')+'</button></div>';
 h += '<h2>'+L('Откуда что взялось','Where everything comes from')+'</h2><div class="group bas">'+profBasis(p).map(r=>'<div class="row" style="cursor:default"><span class="tx"><small>'+r[0]+'</small><b>'+r[1]+'</b><small>'+r[2]+'</small></span></div>').join('')+'</div>';
 h += '<p class="foot" style="text-align:left">'+L('Подход: PMBOK 8 требует подстраивать управление под проект (tailoring). Здесь это делается по ответам, а не вручную. Цифры рынка это ориентир, их заменяет смета и цена подрядчика.','Approach: PMBOK 8 asks to tailor project management to the project. Here it is done from your answers instead of by hand. Market figures are a starting point, replaced by the cost estimate and the contractor price.')+'</p>';
 return h;
}
document.addEventListener('click',e=>{ const t = e.target.closest('[data-wza0]'); if(!t) return; const p = P(); if(p) wzStart(p); });

function draftCard(){
 const d = S.draft; if(!d || !d.pr) return '';
 return '<div class="card dcard"><span class="logo">'+ic('plus')+'</span><div class="tx"><b>'+esc(d.pr.name||L('Новый проект без названия','Untitled new project'))+'</b><small>'+L('Черновик, шаг ','Draft, step ')+(d.step+1)+L(' из 7',' of 7')+(d.at?' · '+L('сохранён ','saved ')+fd(iso(new Date(d.at))):'')+'</small></div><div class="dbt"><button class="btn" data-a="new">'+L('Продолжить','Continue')+'</button><button class="btn ghost" data-wza="discard">'+L('Удалить','Delete')+'</button></div></div>';
}
