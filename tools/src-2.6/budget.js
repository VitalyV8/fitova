/* 2.6.2: сменить бюджет в одном месте. Сумма, резерв, статьи пересчитываются пропорционально */
function budBar(p){
 const pr = p.prof, rt = pr ? profRate(pr) : null;
 const src = pr ? (pr.bmode==='known' && num(pr.budget)>0 ? L('Бюджет введён вами при настройке.','Budget entered by you during setup.') : rt && rt.fx ? L('Бюджет оценён по рынку при настройке.','Budget estimated from the market during setup.') : '') : '';
 return '<div class="budbar"><div><small>'+L('Бюджет проекта с резервом','Project budget with contingency')+'</small><b>'+(num(p.pass.budget)?money(p.pass.budget,p):L('не задан','not set'))+'</b><span>'+L('резерв ','contingency ')+num(p.pass.resP)+'% · '+esc(src)+(pr?' <a href="#p-'+p.id+'-setup">'+L('Откуда','Where from')+'</a>':'')+'</span></div><button class="btn" data-bud="1">'+L('Изменить бюджет','Change budget')+'</button></div>';
}
function openBudget(p){
 const lines = p.cost.length, comm = p.cost.some(l=>num(l.committed)>0) || (p.reg.invoices||[]).length>0;
 let b = '<div class="group"><label class="fld"><span>'+L('Бюджет с резервом, ','Budget including contingency, ')+esc(p.pass.cur||'AED')+'</span><input type="text" inputmode="decimal" id="bd-v" value="'+esc(fmtN(p.pass.budget||''))+'"></label><label class="fld"><span>'+L('Резерв на непредвиденное, %','Contingency, %')+'</span><input type="text" inputmode="decimal" id="bd-r" value="'+esc(String(num(p.pass.resP)))+'"><div class="hint">'+L('Обычно 5–15%. Чем меньше готово, тем больше.','Usually 5 to 15%. The less is done, the more you need.')+'</div></label></div>';
 b += '<div class="group mt"><label class="fld"><span>'+L('Валюта','Currency')+'</span><select id="bd-c">'+['AED','USD','EUR','GBP','SAR','₽'].map(c=>'<option'+(c===(p.pass.cur||'AED')?' selected':'')+'>'+c+'</option>').join('')+'</select></label></div>';
 b += '<div class="group mt"><button type="button" class="chk'+(lines?' on':'')+'" data-tog id="bd-s"><span class="box">'+CHECK+'</span><span class="tx"><b>'+(lines?L('Пересчитать статьи пропорционально','Rescale budget lines proportionally'):L('Разбить на статьи','Split into budget lines'))+'</b><small>'+(comm?L('Подписанные договоры и счета не меняются, только бюджет статей.','Signed contracts and invoices stay, only line budgets change.'):L('Доли статей сохранятся.','Line shares are kept.'))+'</small></span></button></div>';
 sheet(L('Бюджет проекта','Project budget'),b,()=>{
  const snap = JSON.stringify(p), v = num($('#bd-v').value), rp = Math.max(0,Math.min(50,num($('#bd-r').value))), sc = $('#bd-s').classList.contains('on');
  const oldBase = num(p.pass.budget)*(1-num(p.pass.resP)/100);
  p.pass.budget = v; p.pass.resP = rp; p.pass.cur = $('#bd-c').value;
  const nb = v*(1-rp/100);
  if(sc){ if(p.cost.length){ const tot = p.cost.reduce((a,l)=>a+num(l.budget),0)||oldBase; if(tot>0) p.cost.forEach(l=>{ l.budget = Math.round(num(l.budget)/tot*nb); }); } else if(v>0) seedCost(p); }
  if(p.prof){ p.prof.bmode = 'known'; p.prof.budget = v; p.prof.cur = p.pass.cur; }
  save(); closeSheet(); rerender(); toastUndo(L('Бюджет изменён','Budget changed'),p.id,snap);
 },L('Сохранить','Save'));
 setTimeout(()=>{ const i = $('#bd-v'); if(i){ i.focus(); i.select(); } },80);
}
document.addEventListener('click',e=>{ const t = e.target.closest('[data-bud]'); if(!t) return; const p = P(); if(p) openBudget(p); });
