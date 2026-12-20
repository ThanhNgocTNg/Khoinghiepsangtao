/* Trang chủ theo vai trò (v0.11) + Phiếu lương của tôi.
   Ai đăng nhập cũng vào #/ và thấy đúng phần việc của mình: Điều hành (BGĐ), Tuyển sinh (tư vấn viên, trưởng phòng KD),
   Đào tạo, Kế toán, Nhân sự, Hành chính, Cá nhân. Người có nhiều vai trò chuyển qua lại bằng thanh chọn ở đầu trang.
   Mỗi phần chỉ hiện khi có quyền tương ứng; số liệu vẫn là dữ liệu đã được máy chủ cắt theo quyền. */

var HOME_TABS = [
  ['dh', 'Điều hành', 'dash.view'],
  ['kt', 'Kế toán', 'kt.view'],
  ['ts', 'Tuyển sinh & học phí', 'hv.enroll|hv.receipt'],
  ['dt', 'Đào tạo', 'ct.edit'],
  ['ns', 'Nhân sự', 'ns.view|bl.view|ph.edit'],
  ['hc', 'Hành chính', 'hc.view'],
  ['me', 'Cá nhân', '*']
];
function homeTabs() { return HOME_TABS.filter(function (t) { return can(t[2]); }); }
A.homeTab = function (d, e) { e.preventDefault(); UI.homeTab = d.v; render(); };

function pendingCard(pend) {
  return '<div class="card"><div class="ch"><h2>Việc chờ bạn xử lý</h2><span class="tag br plain">' + pend.length + '</span></div>' +
    (pend.length ? '<div style="display:flex;flex-direction:column;gap:8px">' + pend.map(function (p) { return '<a href="' + p[2] + '" class="note i" style="color:var(--ink);background:var(--surface);border-color:var(--line)">' + ic(p[0]) + '<div style="flex:1">' + p[1] + '</div>' + ic('arrow') + '</a>'; }).join('') + '</div>' : '<div class="empty">Không có việc nào đang chờ.</div>') + '</div>';
}
function phoneOf(s) { return s && s.phone ? '<a href="tel:' + esc(s.phone) + '">' + esc(s.phone) + '</a>' : '<span class="mut">—</span>'; }

/* Danh sách cần nhắc đóng học phí: quá hạn + đến hạn trong N ngày, trong phạm vi được xem */
function dueList(today, days) {
  var rows = [];
  S.enrollments.forEach(function (en) {
    if (!visibleEnrollment(S, ME, en)) return;
    var st = enrollmentState(S, en, today);
    if (st.overdueAmt > 0) rows.push({ en: en, amt: st.overdueAmt, due: '', late: st.overdueDays });
  });
  upcomingDue(S, today, days, function (en) { return visibleEnrollment(S, ME, en); }).forEach(function (u) {
    if (rows.some(function (r) { return r.en.id === u.en.id; })) return;
    rows.push({ en: u.en, amt: u.rest, due: u.due, late: 0, no: u.no });
  });
  return rows.sort(function (a, b) { return b.late - a.late || (a.due < b.due ? -1 : 1); });
}
function dueCard(today, title, limit) {
  var rows = dueList(today, 7), tot = rows.reduce(function (a, r) { return a + r.amt; }, 0);
  return '<div class="card flush"><div class="ch"><h2>' + title + '</h2><span class="small mut">' + rows.length + ' học viên · ' + fmt(tot) + ' ₫</span></div><div class="tw"><table><thead><tr><th>Học viên</th><th>Điện thoại</th><th>Lớp</th><th class="r">Số tiền (₫)</th><th>Hạn</th><th>Tư vấn viên</th></tr></thead><tbody>' +
    (rows.slice(0, limit || 10).map(function (r) {
      var s = byId(S.students, r.en.studentId) || {};
      return '<tr><td>' + who(s.name, s.code, '#/hv/' + s.id) + '</td><td>' + phoneOf(s) + '</td><td>' + esc(cls(r.en.classId).code) + '</td><td class="r">' + fmt(r.amt) + '</td><td>' + (r.late ? '<span class="tag e plain">Quá hạn ' + r.late + ' ngày</span>' : '<span class="tag w plain">Đợt ' + r.no + ' · ' + r.due + '</span>') + '</td><td>' + r.en.consultants.map(function (c) { return esc(emp(c.empId).name); }).join(', ') + '</td></tr>';
    }).join('') || '<tr><td colspan="6" class="empty">Không có học viên quá hạn hay đến hạn trong 7 ngày tới.</td></tr>') +
    '</tbody></table></div>' + (rows.length > (limit || 10) ? '<div class="small mut" style="padding:10px 18px"><a href="#/hocvien">Xem tất cả ' + rows.length + ' học viên →</a></div>' : '') + '</div>';
}

