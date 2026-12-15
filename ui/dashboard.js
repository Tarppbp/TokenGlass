'use strict';
const $ = id => document.getElementById(id);
const icons = {
  sidebar:'M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2ZM9 4v16',
  gear:'M9.5 3l.6-1h3.8l.6 2.2 2 .9 2.1-1 2.7 2.9-1.1 2 .8 2 1.5.5v2.7l-2.2.7-.8 1.8.9 2.1-2.8 2.6-2.1-1-1.8.6-.5 1.3H10l-.7-2-2-.9-2 1-2.5-2.8.9-2-1-2-1.4-.6V10l2-.6 1-2-.8-2 2.7-2.6 2.1 1 1.2-.8ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  grid:'M4 3h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm11 0h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM4 14h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1Zm11 0h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1Z',
  folder:'M3 7V5a1 1 0 0 1 1-1h5l2.5 3H20a1.5 1.5 0 0 1 1.5 1.5V18a2 2 0 0 1-2 2H4.5a2 2 0 0 1-2-2V7Zm0 3H21',
  layers:'m12 3 10 5-10 5L2 8Zm-10 9 10 5 10-5M2 16l10 5 10-5',
  sync:'M20 10a8 8 0 0 0-14-4L3 9m0-5v5h5m-4 5a8 8 0 0 0 14 4l3-3m0 5v-5h-5',
  moon:'M20.7 14A9 9 0 0 1 10 3.3 9 9 0 1 0 20.7 14Z',
  sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z',
  mini:'M8 19H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v3m-10 3h9a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1Z',
  expand:'M4 10V4h6m4 16h6v-6M4 4l6 6m4 4 6 6',
  minus:'M4 12h16', maximize:'M6 5h12a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z',
  close:'m5 5 14 14M5 19 19 5', next:'m9 6 6 6-6 6', back:'m15 6-6 6 6 6',
  down:'m6 9 6 6 6-6', up:'m6 15 6-6 6 6', check:'m4 12 5 5L20 6',
  activity:'M2 13h5l3-9 4 16 3-10 2 3h3',
  gauge:'M3 18a10 10 0 1 1 18 0H3Zm9-4 5-5M4 12h1m14 0h1m-8-7v1m-5 2 1 1',
  info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0Zm-10 4v-5m0-3v-.2',
  calendar:'M4 5h16a1 1 0 0 1 1 1v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1Zm-1 5h18M8 3v4m8-4v4',
  clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0Zm-10-6v6l4 2',
  search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0Zm-2 6 6 6',
  cube:'m12 2 9 5v10l-9 5-9-5V7Zm0 20V12L3 7m9 5 9-5M7.5 4.5l9 5',
  video:'M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm5 4 5 3-5 3Z',
  city:'M2 21h20M4 21V6l9-3v18m0-12h7v12M8 9h1m-1 4h1m-1 4h1m7-4h1m-1 4h1',
  code:'m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
  globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2q-9 10 0 20 9-10 0-20Z',
  chip:'M5 5h14v14H5ZM9 9h6v6H9ZM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
};
const icon = key => '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[key]+'"/></svg>';
document.querySelectorAll('[data-icon]').forEach(el => el.outerHTML = icon(el.dataset.icon));
const escapeText = value => String(value).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nf = new Intl.NumberFormat('en-US');
const fmt = n => nf.format(n);
const pct = (x,y) => y && x ? (x/y*100 < .1 ? '<0.1%' : (x/y*100).toFixed(1)+'%') : '0%';
const labels = {all:'累计',today:'今天','12h':'近 12 小时','24h':'近 24 小时','7d':'近 7 天','30d':'近 30 天'};
const durations = {'12h':43200,'24h':86400,'7d':604800,'30d':2592000};
const pages = {home:'用量概览',monitor:'实时监测',projects:'项目排名',models:'模型用量',history:'用量历史'};
const metrics = {total:'Token 总量',fresh:'未缓存输入',cached:'缓存输入',output:'输出',reason:'推理输出'};
const pageState = {page:'home',period:'24h',metric:'total',sort:'total',descending:true,mini:false};
let data = {events:[],projects:{},quota:null,issues:[]};
let lastAttempt=0;
let current, api, version=0, lastCheck=0, scanError='', polling=false, toastTimer, refreshAt=0;
let plotFocus=null, rangeStart=0, rangeEnd=0, now=0, stack=[];
const dark = () => document.documentElement.classList.contains('dark');
const palette = () => dark() ? ['#ff7177','#b8c1d0','#80998f','#cea06b','#b3a2bc','#87919a'] :
  ['#bc3944','#46505e','#62857e','#b28758','#8f7694','#858f97'];
