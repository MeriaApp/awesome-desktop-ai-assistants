'use strict';
const $ = s => document.querySelector(s);
const el = (tag,text,cls='') => {
  const x = document.createElement(tag);
  x.className = cls;
  if (text) x.textContent = text;
  return x;
};
const labels = {all:'All platforms',macos:'macOS',windows:'Windows',linux:'Linux',web:'Web',mobile:'Mobile','open-source':'Open source','eu-hosted':'EU hosted'};
const params = new URLSearchParams(location.search);
const platforms = Object.keys(labels).slice(0,6);
let platform = platforms.includes(params.get('platform')) ? params.get('platform') : 'all';
const chosen = new Map();
const colors = [['#ede8ff','#5532c9'],['#dcf2ec','#146351'],['#ffe9d7','#9c421c'],['#dfeaff','#2f55a7'],['#ffdfec','#9c2459'],['#f5edbd','#735607']];
let rows = [];
function link(tool,text){
  const a = el('a',text);
  a.href = tool.url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  return a;
}
function card(tool,full=false) {
  const box=el('article'), row=el('div','','row'), title=el('div'), h=el('h3');
  const icon=el('div',tool.name.slice(0,1),'icon');
  icon.setAttribute('aria-hidden','true');
  [icon.style.background,icon.style.color] = colors[tool.name.split('').reduce((sum,c)=>sum+c.charCodeAt(0),0)%colors.length];
  h.append(link(tool,tool.name));
  title.append(h,el('small',tool.category));
  row.append(icon,title);
  box.append(row,el('p',tool.description));
  const tags=el('div','','tags');
  tool.tags.forEach(t=>tags.append(el('span',labels[t],t)));
  const foot=el('div','','foot');
  foot.append(link(tool,'Visit website'));
  if (!full) {
    const b=el('button');
    b.dataset.tool=tool.name;
    b.onclick=()=>{
      if(chosen.has(tool.name)) chosen.delete(tool.name);
      else if(chosen.size<3) chosen.set(tool.name,tool);
      sync();
    };
    foot.append(b);
  }
  box.append(tags,foot);
  return box;
}
function sync(){
  document.querySelectorAll('[data-tool]').forEach(b=>{
    const yes=chosen.has(b.dataset.tool);
    b.textContent=yes?'Selected':'Compare';
    b.setAttribute('aria-pressed',String(yes));
    b.setAttribute('aria-label',b.textContent+' '+b.dataset.tool);
    b.disabled=!yes && chosen.size>=3;
  });
  $('aside').hidden=!chosen.size;
  $('#selected').textContent=chosen.size+' of 3 selected';
  $('#compare').disabled=chosen.size<2;
}
function render(){
  const q=$('#q').value.trim().toLowerCase(), category=$('#category').value, oss=$('#oss').checked;
  const found=new Map();
  for(const item of rows){
    if(category && item.category!==category || oss && !item.tags.includes('open-source') ||
       platform!=='all' && !item.tags.includes(platform)) continue;
    const target=[item.name,item.category,item.description,...item.tags.map(t=>labels[t])].join(' ').toLowerCase();
    if(q.split(/\s+/).every(word=>target.includes(word)) && !found.has(item.name)) found.set(item.name,item);
  }
  const list=[...found.values()].sort((a,b)=>a.name.localeCompare(b.name,'en'));
  if($('#sort').value==='za') list.reverse();
  $('#cards').replaceChildren(...list.map(t=>card(t)));
  if(!list.length) $('#cards').append(el('p','No matches. Try a shorter search or clear the filters.'));
  $('#count').textContent=list.length+(list.length===1?' tool':' tools');
  const state=new URLSearchParams();
  if(q)state.set('q',q);
  if(platform!=='all')state.set('platform',platform);
  if(category)state.set('category',category);
  if(oss)state.set('oss','1');
  $('#clear').hidden=!state.toString();
  if($('#sort').value==='za')state.set('sort','za');
  history.replaceState(null,'',location.pathname+(state.toString()?'?'+state:''));
  for(const b of $('#platform').children)b.setAttribute('aria-pressed',String(b.dataset.value===platform));
  sync();
}
async function start(){
  const response=await fetch('catalog.json');
  if(!response.ok)throw Error('Missing catalog');
  rows=await response.json();
  for(const key of platforms){
    const b=el('button',labels[key]);
    b.dataset.value=key;
    b.onclick=()=>{platform=key;render()};
    $('#platform').append(b);
  }
  const categories=[...new Set(rows.map(t=>t.category))].sort();
  for(const c of categories)$('#category').add(new Option(c,c));
  if(categories.includes(params.get('category')))$('#category').value=params.get('category');
  $('#q').value=params.get('q')||'';
  $('#oss').checked=params.get('oss')==='1';
  if(params.get('sort')==='za')$('#sort').value='za';
  $('#q').oninput=$('#category').onchange=$('#oss').onchange=$('#sort').onchange=render;
  $('#clear').onclick=()=>{
    $('#q').value=$('#category').value='';
    $('#oss').checked=false;
    platform='all';
    render();
  };
  $('#reset').onclick=()=>{chosen.clear();sync()};
  $('#compare').onclick=()=>{
    $('#comparison').replaceChildren(...[...chosen.values()].map(t=>card(t,true)));
    $('dialog').showModal();
  };
  $('#close').onclick=()=>$('dialog').close();
  document.addEventListener('keydown',e=>{
    if(e.key==='/' && document.activeElement!==$('#q') && !$('dialog').open){
      e.preventDefault();$('#q').focus();
    }
  });
  document.addEventListener('click',e=>{if(!e.target.closest('details'))$('details').open=false});
  render();
}
start().catch(()=>{$('#count').textContent='Could not load tools. Refresh to retry.'});