/* ---------- Điều hành (Ban giám đốc, trưởng phòng KD, KTT) ---------- */
function homeExec(m, today) {
  var sign = 0, cnt = 0, od = 0, odn = 0, debt = 0, rows = [], active = 0, quit = 0;
  S.enrollments.forEach(function (en) {
    var st = enrollmentState(S, en, today);
    if (en.created.slice(0, 7) === m) { sign += en.payable; cnt++; }
    if (en.status === 'Đang học') active++;
    if ((en.status === 'Thôi học' || en.status === 'Chấm dứt HĐ') && statusEvents(en).some(function (e) { return e.to === en.status && e.date.slice(0, 7) === m; })) quit++;
    debt += st.debt; if (st.overdueAmt > 0) { od += st.overdueAmt; odn++; rows.push([en, st]); }
  });
  var byM = {}; S.receipts.forEach(function (r) { var k = r.date.slice(0, 7); byM[k] = (byM[k] || 0) + (r.kind === 'hoan' ? -r.amount : r.amount); });
  var ms = monthsBack(m, 6), mx = Math.max.apply(null, ms.map(function (k) { return byM[k] || 0; }).concat([1]));
  rows.sort(function (a, b) { return b[1].overdueDays - a[1].overdueDays; });
  var pr = can('bl.view') ? payroll(S, m) : null;
  var fin = '';
  if (S.acct && can('kt.report')) {
    var is = incomeStatement(S, m, m), cashBal = accBalance(S, '111', monthEnd(m)) + accBalance(S, '112', monthEnd(m));
    fin = kpi('Lãi / lỗ trong tháng', '<span class="' + (is.c60 < 0 ? 'red' : '') + '">' + mil(is.c60) + '</span> <small>triệu ₫</small>', 'trend', is.c60 < 0 ? 'r' : 'g', 'Theo chứng từ đã ghi sổ · <a href="#/dashtc">chi tiết</a>') +
      kpi('Tiền hiện có', mil(cashBal) + ' <small>triệu ₫</small>', 'wallet', 'b', 'Quỹ + ngân hàng cuối ' + mlabel(m).toLowerCase());
  }
  var chart = '<div style="display:flex;align-items:flex-end;gap:14px;height:220px;padding-top:12px">' + ms.map(function (k) { var v = byM[k] || 0, h = Math.max(4, Math.round(v / mx * 170)); return '<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:8px;justify-content:flex-end;height:100%"><span class="small" style="font-weight:600">' + mil(v) + '</span><div style="width:100%;max-width:56px;height:' + h + 'px;border-radius:8px 8px 4px 4px;background:' + (k === m ? 'var(--brand)' : 'var(--brand-100)') + '"></div><span class="small mut">T' + (+k.slice(5)) + '</span></div>'; }).join('') + '</div>';
  return '<div class="kpis">' + kpi('Doanh số ghi danh', mil(sign) + ' <small>triệu ₫</small>', 'trend', '', cnt + ' ghi danh mới trong kỳ') + kpi('Thực thu (trừ hoàn)', mil(byM[m] || 0) + ' <small>triệu ₫</small>', 'cash', 'g', 'Phiếu thu trong kỳ') +
    kpi('Học viên đang học', active + '', 'users', 'b', quit ? '<span class="red">' + quit + ' thôi học / chấm dứt trong kỳ</span>' : 'Không ai thôi học trong kỳ') +
    kpi('Công nợ quá hạn', '<span class="red">' + mil(od) + '</span> <small>triệu ₫</small>', 'alert', 'r', odn + ' ghi danh quá hạn · còn phải thu ' + mil(debt) + ' tr') +
    fin + (pr ? kpi('Quỹ lương kỳ', mil(pr.tot.gross) + ' <small>triệu ₫</small>', 'table', 'y', 'Tổng thu nhập theo 3P') : '') + '</div>' +
    '<div class="grid2"><div class="card"><div class="ch"><h2>Thực thu 6 tháng gần nhất</h2><span class="small mut">triệu ₫</span></div>' + chart + '</div>' +
    (can('hh.all') ? salesBoard(m) : '') + '</div>' +
    '<div class="card flush"><div class="ch"><h2>Học viên quá hạn lâu nhất</h2>' + (can('hv.view') ? '<a href="#/hocvien">Xem tất cả →</a>' : '') + '</div><div class="tw"><table><thead><tr><th>Học viên</th><th>Lớp</th><th class="r">Quá hạn (₫)</th><th class="r">Số ngày</th><th>Tư vấn viên</th></tr></thead><tbody>' +
    (rows.slice(0, 6).map(function (x) { var en = x[0], st = x[1], s = byId(S.students, en.studentId); return '<tr><td>' + who(s.name, s.code, can('hv.view') ? '#/hv/' + s.id : '') + '</td><td>' + esc(cls(en.classId).code) + '</td><td class="r">' + fmt(st.overdueAmt) + '</td><td class="r"><span class="tag e plain">' + st.overdueDays + ' ngày</span></td><td>' + en.consultants.map(function (c) { return esc(emp(c.empId).name); }).join(', ') + '</td></tr>'; }).join('') || '<tr><td colspan="5" class="empty">Không có học viên quá hạn.</td></tr>') + '</tbody></table></div></div>';
}

