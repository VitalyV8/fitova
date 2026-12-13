/* 2.6: Гантт понятнее. Цвет по этапу, подписи на полосах, две строки шкалы, сворачивание этапов, линия «сегодня», легенда, по умолчанию весь проект на экран */
const GCOL = {s01:'#5856d6',s23:'#0a84ff',s4:'#ff9500',s5:'#1f9d45',s6:'#af52de',s7:'#8e8e93'};
const GPAL = ['#5856d6','#0a84ff','#ff9500','#1f9d45','#af52de','#ff2d55','#30b0c7','#a2845e'];
let gCol = new Set(), gFitW = 0;
function gFit(){ const g = document.querySelector('#app .g2'); if(!g || gZoom) return; const nw = parseFloat(getComputedStyle(g).getPropertyValue('--nw'))||300, w = Math.floor(g.clientWidth-nw-2); if(w>300 && Math.abs(w-(gFitW||0))>3){ gFitW = w; rerender(); } }
window.addEventListener('resize',()=>{ gFitW = 0; });
function gStageColor(p,s){
 const tops = treeOrder(p).filter(t=>!t.par), byId = {}; p.tasks.forEach(t=>byId[t.id]=t);
 const col = {};
 tops.forEach((t,i)=>{ col[t.id] = (t.stg && GCOL[t.stg]) || (()=>{ const m = STAGES.find(st=>new RegExp('^('+L('Этап','Stage')+'|Stage|Этап) '+st.n.replace(/[–-]/g,'[–-]')+'\\b').test(t.name||'')); return m ? GCOL[m.id] : GPAL[i%GPAL.length]; })(); });
 return id => { let t = byId[id]; while(t && t.par) t = byId[t.par]; return t ? col[t.id] : GPAL[0]; };
}
function gantt(p,s,list){
 const now = today(), byId = {}; p.tasks.forEach(t=>byId[t.id]=t);
 const hidden = id => { let t = byId[id]; while(t && t.par){ if(gCol.has(t.par)) return true; t = byId[t.par]; } return false; };
 list = list.filter(t=>!hidden(t.id));
 let a = s.start, b = s.end;
 list.forEach(t=>{ if(t.bs&&t.bs<a) a=t.bs; if(t.bf&&t.bf>b) b=t.bf; });
 if(p.pass.end && p.pass.end>b) b = p.pass.end;
 a = addDays(a,-4); b = addDays(b,12);
 const n = diff(a,b)+1, mob = window.innerWidth<700, NW = mob?150:300;
 const app0 = document.getElementById('app'), cs0 = app0 ? getComputedStyle(app0) : null;
 const avail = gFitW || Math.max(360,(app0?app0.clientWidth-parseFloat(cs0.paddingLeft)-parseFloat(cs0.paddingRight):1000)-NW-4);
 if(!gZoom) setTimeout(gFit,0);
 const px = gZoom ? gZoom : Math.max(.6,avail/n), W = Math.round(n*px);
 const x = d => diff(a,d)*px;
 const MN = EN()?MON[1]:['янв','фев','мар','апр','май','июн','июл','авг','сен','окт','ноя','дек'];
 // шкала: сверху годы или кварталы, снизу месяцы или недели
 let top = '', bot = '', grid = '';
 const d0 = pd(a); d0.setDate(1);
 const monthW = 30.4*px;
 for(let d = new Date(d0); iso(d)<=b; d.setMonth(d.getMonth()+1)){
  const s0 = iso(d)<a ? a : iso(d), xm = x(s0), nx = new Date(d.getFullYear(),d.getMonth()+1,1), xe = Math.min(W,x(iso(nx)));
  if(xe-xm<6) continue;
  if(iso(d)>=a) grid += '<i style="left:'+xm+'px"></i>';
  const qStep = monthW<22;
  if(!qStep) bot += '<span style="left:'+xm+'px;width:'+(xe-xm)+'px">'+(monthW>46?MN[d.getMonth()]:MN[d.getMonth()].slice(0,1))+'</span>';
  else if(d.getMonth()%3===0) bot += '<span style="left:'+xm+'px;width:'+(Math.min(W,x(iso(new Date(d.getFullYear(),d.getMonth()+3,1))))-xm)+'px">Q'+(d.getMonth()/3+1)+'</span>';
  if(d.getMonth()===0 || iso(d)<=a || xm===0){ const ye = Math.min(W,x(iso(new Date(d.getFullYear()+1,0,1)))); top += '<span style="left:'+xm+'px;width:'+(ye-xm)+'px">'+d.getFullYear()+'</span>'; }
 }
 if(px>=6){ bot = ''; const w0 = pd(a); w0.setDate(w0.getDate()-((w0.getDay()+6)%7)); for(let d = new Date(w0); iso(d)<=b; d.setDate(d.getDate()+7)){ const xm = Math.max(0,x(iso(d))); bot += '<span style="left:'+xm+'px;width:'+(7*px)+'px">'+d.getDate()+' '+MN[d.getMonth()]+'</span>'; } }
 const tl = now>=a&&now<=b ? '<i class="gtd" style="left:'+x(now)+'px"></i>' : '';
 const col = gStageColor(p,s);
 let h = '<div class="srow" style="margin-bottom:10px">'+seg('_gz',String(gZoom),[['0',L('Весь проект','Whole project')],['2',L('Месяцы','Months')],['6',L('Недели','Weeks')],['14',L('Дни','Days')]])+(gCol.size?'<button class="tbb" data-gcol="all">'+L('Развернуть всё','Expand all')+'</button>':'<button class="tbb" data-gcol="none">'+L('Свернуть этапы','Collapse stages')+'</button>')+'</div>';
 h += '<div class="gantt g2" style="--nw:'+NW+'px"><div class="gr gh"><div class="gn"><b>'+L('Задача','Task')+'</b><small>'+L('даты и длительность','dates and duration')+'</small></div><div class="gt" style="width:'+W+'px"><div class="gy">'+top+'</div><div class="gm2">'+bot+'</div>'+(tl?'<i class="gtd" style="left:'+x(now)+'px"><em>'+L('Сегодня','Today')+'</em></i>':'')+'</div></div>';
 h += '<div class="gbody"><div class="ggrid" style="left:var(--nw);width:'+W+'px">'+grid+tl+'</div>';
 list.forEach(t=>{
  const r = s.T[t.id]; if(!r||!r.es) return;
  const c = col(t.id), pc = Math.min(100,num(r.sum?r.pct:t.pct)||0), wk = Math.round((diff(r.es,r.ef)+1)/7), dl = t.ms ? fd(r.es) : fd(r.es)+' → '+fd(r.ef)+' · '+(wk>=2?wk+L(' нед.',' wk'):days(diff(r.es,r.ef)+1));
  const late = !r.sum && !t.ms && num(t.pct)<100 && r.ef<now;
  const tog = r.sum ? '<button class="gtg" data-gcol="'+t.id+'" aria-label="'+(gCol.has(t.id)?L('Развернуть','Expand'):L('Свернуть','Collapse'))+'">'+(gCol.has(t.id)?'▸':'▾')+'</button>' : '<span class="gtg0"></span>';
  const name = '<div class="gn'+(r.sum?' sm':'')+'" style="padding-left:'+(6+Math.min(r.lvl,3)*14)+'px">'+tog+'<button class="gnb" data-a="editTask" data-id="'+t.id+'"><b>'+(t.ms?'◆ ':'')+esc(t.name||L('Без названия','Untitled'))+'</b><small>'+esc(r.wbs)+' · '+dl+(late?' · <span class="cr">'+L('просрочено','late')+'</span>':r.crit&&!r.sum?' · <span class="cr">'+L('критическая','critical')+'</span>':'')+'</small></button></div>';
  const base = t.bs&&t.bf&&!r.sum ? '<i class="gb" style="left:'+x(t.bs)+'px;width:'+Math.max(px,(diff(t.bs,t.bf)+1)*px)+'px"></i>' : '';
  const bw = Math.max(px,(diff(r.es,r.ef)+1)*px), lab = r.sum ? esc(t.name||'') : (pc?pc+'%':'');
  let bar;
  if(t.ms) bar = '<i class="gm '+(num(t.pct)>=100?'dn':r.crit?'crit':'')+'" style="left:'+(x(r.es)+px/2-8)+'px;--c:'+c+'"></i><span class="gl" style="left:'+(x(r.es)+px/2+12)+'px">'+fd(r.es)+'</span>';
  else bar = '<i class="gbar2'+(r.sum?' sum':'')+(r.crit&&!r.sum?' crit':'')+(late?' late':'')+'" style="left:'+x(r.es)+'px;width:'+bw+'px;--c:'+c+'"><u style="width:'+pc+'%"></u>'+(r.sum&&bw>lab.length*7.2+20?'<span>'+lab+'</span>':'')+'</i>'+((!r.sum||bw<=lab.length*7.2+20)?'<span class="gl" style="left:'+(x(r.es)+bw+6)+'px">'+(r.sum?lab:(pc?pc+'% · ':'')+(wk>=2?wk+L(' нед.',' wk'):days(diff(r.es,r.ef)+1)))+'</span>':'');
  h += '<div class="gr'+(r.sum?' gsum':'')+'">'+name+'<div class="gt" style="width:'+W+'px">'+base+bar+'</div></div>';
 });
 h += '</div></div>';
 h += '<div class="jxlg glg">'+[...new Set(treeOrder(p).filter(t=>!t.par).map(t=>t.id))].slice(0,8).map(id=>'<span><i class="sw" style="background:'+col(id)+'"></i>'+esc(cut(byId[id].name||'',34))+'</span>').join('')+'<span><i class="sw gcr"></i>'+L('Критический путь','Critical path')+'</span><span><i class="sw gbs"></i>'+L('Базовый план','Baseline')+'</span><span><i class="gm lg"></i>'+L('Веха','Milestone')+'</span></div>';
 h += '<p class="lead mt" style="font-size:15px">'+L('Цвет показывает этап, тёмная часть полосы это выполнено, красная рамка это критический путь, серая линия под полосой это базовый план, красная вертикаль это сегодня. Нажмите на задачу, чтобы изменить её.','Colour shows the stage, the dark part of a bar is progress, a red outline is the critical path, the grey line under a bar is the baseline, the red vertical line is today. Tap a task to change it.')+'</p>';
 return h;
}
document.addEventListener('click',e=>{
 const t = e.target.closest('[data-gcol]'); if(!t) return;
 e.stopPropagation();
 const v = t.dataset.gcol, p = P();
 if(v==='all') gCol.clear();
 else if(v==='none' && p){ const s = sched(p); treeOrder(p).filter(x=>!x.par && s.T[x.id] && s.T[x.id].sum).forEach(x=>gCol.add(x.id)); }
 else { if(gCol.has(v)) gCol.delete(v); else gCol.add(v); }
 rerender();
},true);
