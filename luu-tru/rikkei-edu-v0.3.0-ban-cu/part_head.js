/* Giao diện (SPA). Dữ liệu lấy từ server qua /api/state; mọi thay đổi gửi /api/action.
   Logic tính toán dùng chung nằm ở /shared/domain.js (đã nạp trước file này). */
'use strict';
var LOGO='https://rikkei.edu.vn/wp-content/uploads/2025/09/Logo.png', LOGO_OK=null;
var S=null, ME=null, META={};
var UI={month:'2026-11', q:'', prog:'', st:'', debt:true, block:'kd', polId:null, pq:'users'};
function can(k){ if(!ME||!S) return false; var p=userPerms(S,ME); return String(k).split('|').some(function(x){return p[x];}); }
function TODAY(){ return (S&&S.settings.today) || new Date().toISOString().slice(0,10); }
function neg(n){ return n?'−'+fmt(n):'0'; }
function fmt(n){ return (Math.round(n||0)).toLocaleString('vi-VN'); }
function mil(n){ return (n/1e6).toLocaleString('vi-VN',{maximumFractionDigits:1}); }
function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }
function byId(arr,id){ return arr.find(function(x){return x.id===id;}); }
function emp(id){ return byId(S.employees,id)||{name:'?'}; }
function cls(id){ return byId(S.classes,id)||{}; }
function prog(id){ return byId(S.programs,id)||{}; }
function mlabel(m){ return 'Tháng '+m.slice(5)+'/'+m.slice(0,4); }
function toast(t,bad){ var el=document.getElementById('toast'); el.textContent=t; el.style.background=bad?'#B42318':''; el.style.display='block'; clearTimeout(toast._t); toast._t=setTimeout(function(){el.style.display='none';},3200); }

/* ---- gọi API ---- */
function http(method, url, body){
  return fetch(url,{method:method,credentials:'same-origin',headers:body?{'Content-Type':'application/json'}:{},body:body?JSON.stringify(body):undefined})
    .then(function(r){ return r.json().catch(function(){return {};}).then(function(j){ if(!r.ok){ var e=new Error(j.error||('Lỗi '+r.status)); e.status=r.status; throw e; } return j; }); });
}
function api(type, payload){
  return http('POST','/api/action',{type:type,payload:payload||{}}).then(function(r){
    S=r.state; ME=r.me; applyBrand();
    if(r.polId) UI.polId=r.polId;
    if(r.msg) toast(r.msg);
    if(r.go && location.hash!==r.go){ location.hash=r.go; } else render();
    return true;
  }).catch(function(e){ if(e.status===401){ ME=null; render(); } toast(e.message,true); render(); return false; });
}
function loadState(){ return http('GET','/api/state').then(function(r){ S=r.state; ME=r.me; applyBrand(); }).catch(function(){ S=null; ME=null; }); }
