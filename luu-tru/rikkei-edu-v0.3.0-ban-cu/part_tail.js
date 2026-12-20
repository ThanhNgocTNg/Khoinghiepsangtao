/* ---- đăng nhập ---- */
function renderLogin(){
  var demo=META.demo, acc='';
  if(demo){ acc='<div class="row" style="gap:12px"><span style="flex:1;height:1px;background:var(--line)"></span><span class="small mut">Chế độ demo · mật khẩu mọi tài khoản: <b>'+esc(demo.password)+'</b></span><span style="flex:1;height:1px;background:var(--line)"></span></div><div class="acc">'+
    demo.accounts.map(function(u){return '<button type="button" data-act="fillLogin" data-email="'+esc(u.email)+'">'+av(u.name)+'<span><b>'+esc(u.name)+'</b><small>'+esc(u.roles.join(', '))+'</small></span></button>';}).join('')+'</div>'; }
  return '<div class="login"><div class="l"><div class="lgw">'+(LOGO_OK===false?'<b style="color:#0F172A;font-size:20px">Rikkei Education</b>':'<img src="'+LOGO+'" alt="Rikkei Education">')+'</div>'+
  '<div><h2>Hệ thống quản trị nội bộ</h2><p>Học viên – học phí – công nợ, hoa hồng tư vấn, nhân sự và lương 3P trên một nền dữ liệu chung.</p></div><div style="opacity:.85;font-size:13px">v'+esc(META.version||'')+' · '+esc(META.stage||'')+'</div></div>'+
  '<div class="r"><div class="panel"><div><h1>Đăng nhập</h1><p class="sub">Dùng email công ty và mật khẩu do Quản trị viên cấp.</p></div>'+
  '<form data-login style="display:flex;flex-direction:column;gap:12px"><label class="f">Email<input name="email" type="email" required autocomplete="username"></label><label class="f">Mật khẩu<input name="password" type="password" required autocomplete="current-password"></label><button class="btn p" style="height:46px;justify-content:center">Đăng nhập</button></form>'+acc+'</div></div></div>';
}

/* ---- modal ---- */
function openModal(html){ document.getElementById('mbox').innerHTML=html; document.getElementById('modal').classList.add('open'); var f=document.querySelector('#mbox input:not([type=hidden]),#mbox select'); if(f) f.focus(); }
function closeModal(){ document.getElementById('modal').classList.remove('open'); }
function mfoot(lbl){ return '<div class="row" style="justify-content:flex-end"><button type="button" class="btn" data-act="close">Hủy</button><button class="btn p">'+lbl+'</button></div>'; }

