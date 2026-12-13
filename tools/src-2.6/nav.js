/* 2.6.1: меню как в современных приложениях (claude.ai, Linear): кнопка «Новый проект» сверху, переключатель проекта, частые разделы сверху без заголовка, редкие группы сворачиваются, одноцветные значки, меню сворачивается в полоску значков, на телефоне выезжает слева и есть нижняя панель */
S.ui = S.ui || {};
let navOpen = false, swOpen = false;
const NAVG = () => [[null,['','plan','cost','reg','fidic','meet']],['docs',L('Документы','Documents'),['docs','contract','lay','tpl']],['gov',L('Управление','Manage'),['rep','st','pass','setup','file']]];
function side(){
 const s = $('#side'); if(!s) return;
 const p = R.pid ? P() : null, sec = R.sec||'', rail = !!S.ui.rail && window.innerWidth>=1000;
 document.body.classList.toggle('rail',rail);
 const it = (h,icoH,t,on,extra,attr) => '<a class="sl'+(on?' on':'')+'" href="'+h+'" title="'+esc(t)+'"'+(attr||'')+'>'+icoH+'<span class="st">'+t+'</span>'+(extra||'')+'</a>';
 const ni = k => '<span class="ni">'+ic(k)+'</span>';
 const dr = S.draft && S.draft.pr;
 let h = '<div class="sbt"><a class="brand" href="#" title="Fitova"><span class="logo">'+ic('building')+'</span><span class="st">Fitova</span></a><button class="sbx" data-nav="rail" title="'+(rail?L('Развернуть меню','Expand menu'):L('Свернуть меню','Collapse menu'))+'" aria-label="'+L('Меню','Menu')+'">'+ic('sidebar')+'</button><button class="sbx mclose" data-nav="close" aria-label="'+L('Закрыть','Close')+'">'+ic('x')+'</button></div>';
 h += '<button class="snew" data-a="new" title="'+esc(dr?L('Продолжить новый проект','Continue new project'):L('Новый проект','New project'))+'"><span class="ni">'+ic('plus')+'</span><span class="st">'+(dr?L('Продолжить новый проект','Continue new project'):L('Новый проект','New project'))+'</span></button>';
 h += '<button class="sl" data-ui="pal" title="'+L('Поиск','Search')+'">'+ni('search')+'<span class="st">'+L('Поиск','Search')+'</span><kbd>'+KEYK+'</kbd></button>';
 const inbox = plaudInbox().length;
 h += it('#',ni('home'),L('Все проекты','All projects'),!p && sec!=='about' && sec!=='new',inbox?'<span class="bd" title="Plaud">'+inbox+'</span>':'');
 if(p){
  const cs = curStage(p);
  h += '<div class="psw"><button class="pswb'+(swOpen?' on':'')+'" data-nav="sw" title="'+esc(p.name)+'">'+avatar(p,'si')+'<span class="st"><b>'+esc(p.name)+'</b><small>'+esc(stopped(p)?L('остановлен','stopped'):cs<STAGES.length?L('Этап ','Stage ')+STAGES[cs].n+' · '+tx(STAGES[cs].t):L('завершён','completed'))+'</small></span><span class="chv"><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 6.5L8 3l3.5 3.5M4.5 9.5L8 13l3.5-3.5"/></svg></span></button>';
  if(swOpen) h += '<div class="swl">'+S.projects.map(x=>'<a class="sl'+(x.id===p.id?' on':'')+'" href="#p-'+x.id+'" data-nav="swgo">'+avatar(x,'si')+'<span class="st">'+esc(x.name)+'</span></a>').join('')+'<button class="sl add" data-a="new">'+ni('plus')+'<span class="st">'+L('Новый проект','New project')+'</span></button></div>';
  h += '</div>';
  const H = '#p-'+p.id, now = today(), dls = deadlines(p), odl = dls.filter(x=>x.d<now), od = odl.length, nd = docsOf(p.id).filter(d=>d.st==='q'||d.st==='w').length;
  const secOf2 = x => ((x.h.split('#p-'+p.id)[1]||'').split('-')[1]||'');
  const bySec = {}; odl.forEach(x=>{ const s2 = secOf2(x); bySec[s2] = (bySec[s2]||0)+1; });
  const fid = dls.filter(x=>x.f && x.d<=addDays(now,7)).length;
  const badge = k => !k ? (od?'<span class="bd">'+od+'</span>':'') : k==='docs' ? (nd?'<span class="bd b">'+nd+'</span>':'') : k==='fidic' ? (fid?'<span class="bd'+(bySec.fidic?'':' o')+'">'+fid+'</span>':'') : ['reg','plan','meet'].includes(k) && bySec[k] ? '<span class="bd">'+bySec[k]+'</span>' : '';
  const byK = Object.fromEntries(SECS.map(x=>[x[0],x])), col = S.ui.col||{};
  NAVG().forEach(g=>{
   const ks = (g[0]?g[2]:g[1]).filter(k=>byK[k]);
   const items = ks.map(k=>{ const x = byK[k]; return it(H+(x[0]?'-'+x[0]:''),ni(x[1]),tx(x[3]),sec===x[0],badge(x[0])); }).join('');
   if(!g[0]){ h += '<div class="sgp">'+items+'</div>'; return; }
   const shut = col[g[0]] && !ks.includes(sec), cnt = ks.reduce((a,k)=>a+(badge(k)?1:0),0);
   h += '<div class="sgp"><button class="sgh" data-nav="grp" data-g="'+g[0]+'" aria-expanded="'+(!shut)+'"><span class="st">'+g[1]+'</span>'+(shut&&cnt?'<i class="dotb"></i>':'')+'<span class="chv'+(shut?'':' open')+'">›</span></button>'+(shut?'':items)+'</div>';
  });
 } else if(S.projects.length){
  h += '<div class="sg">'+L('Недавние','Recent')+'</div><div class="sgp">'+S.projects.slice().sort((a,b)=>(b.upd||0)-(a.upd||0)).slice(0,8).map(x=>it('#p-'+x.id,avatar(x,'si'),esc(x.name),false)).join('')+'</div>';
 }
 h += '<div class="sfoot">'+(AI?'<button class="sl" data-ai="toggle" title="'+L('Помощник','Assistant')+'">'+ni('spark')+'<span class="st">'+L('Помощник','Assistant')+'</span></button>':'')+it('#about',ni('help'),L('Правила и стандарты','Rules and standards'),sec==='about')+'<button class="sl" data-a="lang" title="'+L('Язык','Language')+'">'+ni('globe')+'<span class="st">'+L('English','Русский')+'</span></button><div class="ss" title="'+esc(syncText())+'">'+ic(cloudOn()?'cloud':'down')+'<span class="st">'+esc(syncText())+' · '+VER+'</span></div></div>';
 s.innerHTML = h;
 document.body.classList.toggle('navopen',navOpen && window.innerWidth<1000);
 tabbar(p,sec);
}
/* Нижняя панель на телефоне */
function tabbar(p,sec){
 let tb = $('#tabbar');
 if(!tb){ tb = document.createElement('nav'); tb.id = 'tabbar'; tb.setAttribute('aria-label',L('Разделы','Sections')); document.body.appendChild(tb); }
 if(!p){ tb.innerHTML = ''; document.body.classList.remove('hastab'); return; }
 const H = '#p-'+p.id, byK = Object.fromEntries(SECS.map(x=>[x[0],x]));
 const main = ['','plan','reg','cost'];
 tb.innerHTML = main.map(k=>{ const x = byK[k]; return '<a href="'+H+(k?'-'+k:'')+'" class="'+(sec===k?'on':'')+'">'+ic(x[1])+'<span>'+(k===''?L('Обзор','Overview'):k==='plan'?L('План','Plan'):tx(x[3]))+'</span></a>'; }).join('')+'<button type="button" data-nav="open" class="'+(main.includes(sec)?'':'on')+'">'+ic('list')+'<span>'+L('Ещё','More')+'</span></button>';
 document.body.classList.add('hastab');
}
document.addEventListener('click',e=>{
 const t = e.target.closest('[data-nav]'); if(!t) return;
 const a = t.dataset.nav;
 if(a==='rail'){ S.ui.rail = !S.ui.rail; saveLocal(); side(); if(typeof gFitW!=='undefined'){ gFitW = 0; } rerender(); return; }
 if(a==='open'){ navOpen = true; side(); return; }
 if(a==='close'){ navOpen = false; side(); return; }
 if(a==='sw'){ e.preventDefault(); swOpen = !swOpen; side(); return; }
 if(a==='swgo'){ swOpen = false; return; }
 if(a==='grp'){ const g = t.dataset.g; S.ui.col = S.ui.col||{}; S.ui.col[g] = !S.ui.col[g]; saveLocal(); side(); return; }
});
document.addEventListener('click',e=>{ if(!navOpen) return; if(e.target.closest('#side a, #side [data-a], #side [data-ui]') || (!e.target.closest('#side') && !e.target.closest('[data-nav]'))){ navOpen = false; document.body.classList.remove('navopen'); } });
window.addEventListener('hashchange',()=>{ swOpen = false; navOpen = false; });