/* Doanh số + thực thu theo tư vấn viên trong kỳ (chia theo % đồng tư vấn) */
function salesStats(m) {
  var M = {};
  function row(id) { return M[id] || (M[id] = { id: id, sign: 0, n: 0, cash: 0, debt: 0 }); }
  var today = TODAY();
  S.enrollments.forEach(function (en) {
    var st = enrollmentState(S, en, today);
    en.consultants.forEach(function (c) { var r = row(c.empId); if (en.created.slice(0, 7) === m) { r.sign += en.payable * c.pct / 100; r.n += c.pct / 100; } r.debt += st.overdueAmt * c.pct / 100; });
  });
  S.receipts.forEach(function (rc) { if (rc.date.slice(0, 7) !== m) return; var en = byId(S.enrollments, rc.enrollmentId); if (!en) return; en.consultants.forEach(function (c) { row(c.empId).cash += (rc.kind === 'hoan' ? -rc.amount : rc.amount) * c.pct / 100; }); });
  return M;
}
function salesBoard(m) {
  var M = salesStats(m), list = S.employees.filter(function (e) { return e.block === 'kd'; }).map(function (e) { return Object.assign({ name: e.name }, M[e.id] || { sign: 0, n: 0, cash: 0, debt: 0 }); }).sort(function (a, b) { return b.cash - a.cash; });
  return '<div class="card flush"><div class="ch"><h2>Tư vấn viên ' + mlabel(m).toLowerCase() + '</h2><a href="#/hoahong">Hoa hồng →</a></div><div class="tw"><table><thead><tr><th>Tư vấn viên</th><th class="r">Ghi danh</th><th class="r">Doanh số</th><th class="r">Thực thu</th><th class="r">Nợ quá hạn</th></tr></thead><tbody>' +
    list.map(function (r) { return '<tr><td>' + who(r.name) + '</td><td class="r">' + (Math.round(r.n * 10) / 10).toLocaleString('vi-VN') + '</td><td class="r">' + mil(r.sign) + ' tr</td><td class="r"><b>' + mil(r.cash) + ' tr</b></td><td class="r ' + (r.debt ? 'red' : '') + '">' + mil(r.debt) + ' tr</td></tr>'; }).join('') + '</tbody></table></div></div>';
}

