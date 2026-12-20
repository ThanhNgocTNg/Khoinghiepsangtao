'use strict';
// Cắt dữ liệu theo quyền trước khi gửi xuống trình duyệt: người không có quyền
// thì không nhận được dữ liệu, chứ không chỉ là bị ẩn trên giao diện.
const D = require('../shared/domain.js');

function publicUser(u) {
  return { id: u.id, name: u.name, email: u.email, roles: u.roles, empId: u.empId || '', blockScope: u.blockScope || '', active: !!u.active, mustChangePassword: !!u.mustChangePassword };
}

function myPay(S, me) {
  const e = me.empId && S.employees.find((x) => x.id === me.empId);
  if (!e) return [];
  const out = [];
  let m = (S.settings.today || new Date().toISOString().slice(0, 10)).slice(0, 7);
  for (let i = 0; i < 6; i++, m = D.prevMonth(m)) {
    const pr = D.payroll(S, m);
    const r = pr.rows.find((x) => x.emp.id === e.id);
    if (!pr.policy || !r) continue;
    const com = D.commissions(S).filter((c) => c.month === m && c.empId === e.id).reduce((a, c) => a + c.amount, 0);
    const pen = S.penalties.filter((x) => x.month === m && x.empId === e.id).map((x) => x.reason).join('; ');
    out.push({ month: m, rank: r.rank, p1: r.p1, p2: r.p2, p3: r.p3, pen: r.pen, penNote: pen, gross: r.gross, bh: r.bh, tax: r.tax, net: r.net, note: r.note,
      dependents: e.dependents || 0, rankingLocked: pr.rankingLocked, comApproved: pr.comApproved, com: e.block === 'kd' ? com : 0, final: pr.rankingLocked && (e.block !== 'kd' || pr.comApproved) });
  }
  return out;
}

function viewFor(S, me) {
  const p = D.userPerms(S, me);
  const out = JSON.parse(JSON.stringify(S));
  out.users = S.users.map((u) => (p['sys.users'] || u.id === me.id) ? publicUser(u) : { id: u.id, name: u.name, empId: u.empId || '', roles: u.roles, active: !!u.active });

  if (!p['hv.all']) {
    out.enrollments = S.enrollments.filter((en) => D.visibleEnrollment(S, me, en));
    const ens = new Set(out.enrollments.map((e) => e.id)), sts = new Set(out.enrollments.map((e) => e.studentId));
    out.receipts = S.receipts.filter((r) => ens.has(r.enrollmentId));
    out.students = S.students.filter((s) => sts.has(s.id));
  }
  if (p['bl.view'] && !p['hv.all']) out.comPre = D.commissions(S); // P2 hoa hồng trong bảng lương đúng dù không được xem học viên
  const hr = p['bl.view'] || p['ns.view'] || p['ph.view'] || p['p3.view'] || p['cc.view'];
  if (!hr) { out.rankings = {}; out.bonuses = []; out.penalties = []; out.policies = []; }
  if (!p['bl.view'] && !p['ns.view']) out.employees = S.employees.map((e) => ({ id: e.id, name: e.name, block: e.block, dept: e.dept, defaultRank: e.defaultRank }));
  if (S.acct) out.hcSuppliers = S.acct.suppliers.map((x) => ({ id: x.id, name: x.name }));
  if (!p['kt.view'] && !p['kt.report']) delete out.acct;
  if (S.hc && !p['hc.view']) {
    // Không có quyền Hành chính: chỉ thấy danh mục cần để gửi yêu cầu + yêu cầu / tài sản của chính mình
    const H = S.hc;
    out.hc = { branches: H.branches, settings: H.settings, seq: {}, rooms: H.rooms, items: H.items.map((i) => ({ id: i.id, code: i.code, name: i.name, unit: i.unit, min: i.min, price: i.price })),
      assets: H.assets.filter((a) => a.holder && a.holder === me.empId).map((a) => ({ id: a.id, code: a.code, name: a.name, kind: a.kind, group: a.group, serial: a.serial, branch: a.branch, roomId: a.roomId, holder: a.holder, status: a.status, buyDate: a.buyDate, cost: 0, months: a.months, log: [] })),
      requests: H.requests.filter((r) => r.by === me.id || (p['hc.approve1'])), purchases: H.purchases.filter((x) => x.by === me.id || p['hc.approve1'] || p['hc.approve2'] || p['hc.approve3']),
      incidents: H.incidents.filter((i) => i.by === me.id), bookings: H.bookings.map((b) => ({ id: b.id, roomId: b.roomId, date: b.date, from: b.from, to: b.to, title: b.title, by: b.by })),
      moves: [], quotas: {}, contracts: [], audits: [], maint: [] };
  }
  if (out.integrations) {
    // Không bao giờ gửi token / App Secret xuống trình duyệt, chỉ báo là đã nhập hay chưa
    out.integrations.sources.forEach((x) => { ['token', 'appSecret'].forEach((k) => { if (x.cfg && k in x.cfg) { x.cfg['has_' + k] = !!x.cfg[k]; delete x.cfg[k]; } }); });
    if (!p['hv.import'] && !p['sys.settings']) delete out.integrations;
  }
  // Phiếu lương của tôi: mỗi nhân viên chỉ nhận dòng lương của chính mình (6 tháng gần nhất), tính ở máy chủ
  // vì người không có quyền nhân sự không được nhận phân hạng / cơ chế / thưởng của người khác.
  out.myPay = myPay(S, me);
  if (!p['sys.audit']) out.audit = [];
  return out;
}

module.exports = { viewFor, publicUser };
