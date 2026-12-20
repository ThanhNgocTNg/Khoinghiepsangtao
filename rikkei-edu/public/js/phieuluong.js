/* Bảng công tháng + gửi phiếu công & phiếu lương cho nhân viên (v0.12).
   HCNS nhập / dán bảng công → chốt phân hạng → gửi đồng loạt. Nhân viên xem phiếu ở "Phiếu công & lương của tôi",
   hệ thống ghi nhận đã xem, nhân viên gửi thắc mắc, HCNS trả lời. Phiếu là bản chụp lúc gửi (server/actions.js slipSend). */

IC.send = '<path d="M21 3 10 14"/><path d="m21 3-7 18-4-7-7-4z"/>';
function slipTodo() {
  var out = [];
  var mine = (S.myPay || []).filter(function (x) { return !x.seenAt; });
  if (mine.length) out.push(['cash', 'Có phiếu công & lương ' + mine.map(function (x) { return 'T' + (+x.month.slice(5)) + '/' + x.month.slice(0, 4); }).join(', ') + ' mới gửi cho bạn', '#/luongtoi']);
  if (can('bl.send')) { var q = (S.payslips || []).filter(function (x) { var l = x.thread[x.thread.length - 1]; return l && l.by === 'nv'; }).length; if (q) out.push(['inbox', q + ' thắc mắc về phiếu lương chờ trả lời', '#/phieuluong']); }
  return out;
}
function dt(iso) { if (!iso) return ''; var d = new Date(iso); return d.toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' }); }
function dnum(n) { return (+n || 0).toLocaleString('vi-VN', { maximumFractionDigits: 1 }); }

/* Phiếu công + phiếu lương của một người (dùng cho xem trước của HCNS và trang của nhân viên) */
function slipHtml(d, month, meta) {
  var t = d.ts || {}, line = function (k, v, sub, b) { return '<tr' + (b ? ' class="tot"' : '') + '><td>' + k + (sub ? '<div class="small mut">' + sub + '</div>' : '') + '</td><td class="r">' + v + '</td></tr>'; };
  return '<div class="slip"><div class="row" style="justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:12px"><div><div class="small mut">' + esc((S.settings.orgName) || 'Rikkei Education') + '</div><h2 style="font-size:20px;margin:2px 0">Phiếu công & phiếu lương ' + mlabel(month).toLowerCase() + '</h2><div><b>' + esc(d.name) + '</b> · ' + esc(d.dept) + ' · khối ' + esc(BLOCKS[d.block] || d.block) + ' · hạng ' + esc(d.rank) + '</div></div>' + (meta ? '<div class="small mut" style="text-align:right">' + meta + '</div>' : '') + '</div>' +
    '<div class="grid2"><div class="card flush"><div class="ch"><h2>Phiếu công</h2></div><div class="tw"><table><tbody>' +
    (d.ts ? line('Công chuẩn trong tháng', dnum(t.std) + ' ngày') + line('Ngày công thực tế', dnum(t.work)) + line('Nghỉ phép có lương', dnum(t.leave)) + line('Nghỉ không lương', t.unpaid ? '<span class="red">' + dnum(t.unpaid) + '</span>' : '0') + line('Đi muộn', (t.late || 0) + ' lần', t.late ? 'Khoản phạt (nếu có) nằm ở mục Phạt' : '') + line('<b>Công tính lương</b>', '<b>' + dnum(t.paid) + ' / ' + dnum(t.std) + '</b>', '', true)
      : '<tr><td class="empty">Không có bảng công.</td></tr>') + '</tbody></table></div></div>' +
    '<div class="card flush"><div class="ch"><h2>Phiếu lương</h2></div><div class="tw"><table><tbody>' +
    line('P1 · Lương cứng', fmt(d.p1), d.p1full !== d.p1 ? 'Theo hạng ' + fmt(d.p1full) + ' × công ' + dnum(t.paid) + '/' + dnum(t.std) : 'Theo hạng tháng') + line('P2 · Lương nhiệm vụ', fmt(d.p2), esc(d.p2note || '')) + line('P3 · Thành tích', fmt(d.p3), 'Đợt thưởng đã duyệt') +
    (d.pen ? line('Phạt / khấu trừ', '<span class="red">' + neg(d.pen) + '</span>', esc(d.penNote || '')) : '') +
    line('<b>Tổng thu nhập</b>', '<b>' + fmt(d.gross) + '</b>', '', true) + line('Bảo hiểm (phần người lao động)', neg(d.bh), d.bhRate + '% trên lương cứng theo hạng') +
    line('Thuế TNCN', neg(d.tax), 'Giảm trừ bản thân + ' + (d.dependents || 0) + ' người phụ thuộc') + line('<b>Thực nhận</b>', '<b>' + fmt(d.net) + ' ₫</b>', '', true) + '</tbody></table></div></div></div></div>';
}
function threadHtml(sl) {
  if (!sl.thread || !sl.thread.length) return '';
  return '<div style="display:flex;flex-direction:column;gap:8px;margin-top:8px">' + sl.thread.map(function (x) { return '<div class="note ' + (x.by === 'hr' ? 'g' : 'i') + '">' + ic(x.by === 'hr' ? 'check' : 'info') + '<div><b>' + esc(x.name) + '</b> <span class="small mut">' + (x.by === 'hr' ? 'HCNS' : 'Nhân viên') + ' · ' + dt(x.at) + '</span><div>' + esc(x.text) + '</div></div></div>'; }).join('') + '</div>';
}

/* ---------- Trang HCNS: bảng công & gửi phiếu ---------- */
P.phieuluong = function () {
  var m = UI.month, pr = payroll(S, m), T = S.timesheets && S.timesheets[m], std = T ? T.std : stdDays(m), edit = can('ns.time'), send = can('bl.send');
  var locked = !!(S.rankings[m] && S.rankings[m].locked), slips = {};
  (S.payslips || []).forEach(function (x) { if (x.month === m) slips[x.empId] = x; });
  var rows = pr.rows.filter(function (r) { return !(r.emp.leftDate && r.emp.leftDate < m + '-01'); });
  var st = rows.map(function (r) { var live = r.ts ? slipSnapshot(S, m, r) : null; return { r: r, sl: slips[r.emp.id], live: live, s: slipStatus(slips[r.emp.id], live) }; });
  var toSend = st.filter(function (x) { return x.live && (x.s.k === 'none' || x.s.k === 'changed'); }).length, noTs = rows.filter(function (r) { return !r.ts; }).length;
  var cnt = function (k) { return st.filter(function (x) { return x.s.k === k; }).length; };
  var steps = [['Nhập bảng công', !!T && !noTs, T ? (noTs ? noTs + ' người chưa có công' : 'Đủ ' + rows.length + ' người') : 'Chưa nhập'], ['Chốt phân hạng', locked, locked ? 'Đã chốt' : '<a href="#/phanhang">Chốt ở Phân hạng tháng</a>'], ['Duyệt hoa hồng (P2 khối KD)', pr.comApproved, pr.comApproved ? 'Đã duyệt' : 'Chưa duyệt: P2 khối KD = 0'], ['Gửi phiếu', toSend === 0 && cnt('none') === 0 && !!T, toSend ? toSend + ' phiếu chờ gửi' : (T ? 'Đã gửi hết' : '')]];
  var flow = '<div class="kpis">' + steps.map(function (x, i) { return kpi((i + 1) + '. ' + x[0], x[1] ? '<span style="color:var(--ok,#067647)">✓</span>' : '<span class="mut">○</span>', ['history', 'layers', 'percent', 'doc'][i], x[1] ? 'g' : 'y', x[2]); }).join('') + '</div>';
  var tag = function (s) { return '<span class="tag ' + ({ none: '', sent: 'b', seen: 'g', changed: 'w', ask: 'e' }[s.k]) + ' plain">' + s.t + '</span>'; };
  var inp = function (n, v, w) { return edit ? '<input name="' + n + '" value="' + (v === undefined ? '' : v) + '" inputmode="decimal" style="width:' + (w || 64) + 'px;text-align:right" aria-label="' + n + '">' : dnum(v); };
  var acts = (edit ? '<button class="btn" data-act="tsPaste">' + ic('upload') + 'Dán từ máy chấm công</button>' : '') + (send ? '<button class="btn p" data-act="slipSendAll"' + (toSend && locked ? '' : ' disabled title="' + (locked ? 'Không có phiếu nào cần gửi' : 'Chốt phân hạng trước') + '"') + '>' + ic('send') + 'Gửi đồng loạt (' + toSend + ')</button>' : '');
  var asks = (S.payslips || []).filter(function (x) { var l = x.thread[x.thread.length - 1]; return l && l.by === 'nv'; });
  return pageHead('Nhân sự & lương', 'Bảng công & gửi phiếu lương ' + mlabel(m).toLowerCase(), 'P1 tính theo công: lương cứng theo hạng × (ngày công + nghỉ phép) / công chuẩn. Phiếu gửi đi là bản chụp; sửa số liệu sau khi gửi thì gửi lại, nhân viên thấy bản mới nhất.', acts) + flow +
    (asks.length && send ? '<div class="card"><div class="ch"><h2>Thắc mắc chờ trả lời</h2><span class="tag e plain">' + asks.length + '</span></div>' + asks.map(function (x) { return '<div style="border-top:1px solid var(--line);padding-top:10px;margin-top:10px"><b>' + esc(x.data.name) + '</b> · ' + mlabel(x.month) + threadHtml(x) + '<form data-form="slipReply" class="row" style="margin-top:8px;gap:8px"><input type="hidden" name="id" value="' + x.id + '"><input name="text" required placeholder="Trả lời nhân viên…" style="flex:1"><button class="btn p">Trả lời</button></form></div>'; }).join('') + '</div>' : '') +
    '<form data-form="tsSave" id="tsform" class="card flush"><input type="hidden" name="month" value="' + m + '"><div class="ch"><h2>Bảng công</h2><div class="row" style="gap:10px"><label class="small">Công chuẩn ' + (edit ? '<input name="std" value="' + std + '" inputmode="decimal" style="width:64px;text-align:right">' : '<b>' + std + '</b>') + ' ngày</label>' + (edit ? '<button class="btn p">Lưu bảng công</button>' : '') + '</div></div>' +
    '<div class="tw"><table><thead><tr><th>Nhân sự</th><th class="r">Ngày công</th><th class="r">Nghỉ phép</th><th class="r">Không lương</th><th class="r">Đi muộn</th><th class="r">Công tính lương</th><th class="r">Thực nhận (₫)</th><th>Phiếu</th><th></th></tr></thead><tbody>' +
    st.map(function (x) { var e = x.r.emp, w = T && T.rows[e.id] || {}; return '<tr><td>' + who(e.name, (e.dept || '') + ' · ' + BLOCKS[e.block]) + '</td><td class="r">' + inp('w_' + e.id, w.work) + '</td><td class="r">' + inp('l_' + e.id, w.leave) + '</td><td class="r">' + inp('u_' + e.id, w.unpaid) + '</td><td class="r">' + inp('t_' + e.id, w.late, 52) + '</td><td class="r">' + (x.r.ts ? dnum(x.r.ts.paid) + '/' + dnum(x.r.ts.std) : '<span class="mut">—</span>') + '</td><td class="r"><b>' + (x.r.ts ? fmt(x.r.net) : '—') + '</b></td><td>' + tag(x.s) + (x.sl ? '<div class="small mut">Lần ' + x.sl.ver + ' · ' + dt(x.sl.sentAt) + (x.sl.seenAt ? ' · xem ' + dt(x.sl.seenAt) : '') + '</div>' : '') + '</td><td class="r" style="white-space:nowrap">' + (x.live ? '<button type="button" class="btn s" data-act="slipPreview" data-id="' + e.id + '">Xem</button>' + (send && locked ? ' <button type="button" class="btn s' + (x.s.k === 'none' || x.s.k === 'changed' ? ' p' : '') + '" data-act="slipSendOne" data-id="' + e.id + '">' + (x.sl ? 'Gửi lại' : 'Gửi') + '</button>' : '') : '') + '</td></tr>'; }).join('') +
    '</tbody></table></div></form>' +
    note('i', 'Tình trạng: ' + cnt('seen') + ' đã xem · ' + cnt('sent') + ' đã gửi chưa xem · ' + cnt('ask') + ' có thắc mắc · ' + cnt('changed') + ' cần gửi lại · ' + cnt('none') + ' chưa gửi. Nhân viên nhận thông báo ở chuông và trang chủ khi đăng nhập.', 'info');
};
A.slipPreview = function (d, e) {
  e.preventDefault(); var m = UI.month, r = payroll(S, m).rows.find(function (x) { return x.emp.id === d.id; }); if (!r || !r.ts) return;
  openModal(slipHtml(slipSnapshot(S, m, r), m, 'Xem trước – chưa gửi') + '<div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn" data-act="closeM">Đóng</button></div>');
  document.getElementById('mbox').classList.add('wide');
};
A.closeM = function (d, e) { e.preventDefault(); closeModal(); };
A.slipSendOne = function (d, e) { e.preventDefault(); api('slipSend', { month: UI.month, empIds: [d.id] }); };
A.slipSendAll = function (d, e) {
  e.preventDefault(); var m = UI.month;
  openModal('<div><h2 style="font-size:20px">Gửi phiếu công & lương ' + mlabel(m).toLowerCase() + '</h2><p class="sub">Gửi cho mọi nhân viên chưa nhận phiếu, và gửi lại cho người có số liệu đã thay đổi. Phiếu đã gửi mà không đổi thì bỏ qua.</p></div>' +
    (payroll(S, m).comApproved ? '' : note('w', 'Hoa hồng tháng này chưa duyệt: P2 khối Kinh doanh trên phiếu sẽ = 0. Nên duyệt hoa hồng trước.', 'alert')) +
    '<div class="row" style="justify-content:flex-end;gap:8px;margin-top:12px"><button class="btn" data-act="closeM">Hủy</button><button class="btn p" data-act="slipSendGo">' + ic('send') + 'Gửi ngay</button></div>');
};
A.slipSendGo = function (d, e) { e.preventDefault(); closeModal(); api('slipSend', { month: UI.month }); };

/* Dán bảng xuất từ máy chấm công / Excel: cột Họ tên (hoặc Mã NV), Ngày công, Nghỉ phép, Không lương, Đi muộn */
A.tsPaste = function (d, e) {
  e.preventDefault();
  openModal('<div><h2 style="font-size:20px">Dán bảng công</h2><p class="sub">Copy bảng từ file Excel / phần mềm máy chấm công (có dòng tiêu đề) rồi dán vào đây. Hệ thống nhận các cột: <b>Mã NV</b> hoặc <b>Họ tên</b>, <b>Ngày công</b>, <b>Nghỉ phép</b>, <b>Không lương</b>, <b>Đi muộn</b>. Dán xong kiểm tra lại rồi bấm Lưu bảng công.</p></div>' +
    '<textarea id="tsgrid" rows="10" style="width:100%;font-family:monospace" placeholder="Họ tên&#9;Ngày công&#9;Nghỉ phép&#9;Không lương&#9;Đi muộn&#10;Trần Quốc Bảo&#9;21&#9;0&#9;0&#9;1"></textarea>' +
    '<div class="row" style="justify-content:flex-end;gap:8px;margin-top:12px"><button class="btn" data-act="closeM">Hủy</button><button class="btn p" data-act="tsPasteGo">Điền vào bảng công</button></div>');
};
function normName(x) { return String(x || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'd').toLowerCase().replace(/\s+/g, ' ').trim(); }
A.tsPasteGo = function (d, e) {
  e.preventDefault();
  var g = parseGrid(document.getElementById('tsgrid').value).filter(function (r) { return r.some(function (c) { return String(c).trim(); }); });
  if (g.length < 2) { toast('Cần dòng tiêu đề và ít nhất 1 dòng dữ liệu.', true); return; }
  var H = g[0].map(normName), col = function (re) { return H.findIndex(function (h) { return re.test(h); }); };
  var ci = { id: col(/^(ma|ma nv|ma nhan vien|id)$/), name: col(/ten|nhan vien/), w: col(/ngay cong|cong thuc te|^cong$/), l: col(/phep/), u: col(/khong luong/), t: col(/muon/) };
  if (ci.w < 0 || (ci.id < 0 && ci.name < 0)) { toast('Không thấy cột "Ngày công" hoặc cột Họ tên / Mã NV.', true); return; }
  closeModal();
  var ok = 0, miss = [], f = document.getElementById('tsform');
  g.slice(1).forEach(function (r) {
    var key = ci.id >= 0 ? String(r[ci.id]).trim() : '', nm = ci.name >= 0 ? normName(r[ci.name]) : '';
    var em = S.employees.find(function (x) { return (key && (x.id === key || x.code === key)) || (nm && normName(x.name) === nm); });
    if (!em) { miss.push(ci.name >= 0 ? r[ci.name] : key); return; }
    var set = function (p, i) { var el = f.querySelector('[name="' + p + em.id + '"]'); if (el) el.value = i >= 0 ? String(r[i]).trim().replace(',', '.') || '0' : (p === 'w_' ? '' : '0'); };
    set('w_', ci.w); set('l_', ci.l); set('u_', ci.u); set('t_', ci.t); ok++;
  });
  toast('Đã điền ' + ok + ' người' + (miss.length ? ', không khớp: ' + miss.join(', ') : '') + '. Kiểm tra rồi bấm Lưu bảng công.', !!miss.length);
};

/* ---------- Trang nhân viên: phiếu công & lương của tôi ---------- */
P.luongtoi = function (month) {
  var L = S.myPay || [];
  if (!L.length) return pageHead('Cá nhân', 'Phiếu công & lương của tôi') + '<div class="card"><div class="empty">Chưa có phiếu nào. Phòng HCNS gửi phiếu công và phiếu lương vào cuối mỗi tháng, bạn sẽ thấy thông báo ở chuông.</div></div>';
  var cur = L.find(function (x) { return x.month === month; }) || L[0];
  if (!cur.seenAt && !P.luongtoi._seen[cur.id]) { P.luongtoi._seen[cur.id] = 1; setTimeout(function () { api('slipSeen', { id: cur.id }); }, 0); }
  var seg = '<div class="seg">' + L.map(function (x) { return '<a href="#/luongtoi/' + x.month + '" class="' + (x === cur ? 'on' : '') + '">T' + (+x.month.slice(5)) + '/' + x.month.slice(0, 4) + (x.seenAt ? '' : ' •') + '</a>'; }).join('') + '</div>';
  return pageHead('Cá nhân', 'Phiếu công & lương của tôi', 'Chỉ bạn và phòng HCNS thấy phiếu này. Có sai sót, gửi thắc mắc ngay bên dưới.', '<button class="btn" onclick="window.print()">' + ic('download') + 'In / lưu PDF</button>') +
    '<div style="margin-bottom:16px">' + seg + '</div>' +
    slipHtml(cur.data, cur.month, 'Gửi bởi ' + esc(cur.sentBy) + '<br>' + dt(cur.sentAt) + (cur.ver > 1 ? '<br><b>Bản sửa lần ' + cur.ver + '</b>' : '')) +
    '<div class="card"><div class="ch"><h2>Thắc mắc về phiếu này</h2></div>' + (threadHtml(cur) || '<div class="small mut">Chưa có trao đổi nào.</div>') +
    '<form data-form="slipQuery" class="row" style="margin-top:10px;gap:8px"><input type="hidden" name="id" value="' + cur.id + '"><input name="text" required placeholder="VD: Em nghỉ phép 1 ngày nhưng phiếu ghi không lương…" style="flex:1"><button class="btn p">Gửi thắc mắc</button></form></div>';
};
P.luongtoi._seen = {};