function timeText(epoch,format='time'){
  const date = new Date((epoch+32400)*1000);
  const two = v => String(v).padStart(2,'0');
  const day = two(date.getUTCMonth()+1)+'/'+two(date.getUTCDate());
  const time = two(date.getUTCHours())+':'+two(date.getUTCMinutes());
  if(format==='date') return day;
  if(format==='full') return day+' '+time;
  if(format==='sec') return time+':'+two(date.getUTCSeconds());
  if(format==='long') return (date.getUTCMonth()+1)+' 月 '+date.getUTCDate()+' 日 '+time;
  return time;
}
function compact(n){
  if(n>=1e8) return +(n/1e8).toFixed(2)+'亿';
  if(n>=1e4) return +(n/1e4).toFixed(1)+'万';

  return fmt(Math.round(n));
}
function toast(message){
  $('toast').textContent=message;
  $('toast').hidden=false;
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>$('toast').hidden=true,1900);
}
function projectName(id){return data.projects[id]?.name || '未命名会话'}
function label(kind,id){return kind==='projects' ? projectName(id) : id}
function badges(kind,id,index){
  const name=label(kind,id);
  if(kind==='projects')return '<span class="item-name"><span class="ellipsis" title="'+escapeText(name)+'">'+escapeText(name)+'</span></span>';
  const tone=palette()[index%6];
  return '<span class="item-name"><span class="badge" style="--tone:'+tone+'">'+
    icon('chip')+'</span><span class="ellipsis" title="'+escapeText(name)+'">'+escapeText(name)+'</span></span>';
}
const settings={currency:'USD',autoPrices:true,historical:true,theme:'light',start:'monitor',smooth:true,compact:false,reduce:false,shortcuts:false};
const prefersDark=matchMedia('(prefers-color-scheme: dark)');
const narrow=matchMedia('(max-width: 999px)');
let regularPeriod='24h', pollTimer, cadence=0;
let prices=null,updating=false,priceMemo=new WeakMap();
function modelRates(id){
  const key=String(id).trim().toLowerCase().replace(/^openai\//,'');
  const exact=prices?.models?.[key];
  return Array.isArray(exact)?exact:prices?.models?.[key.replace(/-\d{4}-\d\d-\d\d$/,'')];
}
function quote(row){
  if(priceMemo.has(row))return priceMemo.get(row);
  const [at,,id,total,cached,output]=row;
  const versions=modelRates(id);
  let result=null;
  if(Array.isArray(versions)){
    const version=settings.historical?(versions.findLast(v=>v[0]<=at)||versions[0]):versions.at(-1);
    const rates=version[1],input=total-output;
    const i=rates.length===6&&input>272000?3:0;
    const fresh=(input-cached)*rates[i],hit=cached*(rates[i+1]??rates[i]),out=output*rates[i+2];
    result={usd:(fresh+hit+out)/1e6,early:settings.historical&&at<versions[0][0],
      stale:prices.missing?.includes(id.toLowerCase()),fallback:cached>0&&rates[i+1]===null};
  }
  priceMemo.set(row,result);
  return result;
}
const symbols={USD:'$',CNY:'CN¥',JPY:'JP¥',EUR:'€',GBP:'£',HKD:'HK$',KRW:'₩'};
function displayCode(){
  return Object.hasOwn(prices?.fx?.rates||{},settings.currency)?settings.currency:'USD';
}
function monetary(usd,unit=false){
  const code=displayCode(),value=usd*(prices?.fx?.rates?.[code]??1);
  const sign=symbols[code]||code+' ';
  if(value>0&&value<.000001)return '<'+sign+'0.000001';
  const digits=unit||value>0&&value<.01?6:value<1?4:2;
  return sign+value.toLocaleString('en-US',{minimumFractionDigits:unit?0:2,maximumFractionDigits:digits});
}
function currencyInfo(){
  const fx=prices?.fx,code=displayCode();
  const select=$('currency');
  const names=new Intl.DisplayNames(['zh-CN'],{type:'currency'});
  const priority=['USD','CNY','JPY','EUR','GBP','HKD','KRW'];
  const keys=Object.keys(fx?.rates||{USD:1});
  const order=[...priority.filter(k=>keys.includes(k)),...keys.filter(k=>!priority.includes(k)).sort()];
  select.replaceChildren(...order.map(k=>new Option(names.of(k)+' · '+k,k)));
  select.value=code;
  select.disabled=false;
  $('fxInfo').textContent=code==='USD'?'使用 API 原始美元价格':('1 USD ≈ '+fx.rates[code].toLocaleString('en-US',{maximumFractionDigits:6})+' '+code+' · '+fx.day);
}
function cost(v){
  if(v.total&&v.missing===v.total)return '未计价';
  return (v.missing?'部分 ':'')+monetary(v.usd);
}
function coverage(v){
  return v.missing?'已计价 '+pct(v.total-v.missing,v.total):'全部已计价';
}
function explanation(v){
  return ['API 等值估算 · '+displayCode()+' · '+(settings.historical?'历史价格':'当前价格'),coverage(v),
    v.early?'早期记录按首份快照估算':'',v.stale?'含已下架模型的最近价格':'',
    v.fallback?'缺少缓存价时按输入价估算':'',v.missing?fmt(v.missing)+' tokens 未计价':''].filter(Boolean).join(' · ');
}
function costLabel(id,v,prefix='API 估算 '){
  const el=$(id);
  el.textContent=prefix+cost(v);
  el.title=cost(v)+' · '+explanation(v);
}
function priceInfo(){
  if(!prices)return;
  const stamp=t=>isoDay(t)+' '+timeText(t);
  currencyInfo();
  $('priceSource').textContent=prices.source+' · '+Object.keys(prices.models).length+' 个模型';
  $('priceStatus').textContent='价格快照 '+stamp(prices.at)+
    (prices.checked?'\n上次检查 '+stamp(prices.checked):'')+(prices.warning?'\n'+prices.warning:'');
}
async function loadPrices(mode){
  if(!api?.prices||updating)return;
  if(mode==='auto'&&(!settings.autoPrices||(prices?.checked&&Date.now()/1000-prices.checked<86400)))return;
  updating=true;
  $('priceCheck').disabled=true;
  $('priceCheck').textContent='检查中…';
  try{
    prices=await api.prices(mode);
    priceMemo=new WeakMap();
    priceInfo();
    if(current)render();
  }catch{$('priceStatus').textContent='暂时无法读取价格，请稍后重试'}
  finally{
    updating=false;
    $('priceCheck').disabled=false;
    $('priceCheck').textContent='检查更新';
  }
}
$('autoPrices').onchange=e=>{settings.autoPrices=e.target.checked;save();loadPrices('auto')};
$('currency').onchange=e=>{
  settings.currency=e.target.value;
  currencyInfo();save();render();
};
$('priceMode').onchange=e=>{settings.historical=e.target.value==='history';priceMemo=new WeakMap();save();render()};
$('priceCheck').onclick=()=>loadPrices('manual');
$('overviewCost').onclick=$('liveCost').onclick=()=>{
  $('settings').click();
  $('autoPrices').focus({preventScroll:true});
  $('pricingHeading').scrollIntoView({block:'start'});
};
function applyLayout(){
  const compact=narrow.matches||settings.compact;
  document.body.classList.toggle('compact',compact);
  $('collapse').setAttribute('aria-expanded',String(!compact));
  $('collapse').title=narrow.matches?'窗口较窄，侧栏已自动收起':(compact?'展开':'收起')+'侧栏'+(settings.shortcuts?' (Ctrl+B)':'');
  $('collapse').hidden=narrow.matches;
}
function applyPreferences(){
  for(const b of $('appearance').children)b.setAttribute('aria-pressed',b.value===settings.theme);
  $('defaultPage').value=settings.start;
  $('autoPrices').checked=settings.autoPrices;
  $('priceMode').value=settings.historical?'history':'current';
  $('reduce').checked=settings.reduce;
  $('shortcuts').checked=settings.shortcuts;
  $('shortcutList').hidden=!settings.shortcuts;
  for(const b of document.querySelectorAll('[data-key]')){
    b.dataset.caption??=b.title;
    b.title=b.dataset.caption+(settings.shortcuts?' ('+b.dataset.key+')':'');
  }
  for(const b of $('curveMenu').querySelectorAll('button')){
    const active=(b.value==='smooth')===settings.smooth;
    b.setAttribute('aria-pressed',active);
    b.querySelector('svg')?.remove();
    if(active)b.insertAdjacentHTML('beforeend',icon('check'));
  }
  document.documentElement.classList.toggle('reduce',settings.reduce);
  applyLayout();
  setTheme(settings.theme==='system'?prefersDark.matches:settings.theme==='dark');
}
function persist(){
  applyPreferences();
  save();
}
$('collapse').onclick=()=>{settings.compact=!settings.compact;applyLayout();save()};
narrow.onchange=applyLayout;
prefersDark.onchange=()=>{if(settings.theme==='system')applyPreferences()};
$('settings').onclick=()=>{hideTip();setMenu(false);$('preferences').showModal()};
$('closePrefs').onclick=()=>$('preferences').close();
$('appearance').onclick=e=>{
  const b=e.target.closest('button');
  if(b){settings.theme=b.value;persist()}
};
$('repository').onclick=async()=>{
  try{await api.action('repository')}catch{$('preferences').close();toast('无法打开浏览器')}
};
$('defaultPage').onchange=e=>{settings.start=e.target.value;save()};
$('shortcuts').onchange=e=>{settings.shortcuts=e.target.checked;persist()};
$('reduce').onchange=e=>{settings.reduce=e.target.checked;persist()};
function curveMenu(open){
  $('curveMenu').hidden=!open;
  $('smooth').setAttribute('aria-expanded',open);
}
$('smooth').onclick=()=>curveMenu($('curveMenu').hidden);
$('curveMenu').onclick=e=>{
  const b=e.target.closest('button');
  if(!b)return;
  settings.smooth=b.value==='smooth';
  hideTip();curveMenu(false);persist();$('smooth').focus();
};
for(const type of ['focusin','click'])document.addEventListener(type,e=>{
  if(!e.target.closest('#curveTools'))curveMenu(false);
});
for(const dialog of [$('preferences'),$('picker')]){
  dialog.onclick=e=>{
    if(e.target!==dialog)return;
    const rect=dialog.getBoundingClientRect();
    if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close();
  };
}
function drawHistory(){
  const days=new Map();
  for(const r of current.rows){
    const day=Math.floor((r[0]+32400)/86400);
    if(!days.has(day))days.set(day,emptyCounts(isoDay(day*86400-32400)));
    add(days.get(day),r);
  }
  return [...days.values()];
}
const views={};
let historyMode='list',historyReturn=null;
function rememberList(){
  const {page,sort,descending}=pageState;
  if(!['history','projects','models'].includes(page))return;
  views[page]={sort,descending,query:$('search').value,
    scroll:page==='history'&&historyMode==='calendar'?views.history?.scroll:$('tableWrap').scrollTop};
}
function monthStep(delta){
  const [y,m]=$('month').value.split('-').map(Number);
  $('month').value=calendarRange('month',y,m-1+delta,1).label;
  table();
}
$('prevMonth').onclick=()=>monthStep(-1);
$('nextMonth').onclick=()=>monthStep(1);
$('month').onchange=()=>table();
$('thisMonth').onclick=()=>{$('month').value='';table()};
$('historyMode').onclick=e=>{
  if(!e.target.value)return;
  rememberList();
  historyMode=e.target.value;
  for(const b of $('historyMode').children){
    b.classList.toggle('active',b.value===historyMode);
    b.setAttribute('aria-pressed',b.value===historyMode);
  }
  table();
  $('tableWrap').scrollTop=views.history?.scroll||0;
};
function drawCalendar(){
  const picker=$('month');
  const thisMonth=isoDay(now).slice(0,7);
  const earliest=isoDay(Math.min(now,data.events[0]?.[0]??now)).slice(0,7);
  picker.min=earliest;picker.max=thisMonth;
  if(!picker.value||!picker.validity.valid)picker.value=thisMonth;
  $('prevMonth').disabled=picker.value<=earliest;
  $('nextMonth').disabled=$('thisMonth').disabled=picker.value>=thisMonth;
  const [y,m]=picker.value.split('-').map(Number);
  const {start,end}=calendarRange('month',y,m-1,1);
  const days=new Map(),monthCounts=emptyCounts();
  for(const row of getRange(start,Math.min(now,end))){
    const day=Math.floor((row[0]-start)/86400);
    if(!days.has(day))days.set(day,emptyCounts());
    add(days.get(day),row);
    add(monthCounts,row);
  }
  $('monthTotal').textContent=days.size+' 天有记录 · '+fmt(monthCounts.total)+' tokens · '+cost(monthCounts);
  $('monthTotal').title=explanation(monthCounts);
  let html=[...'一二三四五六日'].map(d=>'<span>'+d+'</span>').join('');
  const peak=Math.max(1,...Array.from(days.values(),d=>d.total)),offset=(localDate(start).getUTCDay()+6)%7;
  for(let i=0;start+i*86400<=end;i++){
    const date=isoDay(start+i*86400),entry=days.get(i),total=entry?.total;
    const title=date+' · '+(total===undefined?'暂无记录':fmt(total)+' tokens · '+cost(entry)+' · '+explanation(entry));
    const shade=total?Math.round(4+15*total/peak):0;
    html+='<button data-day="'+date+'" title="'+title+'" aria-label="'+title+'" '+
      (total===undefined?'disabled ':'')+(date===isoDay(now)?'aria-current="date" ':'')+
      'style="--heat:'+shade+'%;'+(!i?'grid-column-start:'+(offset+1):'')+'">'+
      '<span>'+(i+1)+'</span><b>'+(total===undefined?'—':compact(total))+'</b><small>'+(entry?escapeText(cost(entry)):'')+'</small></button>';
  }
  patchList('calendar',html);
}
$('toHistory').onclick=()=>{
  const {period,previous,day,metric}=historyReturn;
  pageState.metric=metric;
  chosen=previous;
  if(chosen)labels.custom=chosen.label;else delete labels.custom;
  historyReturn=null;
  selectPeriod(period,false);
  navigate('history');
  const box=historyMode==='calendar'?$('calendar'):$('rows');
  box.querySelector('[data-day="'+day+'"]')?.focus({preventScroll:true});
};
function viewDay(day){
  rememberList();
  historyReturn={period:pageState.period,previous:chosen,day,metric:pageState.metric};
  pageState.metric='total';

  const [year,month,date]=day.split('-').map(Number);
  chosen=calendarRange('day',year,month-1,date);
  labels.custom=chosen.label;
  navigate('home',true);
  selectPeriod('custom',false);
  $('toHistory').focus({preventScroll:true});
}
function patchList(id,html){
  const box=$(id);
  if(box.lastHtml===html)return;
  const previous=document.activeElement;
  const key=box.contains(previous)?previous.dataset:null;
  box.innerHTML=html;
  box.lastHtml=html;
  if(key){
    const next=[...box.querySelectorAll('button')].find(b=>
      ['id','sort','option','metric','day','goto'].some(k=>key[k]!==undefined&&key[k]===b.dataset[k]));
    next?.focus({preventScroll:true});
  }
}
// Reduce disk and WebView activity away from the foreground. The cursor in
// each rollout remains unchanged while idle and catches up on the next scan.
function updateCadence(){
  if(!api)return;
  const seconds=document.hidden?15:pageState.mini||document.hasFocus()?1:5;
  if(seconds===cadence)return;
  cadence=seconds;
  api.cadence?.(seconds);
  refreshMotion();
  status();
  clearInterval(pollTimer);
  pollTimer=setInterval(poll,seconds===1?500:seconds*1000);
  poll();
}
document.addEventListener('visibilitychange',updateCadence);
window.addEventListener('focus',updateCadence);
window.addEventListener('blur',updateCadence);

let chosen=null, unit='day', draft=null;
const localDate=stamp=>new Date((stamp+32400)*1000);
const isoDay=stamp=>localDate(stamp).toISOString().slice(0,10);
function calendarRange(unit,y,m,d){
  const midnight=(month,day)=>Date.UTC(y,month,day)/1000-32400;
  let start=midnight(m,d),end=start+86400,label=isoDay(start);
  if(unit==='week'){
    start-=(localDate(start).getUTCDay()+6)%7*86400;
    end=start+604800;
    label=isoDay(start)+' 至 '+isoDay(end-1);
  }else if(unit==='month'){
    start=midnight(m,1);end=midnight(m+1,1);label=isoDay(start).slice(0,7);
  }else if(unit==='quarter'){
    const q=Math.floor(m/3);
    start=midnight(q*3,1);end=midnight(q*3+3,1);label=y+' 年 Q'+(q+1);
  }
  return {unit,start,end:end-1,label};
}
function fillPick(id,min,max,value,suffix){
  const el=$(id);
  el.replaceChildren();
  for(let i=min;i<=max;i++)el.add(new Option(i+suffix,i));
  el.value=Math.max(min,Math.min(max,value));
}
function previewDate(){
  const y=+$('yearPick').value,m=+$('monthPick').value-1;
  fillPick('dayPick',1,new Date(Date.UTC(y,m+1,0)).getUTCDate(),+$('dayPick').value,' 日');
  $('dayPick').hidden=['quarter','month'].includes(unit);
  $('monthPick').hidden=unit==='quarter';
  $('quarterPick').hidden=unit!=='quarter';
  for(const b of $('units').children){
    b.classList.toggle('active',b.value===unit);
    b.setAttribute('aria-pressed',String(b.value===unit));
  }
  draft=calendarRange(unit,y,unit==='quarter'?(+$('quarterPick').value-1)*3:m,+$('dayPick').value);
  const future=draft.start>Date.now()/1000;
  $('datesPreview').textContent=future?'请选择当前或过去的日期':isoDay(draft.start)+' 至 '+isoDay(draft.end)+' · 日本时间';
  $('calendarForm').querySelector('.accent').disabled=future;
}
function loadDate(stamp){
  const date=localDate(stamp),year=localDate(Date.now()/1000).getUTCFullYear();
  fillPick('yearPick',Math.min(year-5,localDate(data.events[0]?.[0]??stamp).getUTCFullYear()),year,date.getUTCFullYear(),' 年');
  fillPick('monthPick',1,12,date.getUTCMonth()+1,' 月');
  fillPick('dayPick',1,31,date.getUTCDate(),' 日');
  fillPick('quarterPick',1,4,Math.floor(date.getUTCMonth()/3)+1,' 季度');
  previewDate();
}
function rangeMenu(open,restore=false){
  $('rangeMenu').hidden=!open;
  $('dates').setAttribute('aria-expanded',String(open));
  if(open){
    hideTip();
    setMenu(false);
    $('rangeMenu').scrollTop=0;
  }else if(restore)$('dates').focus();
}
function rangeCaption(period){
  if(period!=='custom')return period==='all'?'累计用量':labels[period];
  const date=localDate(chosen.start);
  const year=date.getUTCFullYear(),month=date.getUTCMonth()+1;
  switch(chosen.unit){
    case 'week':return isoDay(chosen.start)+' 至 '+isoDay(chosen.end);
    case 'month':return year+' 年 '+month+' 月';
    case 'quarter':return year+' 年第 '+Math.ceil(month/3)+' 季度';
    default:return isoDay(chosen.start);
  }
}
$('dates').onclick=()=>rangeMenu($('rangeMenu').hidden);
$('rangeMenu').onclick=e=>{
  const btn=e.target.closest('button');
  if(!btn)return;
  rangeMenu(false,true);
  if(!btn.dataset.unit)return; // Presets are handled by the shared click listener.
  unit=btn.dataset.unit;
  loadDate(chosen?.start??Date.now()/1000);
  $('picker').showModal();
};
function dismissRangeMenu(e){
  if(!$('rangeMenu').hidden&&!$('moreRanges').contains(e.target))rangeMenu(false);
}
document.addEventListener('pointerdown',dismissRangeMenu);
document.addEventListener('focusin',dismissRangeMenu);
window.addEventListener('blur',()=>rangeMenu(false));
$('moreRanges').onkeydown=e=>{
  if(e.key==='Escape'){
    e.preventDefault();rangeMenu(false,true);return;
  }
  if(!['ArrowDown','ArrowUp'].includes(e.key))return;
  e.preventDefault();
  const forward=e.key==='ArrowDown';
  if($('rangeMenu').hidden)rangeMenu(true);
  const visible=[...$('rangeMenu').querySelectorAll('button')].filter(b=>b.offsetWidth);
  const i=visible.indexOf(e.target);
  visible[i<0?(forward?0:visible.length-1):(i+(forward?1:-1)+visible.length)%visible.length].focus();
};
$('parts').onchange=previewDate;
$('units').onclick=e=>{
  if(!e.target.value)return;
  if(unit==='quarter')$('monthPick').value=(+$('quarterPick').value-1)*3+1;
  else $('quarterPick').value=Math.ceil(+$('monthPick').value/3);
  unit=e.target.value;previewDate();
};
$('cancelDate').onclick=()=>$('picker').close();
$('resetDate').onclick=()=>loadDate(Date.now()/1000);
$('calendarForm').onsubmit=e=>{
  e.preventDefault();
  if(draft.start>Date.now()/1000)return;
  chosen=draft;
  labels.custom=chosen.label;
  $('picker').close();
  selectPeriod('custom');
};

function range(period,stamp){
  if(period==='all')return Math.min(data.events[0]?.[0]??stamp,stamp);
  if(period==='custom')return chosen.start;
  if(period==='today') return Math.floor((stamp+32400)/86400)*86400-32400;
  return stamp-durations[period];
}
function emptyCounts(id=''){
  return {id,total:0,fresh:0,cached:0,output:0,reason:0,calls:0,usd:0,missing:0,early:false,stale:false,fallback:false};
}
function add(to,row){
  const q=quote(row);
  if(q){
    to.usd+=q.usd;
    to.early||=q.early;
    to.stale||=q.stale;
    to.fallback||=q.fallback;
  }else to.missing+=row[3];
  to.total+=row[3]; to.cached+=row[4]; to.output+=row[5]; to.reason+=row[6];
  to.fresh+=row[3]-row[4]-row[5]; to.calls++;
}
function groups(rows,index){
  const map=new Map();
  for(const row of rows){
    const id=row[index];
    if(!map.has(id))map.set(id,emptyCounts(id));
    add(map.get(id),row);
  }
  return [...map.values()].sort((a,b)=>b.total-a.total).map((v,rank)=>({...v,rank}));
}
function summarize(rows){
  const totals=emptyCounts();
  for(const row of rows)add(totals,row);
  return {rows, totals, projects:groups(rows,1),models:groups(rows,2)};
}
function getRange(from,to){
  // Rows are ordered by timestamp. Locate each boundary without scanning older logs.
  const find = limit => {
    let lo=0,hi=data.events.length;
    while(lo<hi){
      const mid=(lo+hi)>>>1;
      if(data.events[mid][0]<limit)lo=mid+1;else hi=mid;
    }
    return lo;
  };
  return data.events.slice(find(from),find(to+1));
}
function showNumber(id,n){
  const el=$(id),value=fmt(n);
  if(el.textContent===value)return;
  el.textContent=value;
  if(!settings.reduce&&!reducedMotion.matches&&!document.hidden){
    el.animate([{opacity:.78},{opacity:1}],{duration:200,easing:'ease-out'});
  }
}
function drawMetric(){
  const key=pageState.metric;
  $('metric').querySelector('span').textContent=metrics[key];
  showNumber('total',current.totals[key]);
  costLabel('overviewCost',current.totals,key==='total'?'API 估算 ':'全量估算 ');
  $('interval').textContent=pageState.period==='custom'?chosen.label:pageState.period==='all'?
    isoDay(rangeStart)+' 至今':timeText(rangeStart,'full')+' – '+timeText(rangeEnd,'full');
  $('interval').title='日本时间（UTC+9）';
  const recent=emptyCounts();
  $('change').hidden=rangeEnd<now;
  for(let i=current.rows.length-1;i>=0;i--){
    const row=current.rows[i];
    if(row[0]<=now-60)break;
    add(recent,row);
  }
  $('change').textContent='近 1 分钟  +'+compact(recent[key]);
  $('change').title='最近 60 秒新增 '+fmt(recent[key])+' tokens';
  patchList('composition',['cached','fresh','output'].map((k,i)=>
    '<button class="stat '+(k===key?'selected':'')+'" aria-pressed="'+(k===key)+'" data-metric="'+k+'" title="点击切换趋势，再次点击返回总量"><span><i class="dot" style="--color:'+palette()[i]+'"></i>'+metrics[k]+'</span><b>'+fmt(current.totals[k])+'</b></button>').join(''));
  patchList('options',Object.entries(metrics).map(([k,v])=>'<button data-option="'+k+'" class="'+(key===k?'active':'')+'">'+v+(key===k?icon('check'):'')+'</button>').join(''));
}
function bucketize(rows,from,to,key){
  const duration=Math.max(1,to-from);
  const step=[1,5,10,30,60,120,300,600,900,1800,3600,7200,10800,21600,43200,86400].find(x=>duration/x<=200) || Math.ceil(duration/(200*86400))*86400;
  const base=Math.floor((from+32400)/step)*step-32400;
  const bins=Array.from({length:Math.floor((to-base)/step)+1},(_,i)=>({
    start:Math.max(from,base+i*step),end:Math.min(to,base+(i+1)*step-1),...emptyCounts()
  }));
  for(const row of rows)add(bins[Math.floor((row[0]-base)/step)],row);
  return bins.map(b=>({start:b.start,end:b.end,value:b[key]}));
}
// All live windows use one count per wall-clock second. Only the drawn series
// is filtered. The one-sided kernel never anticipates an event or changes totals.
function secondBins(rows,from,to,smooth){
  const bins=Array.from({length:to-from+1},(_,i)=>({start:from+i,end:from+i,value:0}));
  for(const row of rows)bins[row[0]-from].value+=row[3];
  const weights=bins.length<=60?[1,3,4,3,1]:bins.length<=300?[1,2,3,4,5,4,3,2,1]:[1,2,3,4,5,6,7,8,7,6,5,4,3,2,1];
  const divisor=weights.reduce((sum,v)=>sum+v,0);
  for(let i=0;i<bins.length;i++){
    bins[i].plot=smooth?weights.reduce((sum,w,j)=>sum+w*(bins[i-j]?.value||0),0)/divisor:bins[i].value;
  }
  return bins;
}
// Uniform samples, harmonic-mean tangents at interior points and flat extrema.
// Unlike an unconstrained spline this stays inside each pair of endpoint values.
function chartPath(points,curved){
  let path='M'+points[0].join(' ');
  const slopes=points.slice(1).map((p,i)=>p[1]-points[i][1]);
  function tangent(i){
    const a=slopes[i-1],b=slopes[i];
    if(!i)return b;
    if(i===slopes.length)return a;
    return a*b>0?2*a*b/(a+b):0;
  }
  for(let i=1;i<points.length;i++){
    const [x,y]=points[i], [px,py]=points[i-1], dx=(x-px)/3;
    if(curved)path+='C'+(px+dx)+' '+(py+tangent(i-1)/3)+' '+(x-dx)+' '+(y-tangent(i)/3)+' '+x+' '+y;
    else path+='L'+x+' '+y;
  }
  return path;
}
// The log still supplies whole-second samples. The display clock is independent
// of both the file scan and the WebView poll. Only one visible plot can run.
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
let motion=null;
function stopMotion(){
  if(motion)cancelAnimationFrame(motion.frame);
  motion=null;
}
function motionAllowed(){
  return cadence===1 && isMonitor() && settings.smooth && !document.hidden &&
    !settings.reduce && !reducedMotion.matches;
}
function refreshMotion(){
  if(!motionAllowed())stopMotion();
  if(current && isMonitor() && !document.hidden)render(false);
}
reducedMotion.addEventListener('change',refreshMotion);

// Integrate a critically damped spring analytically. Carry position AND velocity
// across updates, including late arrivals and changes in the vertical scale.
function approach(sample,seconds){
  const k=9;
  const delta=sample.y-sample.goal;
  const tangent=sample.velocity+k*delta;
  const decay=Math.exp(-k*seconds);
  const next=(delta+tangent*seconds)*decay;
  if(Math.abs(next)<.012 || next*delta<=0){
    sample.y=sample.goal;
    sample.velocity=0;
  }else{
    sample.y=sample.goal+next;
    sample.velocity=(sample.velocity-k*tangent*seconds)*decay;
  }
}
function paintMotion(state){
  if(state!==motion)return;
  const {series,dx,left,right,bottom,points}=state;
  const clock=Date.now()/1000;
  if(Math.floor(clock)!==state.end){
    // Advance the time window exactly on the second, even between two polls.
    render(false);
    return;
  }
  const tick=performance.now();
  const dt=Math.min(.05,Math.max(0,(tick-state.tick)/1000));
  state.tick=tick;
  const shift=(clock-state.end)*dx;
  let changed=state.dirty, moving=false;
  for(const s of series){
    if(s.y!==s.goal){
      approach(s,dt);
      changed=true;
      moving||=s.y!==s.goal;
    }
  }
  if(changed){
    // Keep the preceding second just outside the clipping edge. Extend the
    // most recent value to the fixed right-hand dot until a new record arrives.
    const path=series.map((s,i)=>[left+i*dx,s.y]);
    const y=series.at(-1).y;
    path.push([right+dx,y]);
    const line=chartPath(path,true);
    state.stroke.setAttribute('d',line);
    state.area.setAttribute('d',line+'L'+(right+dx)+' '+bottom+'H'+left+'Z');
    state.dot.setAttribute('cy',y);
    state.dirty=false;
  }
  state.trace.setAttribute('transform','translate('+(-shift)+' 0)');
  for(let i=0;i<points.length;i++){
    points[i][0]=left+(i+1)*dx-shift;
    points[i][1]=series[i+1].y;
  }
  if(plotFocus!==null && state.marker)state.marker(plotFocus);
  if(!state.peak && !moving && series[0].y===bottom){
    state.idle=true;
    state.trace.style.visibility='hidden';
    state.dot.style.visibility='hidden';
    state.empty?.removeAttribute('visibility');
    return;
  }
  state.frame=requestAnimationFrame(()=>paintMotion(state));
}
function moveTrace(el,points,peak,left,right,bottom,small,dy){
  const prev=motion;
  const count=points.length;
  const dx=(right-left)/count;
  const elapsed=prev?rangeEnd-prev.end:Infinity;
  const reuse=prev && prev.el===el && prev.dx===dx && prev.bottom===bottom &&
    prev.points.length===count && elapsed>=0 && elapsed<=1;
  // Hold the inspected timestamp while it travels with the curve.
  if(reuse && !small && plotFocus!==null && elapsed){
    if(plotFocus<elapsed)hideTip();
    else plotFocus-=elapsed;
  }
  stopMotion();
  // Match by absolute sample second, not the index in a sliding array.
  const series=Array.from({length:count+1},(_,i)=>{
    const goal=points[Math.max(0,i-1)][1];
    const old=reuse && prev.series[i+elapsed];
    if(old){
      if(i)old.goal=goal;
      return old;
    }
    const y=reuse?prev.series.at(-1).y:goal;
    return {y,goal,velocity:0};
  });
  const trace=el.querySelector('.trace');
  const state=motion={el,points,series,dx,left,right,bottom,peak,dy,end:rangeEnd,
    tick:reuse&&!prev.idle?prev.tick:performance.now(),dirty:true,trace,
    area:trace.firstElementChild,stroke:trace.lastElementChild,
    dot:el.querySelector('.tipDot'),empty:el.querySelector('.noActivity')};
  if(peak){
    trace.style.visibility='';
    state.dot.style.visibility='';
    state.empty?.setAttribute('visibility','hidden');
  }
  if(reuse && !small && prev.dy!==dy){
    el.querySelector('.scaleLabels')?.animate([{opacity:.2},{opacity:1}],{duration:360});
  }
  paintMotion(state);
}

// Lock a snapshot of the plot only. The live counters and task list keep polling.
let pin=null;
function resumeTrace(){
  hideTip();
  if(current&&isMonitor()&&!pageState.mini)drawMonitor();
}
$('resume').onclick=()=>{resumeTrace();$('stream').focus()};
function trend(el,rows,key,small=false){
  if(pin&&el===$('stream'))return;
  const w=el.clientWidth,h=el.clientHeight;
  if(!w||!h)return;
  const realtime=isMonitor(),filtered=realtime&&settings.smooth;
  const bins=realtime?secondBins(rows,rangeStart,rangeEnd,filtered):bucketize(rows,rangeStart,rangeEnd,key);
  const peak=Math.max(...bins.map(b=>b.plot??b.value));
  el.setAttribute('aria-label',periodLabel()+' · '+metrics[key]+' '+fmt(current.totals[key])+
    (realtime?' · 单秒峰值 '+fmt(Math.max(...bins.map(b=>b.value)))+' · '+(filtered?'平滑曲线':'原始曲线')+'。点击锁定，拖选查看合计。':' · 每段峰值 '+fmt(peak)));
  const levels=h>210?5:3;
  const scale=(peak||levels)/levels;
  const power=10**Math.floor(Math.log10(scale));
  const dy=Math.max(1,Math.ceil(scale/power*2)/2*power);
  const fluid=motionAllowed();
  const left=small?2:realtime?64:Math.max(46,compact(dy*levels).length*8+18),right=w-(small?3:12),top=small?4:12,bottom=h-(small?4:28);
  const points=bins.map((b,i)=>[left+(right-left)*i/Math.max(1,bins.length-1),bottom-(bottom-top)*(b.plot??b.value)/(dy*levels)]);
  const color='var(--signal)',id=el.id;
  let svg='<defs><linearGradient id="'+id+'Fill" x1="0" y1="0" x2="0" y2="1"><stop stop-color="'+color+'" stop-opacity=".24"/><stop offset="1" stop-color="'+color+'" stop-opacity=".018"/></linearGradient></defs>';
  if(!small){
    let labelsSvg='';
    const ticks=realtime?4:w<525?4:6;
    const grid=(d,minor)=>'<path d="'+d+'" stroke="var(--line)" stroke-width="1" opacity="'+(minor?.34:1)+'"/>';
    for(let i=0;i<=levels*4;i++){
      const y=bottom-(bottom-top)*i/(levels*4);
      if(realtime||i%4===0)svg+=grid('M'+left+' '+y+'H'+right,i%4);
      if(i%4===0){
        const n=i/4*dy;
        labelsSvg+='<text x="'+(left-10)+'" y="'+(y+4)+'" text-anchor="end">'+(n>=10000?compact(n):fmt(n))+'</text>';
      }
    }
    svg+='<g class="scaleLabels">'+labelsSvg+'</g>';
    for(let i=0;i<=ticks*5;i++){
      const x=left+(right-left)*i/(ticks*5);
      if(realtime||i%5===0)svg+=grid('M'+x+' '+top+'V'+bottom,i%5);
      if(i%5)continue;
      const stamp=Math.round(rangeStart+(rangeEnd-rangeStart)*i/(ticks*5));
      const duration=liveSeconds*(1-i/(ticks*5));
      const seconds=Math.round(duration);
      const label=realtime?(i===ticks*5?'现在':liveSeconds===60?seconds+' 秒前':
        Math.floor(seconds/60)+' 分'+(seconds%60?seconds%60+' 秒':'钟')+'前'):
        timeText(stamp,rangeEnd-rangeStart>86400?'date':rangeEnd-rangeStart<100?'sec':'time');
      svg+='<text x="'+x+'" y="'+(h-5)+'" text-anchor="'+(i===0?'start':i===ticks*5?'end':'middle')+'">'+label+'</text>';
    }
  }
  if(fluid){
    svg+='<defs><clipPath id="'+id+'Clip"><rect x="'+left+'" y="0" width="'+(right-left)+'" height="'+h+'"/></clipPath></defs>'+
      '<g clip-path="url(#'+id+'Clip)"><g class="trace"><path fill="url(#'+id+'Fill)"/><path stroke="'+color+'" stroke-width="'+(small?1.7:2.2)+'" fill="none" stroke-linejoin="round"/></g></g>'+
      '<circle class="tipDot" cx="'+right+'" r="'+(small?2.5:4.7)+'" fill="'+color+'" stroke="var(--canvas)" stroke-width="1.3"/>';
    if(!small)svg+='<text class="noActivity" visibility="hidden" x="'+((right+left)/2)+'" y="'+(h/2)+'" text-anchor="middle" stroke="var(--canvas)" stroke-width="7" paint-order="stroke">这段时间暂无用量</text>';
  }else if(peak){
    svg+='<defs><clipPath id="'+id+'Clip"><rect x="'+(left-5)+'" y="0" width="'+(right-left+10)+'" height="'+h+'"/></clipPath></defs><g clip-path="url(#'+id+'Clip)"><g class="trace">';
    const line=chartPath(points,!realtime||filtered);
    svg+='<path d="'+line+'L'+right+' '+bottom+'H'+left+'Z" fill="url(#'+id+'Fill)"/>'+
      '<path d="'+line+'" stroke="'+color+'" stroke-width="'+(small?1.7:2.2)+'" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
    const [x,y]=points.at(-1);
    svg+='<circle cx="'+x+'" cy="'+y+'" r="'+(small?2.5:4.7)+'" fill="'+color+'" stroke="var(--canvas)" stroke-width="1.3"/></g></g>';
  }else if(!small){
    svg+='<text x="'+((right+left)/2)+'" y="'+(h/2)+'" text-anchor="middle" stroke="var(--canvas)" stroke-width="7" paint-order="stroke">这段时间暂无用量</text>';
  }
  const markup='<svg aria-hidden="true" viewBox="0 0 '+w+' '+h+'">'+svg+'<g class="marker"></g></svg>';
  if(!fluid || el.motionMarkup!==markup){
    el.innerHTML=markup;
    el.motionMarkup=fluid?markup:null;
  }
  if(fluid){
    moveTrace(el,points,peak,left,right,bottom,small,dy);
    if(!small)motion.marker=marker;
  }
  if(small)return;
  function marker(index){
    const [x,y]=points[index];
    const group=el.querySelector('.marker');
    if(!group.firstChild)group.innerHTML='<path stroke="var(--dim)" stroke-dasharray="3 4"/><circle r="5" stroke="var(--canvas)" stroke-width="2" fill="var(--accent)"/>';
    group.querySelector('path').setAttribute('d','M'+x+' '+top+'V'+bottom);
    group.lastChild.setAttribute('cx',x);
    group.lastChild.setAttribute('cy',y);
    if(fluid){
      const tip=$('tooltip');
      if(tip.anchor)tip.style.transform='translate('+(x-tip.anchor.x)+'px,'+
        (Math.max(8,tip.anchor.base+y)-tip.anchor.top)+'px)';
    }
  }
  function cursor(index){
    const j=Math.max(0,Math.min(index,bins.length-1));
    plotFocus=j;
    const [x,y]=points[j],b=bins[j],box=el.getBoundingClientRect();
    marker(j);
    const tip=$('tooltip');
    tip.hidden=false;
    tip.classList.remove('fading');
    tip.style.transform='';
    tip.anchor=null;
    const endFormat=timeText(b.start,'date')===timeText(b.end,'date')?'time':'full';
    tip.innerHTML=(realtime?timeText(b.start,'sec'):timeText(b.start,'full')+' – '+timeText(b.end,endFormat))+
      '<b>'+fmt(b.value)+'</b>'+(realtime?'该秒新增 Token':metrics[key])+(filtered?'<div>平滑值 '+fmt(Math.round(b.plot))+' / 秒</div>':'');
    if(pin){
      const lo=Math.min(pin.start,j),hi=Math.max(pin.start,j);
      if(hi!==lo){
        const total=bins.slice(lo,hi+1).reduce((sum,b)=>sum+b.value,0);
        tip.innerHTML=timeText(bins[lo].start,'sec')+' – '+timeText(bins[hi].end,'sec')+
          '<b>'+fmt(total)+'</b>原始合计 · '+(hi-lo+1)+' 秒';
      }else tip.innerHTML+='<div>已锁定 · Esc 恢复</div>';
      const g=el.querySelector('.marker');
      g.querySelector('rect')?.remove();
      if(hi>lo)g.insertAdjacentHTML('afterbegin','<rect x="'+points[lo][0]+'" y="'+top+'" width="'+(points[hi][0]-points[lo][0])+'" height="'+(bottom-top)+'" fill="var(--signal)" opacity=".14"/>');
    }
    el.setAttribute('aria-description',tip.innerText);
    tip.style.left=Math.max(6,Math.min(window.innerWidth-tip.offsetWidth-6,box.x+x+(x>w*.62?-tip.offsetWidth-14:14)))+'px';
    const base=box.y-tip.offsetHeight-8;
    const tipTop=Math.max(8,base+y);
    tip.style.top=tipTop+'px';
    tip.anchor={x,base,top:tipTop};
  }
  const indexAt=e=>Math.max(0,Math.min(bins.length-1,Math.round(
    (e.clientX-el.getBoundingClientRect().left-points[0][0])/(points[1]?.[0]-points[0][0]||1))));
  function lock(index,pointer=null){
    stopMotion();
    pin={start:index,pointer};
    $('resume').hidden=false;
    $('stepLabel').textContent='Token / 秒 · 已锁定';
    el.motionMarkup=null;
    const axis=el.querySelectorAll('svg > text:not(.noActivity)');
    axis.forEach((t,i)=>{
      const j=Math.round(i*(bins.length-1)/(axis.length-1));
      t.textContent=timeText(bins[j].start,'sec');
    });
    cursor(index);
  }
  if(realtime){
    el.onpointerdown=e=>{
      if(e.button!==0||!e.isPrimary)return;
      if(pin){resumeTrace();return}
      el.classList.add('pointerLock');
      el.setPointerCapture(e.pointerId);
      lock(indexAt(e),e.pointerId);
    };
    el.onpointerup=e=>{
      if(pin?.pointer===e.pointerId){cursor(indexAt(e));pin.pointer=null}
    };
    el.onpointercancel=()=>resumeTrace();
  }
  el.onpointermove=e=>{if(!pin||pin.pointer===e.pointerId)cursor(indexAt(e))};
  el.onpointerleave=()=>{if(!pin)hideTip(true)};
  el.onblur=()=>{el.classList.remove('pointerLock');if(!pin)hideTip(true)};
  el.onkeydown=e=>{
    el.classList.remove('pointerLock');
    if(e.key==='Escape'){if(!pin)hideTip();return}
    if(realtime&&(e.key==='Enter'||e.key===' ')){
      e.preventDefault();
      if(pin)resumeTrace();else lock(plotFocus??bins.length-1);
      return;
    }
    if(!settings.shortcuts)return;
    if(e.key==='Home'||e.key==='End'){e.preventDefault();cursor(e.key==='Home'?0:bins.length-1)}
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault();
      cursor(plotFocus===null?bins.length-1:plotFocus+(e.key==='ArrowRight'?1:-1));
    }
  };
  if(plotFocus!==null)cursor(plotFocus);
}
function hideTip(fade=false){
  pin=null;
  $('resume').hidden=true;
  $('stream').classList.remove('pointerLock');
  const tip=$('tooltip');
  if(fade&&!settings.reduce&&!reducedMotion.matches){
    tip.classList.add('fading');
    setTimeout(()=>{if(tip.classList.contains('fading'))tip.hidden=true},120);
  }else tip.hidden=true;
  for(const id of ['stream','chart'])$(id).removeAttribute('aria-description');
  $('tooltip').anchor=null;
  plotFocus=null;
  $('stream').querySelector('.marker')?.replaceChildren();
  $('chart').querySelector('.marker')?.replaceChildren();
}
function drawQuota(){
  const q=data.quota;
  const valid=q && q.reset>now;
  const remaining=valid?Math.max(0,Math.min(100,100-q.used)):0;
  const fraction=remaining/100;
  const arc='M 39.274 177.5 A 99 99 0 1 1 210.726 177.5';
  const ticks=Array.from({length:41},(_,n)=>
    '<path transform="rotate('+(n*6-120)+' 125 128)" d="M125 10v'+(n%5?4:7)+'" stroke="var(--dim)" opacity="'+(n%5?.28:.56)+'" stroke-width="1.5" stroke-linecap="round"/>').join('');
  const theta=(240*fraction-120)*Math.PI/180;
  const cx=125+99*Math.sin(theta),cy=128-99*Math.cos(theta);
  const svg='<svg viewBox="0 0 250 203" aria-hidden="true">'+ticks+
    '<g stroke-width="18" fill="none" stroke-linecap="round"><path d="'+arc+'" stroke="var(--track)"/>'+
    (remaining?'<path pathLength="100" d="'+arc+'" stroke="var(--ink)" stroke-dasharray="'+remaining+' 101"/><circle cx="'+cx+'" cy="'+cy+'" r="5.8" fill="white" stroke="none"/>':'')+'</g></svg>';
  $('quota').innerHTML='<div class="gauge">'+svg+'<div class="gauge-label"><div class="gauge-value">'+(valid?remaining+'<small>%</small>':'—')+'</div>'+
    (valid?'剩余额度':q?'等待新周期记录':'暂无额度记录')+'</div></div><div class="quota-bottom">'+
    pair(icon('activity')+'本周期已用',valid?q.used+'%':'—')+
    pair(icon('calendar')+'下次重置',valid?timeText(q.reset,'long'):'—')+'</div>';
  $('snapshotTime').textContent=q?timeText(q.at,timeText(q.at,'date')===timeText(now,'date')?'time':'full')+' 快照':'额度说明';
  $('quota').title=q?'本机额度快照 · '+timeText(q.at,'full')+'（日本时间）':'等待本机记录周额度';
  $('quotaInfo').title=$('quota').title+' · 独立于所选统计时段';
  $('quotaInfo').setAttribute('aria-label',$('quotaInfo').title);
}
function pair(key,value){
  return '<div class="pair"><span class="key">'+key+'</span><b>'+value+'</b></div>';
}
function linkTo(kind,id){
  return ' data-kind="'+kind+'" data-id="'+escapeText(id)+'"';
}
function emptyState(){
  return '<div class="empty">'+(data.events.length?'这段时间暂无记录':'尚未发现本机用量记录 · 请确认 Codex 已写入日志')+'</div>';
}
function drawProjects(){
  patchList('leaders',current.projects.slice(0,4).map((p,i)=>
    '<button class="leader"'+linkTo('projects',p.id)+' style="--tone:'+palette()[i]+'"><span class="num">'+(i+1)+'</span>'+
    badges('projects',p.id,i)+'<div class="track"><span style="--share:'+p.total/current.projects[0].total*100+'%"></span></div>'+
    '<span class="amount">'+fmt(p.total)+'</span><span class="pct">'+pct(p.total,current.totals.total)+'</span></button>').join('') || emptyState());
}
function drawModels(){
  const models=current.models, sum=current.totals.total;
  if(!sum){patchList('distribution',emptyState());return}
  const shown=models.length<=4?models:models.slice(0,3).concat({
    id:null,total:models.slice(3).reduce((n,v)=>n+v.total,0)
  });
  let offset=0,arcs='',legend='';
  shown.forEach(({id,total},i)=>{
    const color=palette()[i], share=total*100/sum;
    const gap=shown.length===1?0:Math.min(.62,share*.2);
    const name=id||'其他模型';
    const attrs=id===null?' data-goto="models"':linkTo('models',id);
    arcs+='<circle data-model="'+i+'"'+attrs+' cx="50" cy="50" r="40" fill="none" pathLength="100" stroke-width="15" stroke="'+color+'" stroke-dasharray="'+(share-gap)+' 100" stroke-dashoffset="'+(-offset-gap/2)+'" transform="rotate(-90 50 50)"><title>'+escapeText(name)+' · '+fmt(total)+'</title></circle>';
    offset+=share;
    legend+='<button class="legend-row"'+attrs+' title="'+escapeText(name)+' · '+fmt(total)+'"><span class="legend-name"><i class="dot" style="--color:'+color+'"></i><span>'+escapeText(name)+'</span></span><b>'+pct(total,sum)+'</b></button>';
  });
  patchList('distribution','<div class="donut"><svg viewBox="0 0 100 100">'+arcs+'</svg><div class="donut-text"><b>'+models.length+'</b>个模型</div></div><div class="legend">'+legend+'</div>');
}
function table(){
  const kind=pageState.page, history=kind==='history';
  const calendar=history&&historyMode==='calendar';
  $('monthTools').hidden=$('calendar').hidden=!calendar;
  $('tableWrap').hidden=document.querySelector('.list-tools').hidden=calendar;
  if(calendar){drawCalendar();return}
  const columns={name:history?'日期':kind==='projects'?'项目名称':'模型名称',total:'总用量',cached:'缓存输入',fresh:'未缓存输入',output:'输出',usd:'API 估算',share:'占比'};
  const keyword=$('search').value.trim().toLowerCase();
  const list=(history?drawHistory():current[kind]).filter(item=>label(kind,item.id).toLowerCase().includes(keyword));
  const col=pageState.sort;
  const byCost=col==='usd';
  columns.share=byCost?'费用占比':'用量占比';
  list.sort((a,b)=>{
    if(col==='usd'&&(a.missing===a.total)!==(b.missing===b.total))return a.missing===a.total?1:-1;
    const delta=col==='name'?label(kind,a.id).localeCompare(label(kind,b.id),'zh-CN'):col==='share'?a.total-b.total:a[col]-b[col];
    return pageState.descending?-delta:delta;
  });
  const filtered=emptyCounts();
  for(const item of list){
    for(const k of ['total','missing','usd'])filtered[k]+=item[k];
    for(const k of ['early','fallback','stale'])filtered[k]||=item[k];
  }
  $('summary').title=explanation(filtered)+(byCost?' · 费用占比以全部已计价费用为分母':'');
  $('summary').innerHTML=(keyword?'筛选合计 · ':'')+list.length+(history?' 天':kind==='projects'?' 个项目':' 个模型')+'　<strong>'+fmt(filtered.total)+'</strong> tokens · '+escapeText(cost(filtered));
  patchList('columns',Object.entries(columns).map(([k,v])=>'<button aria-label="'+v+(k===col?(pageState.descending?'，降序':'，升序'):'，点击排序')+'" data-sort="'+k+'" class="'+(k===col?'sorted':'')+'">'+(keyword&&k==='share'&&!byCost?'占全部':v)+(col===k?icon(pageState.descending?'down':'up'):'')+'</button>').join(''));
  const rows=list.map(v=>'<button class="table-row"'+(history?' data-day="'+v.id+'" title="查看当日概览"><span class="historyDay">'+icon('calendar')+v.id+'</span>':linkTo(kind,v.id)+'>'+badges(kind,v.id,v.rank))+
    ['total','cached','fresh','output'].map(k=>'<span class="amount">'+fmt(v[k])+'</span>').join('')+
    '<span class="amount costCell" title="'+escapeText(cost(v))+' · '+explanation(v)+'">'+escapeText(cost(v))+'</span>'+
    '<span class="pct">'+(byCost?(v.usd?pct(v.usd,current.totals.usd):'—'):pct(v.total,current.totals.total))+'</span></button>').join('');
  patchList('rows',rows || (keyword?'<div class="empty">没有匹配的结果<button class="clearQuery">清除搜索</button></div>':emptyState()));
}
function quotaDetail(){
  const q=data.quota;
  const info=q?'<div class="detail-block">'+pair('最近记录',timeText(q.at,'long'))+pair('记录时已用',q.used+'%')+
    pair(q.reset>now?'预计重置':'该周期已结束',timeText(q.reset,'long'))+'</div>':'';
  return '<h2>Codex 周额度</h2>'+info+'<p>这里显示本机 Codex 日志里最近一次记录的账号周额度，时间为日本时间。Codex 写入新记录后，额度才会更新。额度周期独立于上方选择的统计时段。</p>'+
    '<p>Token 总量包含缓存输入、未缓存输入与输出。不同模型和计费规则会影响额度消耗，无法按 token 数直接换算额度。</p>';
}
function activity(){
  const list=current.rows.slice(-10).reverse();
  const issues=[...(data.issues||[])];
  if(scanError)issues.push('本次读取失败，将自动重试。');
  return '<h2>实时用量</h2><p>前台与置顶小窗约每秒检查一次本机日志，后台约 5 秒，最小化后约 15 秒。用量按日志写入时间统计。'+(lastCheck?'最近检查于 '+timeText(lastCheck,'sec')+'。':'')+'时间均为日本时间。</p>'+
    (issues.length?'<button class="retryScan">重新检查</button>':'')+
    issues.map(s=>'<p>'+escapeText(s)+'</p>').join('')+
    '<div class="detail-block">'+pair('当前范围',periodLabel())+pair('起始时间',timeText(rangeStart,'long'))+
    pair('截止时间',timeText(rangeEnd,'long'))+pair('新增记录',fmt(current.totals.calls)+' 条')+'</div>'+
    '<h3>最近写入</h3>'+(list.map(([t,id,m,n])=>
      '<div class="recent"><time title="'+timeText(t,'full')+'">'+timeText(t,'sec')+'</time><span class="ellipsis">'+escapeText(projectName(id))+'<small>'+escapeText(m)+'</small></span><b>+'+fmt(n)+'</b></div>').join('')||emptyState())+
    '<p>按主会话归集项目，包含子代理和自动审查。跨日用量按每条记录的时间计算。7 天与 30 天均从当前时刻向前滚动。</p>';
}
function unitPrices(id){
  const rates=modelRates(id)?.at(-1)?.[1];
  if(!rates)return '<p>没有匹配的 OpenAI 公开价格，这个模型的用量未计入估算。</p>';
  const label=i=>[rates[i],rates[i+1],rates[i+2]].map(n=>n===null?'—':escapeText(monetary(n,true))).join(' / ');
  return '<div class="detail-block">'+pair('最新单价 · 每百万 Token',displayCode())+
    '<p>输入 / 缓存输入 / 输出</p>'+pair(rates.length===6?'标准上下文':'标准',label(0))+
    (rates.length===6?pair('长上下文',label(3)):'')+'</div>';
}
function breakdown(kind,id,parent){
  const isProject=kind==='projects';
  const scope=parent?current.rows.filter(row=>row[parent.kind==='projects'?1:2]===parent.id):current.rows;
  const base=parent?scope.reduce((sum,r)=>sum+r[3],0):current.totals.total;
  const selected=summarize(scope.filter(row=>row[isProject?1:2]===id));
  const v=selected.totals, opposite=isProject?'models':'projects';
  const items=parent?'':selected[opposite].map((entry,i)=>
    '<button class="subitem"'+linkTo(opposite,entry.id)+'><span class="item-name"><i class="dot" style="--color:'+palette()[i%6]+'"></i><span class="ellipsis">'+escapeText(label(opposite,entry.id))+
    '</span></span><span class="amount">'+fmt(entry.total)+'　'+pct(entry.total,v.total)+'</span>'+icon('next')+'</button>').join('');
  const path=isProject?data.projects[id]?.path:'';
  const crumb=parent?'<button class="crumb" title="返回上一层">'+escapeText(label(parent.kind,parent.id))+icon('next')+'</button>':'';
  const share=parent?(isProject?'该模型':'该项目'):'全部';
  return crumb+'<h2>'+escapeText(label(kind,id))+'</h2>'+(path?'<p>'+escapeText(path)+'</p>':'')+
    '<div class="big-number">'+fmt(v.total)+'</div><p>'+periodLabel()+' · 占'+share+'用量 '+pct(v.total,base)+'</p>'+
    '<div class="detail-block">'+pair('API 等值估算',escapeText(cost(v)))+'<p>'+explanation(v)+'</p>'+
    pair('缓存输入',fmt(v.cached))+pair('未缓存输入',fmt(v.fresh))+pair('输出',fmt(v.output))+
    pair('其中推理输出',fmt(v.reason))+pair('输入缓存命中率',pct(v.cached,v.cached+v.fresh))+pair('用量记录',fmt(v.calls)+' 条')+'</div>'+
    (isProject?'':unitPrices(id))+
    (parent?'<button class="globalDetail" data-global="true"'+linkTo(kind,id)+'>查看该'+
      (isProject?'项目的全部模型':'模型的全部项目')+'用量'+icon('next')+'</button>':
      '<h3>'+(isProject?'使用的模型':'使用该模型的项目')+'</h3>'+(items||emptyState()));
}
function drawDrawer(){
  const entry=stack.at(-1);
  if(!entry)return;
  const {kind,id}=entry;
  $('drawerType').textContent={projects:'项目详情',models:'模型详情',quota:'额度记录',activity:'本机日志'}[kind];
  $('back').disabled=stack.length<2;
  const content=kind==='quota'?quotaDetail():kind==='activity'?activity():breakdown(kind,id,entry.parent);
  if(content!==entry.html){
    const y=$('detail').scrollTop;
    entry.html=content;
    patchList('detail',content);
    $('detail').scrollTop=y;
  }
}
function openDetail(kind,id,global=false){
  if(!current)return;
  hideTip();
  const source=stack.at(-1);
  if(source){
    source.scroll=$('detail').scrollTop;
    source.focus=document.activeElement.dataset.id;
  }
  const parent=!global&&source&&source.kind!==kind?{kind:source.kind,id:source.id}:null;
  stack.push({kind,id,parent});
  drawDrawer();
  $('detail').scrollTop=0;
  if(!$('drawer').open)$('drawer').showModal();
  $('dismiss').focus();
}
function closeDetail(){
  $('drawer').close();
  stack=[];
}
function goBack(){
  if(stack.length<=1){closeDetail();return}
  stack.pop();stack.at(-1).html='';
  drawDrawer();
  const entry=stack.at(-1);
  $('detail').scrollTop=entry.scroll||0;
  const restore=[...$('detail').querySelectorAll('button')].find(b=>b.dataset.id===entry.focus);
  (restore||$('dismiss')).focus({preventScroll:true});
}
let liveSeconds=60,liveSort='total',liveDescending=true;
const isMonitor=()=>pageState.page==='monitor';
const periodLabel=()=>pageState.page==='history'?'累计':isMonitor()?'近 '+(liveSeconds===60?'60 秒':liveSeconds/60+' 分钟'):labels[pageState.period];
function liveRate(){
  const n=getRange(now-9,now).reduce((sum,r)=>sum+r[3],0);
  return fmt(n/10)+' Tokens/s';
}
function drawMonitor(){
  const rows=current.rows;
  showNumber('liveTotal',current.totals.total);
  costLabel('liveCost',current.totals);
  const minute=emptyCounts();
  for(const row of getRange(now-59,now))add(minute,row);
  costLabel('minuteCost',minute,'近 1 分钟 ');
  $('coverage').textContent=current.totals.total?coverage(current.totals):'暂无用量';
  $('coverage').title=explanation(current.totals);
  $('liveWindow').textContent=periodLabel()+'用量';
  $('liveTotal').classList.toggle('wide',current.totals.total>=1000000000);
  const rate=liveRate();
  $('liveRate').classList.toggle('wide',rate.length>17);
  $('liveRate').innerHTML=rate.replace(' Tokens/s','<small> Tokens/s</small>');
  const latest=data.events.at(-1);
  $('liveLast').textContent=latest?'+'+fmt(latest[3]):'—';
  $('lastAt').textContent=latest?'最近一条 · '+timeText(latest[0],'full')+':'+timeText(latest[0],'sec').slice(-2):'暂无记录';
  $('liveCount').textContent=fmt(current.projects.length);
  $('smooth').title=settings.smooth?'曲线选项 · '+({60:5,300:9,900:15}[liveSeconds])+' 秒加权平滑':'曲线选项 · 原始值';
  $('stepLabel').textContent='Token / 秒 · '+(pin?'已锁定':settings.smooth?'平滑':'原始');
  trend($('stream'),rows,'total');
  const info=new Map();
  for(const [at,id,model] of rows){
    if(!info.has(id))info.set(id,{models:new Set()});
    const item=info.get(id);
    item.models.add(model);
    item.last=at;
  }
  const tasks=current.projects.map(p=>({...p,...info.get(p.id),input:p.total-p.output,name:projectName(p.id)}));
  tasks.sort((a,b)=>(liveDescending?-1:1)*(liveSort==='name'?a.name.localeCompare(b.name):a[liveSort]-b[liveSort]));
  if($('tasks').matches(':hover,:focus-within')||$('drawer').open){
    const order=new Map([...$('tasks').children].map((b,i)=>[b.dataset.id,i]));
    tasks.sort((a,b)=>(order.get(String(a.id))??Infinity)-(order.get(String(b.id))??Infinity));
  }
  for(const b of $('liveHeader').querySelectorAll('button')){
    b.setAttribute('aria-label',b.title+(b.value===liveSort?(liveDescending?'，按降序排列':'，按升序排列'):'，点击排序'));
    b.classList.toggle('sorted',b.value===liveSort);
    b.textContent=b.title+(b.value===liveSort?(liveDescending?' ↓':' ↑'):'');
  }
  const html=tasks.map(t=>{
    const models=escapeText([...t.models].join('、'));
    return '<button class="task"'+linkTo('projects',t.id)+'><span class="ellipsis" title="'+escapeText(t.name)+'">'+escapeText(t.name)+'</span>'+
      '<span class="ellipsis" title="'+models+'">'+models+'</span><span>'+fmt(t.input)+'</span><span>'+fmt(t.output)+'</span>'+
      '<strong>'+fmt(t.total)+'<small class="taskCost" title="'+escapeText(cost(t))+'">'+escapeText(cost(t))+'</small></strong><span>'+timeText(t.last,'sec')+'</span></button>';
  }).join('')||(data.events.length?'<div class="idle">这段时间没有新增用量，正在等待 Codex 写入记录。</div>':emptyState());
  // Keep row elements stable during updates so pointerdown/up hit the same task.
  const box=$('tasks');
  if(box.lastHtml!==html){
    const template=document.createElement('template');
    template.innerHTML=html;
    const old=new Map([...box.children].map(b=>[b.dataset.id,b]));
    let pos=0;
    for(const row of [...template.content.children]){
      const id=row.dataset.id;
      const node=old.get(id)||row;
      old.delete(id);
      if(node.innerHTML!==row.innerHTML)node.replaceChildren(...row.childNodes);
      if(box.children[pos]!==node)box.insertBefore(node,box.children[pos]||null);
      pos++;
    }
    for(const row of old.values())row.remove();
    box.lastHtml=html;
  }
}
$('tasks').onpointerleave=()=>{
  if(isMonitor()&&current&&!pageState.mini&&!$('drawer').open)drawMonitor();
};
$('liveHeader').onclick=e=>{
  if(!e.target.value)return;
  liveDescending=liveSort===e.target.value?!liveDescending:e.target.value!=='name';
  liveSort=e.target.value;
  drawMonitor();
};
$('liveRanges').onclick=e=>{
  if(!e.target.value)return;
  liveSeconds=Number(e.target.value);
  for(const b of $('liveRanges').children){
    b.classList.toggle('active',b===e.target);
    b.setAttribute('aria-pressed',b===e.target);
  }
  hideTip();render();
};