/* ---------- Tuyển sinh & học phí (tư vấn viên, trưởng phòng KD, kế toán thu tiền) ---------- */
function homeSales(m, today) {
  var mine = !can('hv.all'), myCom = 0, my = { sign: 0, n: 0, active: 0, debt: 0 };
  if (ME.empId) {
    commissions(S).forEach(function (c) { if (c.month === m && c.empId === ME.empId) myCom += c.amount; });
    S.enrollments.forEach(function (en) { var c = en.consultants.find(function (x) { return x.empId === ME.empId; }); if (!c) return; if (en.created.slice(0, 7) === m) { my.sign += en.payable * c.pct / 100; my.n++; } if (en.status === 'Đang học') my.active++; my.debt += enrollmentState(S, en, today).debt * c.pct / 100; });
  }
  var leads = S.students.filter(function (s) { return s.importedAt && !S.enrollments.some(function (e) { return e.studentId === s.id; }); });
  var k = '';
  if (ME.empId && S.enrollments.some(function (en) { return en.consultants.some(function (c) { return c.empId === ME.empId; }); })) {
    k = '<div class="kpis">' + kpi('Doanh số của tôi', mil(my.sign) + ' <small>triệu ₫</small>', 'trend', '', my.n + ' ghi danh trong ' + mlabel(m).toLowerCase()) +
      kpi('Hoa hồng của tôi', mil(myCom) + ' <small>triệu ₫</small>', 'percent', 'g', S.commissionApprovals[m] ? 'Đã duyệt, vào P2 lương' : 'Tạm tính, chờ duyệt') +
      kpi('Học viên của tôi đang học', my.active + '', 'users', 'b', 'Còn nợ ' + mil(my.debt) + ' triệu ₫ (theo tỷ lệ của tôi)') +
      (leads.length && can('hv.import') ? kpi('Lead chờ ghi danh', leads.length + '', 'link', 'y', '<a href="#/ketnoi">Mở danh sách</a>') : '') + '</div>';
  }
  return k + dueCard(today, mine ? 'Học viên của tôi cần nhắc đóng học phí' : 'Cần nhắc đóng học phí (quá hạn + đến hạn 7 ngày)', 12);
}

/* ---------- Đào tạo ---------- */
function homeTraining(m, today) {
  var C = {};
  S.enrollments.forEach(function (en) { var r = C[en.classId] || (C[en.classId] = { a: 0, r: 0, q: 0, d: 0, n: 0 }); r.n++; if (en.status === 'Đang học') r.a++; else if (en.status === 'Bảo lưu') r.r++; else if (en.status === 'Thôi học' || en.status === 'Chấm dứt HĐ') r.q++; else if (en.status === 'Đã đặt cọc') r.d++; });
  var lmsBy = {}; lmsInactive(S, today, 14).forEach(function (x) { S.enrollments.filter(function (e) { return e.studentId === x.s.id && e.status === 'Đang học'; }).forEach(function (e) { lmsBy[e.classId] = (lmsBy[e.classId] || 0) + 1; }); });
  var classes = S.classes.filter(function (c) { return C[c.id] && (C[c.id].a || C[c.id].d || C[c.id].r); }).sort(function (a, b) { return a.start < b.start ? 1 : -1; });
  var tot = { a: 0, r: 0, q: 0, d: 0 }; Object.keys(C).forEach(function (k) { ['a', 'r', 'q', 'd'].forEach(function (x) { tot[x] += C[k][x]; }); });
  var upcoming = S.classes.filter(function (c) { return c.start > today && daysBetween(today, c.start) <= 30; });
  var inact = lmsInactive(S, today, 14), back = S.enrollments.filter(function (en) { return en.status === 'Bảo lưu' && en.reserve && en.reserve.until && daysBetween(today, en.reserve.until) <= 30; });
  return '<div class="kpis">' + kpi('Đang học', tot.a + '', 'users', '', classes.length + ' lớp đang có học viên') + kpi('Sắp khai giảng', upcoming.length + ' lớp', 'book', 'b', upcoming.map(function (c) { return esc(c.code) + ' ' + c.start.slice(5).split('-').reverse().join('/'); }).join(' · ') || 'Không có lớp nào trong 30 ngày') +
    kpi('Không vào LMS ≥ 14 ngày', '<span class="' + (inact.length ? 'red' : '') + '">' + inact.length + '</span>', 'alert', 'r', 'Nguy cơ bỏ học') + kpi('Bảo lưu', tot.r + '', 'history', 'y', back.length + ' người hẹn quay lại trong 30 ngày') + '</div>' +
    '<div class="card flush"><div class="ch"><h2>Lớp đang chạy</h2><a href="#/chuongtrinh">Chương trình & lớp →</a></div><div class="tw"><table><thead><tr><th>Lớp</th><th>Chương trình</th><th>Cơ sở</th><th>Khai giảng</th><th class="r">Đang học</th><th class="r">Đặt cọc</th><th class="r">Bảo lưu</th><th class="r">Thôi học / chấm dứt</th><th class="r">Không vào LMS</th></tr></thead><tbody>' +
    classes.map(function (c) { var r = C[c.id], p = prog(c.programId); return '<tr><td><b>' + esc(c.code) + '</b></td><td>' + esc(p.name || '') + '</td><td>' + esc(c.branch || '') + '</td><td>' + (c.start || '') + '</td><td class="r"><b>' + r.a + '</b></td><td class="r">' + (r.d || '') + '</td><td class="r">' + (r.r || '') + '</td><td class="r ' + (r.q ? 'red' : '') + '">' + (r.q ? r.q + ' (' + Math.round(r.q / r.n * 100) + '%)' : '') + '</td><td class="r">' + (lmsBy[c.id] ? '<span class="tag e plain">' + lmsBy[c.id] + '</span>' : '') + '</td></tr>'; }).join('') + '</tbody></table></div></div>' +
    '<div class="grid2"><div class="card flush"><div class="ch"><h2>Học viên không vào LMS từ 14 ngày</h2></div><div class="tw"><table><thead><tr><th>Học viên</th><th>Điện thoại</th><th class="r">Số ngày</th></tr></thead><tbody>' +
    (inact.slice(0, 8).map(function (x) { return '<tr><td>' + who(x.s.name, x.s.code, '#/hv/' + x.s.id) + '</td><td>' + phoneOf(x.s) + '</td><td class="r"><span class="tag e plain">' + x.days + ' ngày</span></td></tr>'; }).join('') || '<tr><td colspan="3" class="empty">Học viên đều vào LMS đều đặn (hoặc chưa kết nối LMS).</td></tr>') + '</tbody></table></div></div>' +
    '<div class="card flush"><div class="ch"><h2>Bảo lưu hẹn quay lại trong 30 ngày</h2><a href="#/theodoi">Theo dõi →</a></div><div class="tw"><table><thead><tr><th>Học viên</th><th>Lớp</th><th>Ngày hẹn</th></tr></thead><tbody>' +
    (back.map(function (en) { var s = byId(S.students, en.studentId) || {}, d = daysBetween(today, en.reserve.until); return '<tr><td>' + who(s.name, s.phone, '#/hv/' + s.id) + '</td><td>' + esc(cls(en.classId).code) + '</td><td>' + en.reserve.until + ' ' + (d < 0 ? '<span class="tag e plain">quá ' + (-d) + ' ngày</span>' : '<span class="tag w plain">còn ' + d + ' ngày</span>') + '</td></tr>'; }).join('') || '<tr><td colspan="3" class="empty">Không có.</td></tr>') + '</tbody></table></div></div></div>';
}