var A={};
FORMS_PLACEHOLDER
A.pwForm=function(d,e){ e.preventDefault(); openModal('<div><h2 style="font-size:20px">Đổi mật khẩu</h2></div><form data-form="changePassword"><div class="fg"><label class="f full">Mật khẩu hiện tại<input name="old" type="password" required autocomplete="current-password"></label><label class="f">Mật khẩu mới (tối thiểu 8 ký tự)<input name="new" type="password" minlength="8" required autocomplete="new-password"></label><label class="f">Nhập lại mật khẩu mới<input name="new2" type="password" minlength="8" required autocomplete="new-password"></label></div>'+mfoot('Đổi mật khẩu')+'</form>'); };
A.close=closeModal;
A.fillLogin=function(d){ var f=document.querySelector('form[data-login]'); f.email.value=d.email; f.password.value=(META.demo||{}).password||''; f.password.focus(); };
A.logout=function(d,e){ e.preventDefault(); http('POST','/api/logout',{}).finally(function(){ ME=null; S=null; render(); }); };
A.pop=function(d){ var el=document.getElementById('pop-'+d.v), was=el.classList.contains('open'); document.querySelectorAll('.pop').forEach(function(p){p.classList.remove('open');}); if(!was) el.classList.add('open'); };
A.setSt=function(d,e){ e.preventDefault(); UI.st=d.v; render(); };
A.setPq=function(d,e){ e.preventDefault(); UI.pq=d.v; render(); };
A.setBlock=function(d,e){ e.preventDefault(); UI.block=d.v; render(); };
A.pickPol=function(d,e){ e.preventDefault(); UI.polId=d.v; render(); };
A.comApprove=function(d){ api('comApprove',{month:UI.month,approve:d.v==='1'}); };
A.rankLock=function(d){ api('rankLock',{month:UI.month,lock:d.v==='1'}); };
A.bonusApprove=function(d){ api('bonusApprove',{id:d.id}); };
A.bonusDel=function(d){ if(confirm('Xóa đợt thưởng này?')) api('bonusDel',{id:d.id}); };
A.penDel=function(d){ if(confirm('Xóa khoản phạt này?')) api('penDel',{id:d.id}); };
A.polClone=function(){ var id=prompt('Tên phiên bản nháp mới','v'+addMonths(UI.month+'-01',1).slice(0,7).replace('-','.')); if(id) api('polClone',{fromId:UI.polId,id:id}); };
A.polActivate=function(){ var from=prompt('Áp dụng từ kỳ (YYYY-MM)', addMonths(UI.month+'-01',1).slice(0,7)); if(from) api('polActivate',{polId:UI.polId,from:from}); };
A.polDel=function(){ if(confirm('Xóa bản nháp?')) api('polDel',{polId:UI.polId}).then(function(ok){ if(ok){ UI.polId=null; render(); } }); };
A.userToggle=function(d){ api('userToggle',{id:d.id}); };
A.roleAdd=function(){ var n=prompt('Tên vai trò mới (VD: Trưởng chi nhánh)'); if(n) api('roleAdd',{name:n}); };
A.csv=function(){ var pr=payroll(S,UI.month), lines=[['Nhân sự','Khối','Hạng','P1','P2','Căn cứ P2','P3','Phạt','BH NLĐ','Thuế TNCN','Thực nhận']];
  pr.rows.forEach(function(r){ lines.push([r.emp.name,BLOCKS[r.emp.block],r.rank,r.p1,r.p2,r.note,r.p3,r.pen,r.bh,r.tax,r.net]); });
  download('bang-luong-'+UI.month+'.csv','﻿'+lines.map(function(l){return l.map(function(v){return '"'+String(v).replace(/"/g,'""')+'"';}).join(',');}).join('\r\n'),'text/csv');
  http('POST','/api/action',{type:'exportLog',payload:{month:UI.month}}).catch(function(){}); };
A.exportJson=function(){ location.href='/api/export'; };
A.reset=function(){ if(confirm('Thay toàn bộ dữ liệu nghiệp vụ bằng dữ liệu mẫu? (Tài khoản và phân quyền giữ nguyên)')) api('dataReset',{}); };
function download(name, text, type){ var a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([text],{type:type})); a.download=name; document.body.appendChild(a); a.click(); a.remove(); }

/* ---- sự kiện ---- */
document.addEventListener('click',function(e){
  var a=e.target.closest('[data-act]'); if(a&&A[a.dataset.act]){ A[a.dataset.act](a.dataset,e); }
  if(!e.target.closest('.pop,[data-act=pop]')) document.querySelectorAll('.pop.open').forEach(function(p){p.classList.remove('open');});
  if(e.target.id==='modal') closeModal(); });
document.addEventListener('keydown',function(e){ if(e.key==='Escape') closeModal(); if(e.key==='Enter' && e.target.id==='gsearch'){ UI.q=e.target.value; UI.debt=false; UI.st=''; if(location.hash!=='#/hocvien') location.hash='#/hocvien'; else render(); } });
document.addEventListener('submit',function(e){ var f=e.target; e.preventDefault();
  if(f.hasAttribute('data-login')){ var btn=f.querySelector('button'); btn.disabled=true;
    http('POST','/api/login',{email:f.email.value,password:f.password.value}).then(loadState).then(function(){ var fa=firstAllowed(); location.hash='#/'+(can('dash.view')?'':(fa||'')); render(); if(ME&&ME.mustChangePassword) A.pwForm({}, {preventDefault:function(){}}); })
      .catch(function(err){ toast(err.message,true); btn.disabled=false; }); return; }
  if(!f.dataset.form) return;
  var o={}; new FormData(f).forEach(function(v,k){o[k]=v;}); f.querySelectorAll('input[type=checkbox][name]').forEach(function(c){o[c.name]=c.checked;});
  var b=f.querySelector('button.p'); if(b) b.disabled=true;
  api(f.dataset.form,o).then(function(ok){ if(ok) closeModal(); else if(b) b.disabled=false; }); });
document.addEventListener('change',function(e){ var t=e.target;
  if(t.dataset.ui){ UI[t.dataset.ui]= t.type==='checkbox'?t.checked:t.value; render(); return; }
  if(t.dataset.rk){ api('rankSet',{month:UI.month,empId:t.dataset.id,field:t.dataset.rk,value:t.value}); return; }
  if(t.dataset.pol){ api('polSet',{polId:UI.polId,block:UI.block,field:t.dataset.pol,key:t.dataset.k,index:t.dataset.i,value:t.value}); return; }
  if(t.dataset.perm){ api('rolePerm',{role:t.dataset.role,perm:t.dataset.perm,on:t.checked}); return; }
  if(t.dataset.actChange==='importJson' && t.files[0]){ var rd=new FileReader(); rd.onload=function(){ var d; try{ d=JSON.parse(rd.result); }catch(x){ toast('File không phải JSON hợp lệ',true); return; } api('dataImport',{data:d}); }; rd.readAsText(t.files[0]); }
});
document.addEventListener('input',function(e){ if(e.target.dataset.ui==='q'){ UI.q=e.target.value; clearTimeout(window._qt); window._qt=setTimeout(function(){ render(); var i=document.querySelector('[data-ui=q]'); if(i){ i.focus(); i.setSelectionRange(i.value.length,i.value.length);} },300); } });

function applyBrand(){ document.documentElement.style.setProperty('--brand', (S&&S.settings.brand)||'#D7192D'); }
function render(){
  var root=document.getElementById('root');
  if(!ME||!S){ root.innerHTML=renderLogin(); return; }
  var parts=(location.hash.replace(/^#\/?/,'')||'').split('/'), r=parts[0]||'';
  if(!P[r]) r='';
  if(r==='' && !can('dash.view')){ var fa=firstAllowed(); if(fa){ location.hash='#/'+fa; return; } }
  root.innerHTML=renderShell(r==='hv'?'hocvien':r);
  document.getElementById('main').innerHTML = can(ROUTE_PERM[r]||'dash.view') ? P[r](parts[1]) : deny();
  if(ME.mustChangePassword) document.getElementById('main').insertAdjacentHTML('afterbegin', note('w','Bạn đang dùng mật khẩu do Quản trị viên cấp. <a href="#" data-act="pwForm"><b>Đổi mật khẩu ngay</b></a>.','lock'));
}
window.addEventListener('hashchange',function(){ render(); window.scrollTo(0,0); });
(function(){ var im=new Image(); im.onload=function(){ LOGO_OK=true; }; im.onerror=function(){ LOGO_OK=false; render(); }; im.src=LOGO; })();
http('GET','/api/meta').then(function(m){ META=m; }).catch(function(){}).then(loadState).then(render);