function drawMini(){
  const key=pageState.page==='home'?pageState.metric:'total';
  $('tinyPeriod').textContent=periodLabel()+(key==='total'?'':' · '+metrics[key]);
  $('tinyPeriod').title=periodLabel()+' · '+metrics[key];
  showNumber('tinyValue',current.totals[key]);
  costLabel('tinyCost',current.totals,key==='total'?'≈ ':'全量 ');
  $('tinyMinute').hidden=rangeEnd<now;
  $('tinyMinute').textContent=isMonitor()?liveRate():'近 1 分钟 +'+fmt(getRange(now-59,now).reduce((counts,row)=>{add(counts,row);return counts},emptyCounts())[key]);
  const q=data.quota;
  $('tinyQuota').textContent=q && q.reset>now?'周额度剩余 '+Math.max(0,100-q.used)+'%':'暂无额度快照';
  trend($('tinyChart'),current.rows,key,true);
}
function render(reload=true){
  if(!version)return;
  const stamp=Math.floor(Date.now()/1000);
  const history=pageState.page==='history';
  const from=history?range('all',stamp):isMonitor()?stamp-liveSeconds+1:range(pageState.period,stamp);
  rangeEnd=!history&&!isMonitor()&&pageState.period==='custom'?Math.min(chosen.end,stamp):stamp;
  if(!motionAllowed() || (motion && (motion.el===$('tinyChart'))!==pageState.mini))stopMotion();
  if(reload || !current || current.rows[0]?.[0]<from || from<rangeStart ||
      (data.events.at(-1)?.[0]>now && data.events.at(-1)?.[0]<=stamp)){
    current=summarize(getRange(from,rangeEnd));
  }
  now=stamp;rangeStart=from;
  $('loading').hidden=true;
  if(pageState.mini){drawMini();return}
  const home=pageState.page==='home';
  $('home').hidden=!home;
  $('listing').hidden=home||isMonitor();
  $('monitor').hidden=!isMonitor();
  if(isMonitor()){drawMonitor();drawDrawer();return}
  if(home){
    drawMetric();drawQuota();
    if(reload || current!==render.previous){drawProjects();drawModels()}
    trend($('chart'),current.rows,pageState.metric);
  }else if(reload || current!==render.previous)table();
  render.previous=current;
  drawDrawer();
}
function animate(el){
  el.classList.remove('appear');
  void el.offsetWidth;
  el.classList.add('appear');
}
function save(){
  api?.remember(settings.theme,regularPeriod,settings)?.catch(()=>toast('无法保存偏好设置'));
}
function selectPeriod(period,remember=true){
  if(!Object.hasOwn(labels,period))return;
  pageState.period=period;
  if(period!=='custom')regularPeriod=period;
  const quick=$('quickRanges').querySelector('[data-period="'+period+'"]');
  $('dates').classList.toggle('active',!quick);
  $('selectedRange').textContent=rangeCaption(period);
  $('dates').title='选择统计时段，当前为'+labels[period];
  for(const btn of $('period').querySelectorAll('[data-period],[data-unit]')){
    const active=btn.dataset.period===period || (period==='custom'&&btn.dataset.unit===chosen.unit);
    btn.classList.toggle('active',active);
    btn.setAttribute('aria-pressed',String(active));
    btn.querySelector('svg')?.remove();
    if(active&&btn.closest('#rangeMenu'))btn.insertAdjacentHTML('beforeend',icon('check'));
  }
  hideTip();
  render();
  if(remember){
    historyReturn=null;$('toHistory').hidden=true;
    save();
    if(pageState.page==='home')animate($('chart'));
    else $('tableWrap').scrollTop=0;
  }
}
function navigate(page,fromDay=false){
  if(!Object.hasOwn(pages,page))return;
  hideTip();setMenu(false);rangeMenu(false);
  rememberList();
  if(!fromDay)historyReturn=null;
  $('toHistory').hidden=!historyReturn;
  $('historyMode').hidden=page!=='history';
  pageState.page=page;
  const saved=views[page];
  pageState.sort=saved?.sort??(page==='history'?'name':'total');
  pageState.descending=saved?.descending??true;
  document.querySelectorAll('[data-page]').forEach(btn=>{
    const active=btn.dataset.page===page;
    btn.classList.toggle('active',active);
    if(active)btn.setAttribute('aria-current','page');else btn.removeAttribute('aria-current');
  });
  $('pageTitle').textContent=pages[page];
  $('period').hidden=isMonitor()||page==='history';
  $('liveRanges').hidden=!isMonitor();
  $('search').placeholder=page==='history'?'搜索日期，如 2026-12':page==='projects'?'搜索项目名称':'搜索模型名称';
  $('search').setAttribute('aria-label',$('search').placeholder);
  $('search').value=saved?.query??'';
  document.querySelector('main').scrollTop=0;
  render();
  $('tableWrap').scrollTop=saved?.scroll||0;
  animate(page==='home'||isMonitor()?$(page):$('listing'));
}
function setTheme(on){
  document.documentElement.classList.toggle('dark',on);
  $('theme').innerHTML=icon(on?'sun':'moon');
  $('theme').title=on?'切换浅色模式':'切换深色模式';
  render();
}
function setMenu(on){
  $('options').hidden=!on;
  $('metric').setAttribute('aria-expanded',on);
}
function chooseMetric(key){
  pageState.metric=key;
  hideTip();setMenu(false);
  drawMetric();trend($('chart'),current.rows,key);animate($('chart'));
}
function toggleMini(){
  if(!version || document.querySelector('dialog[open]'))return;
  setMenu(false);hideTip();
  rangeMenu(false);
  pageState.mini=!pageState.mini;
  document.body.classList.toggle('mini',pageState.mini);
  updateCadence();
  api?.action(pageState.mini?'mini':'expand');
  render();
}
function manualRefresh(){
  if(!api||refreshAt)return;
  refreshAt=lastAttempt||-1;
  $('sync').disabled=true;
  $('sync').setAttribute('aria-busy','true');
  $('sync').classList.remove('spinning');
  void $('sync').offsetWidth;
  $('sync').classList.add('spinning');
  api?.refresh().catch(()=>finishRefresh(true));
}
function finishRefresh(error){
  if(!refreshAt)return;
  refreshAt=0;
  $('sync').disabled=false;
  $('sync').removeAttribute('aria-busy');
  $('sync').classList.remove('spinning');
  toast(error?'刷新失败，请重试':'已刷新 · '+timeText(lastCheck,'sec'));
}
$('bar').classList.add('pywebview-drag-region');