/* ---------- Kế toán ---------- */
function homeAcct(m, today) {
  var todayCash = 0, nToday = 0;
  S.receipts.forEach(function (r) { if (r.date === today) { todayCash += r.kind === 'hoan' ? -r.amount : r.amount; nToday++; } });
  var due7 = upcomingDue(S, today, 7).reduce(function (a, u) { return a + u.rest; }, 0), refund = 0;
  S.enrollments.forEach(function (en) { refund += enrollmentState(S, en, today).refundDue; });
  var un = S.acct ? S.acct.vouchers.filter(function (v) { return !v.posted; }) : [];
  var cashBal = S.acct ? accBalance(S, '111', today) + accBalance(S, '112', today) : 0;
  var misa = S.acct && misaMode(S, m);
  return '<div class="kpis">' + kpi('Thu hôm nay', mil(todayCash) + ' <small>triệu ₫</small>', 'cash', '', nToday + ' phiếu thu') + kpi('Đến hạn thu 7 ngày tới', mil(due7) + ' <small>triệu ₫</small>', 'history', 'b', 'Chưa tính phần đã quá hạn') +
    kpi('Chứng từ chưa ghi sổ', un.length + '', 'book', un.length ? 'y' : 'g', un.length ? 'Tổng ' + mil(un.reduce(function (a, v) { return a + voucherTotal(v); }, 0)) + ' tr · <a href="#/taichinh">mở</a>' : 'Đã ghi sổ hết') +
    kpi('Tiền hiện có', mil(cashBal) + ' <small>triệu ₫</small>', 'wallet', 'g', 'Quỹ + ngân hàng, đã ghi sổ') + (refund ? kpi('Phải hoàn học viên', '<span class="red">' + mil(refund) + '</span> <small>triệu ₫</small>', 'alert', 'r', 'Từ thanh lý hợp đồng') : '') + '</div>' +
    (misa ? note('i', 'Kỳ này lấy sổ từ MISA: phiếu thu học phí không tự ghi sổ. Nhớ nhập Sổ nhật ký chung và <a href="#/misa">đối chiếu học phí</a>.', 'info') : '') +
    (un.length ? '<div class="card flush"><div class="ch"><h2>Chứng từ chờ ghi sổ</h2><a href="#/taichinh">Tất cả →</a></div><div class="tw"><table><thead><tr><th>Số</th><th>Ngày</th><th>Diễn giải</th><th class="r">Số tiền (₫)</th></tr></thead><tbody>' +
      un.slice(0, 8).map(function (v) { return '<tr><td class="mono">' + esc(v.no || '') + '</td><td>' + esc(v.date || '') + '</td><td>' + esc(v.desc || v.memo || '') + '</td><td class="r">' + fmt(voucherTotal(v)) + '</td></tr>'; }).join('') + '</tbody></table></div></div>' : '') +
    dueCard(today, 'Học phí cần thu (quá hạn + đến hạn 7 ngày)', 10);
}