document.querySelectorAll('button,nav,.tools').forEach(btn=>btn.addEventListener('mousedown',e=>e.stopPropagation()));
$('bar').ondblclick=e=>{if(!e.target.closest('button,nav,.tools'))api?.action('maximize')};
document.addEventListener('click',e=>{
  if(!e.target.closest('.metric-picker'))setMenu(false);
  const target=e.target.closest('[data-page],[data-day],[data-period],[data-window],[data-goto],[data-kind],[data-sort],[data-option],[data-metric]');
  if(!target)return;
  const v=target.dataset;
  if(v.page||v.goto)navigate(v.page||v.goto);
  if(v.day)viewDay(v.day);
  if(v.period)selectPeriod(v.period);
  if(v.window)api?.action(v.window);
  if(v.kind)openDetail(v.kind,v.id,!!v.global);
  if(v.sort){
    pageState.descending=pageState.sort===v.sort?!pageState.descending:v.sort!=='name';
    pageState.sort=v.sort;
    table();$('tableWrap').scrollTop=0;
  }
  if(v.option){chooseMetric(v.option);$('metric').focus()}
  if(v.metric)chooseMetric(pageState.metric===v.metric?'total':v.metric);
});
$('rows').onclick=e=>{
  if(e.target.closest('.clearQuery')){$('search').value='';$('search').oninput();$('search').focus()}
};
$('search').oninput=()=>{table();$('tableWrap').scrollTop=0};
$('theme').onclick=()=>{settings.theme=dark()?'light':'dark';persist()};
$('metric').onclick=()=>setMenu($('options').hidden);
document.addEventListener('focusin',e=>{
  if(!e.target.closest('.metric-picker'))setMenu(false);
});
document.addEventListener('keydown',e=>{
  if(!settings.shortcuts||e.ctrlKey||e.altKey||e.shiftKey||e.isComposing)return;
  const group=e.target.closest('nav,.switch,.metric-picker');
  if(!group)return;
  const vertical=group.matches('nav,.metric-picker');
  const direction=e.key===(vertical?'ArrowDown':'ArrowRight')?1:e.key===(vertical?'ArrowUp':'ArrowLeft')?-1:0;
  if(!direction)return;
  e.preventDefault();
  const menu=group.matches('.metric-picker');
  if(menu)setMenu(true);
  const buttons=[...group.querySelectorAll('button:not(:disabled)')];
  const index=(buttons.indexOf(e.target)+direction+buttons.length)%buttons.length;
  const next=buttons[index];
  next.focus();
  if(!menu)next.click();
});
$('back').onclick=goBack;
$('drawer').oncancel=e=>{e.preventDefault();goBack()};
$('drawer').onclick=e=>{
  if(e.target.closest('.crumb')){goBack();return}
  if(e.target.closest('.retryScan')){closeDetail();manualRefresh();return}
  if(e.target===$('drawer') && e.clientX<$('drawer').getBoundingClientRect().left)closeDetail();
};
$('dismiss').onclick=closeDetail;
$('mini').onclick=$('expand').onclick=toggleMini;
$('quotaInfo').onclick=()=>openDetail('quota');
$('live').onclick=()=>openDetail('activity');
$('sync').onclick=$('retry').onclick=manualRefresh;
$('total').onclick=$('liveTotal').onclick=async e=>{
  const value=current.totals[isMonitor()?'total':pageState.metric];
  try{
    await api.copy_number(value);
    toast('已复制 '+fmt(value));
  }catch{toast('剪贴板暂时不可用')}
};
document.addEventListener('keydown',e=>{
  if(e.isComposing||document.querySelector('dialog[open]'))return;
  if(e.key==='Escape'&&!$('curveMenu').hidden){curveMenu(false);$('smooth').focus();return}
  if(e.key==='Escape'&&pin){resumeTrace();return}
  if(e.key==='Escape'&&!$('options').hidden){setMenu(false);$('metric').focus()}
  if(!settings.shortcuts||!e.ctrlKey||e.altKey||e.shiftKey)return;
  const key=e.key.toLowerCase();
  if(key==='r'){e.preventDefault();manualRefresh()}
  if(key==='m'){e.preventDefault();toggleMini();return}
  if(pageState.mini)return;
  if(key===','){e.preventDefault();$('settings').click()}
  if(key==='b'&&!narrow.matches){e.preventDefault();$('collapse').click()}
  if(['1','2','3','4','5'].includes(key)){e.preventDefault();navigate(Object.keys(pages)[Number(key)-1])}
  if(key==='f'&&!isMonitor()&&pageState.page!=='home'&&!$('tableWrap').hidden){e.preventDefault();$('search').focus();$('search').select()}
});
for(const edge of ['n','s','e','w','nw','ne','sw','se']){
  const handle=document.createElement('div');
  handle.className='resize '+edge;
  handle.onmousedown=e=>{if(e.button===0){e.preventDefault();api?.action('size-'+edge)}};
  document.body.append(handle);
}
const observer=new ResizeObserver(()=>{
  if(pin)hideTip();
  if(!current)return;
  if(pageState.mini)drawMini();
  else if(isMonitor())trend($('stream'),current.rows,'total');
  else if(pageState.page==='home')trend($('chart'),current.rows,pageState.metric);
});
observer.observe($('stream'));observer.observe($('chart'));observer.observe($('tinyChart'));
async function unpack(encoded){
  const bytes=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0));
  const content=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate'));
  return await new Response(content).json();
}
function status(){
  const issue=!!scanError || !!data.issues?.length || (lastCheck && Date.now()/1000-lastCheck>Math.max(15,cadence*3));
  document.body.classList.toggle('warning',!!issue);
  const idle=!data.events.length||Date.now()/1000-data.events.at(-1)[0]>=60;
  const state=issue?'检查异常':!version?'正在索引':cadence>1?'后台监测':idle?'等待写入':'监测中';
  $('liveText').textContent=state;
  $('live').setAttribute('aria-label',state+'，查看本机日志');
  $('live').title=state+' · '+(lastCheck?'上次检查 '+timeText(lastCheck,'sec')+' · ':'')+'约每 '+cadence+' 秒检查一次 · 查看本机记录';
  $('tiny').querySelector('.pulse').title=$('live').title;
  $('mini').disabled=$('live').disabled=!version;
  if(!version){
    $('retry').hidden=!scanError;
    $('loadingTitle').textContent=scanError?'暂时无法读取日志':'正在读取 Codex 日志';
    $('loadingInfo').textContent=scanError?'检查本机日志与索引目录的访问权限。'+scanError:'首次启动时会建立本地用量索引';
    $('progress').hidden=!!scanError;
  }
}
async function poll(){
  if(polling)return;
  polling=true;
  try{
    const report=await api.poll(version);
    const reload=!!report.payload;
    if(reload){
      const next=await unpack(report.payload);
      if(report.append)next.events=data.events.concat(next.events);
      data=next;
      version=report.version;
    }
    scanError=report.error;
    lastCheck=report.checked;
    lastAttempt=report.attempt||lastCheck;
    if(!version && report.progress[1]){
      $('progress').max=report.progress[1];$('progress').value=report.progress[0];
    }
    if(refreshAt&&lastAttempt>Math.max(0,refreshAt))finishRefresh(!!scanError);
    status();
    if(reload || Math.floor(Date.now()/1000)-now>=(isMonitor()?1:3))render(reload);
  }catch(error){
    finishRefresh(true);
    scanError=error.name;
    status();
    console.error(error);
  }finally{polling=false}
}
async function start(){
  if(api)return;
  api=window.pywebview.api;
  api.action('setup').catch(()=>{});
  const prefs=await api.preferences().catch(()=>({}));
  for(const key of Object.keys(settings)){
    if(typeof prefs[key]===typeof settings[key])settings[key]=prefs[key];
  }
  if(!Object.hasOwn(pages,settings.start))settings.start='monitor';
  applyPreferences();
  selectPeriod(prefs.period||'24h',false);
  navigate(settings.start);
  status();updateCadence();
  await loadPrices('local');
  loadPrices('auto');
  setInterval(()=>loadPrices('auto'),60000);
  window.addEventListener('focus',()=>loadPrices('auto'));

}
window.addEventListener('pywebviewready',start);
if(window.pywebview?.api)start();