/* ---------- Nhân sự ---------- */
function homeHR(m, today) {
  var act = S.employees.filter(function (e) { return !e.leftDate || e.leftDate > today; });
  var scope = scopeBlocks ? scopeBlocks(ME) : null, mineB = act.filter(function (e) { return !scope || !scope.length || scope.indexOf(e.block) >= 0; });
  var rk = S.rankings[m], noKpi = mineB.filter(function (e) { return e.block !== 'bo' && e.block !== 'kd' && !(rk && rk.rows[e.id] && rk.rows[e.id].kpi !== undefined && rk.rows[e.id].kpi !== ''); });
  var pr = can('bl.view') ? payroll(S, m) : null, by = {};
  act.forEach(function (e) { by[e.block] = (by[e.block] || 0) + 1; });
  return '<div class="kpis">' + (can('ns.view') ? kpi('Nhân sự đang làm', act.length + '', 'idcard', '', Object.keys(by).map(function (k) { return BLOCKS[k] + ' ' + by[k]; }).join(' · ')) : '') +
    kpi('Phân hạng ' + mlabel(m).toLowerCase(), rk && rk.locked ? 'Đã chốt' : 'Chưa chốt', 'layers', rk && rk.locked ? 'g' : 'y', noKpi.length ? '<span class="red">' + noKpi.length + ' người chưa nhập KPI</span> · <a href="#/phanhang">nhập</a>' : 'Đủ KPI') +
    (pr ? kpi('Quỹ lương kỳ', mil(pr.tot.gross) + ' <small>triệu ₫</small>', 'table', 'b', 'Thực nhận ' + mil(pr.tot.net) + ' tr · <a href="#/bangluong">bảng lương</a>') : '') +
    (pr ? kpi('BH + thuế TNCN', mil(pr.tot.bh + pr.tot.tax) + ' <small>triệu ₫</small>', 'shield', 'y', 'Phần người lao động') : '') + '</div>' +
    (noKpi.length ? '<div class="card flush"><div class="ch"><h2>Chưa có KPI ' + mlabel(m).toLowerCase() + '</h2><a href="#/phanhang">Phân hạng →</a></div><div class="tw"><table><thead><tr><th>Nhân sự</th><th>Khối</th><th>Hạng mặc định</th></tr></thead><tbody>' +
      noKpi.map(function (e) { return '<tr><td>' + who(e.name, e.dept) + '</td><td>' + BLOCKS[e.block] + '</td><td>' + esc(e.defaultRank || '') + '</td></tr>'; }).join('') + '</tbody></table></div></div>' : '');
}

/* ---------- Hành chính ---------- */
function homeAdmin(m, today) {
  var H = S.hc; if (!H) return '';
  var inUse = H.assets.filter(function (a) { return a.status === 'Đang dùng' || a.holder; }).length;
  var inc = H.incidents.filter(function (i) { return i.status !== 'Đã xong'; }), low = lowStock(S), ca = contractAlerts(S, today, 30);
  return '<div class="kpis">' + kpi('Tài sản & CCDC', H.assets.length + '', 'qr', '', inUse + ' đang sử dụng / giao người giữ') + kpi('Sự cố chưa xong', '<span class="' + (inc.length ? 'red' : '') + '">' + inc.length + '</span>', 'tool', 'r', '<a href="#/phong">Phòng học & sự cố</a>') +
    kpi('Vật tư dưới định mức', low.length + '', 'inbox', 'y', '<a href="#/kho">Kho</a>') + kpi('Hợp đồng cần xử lý', ca.length + '', 'doc', 'b', 'Thanh toán / hết hạn trong 30 ngày') + '</div>' +
    '<div class="grid2"><div class="card flush"><div class="ch"><h2>Sự cố đang mở</h2><a href="#/phong">Tất cả →</a></div><div class="tw"><table><thead><tr><th>Sự cố</th><th>Ngày</th><th>Trạng thái</th></tr></thead><tbody>' +
    (inc.slice(0, 6).map(function (i) { return '<tr><td><b>' + esc(i.title) + '</b><div class="small mut">' + esc(i.branch || '') + ' · ' + esc(i.byName || '') + '</div></td><td>' + i.date + '</td><td><span class="tag ' + (i.status === 'Mới' ? 'e' : 'w') + ' plain">' + esc(i.status) + '</span></td></tr>'; }).join('') || '<tr><td colspan="3" class="empty">Không có sự cố.</td></tr>') + '</tbody></table></div></div>' +
    '<div class="card flush"><div class="ch"><h2>Hợp đồng đến kỳ thanh toán / hết hạn</h2><a href="#/hopdong">Tất cả →</a></div><div class="tw"><table><thead><tr><th>Hợp đồng</th><th>Việc</th><th>Ngày</th></tr></thead><tbody>' +
    (ca.slice(0, 6).map(function (x) { return '<tr><td><b>' + esc(x.c.name || x.c.title || '') + '</b></td><td>' + (x.kind === 'pay' ? 'Thanh toán kỳ ' + esc(x.next.period || '') : 'Hết hạn – gia hạn?') + '</td><td>' + x.date + ' ' + (x.days < 0 ? '<span class="tag e plain">quá ' + (-x.days) + ' ngày</span>' : '<span class="tag w plain">còn ' + x.days + ' ngày</span>') + '</td></tr>'; }).join('') || '<tr><td colspan="3" class="empty">Không có.</td></tr>') + '</tbody></table></div></div></div>';
}

/* ---------- Cá nhân: ai cũng có ---------- */
function homeMe(m, today) {
  var H = S.hc, mineA = H && ME.empId ? H.assets.filter(function (a) { return a.holder === ME.empId; }) : [];
  var myReq = H ? H.requests.filter(function (r) { return r.by === ME.id && r.status !== 'Đã xuất' && r.status !== 'Từ chối'; }).length : 0;
  var myBook = H ? H.bookings.filter(function (b) { return b.by === ME.id && b.date >= today; }).length : 0;
  var pay = (S.myPay || [])[0];
  return '<div class="kpis">' + (pay ? kpi('Thực nhận ' + mlabel(pay.month).toLowerCase(), mil(pay.net) + ' <small>triệu ₫</small>', 'cash', '', (pay.final ? 'Đã chốt' : 'Tạm tính') + ' · <a href="#/luongtoi">xem phiếu lương</a>') : '') +
    kpi('Tài sản tôi đang giữ', mineA.length + '', 'qr', 'b', mineA.slice(0, 2).map(function (a) { return esc(a.name); }).join(', ') || 'Chưa được giao') +
    kpi('Đề nghị đang chờ', myReq + '', 'inbox', 'y', '<a href="#/yeucau">Yêu cầu của tôi</a>') + kpi('Lịch đặt phòng sắp tới', myBook + '', 'door', 'g', '<a href="#/yeucau">Đặt phòng họp</a>') + '</div>' +
    note('i', 'Cần văn phòng phẩm, mua thiết bị, báo hỏng hay đặt phòng họp: vào <a href="#/yeucau"><b>Yêu cầu của tôi</b></a>.', 'info');
}

P[''] = function () {
  var m = UI.month, today = TODAY(), tabs = homeTabs(), pend = pending();
  if (!UI.homeTab || !tabs.some(function (t) { return t[0] === UI.homeTab; })) UI.homeTab = tabs[0][0];
  var t = UI.homeTab, body = { dh: homeExec, ts: homeSales, dt: homeTraining, kt: homeAcct, ns: homeHR, hc: homeAdmin, me: homeMe }[t](m, today);
  var seg = tabs.length > 1 ? '<div class="seg" role="tablist" aria-label="Góc nhìn">' + tabs.map(function (x) { return '<a href="#/" role="tab" aria-selected="' + (x[0] === t) + '" data-act="homeTab" data-v="' + x[0] + '" class="' + (x[0] === t ? 'on' : '') + '">' + x[1] + '</a>'; }).join('') + '</div>' : '';
  var title = { dh: 'Tổng quan điều hành', ts: can('hv.all') ? 'Tuyển sinh & học phí' : 'Việc tư vấn của tôi', dt: 'Tổng quan đào tạo', kt: 'Việc kế toán hôm nay', ns: 'Tổng quan nhân sự', hc: 'Tổng quan hành chính', me: 'Góc cá nhân' }[t];
  return pageHead('Trang chủ', title, 'Chào ' + esc(ME.name) + ' (' + esc(roleNames(ME)) + ') · số liệu ' + mlabel(m).toLowerCase() + ' · hôm nay ' + today) +
    (seg ? '<div style="margin-bottom:16px">' + seg + '</div>' : '') +
    (pend.length ? pendingCard(pend) : '') + body;
};

/* ---------- Phiếu lương của tôi (mọi nhân viên có hồ sơ) ---------- */
P.luongtoi = function (month) {
  var L = S.myPay || [];
  if (!L.length) return pageHead('Cá nhân', 'Phiếu lương của tôi') + '<div class="card"><div class="empty">Tài khoản chưa gắn hồ sơ nhân sự hoặc chưa có cơ chế lương hiệu lực. Liên hệ phòng HCNS.</div></div>';
  var cur = L.find(function (x) { return x.month === (month || UI.payMonth); }) || L.find(function (x) { return x.month === UI.month; }) || L[0];
  var seg = '<div class="seg">' + L.map(function (x) { return '<a href="#/luongtoi/' + x.month + '" class="' + (x === cur ? 'on' : '') + '">T' + (+x.month.slice(5)) + '/' + x.month.slice(0, 4) + '</a>'; }).join('') + '</div>';
  var line = function (k, v, sub, b) { return '<tr' + (b ? ' class="tot"' : '') + '><td>' + k + (sub ? '<div class="small mut">' + sub + '</div>' : '') + '</td><td class="r">' + v + '</td></tr>'; };
  var warn = [];
  if (!cur.rankingLocked) warn.push('Phân hạng tháng này chưa chốt, hạng có thể còn thay đổi.');
  if (cur.com && !cur.comApproved) warn.push('Hoa hồng tháng này chưa duyệt nên P2 đang tính 0 (tạm tính: ' + fmt(cur.com) + ' ₫).');
  return pageHead('Cá nhân', 'Phiếu lương của tôi', 'Chỉ bạn thấy phiếu lương này. Thắc mắc gửi phòng HCNS trong kỳ.', '<button class="btn" onclick="window.print()">' + ic('download') + 'In / lưu PDF</button>') +
    '<div style="margin-bottom:16px">' + seg + '</div>' +
    (warn.length ? note('w', warn.map(esc).join('<br>'), 'alert') : note('g', 'Đã chốt: phân hạng đã chốt' + (cur.com ? ', hoa hồng đã duyệt' : '') + '.', 'check')) +
    '<div class="grid2"><div class="card flush"><div class="ch"><h2>' + mlabel(cur.month) + '</h2><span class="tag plain">Hạng ' + esc(cur.rank) + '</span></div><div class="tw"><table><tbody>' +
    line('P1 · Lương cứng', fmt(cur.p1), 'Theo hạng tháng') + line('P2 · Lương nhiệm vụ', fmt(cur.p2), esc(cur.note || '')) + line('P3 · Thành tích', fmt(cur.p3), 'Đợt thưởng đã duyệt') +
    (cur.pen ? line('Phạt / khấu trừ', '<span class="red">' + neg(cur.pen) + '</span>', esc(cur.penNote || '')) : '') +
    line('<b>Tổng thu nhập</b>', '<b>' + fmt(cur.gross) + '</b>', '', true) + line('Bảo hiểm (phần người lao động)', neg(cur.bh), S.settings.bhRate + '% trên P1') +
    line('Thuế TNCN', neg(cur.tax), 'Giảm trừ bản thân + ' + (cur.dependents || 0) + ' người phụ thuộc') + line('<b>Thực nhận</b>', '<b>' + fmt(cur.net) + ' ₫</b>', '', true) + '</tbody></table></div></div>' +
    '<div class="card"><div class="ch"><h2>6 tháng gần nhất</h2><span class="small mut">triệu ₫, thực nhận</span></div>' +
    hbars(L.slice().reverse().map(function (x) { return { label: mlabel(x.month), sub: 'Hạng ' + esc(x.rank) + (x.rankingLocked ? '' : ' · tạm tính'), val: x.net }; })) + '</div></div>';
};
