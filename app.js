/* ===== Gia phả họ Phạm Văn — giao diện ===== */
{
const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const safeUrl = (u) => (/^https:\/\/[^\s"'<>]+$/i.test(u || '') ? u : '');
const ls = { get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
const I = {
  back: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
  search: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  chev: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
  plus: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  users: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></svg>',
  print: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>',
  check: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
  cal: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
  up: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6"/><path d="m16 8-4-4-4 4M12 4v12"/></svg>',
  down: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6"/><path d="m8 10 4 4 4-4M12 14V2"/></svg>',
  gear: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
  hist: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/></svg>',
  photo: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/></svg>',
  share: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>',
};

/* ---------- Trạng thái ---------- */
const S = {
  list: SAMPLE, sample: true, loaded: false, M: null,
  settings: {}, sugg: {}, logs: [], names: {}, photos: {},
  me: { id: null, name: '', admin: false, canWrite: false, signedIn: false },
  db: null, user: null, dl: null,
  statScope: ls.get('gp-scope', 'noi'), provMode: 'o', bk: { field: 'place', onlyEmpty: true, gen: '', chi: '', sex: '', scope: 'family', val: '', sel: null }, view: 'home', q: '', treeMode: 'chart', chartRoot: null, chartScale: 0, chartStyle: ls.get('gp-cstyle3', 'doi'), open: new Set(), xA: ls.get('gp-me', ''), xB: '',
};
const THEMES = [
  ['do', 'Đỏ son – vàng kim', '#7A1712', '#D9A84B'], ['ngoc', 'Xanh ngọc bích', '#0F5E56', '#C9A24A'],
  ['go', 'Nâu gỗ – kem', '#5B3A24', '#C08A3E'], ['lam', 'Xanh lam – bạc', '#1D3F72', '#9AA7BD'], ['dem', 'Tối – ánh vàng', '#11151D', '#D9B26A'],
];
function applyTheme() {
  const mine = ls.get('gp-theme', '');
  let t = mine || S.settings.defaultTheme || 'do';
  if (!mine && !S.settings.defaultTheme && document.documentElement.dataset.theme === 'dark') t = 'dem';
  document.body.className = 't-' + t;
  document.documentElement.classList.toggle('big', !!ls.get('gp-big', false));
}
function chiGen() { return Math.max(2, Math.min(6, +S.settings.chiGen || 2)); }
// Chi: mỗi con trai ở đời chiGen() lập một chi; thứ tự theo thứ bậc anh em (con thứ, rồi năm sinh), đi theo dòng trưởng trước.
function computeChi(M) {
  const cg = chiGen(), chi = {}, heads = [];
  M.chi = chi; M.chiHeads = heads; if (!M.root) return;
  const order = [];
  const walk = (p) => { if (M.gen[p.id] === cg) { if (p.sex !== 'F') order.push(p); return; } M.sortKids((M.kidsOf[p.id] || []).filter((k) => M.blood.has(k.id) && k.sex !== 'F' && k.fatherId === p.id)).forEach(walk); };
  walk(M.root);
  const used = new Set(order.filter((p) => +p.chiNo > 0).map((p) => +p.chiNo)); let n = 1;
  order.forEach((p) => { let no = +p.chiNo > 0 ? +p.chiNo : 0; if (!no) { while (used.has(n)) n++; no = n++; } heads.push({ no, head: p, n: 0 }); });
  heads.sort((a, b) => a.no - b.no);
  heads.forEach((h) => { const st = [h.head]; while (st.length) { const q = st.pop(); if (chi[q.id] != null) continue; chi[q.id] = h.no; h.n++; (M.kidsOf[q.id] || []).forEach((k) => { if (M.blood.has(k.id) && k.fatherId === q.id) st.push(k); }); } });
  Object.values(M.byId).forEach((p) => { if (chi[p.id] != null || M.blood.has(p.id) || p.sex !== 'F') return; const h = (p.spouses || []).find((x) => chi[x] != null && M.byId[x] && M.byId[x].sex !== 'F'); if (h) chi[p.id] = chi[h]; });
}
// Trưởng ngành / trưởng chi: người đích trưởng còn sống theo dòng con trai trưởng; dòng trưởng tuyệt tự thì sang dòng thứ.
function heirOf(M, p, seen = new Set()) {
  if (!p || seen.has(p.id)) return null; seen.add(p.id);
  if (p.living) return p;
  let sons = (M.kidsOf[p.id] || []).filter((k) => k.sex !== 'F' && M.blood.has(k.id) && k.fatherId === p.id);
  sons = M.sortKids(sons); if (sons.some((k) => M.chi[k.id] != null && M.gen[k.id] === chiGen())) sons.sort((a, b) => (M.chi[a.id] ?? 99) - (M.chi[b.id] ?? 99));
  for (const k of sons) { const h = heirOf(M, k, seen); if (h) return h; }
  return null;
}
function computeHeads(M) {
  const st = S.settings, man = (id) => (id && M.byId[id] ? M.byId[id] : null);
  M.truongHo = man(st.truongHo); M.truongHoName = (st.truongHoName || '').trim(); M.truongHoNote = (st.truongHoNote || '').trim();
  M.truongNganh = man(st.truongNganh) || heirOf(M, M.root); M.truongNganhAuto = !man(st.truongNganh);
  M.truongChi = {}; (M.chiHeads || []).forEach((h) => { const m = man((st.truongChi || {})[h.no]); M.truongChi[h.no] = { p: m || heirOf(M, h.head), auto: !m }; });
}
const chiName = (no) => 'Chi ' + no + (no === 1 ? ' (chi trưởng)' : '');
function rebuild() {
  S.M = Core.build(S.list, S.settings.rootId);
  computeChi(S.M);
  const dg = S.settings.deadGen == null ? 3 : +S.settings.deadGen;
  // Chỉ coi là đã mất khi KHÔNG có năm sinh (các cụ đời trước); ai có năm sinh rõ thì giữ nguyên
  const yr = new Date().getFullYear();
  const aliveSpouse = (p) => (p.spouses || []).some((x) => { const q = S.M.byId[x]; return q && q.living && q.birth && q.birth.y && q.birth.y > yr - 100; });
  if (dg) S.list.forEach((p) => { const g = S.M.gen[p.id]; const by = p.birth && p.birth.y; if (g && g <= dg && p.living && (!by || by < yr - 100) && !aliveSpouse(p)) { p.living = false; p._autoDead = true; } });
  computeHeads(S.M);
}

/* ---------- Tiện ích hiển thị ---------- */
const P = (id) => S.M.byId[id];
const initial = (p) => { const w = (p.name || '?').replace(/\(.*?\)/g, '').trim().split(/\s+/).pop(); return w ? w[0].toUpperCase() : '?'; };
const avatar = (p, cls = '') => { const ph = S.photos[p.id]; return `<span class="av ${p.sex === 'F' ? 'f' : ''} ${S.M.root && p.id === S.M.root.id ? 'root' : ''} ${cls}" aria-hidden="true">${ph && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(ph) ? `<img src="${ph}" alt="">` : esc(initial(p))}</span>`; };
const TITLE_RE = /^(cụ|bà|ông|kỵ|cố)(\s|$)/iu;
function dn(p) { // tên kèm chức danh Cụ ông / Cụ bà cho các đời trên
  const g = S.M && S.M.gen[p.id], lim = S.settings.titleGen == null ? 3 : +S.settings.titleGen;
  const yr = new Date().getFullYear(), ageOf = (q) => (q && q.birth && q.birth.y && !q.birth.approx ? yr - q.birth.y + 1 : 0);
  let a = ageOf(p); if (!a && p.living) a = Math.max(0, ...(p.spouses || []).map((x) => ageOf(S.M.byId[x])));
  const old = !p.living || a >= 70 || (!a && !p.living);
  if (g && g <= lim && old && !TITLE_RE.test(p.name)) return (p.sex === 'F' ? 'Cụ bà ' : 'Cụ ông ') + p.name;
  return p.name;
}
const hidden = (p) => p.living && S.settings.hideLiving && !S.me.admin;
function years(p) {
  const b = p.birth && p.birth.y && !hidden(p) ? (p.birth.approx ? '~' : '') + p.birth.y : '';
  const d = p.death && p.death.y ? p.death.y : (p.living ? '' : '?');
  if (!b && !(p.death && p.death.y)) return p.living ? '' : 'Đã mất';
  return b + (p.living ? (b ? ' – nay' : '') : '–' + d);
}
function title(p) { // "cụ ông Lộc" kiểu xưng hô trang trọng
  const g = S.M.gen[p.id] || 0;
  return dn(p);
}
function role(p) {
  const M = S.M, g = M.gen[p.id];
  const parts = [];
  if (g) parts.push('Đời ' + Core.roman(g));
  if (M.ngoai && M.ngoai[p.id]) { const v = P(M.ngoai[p.id].via); parts.push(M.ngoai[p.id].spouse ? (p.sex === 'F' ? 'Vợ' : 'Chồng') + ' cháu ngoại' : 'Ngoại tộc' + (v ? ' · nhánh bà ' + v.name.split(' ').pop() : '')); return parts.join(' · '); }
  if (M.thongGia && M.thongGia[p.id]) { const v = P(M.thongGia[p.id].via); return 'Thông gia' + (v ? ' · nhà ' + dn(v) : ''); }
  if (M.root && p.id === M.root.id) parts.push('Thủy tổ');
  else if (!M.blood.has(p.id) && g) parts.push(M.root && (p.spouses || []).includes(M.root.id) ? (p.sex === 'F' ? 'Vợ thủy tổ' : 'Chồng thủy tổ') : p.sex === 'F' ? 'Con dâu' : 'Con rể');
  else if (M.chi && M.chi[p.id] != null) { const no = M.chi[p.id], h = M.chiHeads.find((x) => x.no === no); parts.push(h && h.head.id === p.id ? 'Tổ chi ' + no + (no === 1 ? ' (chi trưởng)' : '') : 'Chi ' + no); }
  if (M.truongHo && M.truongHo.id === p.id) parts.unshift('Trưởng họ');
  if (M.truongNganh && M.truongNganh.id === p.id) parts.unshift('Trưởng ngành'); else { const tc = Object.entries(M.truongChi || {}).find(([, v]) => v.p && v.p.id === p.id); if (tc) parts.unshift('Trưởng chi ' + tc[0]); }
  return parts.join(' · ');
}
function prow(p, extra = '') {
  return `<button class="prow" data-act="person" data-id="${esc(p.id)}">${avatar(p)}<span style="flex:1"><span class="pname">${esc(dn(p))}</span><br><span class="pmeta">${esc([role(p), years(p)].filter(Boolean).join(' · '))}</span></span>${extra}<span class="muted">${I.chev}</span></button>`;
}
function toast(msg, ms = 2600) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('on'), ms); }
function dialog(titleTxt, bodyHtml, buttons) {
  return new Promise((res) => {
    const d = $('#dlg');
    d.innerHTML = `<h3>${esc(titleTxt)}</h3><div>${bodyHtml}</div><div class="acts">${buttons.map((b, i) => `<button class="btn ${b.cls || ''}" data-i="${i}">${esc(b.label)}</button>`).join('')}</div>`;
    d.classList.add('on'); $('#dlgScrim').classList.add('on');
    const done = (v) => { d.classList.remove('on'); $('#dlgScrim').classList.remove('on'); d.onclick = null; res(v); };
    d.onclick = (e) => { const b = e.target.closest('button[data-i]'); if (b) done(buttons[+b.dataset.i].value); };
    $('#dlgScrim').onclick = () => done(null);
    setTimeout(() => { const f = d.querySelector('button:last-child'); f && f.focus(); }, 30);
  });
}
const alertBox = (t, h) => dialog(t, h, [{ label: 'Đã hiểu', value: true }]);
const confirmBox = (t, h, ok = 'Đồng ý', cls = '') => dialog(t, h, [{ label: 'Hủy', cls: 'ghost', value: false }, { label: ok, cls, value: true }]);

/* ---------- Sheet ---------- */
function openSheet(html) { const s = $('#sheet'); s.innerHTML = '<div class="grab"></div>' + html; s.classList.add('on'); $('#scrim').classList.add('on'); s.scrollTop = 0; setTimeout(() => { const f = s.querySelector('h2,button'); f && f.focus({ preventScroll: true }); }, 60); }
function closeSheet() { $('#sheet').classList.remove('on'); $('#scrim').classList.remove('on'); }
$('#scrim').onclick = closeSheet;
addEventListener('keydown', (e) => { if (e.key === 'Escape') { if ($('#dlg').classList.contains('on')) $('#dlgScrim').click(); else closeSheet(); } });

/* ---------- Thống kê, giỗ ---------- */
function confirmsBy() { // pid -> Set(uid)
  const m = {};
  for (const [u, d] of Object.entries(S.sugg)) for (const it of (d.items || [])) if (it.type === 'confirm' && it.status !== 'no') (m[it.pid] = m[it.pid] || new Set()).add(u);
  return m;
}
function pendingReqCount() { return (S.reqs || []).filter((r) => r.status === 'pending').length; }
function pending() { const r = []; for (const [u, d] of Object.entries(S.sugg)) (d.items || []).forEach((it) => { if (it.status === 'pending') r.push(Object.assign({ uid: u }, it)); }); return r.sort((a, b) => b.at - a.at); }
function gioList() {
  const now = new Date();
  return S.list.filter((p) => !p.living && inView(p)).map((p) => ({ p, g: Core.nextGio(p, now) })).filter((x) => x.g).sort((a, b) => a.g.days - b.g.days);
}
const boxM = (m) => (m === 1 ? 'tháng Giêng' : m === 12 ? 'tháng Chạp' : 'tháng ' + m);
function dayText(n) { return n === 0 ? 'Hôm nay' : n === 1 ? 'Ngày mai' : 'Còn ' + n + ' ngày'; }

/* ---------- Khung trên cùng ---------- */
function bar(t, back) { return `<header class="bar">${back ? `<button class="ib" data-act="go" data-v="${back}" aria-label="Quay lại">${I.back}</button>` : ''}<h1>${esc(t)}</h1></header>`; }
function BXTH_OK(k) { return ['gioi', 'vien', 'xanhla', 'son', 'co', 'tim', 'hoang', 'dem', 'tuoi'].includes(k) ? k : 'gioi'; }
Object.assign(S, { chartScope: ls.get('gp-cscope', null), boxTheme: BXTH_OK(ls.get('gp-bxth', 'gioi')), qhB: ls.get('gp-qhb', null), qhPick: null });
const FAM = Object.assign({ title: 'Gia Phả Họ Phạm Văn', seal: '范', han: '范族家譜', slug: 'ho-pham-van' }, (window.GP_CONFIG || {}).family || {});
function familyTitle() { const t = (S.settings.title || '').trim(); return t && !(t === 'Gia Phả Họ Phạm Văn' && FAM.title !== t) ? t : FAM.title; }
function titleParts() { const m = familyTitle().match(/^(.*?)\s+[-–·]\s+(.+)$/); return m ? [m[1], m[2]] : [familyTitle(), '']; }

/* ---------- Trang chủ ---------- */
function vHome() {
  const M = S.M, total = S.list.length, gl = gioList(), next = gl[0];
  const pend = S.me.admin ? pending().length : 0;
  const hp = hdrPhotos();
  let h = `<header class="hero ${hp.length ? 'has-ph' : ''}">${hp.length ? `<div class="hs" id="heroShow" aria-hidden="true">${hp.map((u, i) => `<img class="hs-i ${i ? '' : 'on'}" src="${u}" alt="">`).join('')}<div class="hs-sh"></div>${hp.length > 1 ? `<div class="hs-dots">${hp.map((u, i) => `<i class="hs-d ${i ? '' : 'on'}"></i>`).join('')}</div>` : ''}</div>` : ''}<div class="hc"><div class="row"><div class="row" style="justify-content:flex-start"><span class="seal" aria-hidden="true">${esc(FAM.seal)}</span><span class="hello">${esc(PROVERB)}</span></div></div>
    <h1>${esc(titleParts()[0])}</h1>${titleParts()[1] ? `<div class="hsub">${esc(titleParts()[1])}</div>` : ''}${S.me.name ? `<div class="hi2">Xin chào, ${esc(S.me.name)}</div>` : ''}
    ${M.truongHo || M.truongHoName || M.truongNganh ? `<div class="hlead">${M.truongHo || M.truongHoName ? `<button data-act="${M.truongHo ? 'person' : 'go'}" data-id="${esc(M.truongHo ? M.truongHo.id : '')}" data-v="home"><span>Trưởng họ</span><b>${esc(M.truongHo ? dn(M.truongHo) : M.truongHoName)}</b></button>` : ''}${M.truongNganh ? `<button data-act="person" data-id="${esc(M.truongNganh.id)}"><span>Trưởng ngành</span><b>${esc(dn(M.truongNganh))}</b></button>` : ''}</div>` : ''}
    <div class="chips"><span class="chip"><b>${M.maxGen}</b> đời</span><span class="chip"><b>${S.list.filter(isNoi).length}</b> nội tộc</span>${quiet() ? '' : `<span class="chip"><b>${Object.keys(M.ngoai || {}).length}</b> ngoại tộc</span>`}<span class="chip"><b>${(M.chiHeads || []).length}</b> chi</span></div>
    ${viewToggle(true)}</div></header>
    <div class="wrap lift">
    <label class="search">${I.search}<input id="q" type="search" placeholder="Tìm người thân theo tên…" aria-label="Tìm thành viên" value="${esc(S.q)}" autocomplete="off"></label>`;
  if (S.q.trim()) {
    const q = S.q.trim();
    const res = S.list.filter((p) => Core.nameMatch(p.name, q) || Core.nameMatch((p.tenHuy || '') + ' ' + (p.tenTu || '') + ' ' + (p.nick || ''), q)).sort((a, b) => Core.nameScore(a.name, q) - Core.nameScore(b.name, q)).slice(0, 60);
    h += `<section class="card"><div class="sec-h"><h2>Kết quả</h2><span class="muted small">${res.length} người</span></div><div class="ppl">${res.map((p) => prow(p)).join('') || '<p class="muted">Không tìm thấy ai.</p>'}</div></section></div>`;
    return h;
  }
  h += noticeHtml();
  h += nearHtml();
  h += upcomingCard();
  h += headsCard();
  h += '<button class="aifab" data-act="ai">💬 Trợ lý</button>';
  h += homeExtras();
  if (M.root) {
    const r = M.root, kids = M.treeKids(r);
    h += `<section class="card"><div class="sec-h"><h2>Phả đồ</h2><button class="link" data-act="go" data-v="tree">Xem toàn bộ</button></div>
      <div class="mini"><button class="rootp" data-act="person" data-id="${esc(r.id)}">${avatar(r)}<span style="text-align:left"><span class="pname">${esc(dn(r))}</span><br><span class="pmeta">Đời I · Thủy tổ</span></span></button>
      ${kids.length ? `<span class="vline"></span><div class="kids">${kids.slice(0, 6).map((k) => `<button class="kid" data-act="person" data-id="${esc(k.id)}">${avatar(k)}<span class="pname">${esc(dn(k))}</span><span class="pmeta">${esc(years(k))}</span></button>`).join('')}</div>` : ''}</div></section>`;
  }
  if (S.list.length) h += statsHtml();
  if (pend) h += `<div class="banner"><span style="flex:1"><b>${pend} đề xuất chờ duyệt</b><br><span class="small muted">Họ hàng vừa gửi cập nhật</span></span><button class="btn" data-act="go" data-v="duyet">Duyệt</button></div>`;
  h += `<div class="qa"><button data-act="go" data-v="hohang"><span class="ic">${I.users}</span>Họ hàng của tôi</button>
    <button data-act="${S.me.admin ? 'add-new' : 'suggest-new'}"><span class="ic">${I.plus}</span>${S.me.admin ? 'Thêm người' : 'Đề xuất thêm'}</button>
    <button data-act="pdf"><span class="ic">${I.print}</span>In gia phả</button></div>`;
  const albums = (S.settings.albums || []).filter((a) => safeUrl(a.url));
  if (albums.length) h += `<section class="card"><div class="sec-h"><h2>Album ảnh</h2><button class="link" data-act="go" data-v="album">Tất cả</button></div><div class="menu">${albums.slice(0, 3).map(albumRow).join('')}</div></section>`;
  return h + '</div>';
}
function noticeHtml() {
  if (!S.loaded) return '<p class="notice">Đang tải dữ liệu dòng họ…</p>';
  if (!S.db) return `<p class="notice"><b>Bạn đang xem dữ liệu mẫu.</b> Trang web chưa được kết nối với kho dữ liệu Firebase.</p>`;
  if (S.sample) return S.me.admin
    ? `<div class="notice"><b>Đây là dữ liệu mẫu</b> để bạn xem thử. Nhập file GEDCOM xuất từ MyFamilyTree để đưa gia phả thật vào.<div class="acts2" style="margin-top:10px"><button class="btn" data-act="import">${I.up} Nhập file (.ged hoặc .zip)</button><button class="btn ghost" data-act="start-blank">Tự nhập từ đầu</button></div></div>`
    : `<div class="notice"><b>Đây là dữ liệu mẫu.</b> Gia phả thật của dòng họ đang được chuẩn bị.${S.me.signedIn ? '' : ' Nếu bạn là người quản lý, hãy đăng nhập.<div class="acts2" style="margin-top:10px"><button class="btn" data-act="login">Đăng nhập Google</button></div>'}</div>`;
  return '';
}

function queOf(p, depth = 0) { // quê quán: tự ghi, hoặc theo dòng cha
  if (p.queQuan) return { text: p.queQuan, from: depth ? 'cha ông' : '' };
  if (depth > 8) return null;
  const f = P(p.fatherId); if (f && S.M.blood.has(f.id)) { const r = queOf(f, depth + 1); if (r) return { text: r.text, from: 'cha ông' }; }
  if (depth === 0 && !S.M.blood.has(p.id)) return null;
  return null;
}
// Con dâu: vợ của nam nội tộc (tính vào nội tộc). Con rể: chồng của nữ nội tộc (không tính).
const isDau = (p) => !S.M.blood.has(p.id) && !!S.M.gen[p.id] && (p.spouses || []).some((x) => { const q = S.M.byId[x]; return q && S.M.blood.has(q.id) && q.sex !== 'F'; });
const isRe = (p) => !S.M.blood.has(p.id) && !!S.M.gen[p.id] && !isDau(p);
const isNoi = (p) => S.M.blood.has(p.id) || isDau(p);
const SCOPES = [['noi', 'Nội tộc'], ['huyet', 'Chỉ huyết thống'], ['all', 'Tất cả']];
const scopeList = () => S.statScope === 'all' ? S.list : S.statScope === 'huyet' ? S.list.filter((p) => S.M.blood.has(p.id)) : S.list.filter(isNoi);
const scopeName = () => ({ noi: 'nội tộc', huyet: 'huyết thống', all: 'tất cả' })[S.statScope];
/* ---------- Thống kê ---------- */
// 63 tỉnh cũ -> 34 tỉnh, thành mới (Nghị quyết 202/2025/QH15, từ 1/7/2025)
const NEWPROV = { 'ha giang': 'Tuyên Quang', 'tuyen quang': 'Tuyên Quang', 'yen bai': 'Lào Cai', 'lao cai': 'Lào Cai', 'bac kan': 'Thái Nguyên', 'thai nguyen': 'Thái Nguyên', 'vinh phuc': 'Phú Thọ', 'hoa binh': 'Phú Thọ', 'phu tho': 'Phú Thọ', 'bac giang': 'Bắc Ninh', 'bac ninh': 'Bắc Ninh', 'thai binh': 'Hưng Yên', 'hung yen': 'Hưng Yên', 'hai duong': 'TP. Hải Phòng', 'ninh giang': 'TP. Hải Phòng', 'hai phong': 'TP. Hải Phòng', 'ha nam': 'Ninh Bình', 'nam dinh': 'Ninh Bình', 'ninh binh': 'Ninh Bình', 'quang binh': 'Quảng Trị', 'quang tri': 'Quảng Trị', 'quang nam': 'TP. Đà Nẵng', 'da nang': 'TP. Đà Nẵng', 'kon tum': 'Quảng Ngãi', 'quang ngai': 'Quảng Ngãi', 'binh dinh': 'Gia Lai', 'gia lai': 'Gia Lai', 'ninh thuan': 'Khánh Hòa', 'khanh hoa': 'Khánh Hòa', 'dak nong': 'Lâm Đồng', 'binh thuan': 'Lâm Đồng', 'lam dong': 'Lâm Đồng', 'phu yen': 'Đắk Lắk', 'dak lak': 'Đắk Lắk', 'binh duong': 'TP. Hồ Chí Minh', 'ba ria': 'TP. Hồ Chí Minh', 'vung tau': 'TP. Hồ Chí Minh', 'ho chi minh': 'TP. Hồ Chí Minh', 'sai gon': 'TP. Hồ Chí Minh', 'hcm': 'TP. Hồ Chí Minh', 'binh phuoc': 'Đồng Nai', 'dong nai': 'Đồng Nai', 'long an': 'Tây Ninh', 'tay ninh': 'Tây Ninh', 'soc trang': 'TP. Cần Thơ', 'hau giang': 'TP. Cần Thơ', 'can tho': 'TP. Cần Thơ', 'ben tre': 'Vĩnh Long', 'tra vinh': 'Vĩnh Long', 'vinh long': 'Vĩnh Long', 'tien giang': 'Đồng Tháp', 'dong thap': 'Đồng Tháp', 'bac lieu': 'Cà Mau', 'ca mau': 'Cà Mau', 'kien giang': 'An Giang', 'an giang': 'An Giang', 'ha noi': 'TP. Hà Nội', 'thua thien': 'TP. Huế', 'hue': 'TP. Huế', 'lai chau': 'Lai Châu', 'dien bien': 'Điện Biên', 'son la': 'Sơn La', 'lang son': 'Lạng Sơn', 'quang ninh': 'Quảng Ninh', 'thanh hoa': 'Thanh Hóa', 'nghe an': 'Nghệ An', 'ha tinh': 'Hà Tĩnh', 'cao bang': 'Cao Bằng' };
const PROVKEYS = Object.keys(NEWPROV).sort((a, b) => b.length - a.length);
function newProv(t) {
  const f = ' ' + Core.fold(t || '').replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
  const k = PROVKEYS.find((x) => f.includes(' ' + x + ' '));
  return k ? NEWPROV[k] : '';
}
function province(p, mode) {
  mode = mode || S.provMode;
  const q = queOf(p);
  const raw = ((mode === 'que' ? q && q.text : mode === 'sinh' ? p.place : p.addr) || '').trim(); if (!raw) return '';
  const parts = raw.split(/[,;]/).map((x) => x.trim()).filter(Boolean).reverse();
  for (const x of parts) { const n = newProv(x); if (n) return n; }
  return parts[0] || '';
}
function statPeople(kind, arg) {
  const M = S.M, GROUP = ['noi', 'huyet', 'dau', 're', 'ngoai', 'none', 'tg', 'inlaw', 'male', 'female', 'gen', 'chi'], L = GROUP.includes(kind) ? S.list : scopeList(), now = new Date(), yr = now.getFullYear();
  const byGen = (a) => a.slice().sort((x, y) => (M.gen[x.id] || 99) - (M.gen[y.id] || 99) || ((x.birth && x.birth.y) || 9999) - ((y.birth && y.birth.y) || 9999));
  const tl = Core.solar2lunar(now.getDate(), now.getMonth() + 1, yr);
  switch (kind) {
    case 'all': return { t: 'Tất cả thành viên', list: byGen(L) };
    case 'gen': return { t: 'Đời thứ ' + Core.roman(+arg) + ' (nội tộc)', list: byGen(L.filter((p) => M.gen[p.id] === +arg && isNoi(p))), ex: (p) => (isDau(p) ? 'con dâu' : '') };
    case 'chi': { const h = (M.chiHeads || []).find((x) => x.no === +arg); return { t: chiName(+arg) + (h ? ' · tổ chi ' + h.head.name : ''), list: byGen(L.filter((p) => M.chi[p.id] === +arg && (M.blood.has(p.id) || isDau(p)))) }; }
    case 'alive': return { t: 'Người còn sống', list: byGen(L.filter((p) => p.living)) };
    case 'dead': return { t: 'Người đã mất', list: byGen(L.filter((p) => !p.living)), ex: (p) => { const a = Core.ageAm(p); return p.death && p.death.y ? 'mất ' + p.death.y + (a ? ' · ' + a + ' tuổi' : '') : ''; } };
    case 'fam': return { t: 'Các gia đình', list: byGen(L.filter((p) => p.sex === 'M' && (p.spouses || []).length)), ex: (p) => 'vợ: ' + (p.spouses || []).map(P).filter(Boolean).map((x) => x.name).join(', ') };
    case 'male': return { t: 'Con trai trong họ', list: byGen(L.filter((p) => M.blood.has(p.id) && p.sex === 'M')) };
    case 'female': return { t: 'Con gái trong họ', list: byGen(L.filter((p) => M.blood.has(p.id) && p.sex === 'F')) };
    case 'inlaw': return { t: 'Dâu và rể', list: byGen(L.filter((p) => M.gen[p.id] && !M.blood.has(p.id))), ex: (p) => { const s0 = (p.spouses || []).map(P).find((x) => x && M.blood.has(x.id)); return s0 ? (p.sex === 'F' ? 'vợ ông ' : 'chồng bà ') + s0.name.split(' ').pop() : ''; } };
    case 'age': return { t: 'Người thọ nhất đã mất', list: L.filter((p) => !p.living && Core.ageAm(p)).sort((a, b) => Core.ageAm(b) - Core.ageAm(a)), ex: (p) => (p.birth.approx ? '~' : '') + Core.ageAm(p) + ' tuổi' };
    case 'gio': return { t: 'Ngày giỗ trong tháng ' + Core.thangTen(tl.m) + ' (âm lịch)', list: L.filter((p) => { const l = !p.living && Core.lunarOfDeath(p); return l && l.m === tl.m; }).sort((a, b) => Core.lunarOfDeath(a).d - Core.lunarOfDeath(b).d), ex: (p) => { const l = Core.lunarOfDeath(p), g = Core.nextGio(p); return 'ngày ' + l.d + '/' + l.m + ' âm' + (g ? ' · ' + g.solar.d + '/' + g.solar.m + ' dương' : ''); } };
    case 'bday': return { t: 'Sinh nhật tháng ' + (now.getMonth() + 1), list: L.filter((p) => p.living && p.birth && p.birth.m === now.getMonth() + 1 && !hidden(p)).sort((a, b) => (a.birth.d || 0) - (b.birth.d || 0)), ex: (p) => (p.birth.d ? 'ngày ' + p.birth.d + '/' + p.birth.m : '') + (p.birth.y && !p.birth.approx ? ' · tròn ' + (yr - p.birth.y) + ' tuổi' : '') };
    case 'ngoai': return { t: 'Ngoại tộc (con cháu bên con gái)', list: L.filter((p) => M.ngoai[p.id]), ex: (p) => { const v = P(M.ngoai[p.id].via); return v ? 'nhánh bà ' + v.name.split(' ').pop() : ''; } };
    case 'noi': return { t: 'Nội tộc (con cháu và con dâu)', list: byGen(L.filter(isNoi)), ex: (p) => 'Đời ' + Core.roman(M.gen[p.id]) + (isDau(p) ? ' · con dâu' : '') };
    case 'huyet': return { t: 'Con cháu huyết thống (theo dòng con trai)', list: byGen(L.filter((p) => M.blood.has(p.id))), ex: (p) => 'Đời ' + Core.roman(M.gen[p.id]) };
    case 'dau': return { t: 'Con dâu', list: byGen(L.filter(isDau)), ex: (p) => { const h = (p.spouses || []).map(P).find((x) => x && M.blood.has(x.id)); return h ? 'vợ ông ' + h.name.split(' ').pop() : ''; } };
    case 're': return { t: 'Con rể', list: byGen(L.filter(isRe)), ex: (p) => { const w = (p.spouses || []).map(P).find((x) => x && M.blood.has(x.id)); return w ? 'chồng bà ' + w.name.split(' ').pop() : ''; } };
    case 'none': return { t: 'Chưa nối được với cây', list: L.filter((p) => !M.gen[p.id] && !M.ngoai[p.id] && !M.thongGia[p.id]), ex: () => 'không liên hệ' };
    case 'tg': return { t: 'Thông gia (bên nhà con dâu, con rể)', list: L.filter((p) => M.thongGia[p.id]), ex: (p) => { const v = P(M.thongGia[p.id].via); return v ? 'nhà ' + dn(v) : ''; } };
    case 'edu': return { t: 'Học vấn: ' + Core.HV[arg], list: L.filter((p) => Core.eduLevel(p) === arg).sort((a, b) => ((b.birth && b.birth.y) || 0) - ((a.birth && a.birth.y) || 0)), ex: (p) => { const e = Core.eduText(p); return e ? e.text : ''; } };
    case 'photo': return { t: 'Người đã có ảnh', list: byGen(L.filter((p) => S.photos[p.id])) };
    case 'prov': { const nm = { o: 'Nơi ở', que: 'Quê quán', sinh: 'Nơi sinh' }[S.provMode]; return { t: arg ? nm + ': ' + arg : 'Chưa có thông tin ' + nm.toLowerCase(), list: byGen(L.filter((p) => province(p) === arg)), ex: (p) => (S.provMode === 'que' ? (queOf(p) || {}).text : S.provMode === 'sinh' ? p.place : p.addr) || '' }; }
    case 'elder': return { t: 'Người cao tuổi nhất còn sống', list: L.filter((p) => p.living && p.birth && p.birth.y).sort((a, b) => a.birth.y - b.birth.y).slice(0, 30), ex: (p) => (p.birth.approx ? '~' : '') + (yr - p.birth.y + 1) + ' tuổi' };
    case 'young': return { t: 'Các cháu nhỏ tuổi nhất', list: L.filter((p) => p.living && p.birth && p.birth.y).sort((a, b) => b.birth.y - a.birth.y).slice(0, 30), ex: (p) => 'sinh ' + p.birth.y };
  }
  return { t: '', list: [] };
}
function statSheet(kind, arg) {
  const r = statPeople(kind, arg);
  if (!['noi', 'huyet', 'dau', 're', 'ngoai', 'none', 'tg', 'inlaw', 'male', 'female', 'gen', 'chi'].includes(kind) && S.statScope !== 'all') r.t += ' · ' + scopeName();
  const bf = kind === 'prov' && !arg && S.me.admin && !S.sample ? { o: 'addr', que: 'queQuan', sinh: 'place' }[S.provMode] : kind === 'alive' && S.me.admin && !S.sample ? 'living' : '';
  openSheet(`<div class="det"><h2>${esc(r.t)}</h2><p class="muted small" style="margin:2px 0 8px">${r.list.length} người</p>${bf ? `<button class="btn" style="margin-bottom:8px" data-act="bkfrom" data-v="${bf}">Điền hàng loạt</button>` : ''}<div class="ppl">${r.list.map((p) => prow(p, r.ex && r.ex(p) ? `<span class="pill">${esc(r.ex(p))}</span>` : '')).join('') || '<p class="muted">Chưa có ai.</p>'}</div></div>`);
}

function statsHtml() {
  const M = S.M, ALL = S.list, L = scopeList(), now = new Date(), yr = now.getFullYear();
  const huyet = ALL.filter((p) => M.blood.has(p.id)), dau = ALL.filter(isDau), noi = huyet.concat(dau), dr = ALL.filter(isRe);
  const ngoai = ALL.filter((p) => M.ngoai[p.id]), tg = ALL.filter((p) => M.thongGia[p.id]), none = ALL.filter((p) => !M.gen[p.id] && !M.ngoai[p.id] && !M.thongGia[p.id]);
  const male = huyet.filter((p) => p.sex === 'M').length, fem = huyet.filter((p) => p.sex === 'F').length;
  const alive = L.filter((p) => p.living).length, dead = L.length - alive;
  const ages = L.filter((p) => !p.living).map(Core.ageAm).filter((a) => a && a > 0 && a < 120);
  const avg = ages.length ? Math.round(ages.reduce((a, b) => a + b, 0) / ages.length) : 0;
  const elders = L.filter((p) => p.living && p.birth && p.birth.y).sort((a, b) => a.birth.y - b.birth.y || (!!a.birth.approx - !!b.birth.approx));
  const longest = L.filter((p) => !p.living && Core.ageAm(p)).sort((a, b) => Core.ageAm(b) - Core.ageAm(a))[0];
  const young = L.filter((p) => p.living && p.birth && p.birth.y).sort((a, b) => b.birth.y - a.birth.y)[0];
  const photos = Object.keys(S.photos).filter((id) => M.byId[id]).length;
  const couples = L.filter((p) => p.sex === 'M' && (p.spouses || []).length).length;
  const byGen = []; for (let g = 1; g <= M.maxGen; g++) byGen.push([g, L.filter((p) => M.gen[p.id] === g && M.blood.has(p.id)).length, L.filter((p) => M.gen[p.id] === g && isDau(p)).length]);
  const mx = Math.max(1, ...byGen.map((x) => x[1]));
  const byChi = (M.chiHeads || []).map((h) => [chiName(h.no), h.head, L.filter((p) => M.chi[p.id] === h.no && M.blood.has(p.id)).length, h.no]);
  const mxc = Math.max(1, ...byChi.map((x) => x[2]));
  const tl = Core.solar2lunar(now.getDate(), now.getMonth() + 1, yr);
  const gioMonth = L.filter((p) => { const l = !p.living && Core.lunarOfDeath(p); return l && l.m === tl.m; }).length;
  const bday = L.filter((p) => p.living && p.birth && p.birth.m === now.getMonth() + 1 && !hidden(p)).length;
  const pc = {}; L.forEach((p) => { const t = province(p); pc[t] = (pc[t] || 0) + 1; });
  const provs = Object.entries(pc).sort((a, b) => (a[0] === '') - (b[0] === '') || b[1] - a[1]), mxp = Math.max(1, ...provs.map((x) => x[1]));
  const pct = (a) => (ALL.length ? a * 100 / ALL.length : 0).toFixed(1);
  const age = (p) => yr - p.birth.y + 1;
  const fact = (p, label, val) => p ? `<button data-act="person" data-id="${esc(p.id)}">${avatar(p, 'sm')}<span style="flex:1"><span class="pmeta">${label}</span><br><b>${esc(dn(p))}</b></span><b class="serif">${esc(val)}</b></button>` : '';
  const grp = (kind, cls, n, t, sub) => `<button class="grp ${cls}" data-act="slist" data-v="${kind}"><b>${n}</b><span class="gt">${t}</span><span class="gs">${sub}</span></button>`;
  const e0 = elders[0];
  const deadAged = L.filter((p) => !p.living && Core.ageAm(p)).sort((a, b) => Core.ageAm(b) - Core.ageAm(a));
  const topCard = (title, kind, arr, ageFn, sub, approxFn) => arr.length ? `<section class="card"><div class="sec-h"><h2>${title}</h2><button class="link" data-act="slist" data-v="${kind}">Xem tất cả</button></div>
    <button class="elder" data-act="person" data-id="${esc(arr[0].id)}">${avatar(arr[0], 'lg')}<span style="flex:1;text-align:left"><span class="pmeta">${esc(role(arr[0]))}</span><br><b class="serif" style="font-size:1.15rem">${esc(dn(arr[0]))}</b><br><span class="pmeta">${esc(sub(arr[0]))}</span></span><span class="age"><b>${approxFn(arr[0]) ? '~' : ''}${ageFn(arr[0])}</b><small>tuổi</small></span></button>
    <div class="ppl" style="margin-top:6px">${arr.slice(1, 5).map((p, i) => `<button class="prow" data-act="person" data-id="${esc(p.id)}"><span class="rank">${i + 2}</span>${avatar(p, 'sm')}<span style="flex:1"><span class="pname">${esc(dn(p))}</span><br><span class="pmeta">${esc(sub(p))}</span></span><b class="serif">${approxFn(p) ? '~' : ''}${ageFn(p)} tuổi</b></button>`).join('')}</div></section>` : '';
  return `<section class="card"><div class="sec-h"><h2>${quiet() ? 'Nội tộc' : 'Nội tộc và ngoại tộc'}</h2><span class="muted small">${quiet() ? noi.length + ' người' : ALL.length + ' người'}</span></div>
    <div class="grps">
      ${grp('noi', 'g-noi', noi.length, 'Nội tộc', `${huyet.length} con cháu (${male} nam, ${fem} nữ) + ${dau.length} con dâu`)}
      ${grp('re', 'g-dr', dr.length, 'Con rể', 'Chồng của con gái trong họ')}
      ${quiet() ? '' : grp('ngoai', 'g-ng', ngoai.length, 'Ngoại tộc', 'Con cháu bên con gái')}
      ${tg.length && !quiet() ? grp('tg', 'g-tg', tg.length, 'Thông gia', 'Họ hàng bên nhà con dâu, con rể') : ''}
      ${none.length ? grp('none', 'g-no', none.length, 'Chưa nối được', 'Không liên hệ với ai trong cây') : ''}
    </div>
    <div class="split" ${quiet() ? 'hidden' : ''} role="img" aria-label="Nội tộc ${noi.length}, con rể ${dr.length}, ngoại tộc ${ngoai.length}, thông gia ${tg.length}, chưa nối ${none.length}"><i style="width:${pct(noi.length)}%;background:#7A1712"></i><i style="width:${pct(dr.length)}%;background:#D9A84B"></i><i style="width:${pct(ngoai.length)}%;background:#8B6FD6"></i><i style="width:${pct(tg.length)}%;background:#6FA8A0"></i><i style="width:${pct(none.length)}%;background:#CFC6B8"></i></div>
    <p class="small muted" style="margin:6px 0 0">Nội tộc gồm con cháu theo dòng con trai và con dâu. Con gái thuộc nội tộc, nhưng chồng (con rể) và con của con gái thì không. Đời chỉ tính theo con trai.</p><div class="acts2" style="margin-top:8px"><button class="link" data-act="slist" data-v="huyet">${huyet.length} con cháu huyết thống</button> · <button class="link" data-act="slist" data-v="dau">${dau.length} con dâu</button></div></section>
  <div class="scope"><span class="small muted">Thống kê bên dưới tính cho</span><div class="seg" role="group" aria-label="Phạm vi thống kê">${SCOPES.map(([k, n]) => `<button data-act="scope" data-v="${k}" aria-pressed="${S.statScope === k}">${n}</button>`).join('')}</div></div>
  ${topCard('Người cao tuổi nhất còn sống', 'elder', elders, age, (p) => 'Sinh ' + (p.birth.approx ? 'khoảng ' : '') + p.birth.y + ' · ' + role(p), (p) => p.birth.approx)}
  ${topCard('Người thọ nhất đã mất', 'age', deadAged, Core.ageAm, (p) => (p.birth.approx ? '~' : '') + p.birth.y + ' – ' + p.death.y + ' · ' + role(p), (p) => p.birth.approx || p.death.approx)}
  ${elders.length || deadAged.length ? '<p class="small muted" style="margin:-6px 4px 0">Tuổi tính theo tuổi âm. Dấu ~ là năm sinh chỉ biết khoảng chừng. Người chưa có năm sinh, năm mất thì chưa được xếp hạng.</p>' : ''}
  <section class="card"><div class="sec-h"><h2>Thống kê dòng họ</h2><span class="pill">${scopeName()}</span></div>
    <div class="stats">
      <button class="stat" data-act="go" data-v="tree"><b>${M.maxGen}</b><span>Đời</span></button>
      <button class="stat" data-act="slist" data-v="fam"><b>${couples}</b><span>Gia đình</span></button>
      <button class="stat" data-act="slist" data-v="photo"><b>${photos}</b><span>Người có ảnh</span></button>
      <button class="stat" data-act="slist" data-v="alive"><b>${alive}</b><span>Còn sống</span></button>
      <button class="stat" data-act="slist" data-v="dead"><b>${dead}</b><span>Đã mất</span></button>
      <button class="stat" data-act="slist" data-v="age"><b>${avg || '—'}</b><span>Tuổi thọ TB</span></button>
      <button class="stat" data-act="slist" data-v="gio"><b>${gioMonth}</b><span>Giỗ tháng này (âm)</span></button>
      <button class="stat" data-act="slist" data-v="bday"><b>${bday}</b><span>Sinh nhật tháng này</span></button>
      <button class="stat" data-act="slist" data-v="all"><b>${L.length}</b><span>Số người (${scopeName()})</span></button>
    </div>
    <h3 class="small muted" style="margin:16px 0 4px">Nội tộc mỗi đời</h3>
    ${byGen.map(([g, n, d]) => `<button class="brow" data-act="slist" data-v="gen" data-a="${g}"><span>Đời ${Core.roman(g)}</span><span class="bars"><i style="width:${n * 100 / mx}%"></i><i class="dau" style="width:${d * 100 / mx}%"></i></span><span class="n">${n}${d ? '<small> +' + d + '</small>' : ''}</span></button>`).join('')}<p class="small muted" style="margin:2px 0 0">Số đầu là con cháu huyết thống, số nhỏ “+” là con dâu.</p>
    ${byChi.length > 1 ? `<h3 class="small muted" style="margin:16px 0 4px">Nội tộc theo chi</h3>${byChi.map(([t, s, n, no]) => `<button class="brow" data-act="slist" data-v="chi" data-a="${no}"><span>${t}</span><i style="width:${n * 100 / mxc}%;background:var(--pri)"></i><span class="n">${n}</span></button>`).join('')}` : ''}
    ${provs.length ? `<h3 class="small muted" style="margin:16px 0 6px">Theo tỉnh, thành (34 tỉnh mới)</h3><div class="seg" role="group" aria-label="Thống kê theo" style="margin-bottom:6px">${[['o', 'Nơi ở'], ['que', 'Quê quán'], ['sinh', 'Nơi sinh']].map(([k, n]) => `<button data-act="pmode" data-v="${k}" aria-pressed="${S.provMode === k}">${n}</button>`).join('')}</div>${provs.map(([t, n]) => `<button class="brow" data-act="slist" data-v="prov" data-a="${esc(t)}"><span>${esc(t || 'Chưa rõ')}</span><i style="width:${n * 100 / mxp}%;background:${t ? '#8B6FD6' : 'var(--line)'}"></i><span class="n">${n}</span></button>`).join('')}` : ''}
    <div class="facts2">
      ${fact(young, 'Nhỏ tuổi nhất', young ? 'sinh ' + young.birth.y : '')}
    </div></section>`;
}

/* ---------- Phả đồ ---------- */
function vTree() {
  const M = S.M;
  let h = bar('Phả đồ') + `<div class="wrap pad"><div class="seg" role="group" aria-label="Cách xem"><button data-act="tmode" data-v="chart" aria-pressed="${S.treeMode === 'chart'}">Sơ đồ</button><button data-act="tmode" data-v="tree" aria-pressed="${S.treeMode === 'tree'}">Danh sách cây</button><button data-act="tmode" data-v="gen" aria-pressed="${S.treeMode === 'gen'}">Theo đời</button></div>`;
  if (!M.root) return h + '<p class="muted">Chưa có dữ liệu.</p></div>';
  if (S.treeMode === 'chart') return h + '</div>' + chartHtml();
  if (S.treeMode === 'tree') {
    if (!S.open.size) { const walk = (p, d) => { if (d < 3) { S.open.add(p.id); M.treeKids(p).forEach((k) => walk(k, d + 1)); } }; walk(M.root, 1); }
    const rows = []; const seen = new Set();
    const walk = (p, depth) => {
      if (seen.has(p.id)) return; seen.add(p.id);
      const kids = M.treeKids(p), isOpen = S.open.has(p.id);
      const sp = (p.spouses || []).map(P).filter(Boolean).map((s) => s.name).join(', ');
      rows.push(`<div class="tn" style="padding-left:${Math.min(depth, 8) * 14}px">${kids.length ? `<button class="tog" data-act="tog" data-id="${esc(p.id)}" aria-expanded="${isOpen}" aria-label="${isOpen ? 'Thu gọn' : 'Mở'} con của ${esc(p.name)}">${I.chev}</button>` : '<span class="tog"></span>'}
        <button class="who" data-act="person" data-id="${esc(p.id)}">${avatar(p, 'sm')}<span><span class="pname">${esc(dn(p))}</span> <span class="gtag">${Core.roman(M.gen[p.id])}</span><br><span class="pmeta">${esc([years(p), sp ? (p.sex === 'F' ? 'chồng: ' : 'vợ: ') + sp : '', kids.length && !isOpen ? kids.length + ' con' : ''].filter(Boolean).join(' · '))}</span></span></button></div>`);
      if (isOpen) kids.forEach((k) => walk(k, depth + 1));
    };
    walk(M.root, 0);
    h += `<div class="acts2"><button class="btn ghost" data-act="open-all">Mở tất cả</button><button class="btn ghost" data-act="close-all">Thu gọn</button></div><section class="card" style="padding:6px 10px"><div class="tree">${rows.join('')}</div></section>`;
  } else {
    const by = {}; S.list.forEach((p) => { const g = M.gen[p.id]; if (g) (by[g] = by[g] || []).push(p); });
    for (let g = 1; g <= M.maxGen; g++) {
      const arr = (by[g] || []).sort((a, b) => (M.blood.has(b.id) - M.blood.has(a.id)) || ((a.birth && a.birth.y) || 9999) - ((b.birth && b.birth.y) || 9999));
      h += `<div><div class="genh">Đời thứ ${Core.roman(g)} <span class="muted small">· ${arr.length} người</span></div><section class="card" style="padding:4px 12px"><div class="ppl">${arr.map((p) => prow(p)).join('')}</div></section></div>`;
    }
    const none = S.list.filter((p) => !M.gen[p.id]);
    if (none.length) h += `<div><div class="genh">Ngoài cây (ngoại tộc, thông gia) <span class="muted small">· ${none.length}</span></div><section class="card" style="padding:4px 12px"><div class="ppl">${none.map((p) => prow(p)).join('')}</div></section></div>`;
  }
  return h + '</div>';
}

/* ---------- Sơ đồ cây ---------- */
const LBL = 92;
const DIMS = {
  card: { cw: 112, ch: 156, gx: 14, gy: 56, spg: 8 },
  doi: { cw: 104, ch: 136, gx: 10, gy: 46, spg: 2 },
  ngang: { cw: 54, ch: 196, gx: 8, gy: 46, spg: 4 },   // tính theo trục dọc rồi xoay ngang
  co: { cw: 54, ch: 170, gx: 10, gy: 40, spg: 4, noSpouse: true },
  box: { cw: 220, ch: 92, gx: 16, gy: 46, spg: 12 },
  geno: { cw: 76, ch: 88, gx: 10, gy: 44, spg: 12, spy: 0.25, sym: 40 },
};
const CSTYLES = [['doi', 'Theo đời'], ['dongtoc', 'Dòng tộc'], ['card', 'Thẻ ảnh'], ['vuong', 'Cây hộp'], ['hour', 'Đồng hồ cát'], ['totien', 'Tổ tiên'], ['hd', 'Con cháu'], ['quat', 'Hình quạt'], ['geno', 'Genogram'], ['qh', 'Quan hệ với tôi'], ['dong', 'Dòng đời'], ['ngang', 'Ngang'], ['co', 'Cổ truyền']];
const SIL = (f) => `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="38" r="20" fill="${f ? '#F5C9B3' : '#BFD0F5'}"/><path d="M14 100c2-24 18-36 36-36s34 12 36 36z" fill="${f ? '#F5C9B3' : '#BFD0F5'}"/></svg>`;
function chartLayout(root, D, bloodOnly, opt = {}) {
  const { cw: CW, ch: CH, gx: GX, gy: GY, spg: SPG } = D;
  const M = S.M, w = {}, nodes = [], lines = [], fams = [], spl2 = [];
  const sps = (p) => (D.noSpouse ? [] : (p.spouses || []).map(P).filter((x) => x && spOK(p, x)));
  const SY = D.spy != null ? D.spy : 0.45;
  const spl = (xa, xb, y, k) => (D.sym ? [xa + CW / 2 + D.sym / 2, y, xb + CW / 2 - D.sym / 2, y, k] : [xa + CW, y, xb, y, k]);
  const bw = (p) => CW * (1 + sps(p).length) + SPG * sps(p).length;
  const seen = new Set();
  const tk = (p) => M.treeKids(p).filter((k) => (bloodOnly ? M.blood.has(k.id) : kidOK(k)));
  const measure = (p) => { seen.add(p.id); const ks = tk(p).filter((k) => !seen.has(k.id)); ks.forEach((k) => seen.add(k.id)); const kw = ks.reduce((a, k) => a + measure(k), 0) + GX * Math.max(0, ks.length - 1); return (w[p.id] = Math.max(bw(p), kw)); };
  measure(root);
  let maxD = 0;
  const placed = new Set();
  const place = (p, x, d) => {
    maxD = Math.max(maxD, d); placed.add(p.id);
    const total = w[p.id], b = bw(p), bx = x + (total - b) / 2, y = d * (CH + GY);
    nodes.push({ p, x: bx, y, d, main: true });
    sps(p).forEach((sp, i) => { nodes.push({ p: sp, x: bx + (i + 1) * (CW + SPG), y, d, main: false }); spl2.push([bx + i * (CW + SPG) + CW, bx + (i + 1) * (CW + SPG), y, p.id, sp.id]); lines.push(spl(bx + i * (CW + SPG), bx + (i + 1) * (CW + SPG), y + CH * SY, sp.sex === 'F' ? 'f' : 'm')); });
    const ks = tk(p).filter((k) => w[k.id] != null && !placed.has(k.id));
    if (!ks.length) return bx + CW / 2;
    const kw = ks.reduce((a, k) => a + w[k.id], 0) + GX * (ks.length - 1);
    let cx = x + (total - kw) / 2;
    const pc = sps(p).length ? bx + CW + SPG / 2 : bx + CW / 2, ym = y + CH + GY / 2;
    const ctr = ks.map((k) => { const c = place(k, cx, d + 1); cx += w[k.id] + GX; return [c, k.sex === 'F' ? 'f' : 'm']; });
    lines.push([pc, y + CH, pc, ym, 'm']);
    lines.push([Math.min(pc, ...ctr.map((c) => c[0])), ym, Math.max(pc, ...ctr.map((c) => c[0])), ym, 'm']);
    ctr.forEach(([c, sx]) => lines.push([c, ym, c, ym + GY / 2, sx]));
    fams.push({ pc, y0: y + CH, ym, kt: ym + GY / 2, pid: p.id, ks: ctr.map((c, i) => [c[0], ks[i].id]) });
    return bx + CW / 2;
  };
  const fx = place(root, 0, 0);
  const up = [];
  const couple = (p) => [P(p.fatherId), D.noSpouse ? null : P(p.motherId)].filter(Boolean);
  const par = opt.noUp ? [] : couple(root);
  if (par.length) {
    const y1 = -(CH + GY), cwd = par.length * CW + (par.length - 1) * SPG, x1 = fx - cwd / 2;
    par.forEach((q, i) => up.push({ p: q, x: x1 + i * (CW + SPG), y: y1, d: -1, main: true }));
    if (par.length === 2) lines.push(spl(x1, x1 + CW + SPG, y1 + CH * SY, 'm'));
    const pm = par.length === 2 ? x1 + CW + SPG / 2 : x1 + CW / 2;
    lines.push([pm, y1 + CH, pm, 0, 'm']);
    const gps = par.map((q) => couple(q));
    if (gps.some((g) => g.length)) {
      const y2 = y1 - (CH + GY);
      let right = -Infinity;
      par.forEach((q, i) => {
        const g = gps[i]; if (!g.length) return;
        const qx = x1 + i * (CW + SPG) + CW / 2, gw = g.length * CW + (g.length - 1) * SPG;
        const gx = Math.max(qx - gw / 2, right + GX * 2); right = gx + gw;
        g.forEach((z, j) => up.push({ p: z, x: gx + j * (CW + SPG), y: y2, d: -2, main: true }));
        if (g.length === 2) lines.push(spl(gx, gx + CW + SPG, y2 + CH * SY, 'm'));
        const gm = g.length === 2 ? gx + CW + SPG / 2 : gx + CW / 2, ym = y2 + CH + GY / 2;
        lines.push([gm, y2 + CH, gm, ym, 'm'], [Math.min(gm, qx), ym, Math.max(gm, qx), ym, 'm'], [qx, ym, qx, y1, q.sex === 'F' ? 'f' : 'm']);
      });
    }
  }
  const all = up.concat(nodes);
  const minX = Math.min(0, ...all.map((n) => n.x)), minY = Math.min(0, ...all.map((n) => n.y));
  all.forEach((n) => { n.x -= minX; n.y -= minY; });
  lines.forEach((l) => { l[0] -= minX; l[2] -= minX; l[1] -= minY; l[3] -= minY; });
  fams.forEach((f) => { f.pc -= minX; f.y0 -= minY; f.ym -= minY; f.kt -= minY; f.ks.forEach((k) => { k[0] -= minX; }); });
  spl2.forEach((l) => { l[0] -= minX; l[1] -= minX; l[2] -= minY; });
  const width = Math.max(...all.map((n) => n.x + CW)), height = Math.max(...all.map((n) => n.y + CH));
  return { nodes: all, lines, fams, spl: spl2, width, height, minD: Math.min(0, ...all.map((n) => n.d)), maxD, rowY: (d) => d * (CH + GY) - minY };
}
const okPhoto = (p) => { const ph = S.photos[p.id]; return ph && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(ph) ? ph : ''; };
const yrs = (p) => { const by = p.birth && p.birth.y && !hidden(p) ? (p.birth.approx ? '~' : '') + p.birth.y : ''; const dy = p.death && p.death.y ? p.death.y : ''; return { by, dy }; };
function cardHtml(n, focus, ox, oy) {
  const p = n.p, ph = okPhoto(p), { by, dy } = yrs(p);
  return `<button class="cn ${p.sex === 'F' ? 'f' : 'm'} ${n.main ? '' : 'sp'} ${focus ? 'focus' : ''} ${S.M.ngoai[p.id] ? 'ng' : ''}" style="left:${n.x + ox}px;top:${n.y + oy}px" data-act="person" data-id="${esc(p.id)}">
    <span class="ph">${ph ? `<img src="${ph}" alt="">` : SIL(p.sex === 'F')}</span>
    <span class="cnt"><b>${esc(dn(p))}</b>${by ? `<small>✩ ${esc(by)}</small>` : ''}${dy ? `<small>✝ ${esc(dy)}</small>` : !p.living && !by ? '<small>Đã mất</small>' : ''}</span>${focus ? '<i class="star" aria-hidden="true">★</i>' : ''}</button>`;
}
function rangeOf(list) { const ys = list.map((p) => p.birth && p.birth.y).filter(Boolean); return ys.length ? (Math.min(...ys) === Math.max(...ys) ? '' + ys[0] : Math.min(...ys) + ' – ' + Math.max(...ys)) : ''; }
const BAND = ['#F3B6D3', '#D9C2F5', '#BFD3F7', '#BFE6DA', '#F7DDB0', '#F5C4C4'];
const bandCol = (g) => BAND[((g - 1) % BAND.length + BAND.length) % BAND.length];

function chartCard(root, focusOn) { return bandChart(chartLayout(root, DIMS.card), DIMS.card, root, focusOn, cardHtml); }
function chartNgang(root, focusOn) {
  const D = DIMS.ngang, L = chartLayout(root, D), g0 = S.M.gen[root.id] || 1, TOP = 40;
  // xoay: x <-> y
  const W = L.height + 32, H = L.width + TOP + 16;
  let heads = '';
  for (let d = L.minD; d <= L.maxD; d++) {
    const left = L.rowY(d) + 16, col = bandCol(g0 + d), rng = rangeOf(L.nodes.filter((n) => n.d === d).map((n) => n.p));
    heads += `<div class="bandv" style="left:${left - 8}px;width:${D.ch + 16}px;background:linear-gradient(180deg,${col}66,${col}10 40%,transparent)"></div><div class="clh" style="left:${left}px;width:${D.ch}px"><b>Đời ${Core.roman(g0 + d)}</b>${rng ? ` · ${esc(rng)}` : ''}</div>`;
  }
  const svg = `<svg class="cs" width="${W}" height="${H}" aria-hidden="true">${L.lines.map(([a, b, c, d, k]) => `<line class="${k}" x1="${b + 16}" y1="${a + TOP}" x2="${d + 16}" y2="${c + TOP}"/>`).join('')}</svg>`;
  const node = (n) => { const p = n.p, ph = okPhoto(p), { by, dy } = yrs(p); const f = focusOn && p.id === root.id;
    return `<button class="hn ${p.sex === 'F' ? 'f' : 'm'} ${n.main ? '' : 'sp'} ${f ? 'focus' : ''}" style="left:${n.y + 16}px;top:${n.x + TOP}px" data-act="person" data-id="${esc(p.id)}"><span class="hp">${ph ? `<img src="${ph}" alt="">` : SIL(p.sex === 'F')}</span><span class="hx"><b>${esc(dn(p))}</b><small>${esc([by && '✩ ' + by, dy && '✝ ' + dy].filter(Boolean).join('  ')) || (n.main ? '' : p.sex === 'F' ? 'vợ' : 'chồng')}</small></span></button>`; };
  return { W, H, html: heads + svg + L.nodes.map(node).join(''), boxes: L.nodes.map((n) => [n.y + 16, n.x + TOP, D.ch, D.cw]) };
}
function chartCo(root, focusOn) {
  const D = DIMS.co, L = chartLayout(root, D, true), g0 = S.M.gen[root.id] || 1, LB = 64;
  const W = L.width + LB + 24, H = L.height + 40;
  let rows = '';
  for (let d = L.minD; d <= L.maxD; d++) rows += `<div class="clc" style="top:${L.rowY(d) + 20}px;height:${D.ch}px">第<br>${'一二三四五六七八九十'[g0 + d - 1] || g0 + d}<br>世<small>Đời ${Core.roman(g0 + d)}</small></div>`;
  const svg = `<svg class="cs" width="${W}" height="${H}" aria-hidden="true">${L.lines.map(([a, b, c, d]) => `<line class="co" x1="${a + LB}" y1="${b + 20}" x2="${c + LB}" y2="${d + 20}"/>`).join('')}</svg>`;
  const node = (n) => { const p = n.p, f = focusOn && p.id === root.id; const nm = p.name.replace(/\s*\(chưa rõ tên\)/, ''); return `<button class="co-n ${p.sex === 'F' ? 'f' : ''} ${f ? 'focus' : ''}" style="left:${n.x + LB}px;top:${n.y + 20}px" data-act="person" data-id="${esc(p.id)}"><span>${esc(nm)}</span></button>`; };
  return { W, H, paper: true, html: rows + svg + L.nodes.map(node).join(''), boxes: L.nodes.map((n) => [n.x + LB, n.y + 20, D.cw, D.ch]) };
}
function chartQuat(root) {
  const M = S.M, leaves = {}, RING = 92, R0 = 70;
  const kids = (p, seen) => M.treeKids(p).filter((k) => kidOK(k) && !seen.has(k.id));
  const seen = new Set();
  const count = (p) => { seen.add(p.id); const ks = kids(p, seen); ks.forEach((k) => seen.add(k.id)); return (leaves[p.id] = ks.length ? ks.reduce((a, k) => a + count(k), 0) : 1); };
  count(root);
  let maxD = 0; const segs = [];
  const done = new Set();
  const walk = (p, d, a0, a1) => {
    done.add(p.id); maxD = Math.max(maxD, d);
    segs.push({ p, d, a0, a1 });
    let a = a0; const ks = M.treeKids(p).filter((k) => leaves[k.id] != null && !done.has(k.id));
    ks.forEach((k) => { const span = (a1 - a0) * leaves[k.id] / leaves[p.id]; walk(k, d + 1, a, a + span); a += span; });
  };
  const FULL = Math.PI * 2;
  walk(root, 0, -Math.PI / 2, -Math.PI / 2 + FULL);
  const Rm = R0 + maxD * RING, size = Rm * 2 + 40, c = size / 2, g0 = M.gen[root.id] || 1;
  const pt = (r, a) => [c + r * Math.cos(a), c + r * Math.sin(a)];
  const arc = (r1, r2, a0, a1) => { const big = a1 - a0 > Math.PI ? 1 : 0; const [x1, y1] = pt(r1, a0), [x2, y2] = pt(r2, a0), [x3, y3] = pt(r2, a1), [x4, y4] = pt(r1, a1); return `M${x1},${y1}L${x2},${y2}A${r2},${r2} 0 ${big} 1 ${x3},${y3}L${x4},${y4}A${r1},${r1} 0 ${big} 0 ${x1},${y1}Z`; };
  let out = `<svg class="fan" width="${size}" height="${size}" role="img" aria-label="Sơ đồ hình quạt">`;
  for (const s of segs) {
    const p = s.p, col = bandCol(g0 + s.d), fill = p.sex === 'F' ? '#F9D9DF' : col;
    if (s.d === 0) { out += `<g data-act="person" data-id="${esc(p.id)}" class="seg"><circle cx="${c}" cy="${c}" r="${R0 - 4}" fill="#7A1712"/><text x="${c}" y="${c - 6}" text-anchor="middle" class="ft0">${esc(p.name.replace(/\s*\(chưa rõ tên\)/, ''))}</text><text x="${c}" y="${c + 14}" text-anchor="middle" class="ft1">Đời ${Core.roman(g0)}</text></g>`; continue; }
    const r1 = R0 + (s.d - 1) * RING, r2 = r1 + RING - 3, mid = (s.a0 + s.a1) / 2, rm = (r1 + r2) / 2;
    const [tx, ty] = pt(rm, mid); let deg = mid * 180 / Math.PI; if (deg > 90 && deg < 270) deg += 180; if (deg < -90) deg += 180;
    const span = (s.a1 - s.a0) * rm, nm = p.name.split(' ').slice(-2).join(' ');
    const fs = Math.max(6, Math.min(12, span * 0.9));
    out += `<g data-act="person" data-id="${esc(p.id)}" class="seg"><path d="${arc(r1, r2, s.a0, s.a1)}" fill="${fill}" stroke="#fff" stroke-width="1.5"/>${span > 7 ? `<text x="${tx}" y="${ty}" transform="rotate(${deg} ${tx} ${ty})" text-anchor="middle" dominant-baseline="middle" font-size="${fs}" class="ft">${esc(nm)}</text>` : ''}</g>`;
  }
  for (let d = 1; d <= maxD; d++) { const [lx, ly] = pt(R0 + (d - 1) * RING + 10, -Math.PI / 2); out += `<text x="${lx + 4}" y="${ly + 4}" class="fl">Đời ${Core.roman(g0 + d)}</text>`; }
  out += '</svg>';
  return { W: size, H: size, html: out };
}
function chartHtml() {
  const st = S.chartStyle, C = buildChart(st);
  const focusOn = C ? C.focusOn : false, root = C ? C.root : S.M.root;
  const th = C && C.theme ? S.boxTheme : '', bg = C && C.paper ? '' : th ? `background:${BXTH[th][1]}` : '';
  return `<div class="cstyles" role="group" aria-label="Kiểu sơ đồ">${CSTYLES.map(([k, n]) => `<button data-act="cstyle" data-v="${k}" aria-pressed="${st === k}">${n}</button>`).join('')}</div>
    ${SCOPED.includes(st) ? `<div class="cstyles sc2" role="group" aria-label="Phạm vi">${CSCOPES.map(([k, n]) => `<button data-act="cscope" data-v="${k}" aria-pressed="${curScope() === k}">${n}</button>`).join('')}</div>` : ''}
    <div class="chart-tools"><button class="ib2" data-act="zoom" data-v="-1" aria-label="Thu nhỏ">−</button><button class="ib2" data-act="zoom" data-v="1" aria-label="Phóng to">+</button><button class="btn ghost" data-act="zoom" data-v="0">Vừa màn hình</button>${st === 'dongtoc' ? '<button class="btn ghost" data-act="fc-all" data-v="close">Thu gọn</button><button class="btn ghost" data-act="fc-all" data-v="open">Mở hết</button>' : ''}${THEMED.includes(st) ? `<label class="thsel"><span class="small muted">Kiểu thẻ</span><select id="bxTheme">${Object.entries(BXTH).map(([k, v]) => `<option value="${k}" ${k === S.boxTheme ? 'selected' : ''}>${v[0]}</option>`).join('')}</select></label>` : ''}<button class="btn ghost" data-act="chart-png">${I.down} Ảnh</button><button class="btn ghost" data-act="poster">🌳 Thẻ dòng họ</button><button class="btn ghost" data-act="pdf">${I.print} In</button></div>
    ${st === 'qh' ? qhPanel(C) : ''}
    ${focusOn && st !== 'qh' && st !== 'dong' ? `<div class="wrap"><div class="notice">Đang xem <b>${esc(dn(root))}</b>${st === 'quat' || st === 'hd' ? ' và con cháu' : st === 'totien' ? ' và tổ tiên' : ': tổ tiên phía trên, con cháu phía dưới'}. ${S.chartRoot ? '<button class="link" data-act="chart-all">Xem cả dòng họ</button>' : ''}</div></div>` : ''}
    ${C && C.note ? `<div class="wrap"><div class="notice">${esc(C.note)}</div></div>` : ''}
    ${C ? `<div class="chart-wrap ${C.paper ? 'paper' : ''}" id="chartWrap" style="${bg}"><div class="chart-size" id="chartSize" style="width:${C.W}px;height:${C.H}px"><div class="chart ${th ? 'th-' + th : ''}" id="chart" style="width:${C.W}px;height:${C.H}px" data-w="${C.W}" data-h="${C.H}" data-style="${st}">${C.html}</div></div></div>` : st === 'qh' ? '' : '<div class="wrap"><div class="notice">Chưa có dữ liệu cho kiểu sơ đồ này.</div></div>'}
    <p class="small muted" style="padding:0 16px">Dùng hai ngón tay để phóng to, thu nhỏ; kéo để di chuyển. Bấm vào một người để xem chi tiết, rồi chọn “Sơ đồ quanh người này”.</p>`;
}
/* ---------- Phạm vi, kiểu thẻ ---------- */
const CSCOPES = [['huyet', 'Huyết thống'], ['noi', 'Nội tộc'], ['all', 'Nội & ngoại tộc']];
const viewAll = () => (S.viewMode || ls.get('gp-view', null) || (S.settings.ngoaiMode === 'show' ? 'all' : 'noi')) === 'all';
const quiet = () => !viewAll();
const inView = (p) => viewAll() || !S.M.root || S.M.blood.has(p.id) || isDau(p) || (S.M.root && (p.spouses || []).includes(S.M.root.id));
const viewToggle = (dark) => `<div class="vtog ${dark ? 'dark' : ''}" role="group" aria-label="Chế độ xem"><button data-act="view" data-v="noi" aria-pressed="${!viewAll()}">Nội tộc</button><button data-act="view" data-v="all" aria-pressed="${viewAll()}">Cả ngoại tộc</button></div>`;
const curScope = () => S._scope || S.chartScope || (viewAll() ? 'all' : 'noi');
const kidOK = (k) => curScope() === 'all' || S.M.blood.has(k.id);
function spOK(p, sp) { const sc = curScope(); if (sc === 'huyet' || S.M.blood.has(sp.id)) return false; return sc === 'all' || !S.M.blood.has(p.id) || p.sex === 'M'; }
function inScope(p, sc) { const M = S.M; if (M.blood.has(p.id)) return true; if (sc === 'huyet') return false; if (sc === 'noi') return isNoi(p); return !!(M.gen[p.id] || M.ngoai[p.id]); }
const BXTH = { gioi: ['Theo giới tính', '#ffffff'], vien: ['Viền đen (in trắng đen)', '#ffffff'], xanhla: ['Thanh xanh lá', '#EAF6EA'], son: ['Son son thếp vàng', '#F7EEDC'], co: ['Cờ đuôi nheo', '#1E1E1E'], tim: ['Thẻ tím', '#B78AD6'], hoang: ['Hoàng hôn', '#F8D2A8'], dem: ['Thẻ đêm', '#2A2838'], tuoi: ['Tươi sáng', '#E6EEF6'] };
const SCOPED = ['doi', 'dongtoc', 'card', 'vuong', 'hour', 'hd', 'quat', 'geno', 'dong', 'ngang', 'co'];
const THEMED = ['vuong', 'hour', 'totien', 'qh'];
const styleName = (k) => (CSTYLES.find((x) => x[0] === k) || [k, k])[1];
const cscopeName = (k) => (CSCOPES.find((x) => x[0] === k) || [k, k])[1];
const shortPlace = (s) => String(s || '').split(',').slice(0, 2).join(',').trim();
function bxHtml(n, focus, ox, oy) {
  const p = n.p, ph = okPhoto(p), hd = hidden(p);
  const b = p.birth && p.birth.y && !hd ? Core.fmtDate(p.birth) : '', pl = !hd && p.place ? shortPlace(p.place) : '';
  const d = !p.living ? (p.death && p.death.y ? Core.fmtDate(p.death) : 'Đã mất') : '';
  return `<button class="bx ${p.sex === 'F' ? 'f' : 'm'} ${focus ? 'focus' : ''} ${S.M.ngoai[p.id] ? 'ng' : ''}" style="left:${n.x + ox}px;top:${n.y + oy}px" data-act="person" data-id="${esc(p.id)}"><b class="bn">${esc(dn(p))}</b>${ph ? `<span class="bph"><img src="${ph}" alt=""></span>` : ''}<span class="bd">${b ? `<span><i>✩</i>${esc(b)}</span>` : ''}${pl ? `<small>${esc(pl)}</small>` : ''}${d ? `<span><i>✝</i>${esc(d)}</span>` : ''}</span></button>`;
}
function normL(nodes, lines, D, minD, maxD) {
  const minX = Math.min(...nodes.map((n) => n.x)), minY = Math.min(...nodes.map((n) => n.y));
  nodes.forEach((n) => { n.x -= minX; n.y -= minY; }); lines.forEach((l) => { l[0] -= minX; l[2] -= minX; l[1] -= minY; l[3] -= minY; });
  const ry = {}; nodes.forEach((n) => { ry[n.d] = n.y; });
  return { nodes, lines, width: Math.max(...nodes.map((n) => n.x + D.cw)), height: Math.max(...nodes.map((n) => n.y + D.ch)), minD, maxD, rowY: (d) => (ry[d] != null ? ry[d] : 0) };
}
function bandChart(L, D, root, focusOn, nodeFn) {
  const g0 = S.M.gen[root.id] || 1, W = L.width + LBL + 24, H = L.height + 32;
  let rows = '';
  for (let d = L.minD; d <= L.maxD; d++) {
    const top = L.rowY(d) + 16, col = bandCol(g0 + d), rng = rangeOf(L.nodes.filter((n) => n.d === d).map((n) => n.p));
    const anyBlood = L.nodes.some((n) => n.d === d && S.M.gen[n.p.id]), g = g0 + d;
    rows += `<div class="band" style="top:${top - D.gy / 2 + 6}px;height:${D.ch + D.gy - 12}px;background:radial-gradient(ellipse at 50% 50%,${col}88 0%,${col}22 55%,transparent 75%)"></div><div class="cl" style="top:${top + D.ch / 2 - 22}px">${rng ? `<span>${esc(rng)}</span>` : ''}<b>${anyBlood ? (g >= 1 ? 'Đời ' + Core.roman(g) : 'Đời trước') : 'Ngoại tộc'}</b></div>`;
  }
  const svg = `<svg class="cs" width="${W}" height="${H}" aria-hidden="true">${L.lines.map(([a, b, c, d, k]) => `<line class="${k}" x1="${a + LBL}" y1="${b + 16}" x2="${c + LBL}" y2="${d + 16}"/>`).join('')}</svg>`;
  return { W, H, html: rows + svg + L.nodes.map((n) => nodeFn(n, focusOn && n.p.id === root.id, LBL, 16)).join(''), boxes: L.nodes.map((n) => [n.x + LBL, n.y + 16, D.cw, D.ch]) };
}
function chartVuong(root, focusOn) { const C = bandChart(chartLayout(root, DIMS.box), DIMS.box, root, focusOn, bxHtml); C.theme = true; return C; }
function chartHour(root) {
  const D = DIMS.box, L = chartLayout(root, D, false, { noUp: true });
  const rn = L.nodes.find((n) => n.p.id === root.id && n.main) || L.nodes[0];
  const nodes = L.nodes.slice(), lines = L.lines.map((l) => l.slice()), slot = D.cw + D.gx, RH = D.ch + D.gy, anc = [], al = [];
  let K = 0;
  const placeA = (q, j, left) => {
    K = Math.max(K, j);
    const ps = j < 4 ? [P(q.fatherId), P(q.motherId)].filter(Boolean) : [];
    let w = 0; const cs = [];
    ps.forEach((x) => { const r = placeA(x, j + 1, left + w); cs.push(r); w += r.w; });
    w = Math.max(w, slot);
    const xc = cs.length ? (cs[0].xc + cs[cs.length - 1].xc) / 2 : left + slot / 2;
    if (j > 0) anc.push({ p: q, x: xc - D.cw / 2, y: -j * RH, d: -j, main: true });
    if (cs.length) { const ytop = -(j + 1) * RH + D.ch, ym = ytop + D.gy / 2; al.push([xc, ym, xc, -j * RH, 'm'], [Math.min(xc, ...cs.map((c) => c.xc)), ym, Math.max(xc, ...cs.map((c) => c.xc)), ym, 'm']); cs.forEach((c) => al.push([c.xc, ytop, c.xc, ym, 'm'])); }
    return { xc, w };
  };
  const ra = placeA(root, 0, 0), dx = rn.x + D.cw / 2 - ra.xc, dy = rn.y;
  anc.forEach((n) => { n.x += dx; n.y += dy; nodes.push(n); });
  al.forEach((l) => { lines.push([l[0] + dx, l[1] + dy, l[2] + dx, l[3] + dy, l[4]]); });
  const C = bandChart(normL(nodes, lines, D, -K, L.maxD), D, root, true, bxHtml); C.theme = true; return C;
}
function chartTotien(root) {
  const D = DIMS.box, CG = 46, RG = 14, TOP = 44, X0 = 16, nodes = [], lines = [], labels = ['Bản thân', 'Cha mẹ', 'Ông bà', 'Cụ', 'Kỵ', 'Tổ'];
  let maxJ = 0;
  const place = (q, j, top) => {
    maxJ = Math.max(maxJ, j);
    const ps = j < 5 ? [P(q.fatherId), P(q.motherId)].filter(Boolean) : [];
    let h = 0; const cs = [];
    ps.forEach((x) => { const r = place(x, j + 1, top + h); cs.push(r); h += r.h; });
    h = Math.max(h, D.ch + RG);
    const yc = cs.length ? (cs[0].yc + cs[cs.length - 1].yc) / 2 : top + (D.ch + RG) / 2, x = X0 + j * (D.cw + CG);
    nodes.push({ p: q, x, y: yc - D.ch / 2, d: j, main: true });
    if (cs.length) { const x1 = x + D.cw, xm = x1 + CG / 2; lines.push([x1, yc, xm, yc, 'm'], [xm, Math.min(...cs.map((c) => c.yc)), xm, Math.max(...cs.map((c) => c.yc)), 'm']); cs.forEach((c) => lines.push([xm, c.yc, xm + CG / 2, c.yc, c.sex === 'F' ? 'f' : 'm'])); }
    return { yc, h, sex: q.sex };
  };
  const r = place(root, 0, TOP), W = X0 + (maxJ + 1) * (D.cw + CG), H = TOP + r.h + 16;
  let heads = ''; for (let j = 0; j <= maxJ; j++) heads += `<div class="clh" style="left:${X0 + j * (D.cw + CG)}px;width:${D.cw}px;text-align:center"><b>${labels[j]}</b></div>`;
  const svg = `<svg class="cs" width="${W}" height="${H}" aria-hidden="true">${lines.map(([a, b, c, d, k]) => `<line class="${k}" x1="${a}" y1="${b}" x2="${c}" y2="${d}"/>`).join('')}</svg>`;
  return { W, H, theme: true, html: heads + svg + nodes.map((n) => bxHtml(n, n.p.id === root.id, 0, 0)).join(''), boxes: nodes.map((n) => [n.x, n.y, D.cw, D.ch]), note: maxJ ? '' : 'Người này chưa có cha mẹ trong gia phả.' };
}
function chartHd(root) {
  const M = S.M, ROW = 44, IND = 30, X0 = 12, Y0 = 12, rows = [], seen = new Set([root.id]), lines = [];
  const walk = (p, depth, pi) => { const i = rows.length; rows.push({ p, depth, pi }); const ks = M.treeKids(p).filter((k) => kidOK(k) && !seen.has(k.id)); ks.forEach((k) => seen.add(k.id)); ks.forEach((k) => walk(k, depth + 1, i)); };
  walk(root, 0, null);
  const last = {}; let W = 0, html = '';
  rows.forEach((r, i) => {
    const p = r.p; r.x = X0 + r.depth * IND; r.y = Y0 + i * ROW;
    const sp = (p.spouses || []).map(P).filter((x) => x && spOK(p, x)).map((x) => x.name).join(', ');
    const g = M.gen[p.id], yr = years(p), nm = dn(p);
    r.w = Math.round((nm.length + yr.length + (sp ? sp.length + 4 : 0)) * 7.4 + 64); W = Math.max(W, r.x + r.w);
    html += `<button class="dn ${p.sex === 'F' ? 'f' : 'm'} ${M.ngoai[p.id] ? 'ng' : ''}" style="left:${r.x}px;top:${r.y}px;width:${r.w}px" data-act="person" data-id="${esc(p.id)}"><i style="background:${g ? bandCol(g) : '#E5E5E5'}">${g ? Core.roman(g) : 'ng'}</i><b>${esc(nm)}</b>${yr ? `<small>${esc(yr)}</small>` : ''}${sp ? `<span class="dsp">⚭ ${esc(sp)}</span>` : ''}</button>`;
    if (r.pi != null) { const pr = rows[r.pi]; lines.push([pr.x + 14, r.y + 18, r.x, r.y + 18, p.sex === 'F' ? 'f' : 'm']); last[r.pi] = r.y + 18; }
  });
  Object.keys(last).forEach((pi) => { const pr = rows[pi]; lines.push([pr.x + 14, pr.y + 36, pr.x + 14, last[pi], 'm']); });
  W += 16; const H = Y0 + rows.length * ROW + 8;
  const svg = `<svg class="cs thin" width="${W}" height="${H}" aria-hidden="true">${lines.map(([a, b, c, d, k]) => `<line class="${k}" x1="${a}" y1="${b}" x2="${c}" y2="${d}"/>`).join('')}</svg>`;
  return { W, H, html: svg + html, boxes: rows.map((r) => [r.x, r.y, r.w, 36]) };
}
function chartGeno(root, focusOn) {
  const D = DIMS.geno, L = chartLayout(root, D), g0 = S.M.gen[root.id] || 1, LB = 56, W = L.width + LB + 16, H = L.height + 32;
  let rows = ''; for (let d = L.minD; d <= L.maxD; d++) rows += `<div class="glb" style="top:${L.rowY(d) + 26}px">Đời ${g0 + d >= 1 ? Core.roman(g0 + d) : '–'}</div>`;
  const svg = `<svg class="cs" width="${W}" height="${H}" aria-hidden="true">${L.lines.map(([a, b, c, d]) => `<line class="g" x1="${a + LB}" y1="${b + 16}" x2="${c + LB}" y2="${d + 16}"/>`).join('')}</svg>`;
  const node = (n) => { const p = n.p, { by, dy } = yrs(p), f = focusOn && p.id === root.id; return `<button class="gn ${p.sex === 'F' ? 'f' : 'm'} ${!p.living ? 'dead' : ''} ${f ? 'focus' : ''} ${S.M.ngoai[p.id] ? 'ng' : ''}" style="left:${n.x + LB}px;top:${n.y + 16}px" data-act="person" data-id="${esc(p.id)}"><span class="gsy"></span><b>${esc(p.name.replace(/\s*\(chưa rõ tên\)/, '') || '?')}</b><small>${esc(by)}${dy ? '–' + esc(dy) : ''}</small></button>`; };
  return { W, H, html: rows + svg + L.nodes.map(node).join(''), boxes: L.nodes.map((n) => [n.x + LB, n.y + 16, D.cw, D.ch]) };
}
function relPath(a, b) {
  const M = S.M, prev = { [a]: null }, q = [a];
  while (q.length) {
    const id = q.shift(); if (id === b) break; const p = P(id); if (!p) continue;
    const nb = [[p.fatherId, 'up'], [p.motherId, 'up'], ...(M.kidsOf[id] || []).map((k) => [k.id, 'down']), ...(p.spouses || []).map((s) => [s, 'sp'])];
    for (const [n, t] of nb) if (n && P(n) && !(n in prev)) { prev[n] = [id, t]; q.push(n); }
  }
  if (!(b in prev)) return null;
  const path = []; let c = b; while (c) { const pr = prev[c]; path.unshift({ id: c, t: pr ? pr[1] : null }); c = pr ? pr[0] : null; }
  return path;
}
function chartQh(me, tg) {
  const D = DIMS.box, path = relPath(me.id, tg.id); if (!path) return null;
  let lv = 0, col = 0, last = null; const pts = [];
  path.forEach((s, i) => { if (i) { if (s.t === 'up') { lv--; if (last === 'down' || last === 'sp') col++; } else if (s.t === 'down') { lv++; if (last !== 'down') col++; } else col++; last = s.t; } pts.push({ id: s.id, lv, col }); });
  const minLv = Math.min(...pts.map((p) => p.lv)), TOP = 34, X0 = 16, CG = 70, RG = 64;
  pts.forEach((p) => { p.x = X0 + p.col * (D.cw + CG); p.y = TOP + (p.lv - minLv) * (D.ch + RG); });
  const lines = [];
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i];
    if (a.lv === b.lv) { const [l, r] = a.x < b.x ? [a, b] : [b, a]; lines.push([l.x + D.cw, l.y + D.ch * 0.45, r.x, r.y + D.ch * 0.45, 'f']); continue; }
    const [u, d] = a.lv < b.lv ? [a, b] : [b, a], ux = u.x + D.cw / 2, dx = d.x + D.cw / 2;
    if (u.col === d.col) lines.push([ux, u.y + D.ch, dx, d.y, 'm']);
    else { const ym = u.y + D.ch + (RG - 24) / 2; lines.push([ux, u.y + D.ch, ux, ym, 'm'], [ux, ym, dx, ym, 'm'], [dx, ym, dx, d.y, 'm']); }
  }
  const W = Math.max(...pts.map((p) => p.x + D.cw)) + 16, H = Math.max(...pts.map((p) => p.y + D.ch)) + 16;
  const svg = `<svg class="cs" width="${W}" height="${H}" aria-hidden="true">${lines.map(([a, b, c, d, k]) => `<line class="${k}" x1="${a}" y1="${b}" x2="${c}" y2="${d}"/>`).join('')}</svg>`;
  const tags = pts.map((p, i) => { const r = i ? Core.relation(S.M, me.id, p.id) : null; return `<span class="qtag" style="left:${p.x}px;top:${p.y - 24}px;width:${D.cw}px">${esc(i ? (r && r.call) || '' : 'Bạn')}</span>`; }).join('');
  const rel = Core.relation(S.M, me.id, tg.id);
  return { W, H, theme: true, call: rel && rel.call, html: svg + tags + pts.map((p) => bxHtml({ p: P(p.id), x: p.x, y: p.y }, p.id === me.id || p.id === tg.id, 0, 0)).join(''), boxes: pts.map((p) => [p.x, p.y - 24, D.cw, D.ch + 24]) };
}
function chartDong() {
  const sc = curScope(), now = new Date().getFullYear();
  const L = S.list.filter((p) => inScope(p, sc) && p.birth && p.birth.y && !(p.living && hidden(p))).sort((a, b) => a.birth.y - b.birth.y || (a.birth.m || 0) - (b.birth.m || 0));
  if (!L.length) return null;
  const y0 = Math.floor((L[0].birth.y - 2) / 10) * 10, PX = 9, LEFT = 20, TOP = 34, ROW = 40;
  const X = (y) => LEFT + (y - y0) * PX, W = X(now + 2) + 240, H = TOP + L.length * ROW + 10;
  let grid = '', ticks = '';
  for (let y = y0; y <= now + 1; y += 10) { grid += `<line class="gr" x1="${X(y)}" y1="${TOP - 6}" x2="${X(y)}" y2="${H}"/>`; ticks += `<div class="tk" style="left:${X(y)}px">${y}</div>`; }
  const boxes = [];
  const rows = L.map((p, i) => {
    const by = p.birth.y + ((p.birth.m || 6) - 1) / 12, dyr = !p.living ? (p.death && p.death.y ? p.death.y + ((p.death.m || 6) - 1) / 12 : null) : null;
    const end = dyr || (p.living ? now + (new Date().getMonth()) / 12 : by + 1), x = X(by), w = Math.max(8, X(end) - x), y = TOP + i * ROW;
    const age = Core.ageAm(p); boxes.push([x, y, Math.max(w, 200), 34]);
    return `<button class="tl ${p.sex === 'F' ? 'f' : 'm'} ${p.living ? 'liv' : ''} ${!p.living && !dyr ? 'unk' : ''}" style="left:${x}px;top:${y}px;width:${w}px" data-act="person" data-id="${esc(p.id)}"><b>${esc(dn(p))}</b><small>${p.birth.approx ? '~' : ''}${p.birth.y}–${dyr ? p.death.y : p.living ? 'nay' : '?'}${age ? ' · ' + age + ' tuổi' : ''}</small><span class="tlb"></span></button>`;
  }).join('');
  return { W, H, html: `<svg class="cs" width="${W}" height="${H}" aria-hidden="true">${grid}</svg>${ticks}${rows}`, boxes };
}
function chartRootFor(st) { const meP = S.xA && P(S.xA); return (S.chartRoot && P(S.chartRoot)) || ((st === 'totien' || st === 'hour') && meP) || S.M.root; }
function buildChart(st) {
  const root = chartRootFor(st); if (!root) return null;
  const focusOn = root !== S.M.root;
  let C;
  if (st === 'qh') { const me = S.xA && P(S.xA), tg = (S.chartRoot && P(S.chartRoot)) || (S.qhB && P(S.qhB)); C = me && tg && me !== tg ? chartQh(me, tg) : null; }
  else if (st === 'dong') C = chartDong();
  else if (st === 'ngang') C = chartNgang(root, focusOn);
  else if (st === 'quat') C = chartQuat(root);
  else if (st === 'co') C = chartCo(root, focusOn);
  else if (st === 'vuong') C = chartVuong(root, focusOn);
  else if (st === 'hour') C = chartHour(root);
  else if (st === 'totien') C = chartTotien(root);
  else if (st === 'hd') C = chartHd(root);
  else if (st === 'geno') C = chartGeno(root, focusOn);
  else if (st === 'dongtoc') C = chartDongToc(root, focusOn);
  else if (st === 'doi') C = chartDoi(root, focusOn);
  else C = chartCard(root, focusOn);
  if (C) { C.root = root; C.focusOn = focusOn; C.boxes = C.boxes || []; }
  return C;
}
function qhPanel(C) {
  const me = S.xA && P(S.xA), tg = (S.chartRoot && P(S.chartRoot)) || (S.qhB && P(S.qhB));
  return `<div class="wrap"><div class="qhbox"><div class="qhr"><span class="small muted">Bạn là</span> <b>${me ? esc(dn(me)) : 'chưa chọn'}</b> <button class="link" data-act="qh-set" data-v="a">${me ? 'Đổi' : 'Chọn'}</button></div><div class="qhr"><span class="small muted">Người cần xem</span> <b>${tg ? esc(dn(tg)) : 'chưa chọn'}</b> <button class="link" data-act="qh-set" data-v="b">${tg ? 'Đổi' : 'Chọn'}</button></div>
    ${S.qhPick ? `<label class="pick"><input id="qhq" type="search" placeholder="Gõ tên để tìm" autocomplete="off"></label><div class="sugg" id="qhs"></div>` : ''}
    ${C && C.call ? `<p style="margin:10px 0 0">Bạn gọi <b>${esc(dn(tg))}</b> là <span class="callb">${esc(C.call)}</span></p>` : me && tg && !C ? '<p class="small muted" style="margin:8px 0 0">Chưa tìm thấy đường nối giữa hai người.</p>' : ''}</div></div>`;
}

/* ---------- Sơ đồ theo đời (băng đời, ảnh tròn, vai vế) ---------- */
const DZC = ['#FFD66B', '#CFE8B8', '#BFD8F2', '#F9C9D6', '#F8CCAA', '#DCD0F3'];
const hsh = (t) => { let h = 0; for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0; return Math.abs(h); };
function faceSvg(p) {
  const f = p.sex === 'F', y = Core.ageAm(p), old = !p.living || (y && y >= 60), kid = p.living && y && y <= 12;
  const bg = DZC[hsh(p.id) % DZC.length], hair = old ? '#B9B4AE' : '#3A2C25', shirt = f ? ['#D9467A', '#8E6CC8', '#3E8E7E', '#E0803A'][hsh(p.id + 's') % 4] : ['#2F5D9E', '#3E8E5A', '#5A4E9C', '#9C5A3A'][hsh(p.id + 's') % 4];
  const hr = f ? (old ? `<circle cx="50" cy="22" r="9" fill="${hair}"/>` : '') + `<path d="M29 46c-2-18 8-28 21-28s23 10 21 28c-4-9-10-13-21-13s-17 4-21 13z" fill="${hair}"/>` + (old || kid ? '' : `<path d="M29 44c-3 10-2 18 1 24l6-3c-3-6-4-13-2-21zM71 44c3 10 2 18-1 24l-6-3c3-6 4-13 2-21z" fill="${hair}"/>`)
    : `<path d="M31 44c-1-15 8-24 19-24s20 9 19 24c-3-7-8-10-19-10s-16 3-19 10z" fill="${hair}"/>`;
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="${bg}"/><path d="M18 104c3-20 16-29 32-29s29 9 32 29z" fill="${shirt}"/><rect x="44" y="62" width="12" height="12" rx="4" fill="#EFC3A0"/><circle cx="50" cy="47" r="19" fill="#F6D2B5"/>${hr}<circle cx="43" cy="49" r="2" fill="#3A2C25"/><circle cx="57" cy="49" r="2" fill="#3A2C25"/><path d="M44 56q6 5 12 0" stroke="#B5644A" stroke-width="2" fill="none" stroke-linecap="round"/>${old && !f ? '<path d="M44 66q6 4 12 0l-2 6q-4 3-8 0z" fill="#E6E1DA"/>' : ''}</svg>`;
}
function dzLabel(p, main, rc) {
  if (S.xA && rc) { if (p.id === S.xA) return 'Tôi'; const r = rc(p.id); if (r) return r; }
  if (!main) return p.sex === 'F' ? 'Vợ' : 'Chồng';
  const g = S.M.gen[p.id]; if (g === 1) return 'Thủy tổ';
  return S.M.ngoai[p.id] ? 'Ngoại tộc' : p.sex === 'F' ? 'Con gái' : 'Con trai';
}
function chartDoi(root, focusOn) {
  const D = DIMS.doi, L = chartLayout(root, D, false, { noUp: true }), M = S.M, g0 = M.gen[root.id] || 1;
  const LBL = 92, TOP = focusOn ? 12 : 96, PADR = 24, R = 12;
  const W = L.width + LBL + PADR, ROW = D.ch + D.gy;
  const nRows = L.maxD - L.minD + 1, H = TOP + nRows * ROW + 8;
  const ox = LBL, oy = TOP + D.gy / 2 - 6;
  const cache = {}, rc = S.xA && P(S.xA) ? (id) => (id in cache ? cache[id] : (cache[id] = ((Core.relation(M, S.xA, id) || {}).call) || '')) : null;
  let bands = '';
  for (let d = L.minD; d <= L.maxD; d++) { const top = TOP + (d - L.minD) * ROW, g = g0 + d; bands += `<div class="dzb ${(d - L.minD) % 2 ? 'alt' : ''}" style="top:${top}px;height:${ROW}px"></div><div class="dzl" style="top:${top + ROW / 2 - 18}px">Đời ${g}</div>`; }
  const pth = [];
  L.fams.forEach((f) => {
    const pc = f.pc + ox, y0 = f.y0 + oy, ym = f.ym + oy, kt = f.kt + oy;
    f.ks.forEach(([c0, kid]) => {
      const c = c0 + ox, dx = c - pc, sg = Math.sign(dx), r = Math.min(R, Math.abs(dx) / 2);
      const d = Math.abs(dx) < 1 ? `M${pc} ${y0}V${kt}` : `M${pc} ${y0}V${ym - r}Q${pc} ${ym} ${pc + sg * r} ${ym}H${c - sg * r}Q${c} ${ym} ${c} ${ym + r}V${kt}`;
      pth.push(`<path d="${d}" data-a="${esc(f.pid)}" data-b="${esc(kid)}"/>`);
    });
  });
  L.spl.forEach(([a, b, y, pa, pb]) => { const yy = y + oy + 31; pth.push(`<path class="sp" d="M${a + ox - 18} ${yy}H${b + ox + 18}" data-a="${esc(pa)}" data-b="${esc(pb)}"/>`); });
  const nodes = L.nodes.map((n) => {
    const p = n.p, ph = okPhoto(p), frame = !p.living, { by, dy } = yrs(p), lb = dzLabel(p, n.main, rc);
    const yr = dy ? (by || '?') + ' – ' + dy : by ? 'Sinh ' + by : !p.living ? 'Đã mất' : '';
    return `<button class="dz ${frame ? 'fr' : ''} ${M.ngoai[p.id] ? 'ng' : ''} ${p.id === S.xA ? 'me' : ''} ${focusOn && p.id === root.id ? 'focus' : ''}" style="left:${n.x + ox}px;top:${n.y + oy}px;width:${D.cw}px" data-act="person" data-id="${esc(p.id)}"><span class="dza">${ph ? `<img src="${ph}" alt="">` : faceSvg(p)}</span><b>${esc(dn(p))}</b>${lb ? `<small class="dzr">${esc(lb)}</small>` : ''}${yr ? `<small>${esc(yr)}</small>` : ''}</button>`;
  }).join('');
  const nP = L.nodes.length, nG = nRows;
  const ttl = focusOn ? '' : `<div class="dzt" style="width:${W}px"><h2>${esc(g0 === 1 ? 'GIA PHẢ ' + familyTitle().replace(/^Gia [Pp]hả\s*/, '').toUpperCase() : 'GIA PHẢ NHÁNH ' + dn(root).toUpperCase())}</h2><p>${esc(familyTitle())}, ${nP} người, ${nG} đời, ghi năm ${new Date().getFullYear()}</p></div>`;
  return { W, H, html: ttl + bands + `<svg class="cs dzs" width="${W}" height="${H}" aria-hidden="true">${pth.join('')}</svg>` + nodes, boxes: L.nodes.map((n) => [n.x + ox, n.y + oy, D.cw, D.ch]), dz: true };
}
function hlChart(id) {
  const box = $('#chart'); if (!box || !box.querySelector('.dz')) return;
  const set = new Set(); let p = P(id), guard = 0;
  if (p && !S.M.gen[p.id] && (p.spouses || []).length) { set.add(p.id); p = P(p.spouses[0]) || p; }
  while (p && guard++ < 60) { set.add(p.id); p = P(p.fatherId) || P(p.motherId); }
  box.querySelectorAll('.dzs path').forEach((e) => e.classList.toggle('dhl', set.has(e.dataset.a) && set.has(e.dataset.b)));
  box.querySelectorAll('.dz').forEach((e) => e.classList.toggle('dhl', set.has(e.dataset.id)));
}
/* ---------- Ảnh giới thiệu dòng họ: mỗi chấm một người ---------- */
function posterData() {
  const ppl = S.list.filter((p) => viewAll() || !S.M.ngoai[p.id]);
  const gens = Math.max(1, ...ppl.map((p) => S.M.gen[p.id] || 0));
  const [t1, t2] = titleParts();
  return { n: ppl.length, gens, name: t1.replace(/^Gia [Pp]hả\s*/, '') || t1, sub: [t2, S.settings.queQuan || S.settings.diaChi || ''].filter(Boolean).join(' · ') };
}
function posterSvg() {
  const d = posterData(), W = 1080, H = 1350, cx = 540, cy = 640;
  const big = d.name.toUpperCase(), fs = Math.min(120, Math.floor(1500 / Math.max(6, big.length)));
  // tán cây: các cụm lá tròn
  const blobs = [[540, 470, 190], [380, 540, 150], [700, 540, 150], [270, 640, 110], [810, 640, 110], [450, 640, 140], [630, 640, 140], [540, 350, 120], [400, 400, 100], [680, 400, 100]];
  const inCan = (x, y) => blobs.some(([bx, by, r]) => (x - bx) ** 2 + (y - by) ** 2 < (r - 18) ** 2);
  const dots = []; const N = Math.min(d.n, 900), rd = Math.max(5, Math.min(15, Math.sqrt(260000 / Math.max(1, N)) / 2.5));
  for (let k = 0; dots.length < N && k < 40000; k++) { const a = k * 2.39996, r = Math.sqrt(k) * (rd * 1.3); const x = 540 + r * Math.cos(a), y = 520 + r * Math.sin(a); if (inCan(x, y)) dots.push([x, y]); }
  const leaf = blobs.map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${['#2F7A3E', '#3B8C47', '#2A6E39'][i % 3]}"/><circle cx="${x - r * 0.25}" cy="${y - r * 0.3}" r="${r * 0.55}" fill="#4FA35A" opacity=".55"/>`).join('');
  const font = "font-family=\"'Be Vietnam Pro','Segoe UI',Helvetica,Arial,sans-serif\"";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#0E5A43"/>
<text x="540" y="96" text-anchor="middle" ${font} font-size="40" font-weight="600" fill="#CFE6D6">Dòng họ nhà tôi</text>
<text x="540" y="${120 + fs * 0.85}" text-anchor="middle" ${font} font-size="${fs}" font-weight="900" fill="#FFC93C">${esc(big)}</text>
${d.sub ? `<text x="540" y="${150 + fs * 0.85 + 46}" text-anchor="middle" ${font} font-size="44" font-weight="700" fill="#FFFFFF">${esc(d.sub)}</text>` : ''}
<g transform="translate(65 150) scale(0.88)"><circle cx="${cx}" cy="${cy + 50}" r="350" fill="#FBE7B5"/>
<path d="M512 1000 C515 860 500 760 470 690 L430 640 L470 650 L505 700 L520 600 L545 600 L555 700 L600 640 L640 630 L585 700 C570 770 565 860 568 1000 Z" fill="#7A4A2A"/>
${leaf}${dots.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rd}" fill="#FFC93C" stroke="#7A5A10" stroke-width="${rd > 10 ? 2 : 1}"/>`).join('')}
<ellipse cx="540" cy="1010" rx="330" ry="34" fill="#5E9E5A"/>
<g transform="translate(540 1000)"><rect x="-120" y="-80" width="240" height="80" fill="#B9773E"/><rect x="-24" y="-56" width="48" height="56" fill="#6A3B1C"/><rect x="-96" y="-56" width="44" height="34" fill="#8A5428"/><rect x="52" y="-56" width="44" height="34" fill="#8A5428"/><path d="M-160 -78 Q-150 -96 -128 -100 L128 -100 Q150 -96 160 -78 Q170 -76 176 -86 L170 -70 L-170 -70 L-176 -86 Q-170 -76 -160 -78 Z" fill="#2F6B4A"/><path d="M-140 -100 L-110 -132 L110 -132 L140 -100 Z" fill="#3C7E58"/></g></g>
<rect x="270" y="1096" width="540" height="88" rx="24" fill="#FFC93C"/><text x="540" y="1156" text-anchor="middle" ${font} font-size="46" font-weight="900" fill="#0E3B2C">${d.n} NGƯỜI, MỘT GỐC</text>
<text x="540" y="1258" text-anchor="middle" ${font} font-size="64" font-weight="900" fill="#FFFFFF">${d.gens} ĐỜI · ${d.n} NGƯỜI</text>
<text x="540" y="1316" text-anchor="middle" ${font} font-size="30" font-weight="600" fill="#CFE6D6">Mỗi chấm là một người trong họ${N < d.n ? ' (vẽ ' + N + ' chấm)' : ''}</text></svg>`;
}
function posterSheet() {
  const svg = posterSvg(), url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  openSheet(`<div class="det"><h2>Ảnh giới thiệu dòng họ</h2><img src="${url}" alt="Ảnh giới thiệu dòng họ" style="width:100%;border-radius:14px;display:block"><div class="acts2"><button class="btn" data-act="poster-dl">${I.down} Tải ảnh PNG</button></div></div>`);
}
async function posterPng() {
  const svg = posterSvg(), img = new Image();
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  await img.decode();
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1350; c.getContext('2d').drawImage(img, 0, 0);
  const blob = await new Promise((r) => c.toBlob(r, 'image/png'));
  await saveFile('gioi-thieu-dong-ho.png', blob);
}

/* ---------- Trợ lý gia phả (trả lời theo dữ liệu, chạy ngay trên máy) ---------- */
const fold = Core.fold;
function findPeople(q) {
  const f = ' ' + fold(q).replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ') + ' ';
  let best = [], bl = 0;
  S.list.forEach((p) => {
    if (!inView(p) && !viewAll()) return;
    const nm = fold(p.name || ''), parts = nm.split(' ');
    const cands = [nm, parts.slice(-2).join(' '), parts.slice(-1)[0], fold(p.nick || '')].filter((x) => x && x.length > 1);
    for (const c of cands) { if (f.includes(' ' + c + ' ')) { const L = c.length; if (L > bl) { bl = L; best = [p]; } else if (L === bl && !best.includes(p)) best.push(p); break; } }
  });
  return best;
}
function aiAnswer(q) {
  const f = fold(q), M = S.M, ps = findPeople(q), p = ps[0];
  const nm = (x) => `<button class="link" data-act="person" data-id="${esc(x.id)}">${esc(dn(x))}</button>`;
  const many = ps.length > 1 ? `<br><span class="small muted">Có ${ps.length} người trùng tên: ${ps.slice(0, 6).map(nm).join(', ')}. Bạn gõ đủ họ tên để chính xác hơn.</span>` : '';
  const has = (...w) => w.some((x) => f.includes(x));
  if (has('sap toi', 'sap den', 'su kien', 'thang nay', 'tuan nay')) { const ev = lunarEvents(new Date(), 45).filter((e) => ['gio', 'tang', 'cuoi', 'vui'].includes(e.kind) || e.kind === 'le').slice(0, 6); return ev.length ? 'Trong 45 ngày tới:<br>' + ev.map((e) => `• ${e.date.getDate()}/${e.date.getMonth() + 1}${e.lunar ? ' (' + e.lunar.d + '/' + e.lunar.m + ' âm)' : ''}: ${esc(e.title)}`).join('<br>') : 'Trong 45 ngày tới chưa có sự kiện nào.'; }
  if (has('bao nhieu nguoi', 'may nguoi', 'bao nhieu doi', 'may doi', 'thong ke')) { const d = posterData(); return `Gia phả hiện có <b>${d.n}</b> người, <b>${d.gens}</b> đời${viewAll() ? ' (tính cả ngoại tộc)' : ' (bên nội)'}.`; }
  if (has('truong ho', 'truong nganh', 'truong chi', 'toc truong')) { const t = []; if (M.truongHo) t.push('Trưởng họ: ' + nm(M.truongHo)); else if (M.truongHoName) t.push('Trưởng họ: <b>' + esc(M.truongHoName) + '</b>'); if (M.truongNganh) t.push('Trưởng ngành: ' + nm(M.truongNganh)); Object.entries(M.truongChi || {}).forEach(([no, v]) => v.p && t.push('Trưởng chi ' + no + ': ' + nm(v.p))); return t.length ? t.join('<br>') : 'Mình chưa xác định được. Bạn xem mục Trưởng họ, trưởng ngành ở Trang chủ.'; }
  if (!p) return 'Chưa thấy tên người trong câu hỏi. Ví dụ: <i>“Giỗ ông Mùi ngày nào?”</i>';
  if (has('goi', 'xung ho', 'quan he', 'la gi cua')) { if (!S.xA || !P(S.xA)) return 'Bạn chưa chọn “Tôi là ai”. Vào Thêm → Họ hàng của tôi để chọn, rồi hỏi lại nhé.' + many; const r = Core.relation(M, S.xA, p.id); return r && r.call ? `Bạn gọi ${nm(p)} là <b>${esc(r.call)}</b>.` + many : `Mình chưa tìm được đường nối giữa bạn và ${nm(p)}.` + many; }
  if (has('gio', 'ngay mat', 'mat ngay', 'mat nam', 'tang')) { if (p.living) return `${nm(p)} còn sống.` + many; const l = Core.lunarOfDeath(p), g = Core.nextGio(p), ms = tangMilestones(p).filter((e) => e.date >= d0(new Date())); let t = `${nm(p)}${p.death && p.death.y ? ' mất năm ' + p.death.y : ''}.`; if (l) t += ` Giỗ ngày <b>${l.d} tháng ${Core.thangTen(l.m)} âm lịch</b>.`; if (g) t += ` Lần tới vào <b>${g.date.getDate()}/${g.date.getMonth() + 1}/${g.date.getFullYear()}</b>.`; if (ms.length) t += '<br>Lễ sắp tới: ' + ms.slice(0, 2).map((e) => esc(e.title) + ' ' + e.date.getDate() + '/' + (e.date.getMonth() + 1)).join(', ') + '.'; if (!l && !ms.length) t += ' Chưa có ngày mất âm lịch để tính giỗ.'; return t + many; }
  if (has('con', 'chau')) { const ks = M.sortKids(M.kidsOf[p.id] || []); return ks.length ? `${nm(p)} có <b>${ks.length}</b> người con: ${ks.map(nm).join(', ')}.` + many : `Gia phả chưa ghi con của ${nm(p)}.` + many; }
  if (has('vo', 'chong')) { const sp = (p.spouses || []).map(P).filter(Boolean); return sp.length ? `${p.sex === 'F' ? 'Chồng' : 'Vợ'} của ${nm(p)}: ${sp.map(nm).join(', ')}.` + many : `Gia phả chưa ghi ${p.sex === 'F' ? 'chồng' : 'vợ'} của ${nm(p)}.` + many; }
  if (has('bo', 'cha', 'me', 'bo me', 'cha me')) { const a = [P(p.fatherId), P(p.motherId)].filter(Boolean); return a.length ? `Cha mẹ của ${nm(p)}: ${a.map(nm).join(' và ')}.` + many : `Gia phả chưa ghi cha mẹ của ${nm(p)}.` + many; }
  if (has('anh em', 'chi em', 'anh chi')) { const par = P(p.fatherId) || P(p.motherId); const sb = par ? M.sortKids(M.kidsOf[par.id] || []).filter((x) => x.id !== p.id) : []; return sb.length ? `Anh chị em của ${nm(p)}: ${sb.map(nm).join(', ')}.` + many : 'Chưa ghi anh chị em.' + many; }
  if (has('sinh', 'tuoi')) { const b = p.birth; if (!b || !b.y || hidden(p)) return `Chưa có năm sinh của ${nm(p)}.` + many; const a = Core.ageAm(p); return `${nm(p)} sinh ${b.d ? 'ngày ' + Core.fmtDate(b) : 'năm ' + b.y}${p.living && a ? ', năm nay ' + a + ' tuổi (tuổi âm)' : ''}.` + many; }
  if (has('o dau', 'que', 'dia chi', 'song o', 'mo phan', 'mo')) { const t = factsOf(p).filter(([k]) => /Quê|Nơi|Địa chỉ|Mộ|Sống/.test(k)); return t.length ? t.map(([k, v]) => `${esc(k)}: ${esc(v)}`).join('<br>') + many : `Chưa ghi nơi ở hay mộ phần của ${nm(p)}.` + many; }
  const fa = P(p.fatherId), sp = (p.spouses || []).map(P).filter(Boolean), ks = (M.kidsOf[p.id] || []).length, g = M.gen[p.id];
  return `${nm(p)}: ${esc(role(p))}${g ? ', đời thứ ' + g : ''}${M.chi[p.id] ? ', chi ' + M.chi[p.id] : ''}. ${esc(years(p))}${fa ? '. Con của ' + nm(fa) : ''}${sp.length ? '. ' + (p.sex === 'F' ? 'Chồng' : 'Vợ') + ': ' + sp.map(nm).join(', ') : ''}${ks ? '. Có ' + ks + ' người con' : ''}.` + many;
}
function aiSheet() {
  S.aiLog = S.aiLog || [];
  const sug = ['Sự kiện sắp tới', 'Gia phả có bao nhiêu người?', 'Trưởng họ là ai?', S.xA && P(S.xA) && P(P(S.xA).fatherId) ? 'Tôi gọi ' + P(P(S.xA).fatherId).name + ' là gì?' : 'Giỗ cụ Vấn ngày nào?'];
  openSheet(`<div class="det"><h2>Trợ lý gia phả</h2><div class="aich" id="aich">${S.aiLog.map(([w, t]) => `<div class="aim ${w}">${t}</div>`).join('')}</div><div class="aisg">${sug.map((x) => `<button class="chip" data-act="ai-q" data-v="${esc(x)}">${esc(x)}</button>`).join('')}</div><form class="aif" data-form="ai"><input name="q" placeholder="Hỏi gì đó về dòng họ…" autocomplete="off" required><button class="btn">Hỏi</button></form></div>`);
  const ch = $('#aich'); if (ch) ch.scrollTop = ch.scrollHeight;
}
function aiAsk(q) {
  q = (q || '').trim(); if (!q) return;
  let a; try { a = aiAnswer(q); } catch (e) { a = 'Xin lỗi, mình chưa trả lời được câu này.'; }
  S.aiLog.push(['me', esc(q)], ['bot', a]); if (S.aiLog.length > 40) S.aiLog.splice(0, S.aiLog.length - 40);
  aiSheet(); const i = $('.aif input'); if (i && !matchMedia('(pointer:coarse)').matches) i.focus();
}

/* ---------- Chuyển ảnh thành chữ (đọc chữ tiếng Việt ngay trên máy) ---------- */
function ocrSheet() {
  openSheet(`<div class="det"><h2>Chuyển ảnh thành chữ</h2><p class="small muted" style="margin-top:0">Đọc chữ quốc ngữ in hoặc viết rõ.</p><label class="btn ghost block" style="text-align:center">📷 Chọn hoặc chụp ảnh<input type="file" accept="image/*" id="ocrf" hidden></label><div id="ocrst" class="small muted" style="margin:10px 0"></div><form class="form" data-form="doc"><label>Tiêu đề<input name="title" required value="Văn bản chép từ ảnh"></label><label>Nội dung<textarea name="body" rows="12" id="ocrt" placeholder="Chữ đọc được sẽ hiện ở đây"></textarea></label><button class="btn block">Lưu vào Tư liệu</button></form></div>`);
  $('#ocrf').addEventListener('change', async (e) => {
    const file = e.target.files[0]; if (!file) return; const st = $('#ocrst');
    try {
      if (!window.Tesseract) { st.textContent = 'Đang tải bộ đọc chữ…'; await loadScript('https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js'); }
      st.textContent = 'Đang đọc chữ…';
      const r = await Tesseract.recognize(file, 'vie', { logger: (m) => { if (m.status === 'recognizing text') st.textContent = 'Đang đọc chữ… ' + Math.round(m.progress * 100) + '%'; } });
      const t = (r.data.text || '').replace(/[ \t]+\n/g, '\n').trim();
      const ta = $('#ocrt'); if (ta) ta.value = (ta.value ? ta.value + '\n\n' : '') + t;
      st.textContent = t ? 'Xong. Bạn đọc lại và sửa chỗ sai trước khi lưu. Có thể chọn thêm ảnh để nối tiếp.' : 'Không đọc được chữ. Thử chụp thẳng, đủ sáng, rõ nét hơn.';
    } catch (er) { st.textContent = 'Không đọc được: ' + (er.message || er) + '. Kiểm tra mạng rồi thử lại.'; }
  });
}
/* ---------- Gia phả dòng tộc: thẻ gia đình, thu gọn từng nhánh ---------- */
function chartDongToc(root, focusOn) {
  const M = S.M, CW = 232, GX = 18, GY = 58, HDR = 28, ROWH = 46, TOGH = 24, BAN = focusOn ? 20 : 120;
  if (!S.fcColl) { S.fcColl = new Set(); const g0r = M.gen[root.id] || 1; S.list.forEach((p) => { const g = M.gen[p.id]; if (g && g >= g0r + 2 && (M.kidsOf[p.id] || []).length) S.fcColl.add(p.id); }); }
  const coll = S.fcColl;
  const seen = new Set([root.id]);
  const sps = (p) => (p.spouses || []).map(P).filter((x) => x && spOK(p, x));
  const kidsOf = (p) => { const ks = M.treeKids(p).filter((k) => kidOK(k) && !seen.has(k.id)); ks.forEach((k) => seen.add(k.id)); return ks; };
  const T = (p, d) => { const all = kidsOf(p); const n = { p, d, sp: sps(p), nk: all.length, kids: [] }; n.h = HDR + ROWH * (1 + n.sp.length); if (!coll.has(p.id)) n.kids = all.map((k) => T(k, d + 1)); return n; };
  const tree = T(root, 0);
  const rowH = []; const walkH = (n) => { rowH[n.d] = Math.max(rowH[n.d] || 0, n.h); n.kids.forEach(walkH); }; walkH(tree);
  const rowY = [BAN]; for (let d = 1; d < rowH.length; d++) rowY[d] = rowY[d - 1] + rowH[d - 1] + GY;
  const meas = (n) => (n.w = Math.max(CW, n.kids.reduce((a, k) => a + meas(k), 0) + GX * Math.max(0, n.kids.length - 1)));
  meas(tree);
  const cards = [], lines = [], togs = [];
  const place = (n, x) => {
    const cx = x + n.w / 2, left = cx - CW / 2, top = rowY[n.d];
    cards.push({ n, x: left, y: top });
    if (n.nk) togs.push({ id: n.p.id, x: cx, y: top + n.h, open: !!n.kids.length, nk: n.nk });
    if (n.kids.length) {
      const kw = n.kids.reduce((a, k) => a + k.w, 0) + GX * (n.kids.length - 1);
      let kx = x + (n.w - kw) / 2; const ym = rowY[n.d] + rowH[n.d] + GY / 2 + 4, ctr = [];
      n.kids.forEach((k) => { ctr.push(place(k, kx)); kx += k.w + GX; });
      lines.push([cx, top + n.h + TOGH / 2, cx, ym], [Math.min(cx, ...ctr), ym, Math.max(cx, ...ctr), ym]);
      ctr.forEach((c, i) => lines.push([c, ym, c, rowY[n.d + 1]]));
    }
    return cx;
  };
  place(tree, 12);
  const W = Math.max(...cards.map((c) => c.x + CW)) + 12, H = Math.max(...cards.map((c) => c.y + c.n.h)) + TOGH + 16;
  const rootX = cards[0].x + CW / 2;
  const g0 = M.gen[root.id] || 1;
  const ord = (p) => { const par = P(p.fatherId) || P(p.motherId); if (!par) return ''; const sib = M.sortKids(M.kidsOf[par.id] || []); const i = sib.findIndex((x) => x.id === p.id); return i >= 0 ? ' • Thứ ' + (i + 1) : ''; };
  const row = (p, main) => { const l = !p.living ? Core.lunarOfDeath(p) : null, yr = years(p); return `<button class="fcr ${main ? '' : 'sp'} ${p.sex === 'F' ? 'f' : 'm'}" data-act="person" data-id="${esc(p.id)}"><span class="fcn"><b>${esc(dn(p))}</b><small>${esc(yr || (main ? '' : p.sex === 'F' ? 'Vợ' : 'Chồng'))}</small></span>${l ? `<span class="fcg">Giỗ ${l.d}/${l.m}</span>` : ''}</button>`; };
  const html = (focusOn ? '' : `<div class="fban" style="left:${rootX}px"><div class="fban-in"><span class="fban-o" aria-hidden="true"></span><b>GIA PHẢ DÒNG TỘC</b><span class="fban-o r" aria-hidden="true"></span></div><small>${esc(familyTitle())}</small></div>`)
    + `<svg class="cs fcl" width="${W}" height="${H}" aria-hidden="true">${lines.map(([a, b, c, d]) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}"/>`).join('')}</svg>`
    + cards.map(({ n, x, y }) => { const p = n.p, g = M.gen[p.id], ng = M.ngoai[p.id]; return `<div class="fc ${n.d === 0 ? 'root' : ''} ${ng ? 'ng' : ''} ${focusOn && n.d === 0 ? 'focus' : ''}" style="left:${x}px;top:${y}px;width:${CW}px;height:${n.h}px"><div class="fch">${g ? 'Đời ' + g + (n.d === 0 && g === 1 ? ' • Thủy tổ' : ord(p)) : 'Ngoại tộc' + ord(p)}</div>${row(p, true)}${n.sp.map((s) => row(s, false)).join('')}</div>`; }).join('')
    + togs.map((t) => `<button class="fct" style="left:${t.x - 26}px;top:${t.y - 2}px" data-act="fc-tog" data-id="${esc(t.id)}" aria-label="${t.open ? 'Thu gọn' : 'Mở'} ${t.nk} người con">${t.open ? '−' : '+'}${t.nk}</button>`).join('');
  return { W, H, html, boxes: cards.map((c) => [c.x, c.y, CW, c.n.h + TOGH]), dt: true };
}
const PROVERBS = ['Uống nước nhớ nguồn', 'Cây có cội, nước có nguồn', 'Con người có tổ có tông, như cây có cội như sông có nguồn', 'Công cha như núi Thái Sơn, nghĩa mẹ như nước trong nguồn chảy ra', 'Một lòng thờ mẹ kính cha, cho tròn chữ hiếu mới là đạo con', 'Anh em như thể tay chân', 'Chim có tổ, người có tông', 'Ăn quả nhớ kẻ trồng cây', 'Một giọt máu đào hơn ao nước lã', 'Máu chảy ruột mềm', 'Lá lành đùm lá rách', 'Con hơn cha là nhà có phúc', 'Đi hỏi già, về nhà hỏi trẻ', 'Kính già, già để tuổi cho', 'Gà cùng một mẹ chớ hoài đá nhau', 'Một cây làm chẳng nên non, ba cây chụm lại nên hòn núi cao', 'Tiên học lễ, hậu học văn', 'Ở hiền gặp lành', 'Chị ngã em nâng', 'Môi hở răng lạnh', 'Giàu vì bạn, sang vì vợ', 'Thuận vợ thuận chồng, tát biển Đông cũng cạn', 'Cha mẹ sinh con, trời sinh tính', 'Tre già măng mọc', 'Ơn cha nặng lắm ai ơi, nghĩa mẹ bằng trời chín tháng cưu mang', 'Bầu ơi thương lấy bí cùng, tuy rằng khác giống nhưng chung một giàn', 'Nhiễu điều phủ lấy giá gương, người trong một nước phải thương nhau cùng', 'Người ta có cố có ông, như cây có cội như sông có nguồn', 'Muốn sang thì bắc cầu kiều, muốn con hay chữ thì yêu lấy thầy'];
const PROVERB = PROVERBS[Math.floor(Math.random() * PROVERBS.length)];
const HDRK = ['hdr-1', 'hdr-2', 'hdr-3', 'hdr-4'];
const hdrPhotos = () => HDRK.map((k) => S.photos[k]).filter((x) => x && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(x));
async function resizeWide(blob, maxW = 1280) {
  let img;
  try { img = await createImageBitmap(blob); }
  catch (e) { img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = URL.createObjectURL(blob); }); }
  const k = Math.min(1, maxW / img.width), c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  let q = 0.75, d = c.toDataURL('image/jpeg', q); while (d.length > 900000 && q > 0.35) { q -= 0.1; d = c.toDataURL('image/jpeg', q); }
  return d;
}
let heroTimer = null;
function startHero() {
  clearInterval(heroTimer);
  const el = $('#heroShow'); if (!el) return;
  const imgs = [...el.querySelectorAll('.hs-i')], dots = [...el.querySelectorAll('.hs-d')]; if (imgs.length < 2) return;
  let i = imgs.findIndex((x) => x.classList.contains('on')); if (i < 0) i = 0;
  heroTimer = setInterval(() => { if (!document.body.contains(el)) return clearInterval(heroTimer); imgs[i].classList.remove('on'); dots[i] && dots[i].classList.remove('on'); i = (i + 1) % imgs.length; imgs[i].classList.add('on'); dots[i] && dots[i].classList.add('on'); }, 4500);
}

/* ===================== Tiện ích dòng họ: quỹ, sự kiện, phả ký, bảng tin, tư liệu, danh bạ ===================== */
Object.assign(I, {
  coin: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/></svg>',
  book: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M9 7h6M9 11h6"/></svg>',
  news: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h10M7 16h6"/></svg>',
  phone: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/></svg>',
  qr: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM18 18h3v3M14 20h2"/></svg>',
  doc: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h8M9 17h8"/></svg>',
  temple: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M2 9c4 0 7-2 10-6 3 4 6 6 10 6M4 9v11h16V9M9 20v-6h6v6M2 20h20"/></svg>',
  event: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M8 14h3"/></svg>',
});
const CT = (kind) => (S.content || []).filter((x) => x.kind === kind);
const canW = () => S.me.admin && S.db && !S.db.preview && !S.sample;
const vnd = (n) => (Math.round(+n || 0)).toLocaleString('vi-VN') + 'đ';
const vndS = (n) => { n = +n || 0; const a = Math.abs(n); return (a >= 1e9 ? (n / 1e9).toLocaleString('vi-VN', { maximumFractionDigits: 2 }) + ' tỷ' : a >= 1e6 ? (n / 1e6).toLocaleString('vi-VN', { maximumFractionDigits: 1 }) + ' tr' : a >= 1e3 ? Math.round(n / 1e3) + 'k' : n + 'đ'); };
const money = (s) => +String(s || '').replace(/[^\d]/g, '') || 0;
const todayISO = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const isoD = (s) => { const m = String(s || '').match(/(\d{4})-(\d{2})-(\d{2})/); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; };
const fmtISO = (s) => { const d = isoD(s); return d ? fmtD(d) : ''; };
const inits = (n) => String(n || '?').trim().split(/\s+/).slice(-2).map((w) => w[0] || '').join('').toUpperCase();
async function addContent(obj) { if (!canW()) throw new Error('Chỉ người quản lý mới ghi được'); obj.at = obj.at || Date.now(); obj.by = S.me.name || S.me.email || ''; return S.db.collection('content').add(obj); }
async function setContent(id, obj) { if (!canW()) throw new Error('Chỉ người quản lý mới ghi được'); return S.db.doc('content/' + id).set(obj, { merge: true }); }
async function delContent(id) { if (!canW()) throw new Error('Chỉ người quản lý mới ghi được'); return S.db.doc('content/' + id).delete(); }

/* ---------- VietQR (chuẩn EMVCo/NAPAS, tạo ngay trên máy) ---------- */
const BANKS = [['970436', 'Vietcombank'], ['970418', 'BIDV'], ['970415', 'VietinBank'], ['970405', 'Agribank'], ['970407', 'Techcombank'], ['970422', 'MB Bank'], ['970416', 'ACB'], ['970432', 'VPBank'], ['970423', 'TPBank'], ['970403', 'Sacombank'], ['970441', 'VIB'], ['970443', 'SHB'], ['970437', 'HDBank'], ['970448', 'OCB'], ['970426', 'MSB'], ['970440', 'SeABank'], ['970449', 'LPBank'], ['970431', 'Eximbank'], ['970428', 'Nam A Bank'], ['970409', 'Bac A Bank']];
const bankName = (bin) => (BANKS.find((b) => b[0] === bin) || [bin, bin])[1];
function crc16(s) { let c = 0xFFFF; for (let i = 0; i < s.length; i++) { c ^= s.charCodeAt(i) << 8; for (let j = 0; j < 8; j++) c = c & 0x8000 ? ((c << 1) ^ 0x1021) & 0xFFFF : (c << 1) & 0xFFFF; } return c.toString(16).toUpperCase().padStart(4, '0'); }
function vietqrPayload(bin, acc, amount, info) {
  const f = (id, v) => id + String(v.length).padStart(2, '0') + v;
  const ascii = (t) => Core.fold(t || '').replace(/[^a-z0-9 ]/gi, ' ').replace(/\s+/g, ' ').trim().toUpperCase().slice(0, 60);
  let p = f('00', '01') + f('01', amount ? '12' : '11') + f('38', f('00', 'A000000727') + f('01', f('00', bin) + f('01', String(acc).replace(/\s/g, ''))) + f('02', 'QRIBFTTA')) + f('53', '704') + (amount ? f('54', String(Math.round(amount))) : '') + f('58', 'VN') + (info ? f('62', f('08', ascii(info))) : '') + '6304';
  return p + crc16(p);
}
const QRLIB = 'https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js';
async function qrSvg(text, cell = 5) { await loadScript(QRLIB); const q = qrcode(0, 'M'); q.addData(text); q.make(); return q.createSvgTag({ cellSize: cell, margin: 2, scalable: true }); }
async function fillQr() { for (const el of document.querySelectorAll('[data-qr]')) { if (el.dataset.done) continue; el.dataset.done = 1; try { el.innerHTML = await qrSvg(el.dataset.qr); } catch (e) { el.textContent = 'Chưa tạo được mã QR'; } } }
function acctCard(a, amount, info) {
  return `<div class="acct"><div class="qrbox" data-qr="${esc(vietqrPayload(a.bank, a.acc, amount, info))}"></div><div class="acct-t"><b>${esc(bankName(a.bank))}</b><span class="mono">${esc(a.acc)}</span><span>${esc(a.holder || '')}</span>${a.useFor ? `<small class="muted">${esc(a.useFor)}</small>` : ''}${info ? `<small>Nội dung: <b>${esc(Core.fold(info).toUpperCase().slice(0, 40))}</b></small>` : ''}<button class="link" data-act="copy" data-v="${esc(a.acc)}">Chép số tài khoản</button></div></div>`;
}

/* ---------- Quỹ họ ---------- */
const GROUPS = ['Đất hương hoả', 'Từ đường, công trình', 'Đồ thờ, tự khí', 'Sắc phong, di vật'];
function fundData() {
  const tx = CT('tx').slice().sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.at || 0) - (a.at || 0));
  const bal = tx.reduce((s, t) => s + (t.dir === 'in' ? 1 : -1) * (+t.amount || 0), 0);
  const assets = CT('asset').filter((a) => a.status !== 'gone'), av = assets.reduce((s, a) => s + (+a.value || 0), 0);
  return { tx, bal, assets, av };
}
const campRaised = (c) => CT('tx').filter((t) => t.dir === 'in' && t.camp === c.id).reduce((s, t) => s + (+t.amount || 0), 0);
const daysLeft = (iso) => { const d = isoD(iso); return d ? Math.ceil((d0(d) - d0(new Date())) / DAY) : null; };
const whoShow = (t) => (t.anon ? 'Ẩn danh' : t.who || '');
function txRow(t) {
  const camp = t.camp && CT('camp').find((c) => c.id === t.camp);
  const title = t.dir === 'in' ? (camp ? 'Góp: ' + camp.name : 'Đóng góp quỹ họ') : (t.note || 'Chi quỹ');
  return `<button class="txr" data-act="tx-view" data-id="${esc(t.id)}"><span class="txa ${t.dir}">${esc(t.anon ? 'AD' : inits(t.who || (t.dir === 'in' ? 'Quỹ' : 'Chi')))}</span><span class="txm"><b>${esc(title)}</b><small>${esc([t.no, whoShow(t), fmtISO(t.date)].filter(Boolean).join(' · '))}</small></span><span class="txv ${t.dir}">${t.dir === 'in' ? '+' : '−'}${vndS(t.amount)}</span>${t.img ? '<span class="txc" aria-label="Có ảnh đính kèm">📎</span>' : ''}</button>`;
}
function flowChart(tx) {
  const now = new Date(), ms = [];
  for (let i = 5; i >= 0; i--) { const d = new Date(now.getFullYear(), now.getMonth() - i, 1); ms.push({ y: d.getFullYear(), m: d.getMonth() + 1, in: 0, out: 0 }); }
  tx.forEach((t) => { const d = isoD(t.date); if (!d) return; const b = ms.find((x) => x.y === d.getFullYear() && x.m === d.getMonth() + 1); if (b) b[t.dir === 'in' ? 'in' : 'out'] += +t.amount || 0; });
  const mx = Math.max(1, ...ms.map((b) => Math.max(b.in, b.out))), H = 110, W = 460, bw = W / 6;
  const bars = ms.map((b, i) => { const x = i * bw + bw / 2, hi = Math.max(2, b.in / mx * H), ho = Math.max(2, b.out / mx * H); return `<rect x="${x - 11}" y="${H - hi + 6}" width="10" height="${hi}" rx="3" fill="#2E8B57"><title>Thu ${vnd(b.in)}</title></rect><rect x="${x + 1}" y="${H - ho + 6}" width="10" height="${ho}" rx="3" fill="#C0392B"><title>Chi ${vnd(b.out)}</title></rect><text x="${x}" y="${H + 22}" text-anchor="middle" class="fl-t">T${b.m}</text>`; }).join('');
  return `<svg viewBox="0 0 ${W} ${H + 28}" class="flow" role="img" aria-label="Dòng tiền 6 tháng gần nhất">${bars}</svg>`;
}
function vQuy() {
  const F = fundData(), tab = S.fundTab || 'tien', now = new Date(), ym = (t) => { const d = isoD(t.date); return d && d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth(); };
  const tin = F.tx.filter((t) => t.dir === 'in' && ym(t)).reduce((s, t) => s + (+t.amount || 0), 0), tout = F.tx.filter((t) => t.dir === 'out' && ym(t)).reduce((s, t) => s + (+t.amount || 0), 0);
  let h = bar('Quỹ họ', 'more') + `<div class="wrap pad"><section class="fund-hd"><div class="fh-l">TỔNG TÀI SẢN DÒNG HỌ</div><div class="fh-v">${vnd(F.bal + F.av)}</div><div class="fh-g"><div><span>QUỸ TIỀN</span><b>${vndS(F.bal)}</b></div><div><span>HIỆN VẬT</span><b>${vndS(F.av)}</b></div></div>${canW() ? `<button class="fh-b" data-act="fund-new">${I.pen || '✎'} Ghi sổ</button>` : ''}</section>
    <div class="seg" role="group" aria-label="Loại sổ"><button data-act="fund-tab" data-v="tien" aria-pressed="${tab === 'tien'}">Quỹ tiền</button><button data-act="fund-tab" data-v="vat" aria-pressed="${tab === 'vat'}">Hiện vật</button><button data-act="fund-tab" data-v="cd" aria-pressed="${tab === 'cd'}">Chiến dịch</button></div>`;
  if (tab === 'tien') {
    const fl = S.txFilter || 'all', list = F.tx.filter((t) => fl === 'all' || t.dir === fl), yr = now.getFullYear();
    const plans = CT('plan').filter((p) => +p.year === yr);
    h += `<div class="two2"><section class="card tile"><span class="small muted">ĐÃ THU THÁNG ${now.getMonth() + 1}</span><b class="pos">${vndS(tin)}</b></section><section class="card tile"><span class="small muted">ĐÃ CHI THÁNG ${now.getMonth() + 1}</span><b class="neg">${vndS(tout)}</b></section></div>
      <section class="card"><div class="sec-h"><h2>Dòng tiền quỹ</h2><span class="small muted">6 tháng gần nhất</span></div>${flowChart(F.tx)}<div class="small" style="display:flex;justify-content:space-between"><span><i class="lg in"></i>Thu <i class="lg out"></i>Chi</span><b style="color:var(--pri)">Kết dư: ${vndS(F.bal)}</b></div></section>`;
    if (plans.length) h += `<section class="card"><div class="sec-h"><h2>Kế hoạch chi năm ${yr}</h2></div>${plans.map((p) => { const sp = F.tx.filter((t) => t.dir === 'out' && t.plan === p.id && (isoD(t.date) || now).getFullYear() === yr).reduce((s, t) => s + (+t.amount || 0), 0), pc = Math.min(100, Math.round(sp / Math.max(1, +p.budget) * 100)); return `<div class="plan"><div class="plan-r"><b>${esc(p.name)}</b><span>${vndS(sp)} / ${vndS(p.budget)}</span></div><div class="pbar"><i style="width:${pc}%"></i></div></div>`; }).join('')}</section>`;
    h += `<section class="card"><div class="sec-h"><h2>Giao dịch</h2><span class="small muted">${F.tx.length} phiếu</span></div><div class="seg sm" role="group"><button data-act="tx-f" data-v="all" aria-pressed="${fl === 'all'}">Tất cả</button><button data-act="tx-f" data-v="in" aria-pressed="${fl === 'in'}">Thu vào</button><button data-act="tx-f" data-v="out" aria-pressed="${fl === 'out'}">Chi ra</button></div>${list.slice(0, 80).map(txRow).join('') || '<p class="muted">Chưa có phiếu nào.</p>'}
      <button class="prow" data-act="fund-pdf" style="margin-top:10px"><span class="ic">${I.print}</span><span style="flex:1"><b>Sổ quỹ công khai</b><br><span class="small muted">Xuất PDF thu chi để đọc trước họ</span></span><span class="link">Xuất PDF</span></button>
      <p class="note">Mọi khoản thu chi đều ghi rõ người nhập và thời điểm. Phiếu đã vào sổ không sửa, không xoá được; cần điều chỉnh thì ghi phiếu mới để cân bằng lại.</p></section>`;
  } else if (tab === 'vat') {
    h += `<section class="card">${F.assets.map((a) => `<button class="txr" data-act="asset-view" data-id="${esc(a.id)}"><span class="txa vat">${I.temple}</span><span class="txm"><b>${esc(a.name)}</b><small>${esc([a.group, a.place, a.keeper && 'Trông giữ: ' + a.keeper].filter(Boolean).join(' · '))}</small></span><span class="txv">${a.value ? vndS(a.value) : ''}</span></button>`).join('') || '<p class="muted">Chưa ghi hiện vật nào: đất hương hoả, từ đường, đồ thờ, sắc phong…</p>'}<p class="note">Giá trị hiện vật là giá trị ghi sổ do họ thống nhất, dùng để theo dõi tài sản chung, không phải giá thị trường.</p></section>`;
  } else {
    const cs = CT('camp').slice().sort((a, b) => (b.prio ? 1 : 0) - (a.prio ? 1 : 0) || (a.status === 'closed') - (b.status === 'closed') || (b.at || 0) - (a.at || 0));
    h += cs.map(campCard).join('') || '<section class="card"><p class="muted">Chưa có chiến dịch quyên góp nào. Ví dụ: trùng tu từ đường, xây mộ tổ, khuyến học.</p></section>';
  }
  const accts = CT('acct'), mgrs = CT('mgr');
  if (accts.length) h += `<section class="card"><div class="sec-h"><h2>Ủng hộ quỹ họ</h2></div><p class="small muted" style="margin-top:0">Mở app ngân hàng, chọn quét mã QR. Ghi rõ họ tên trong nội dung để thủ quỹ vào sổ.</p>${accts.sort((a, b) => (b.def ? 1 : 0) - (a.def ? 1 : 0)).map((a) => acctCard(a, 0, 'Dong gop quy ho')).join('')}</section>`;
  if (mgrs.length) h += `<section class="card"><div class="sec-h"><h2>Người phụ trách</h2></div>${mgrs.map((m) => `<div class="prow"><span class="txa in">${esc(inits(m.name))}</span><span style="flex:1"><b>${esc(m.name)}</b><br><span class="small muted">${esc(m.role || '')}</span></span>${m.phone ? `<a class="btn ghost" href="tel:${esc(m.phone.replace(/[^\d+]/g, ''))}">Gọi</a>` : ''}</div>`).join('')}</section>`;
  if (canW()) h += `<button class="btn ghost block" data-act="fund-set">${I.gear} Cài đặt quỹ: tài khoản, người phụ trách, kế hoạch chi</button>`;
  return h + '</div>';
}
function campCard(c) {
  const r = campRaised(c), pc = c.target ? Math.min(100, Math.round(r / c.target * 100)) : 0, n = new Set(CT('tx').filter((t) => t.dir === 'in' && t.camp === c.id).map((t) => t.anon ? t.id : t.who)).size, dl = daysLeft(c.to);
  return `<button class="card camp" data-act="camp-view" data-id="${esc(c.id)}"><div class="camp-h"><b>${esc(c.name)}</b>${c.status === 'closed' ? '<span class="pill">Đã đóng</span>' : c.prio ? '<span class="pill gold">☆ Ưu tiên</span>' : ''}</div>${c.desc ? `<p class="camp-d">${esc(c.desc)}</p>` : ''}<div class="camp-v"><b>${vndS(r)}</b>${c.target ? ` <span class="muted">/ ${vndS(c.target)}</span><span class="pc">${pc}%</span>` : ''}</div>${c.target ? `<div class="pbar"><i style="width:${pc}%"></i></div>` : ''}<div class="camp-f"><span>${n} người đã góp</span>${dl != null && c.status !== 'closed' ? `<span>${dl >= 0 ? 'Còn ' + dl + ' ngày' : 'Đã hết hạn'}</span>` : ''}</div></button>`;
}
const chipAmt = (name) => `<div class="amts">${[2e5, 5e5, 1e6, 5e6, 2e7].map((v) => `<button type="button" class="chipb" data-act="amt" data-v="${v}" data-n="${name}">${vndS(v)}</button>`).join('')}</div>`;
function fundNew() { openSheet(`<div class="det"><h2>Ghi sổ</h2><p class="small muted" style="margin-top:0">Chọn loại sổ cần ghi</p><div class="menu">${[['tx-new', I.coin, 'Quỹ tiền', 'Ghi một khoản thu vào hoặc chi ra'], ['asset-new', I.temple, 'Hiện vật', 'Thêm mới hoặc ghi giảm tài sản'], ['camp-new', I.news, 'Chiến dịch', 'Mở, cập nhật hoặc đóng chiến dịch']].map(([a, ic, t, s]) => `<button data-act="${a}"><span class="ic">${ic}</span><span class="tx"><b>${t}</b><span>${s}</span></span><span class="muted">${I.chev}</span></button>`).join('')}</div><p class="note">Chỉ người quản lý gia phả ghi sổ được.</p></div>`); }
function txForm(pre = {}) {
  const dir = pre.dir || 'in', camps = CT('camp').filter((c) => c.status !== 'closed'), plans = CT('plan').filter((p) => +p.year === new Date().getFullYear());
  openSheet(`<form class="det form" data-form="tx" data-dir="${dir}"><h2>Ghi sổ quỹ tiền</h2>
    <div class="chips3"><label><input type="radio" name="dir" value="in" ${dir === 'in' ? 'checked' : ''}><span>Thu vào</span></label><label><input type="radio" name="dir" value="out" ${dir === 'out' ? 'checked' : ''}><span>Chi ra</span></label></div>
    <label>Số tiền<input name="amount" inputmode="numeric" required placeholder="0" class="amt-in" value="${pre.amount ? (+pre.amount).toLocaleString('vi-VN') : ''}"></label>${chipAmt('amount')}
    <label>Ngày ghi sổ<input name="date" type="date" value="${todayISO()}" required></label>
    <div class="only-in"><div class="fl">Nộp vào</div><div class="chips3 col"><label><input type="radio" name="camp" value="" ${!pre.camp ? 'checked' : ''}><span>Quỹ chung của họ</span></label>${camps.map((c) => `<label><input type="radio" name="camp" value="${esc(c.id)}" ${pre.camp === c.id ? 'checked' : ''}><span>${esc(c.name)} <small class="muted">· chiến dịch</small></span></label>`).join('')}</div>
      <label>Người nộp<input name="who" list="dlNames" placeholder="Họ tên người đóng góp"></label>
      <div class="fl">Hình thức</div><div class="chips3"><label><input type="radio" name="method" value="ck" checked><span>Chuyển khoản</span></label><label><input type="radio" name="method" value="tm"><span>Tiền mặt</span></label></div>
      <label class="chk"><input type="checkbox" name="anon"> Ghi ẩn danh <span class="small muted">(không lưu tên người nộp)</span></label></div>
    <div class="only-out"><label>Nội dung chi<input name="note" placeholder="Ví dụ: Đặt 12 mâm cỗ giỗ cụ Tổ"></label><label>Người nhận tiền<input name="recv" placeholder="Ví dụ: Tổ nấu cỗ thôn"></label>${plans.length ? `<label>Thuộc hạng mục<select name="plan"><option value="">Không thuộc kế hoạch</option>${plans.map((p) => `<option value="${esc(p.id)}">${esc(p.name)}</option>`).join('')}</select></label>` : ''}</div>
    <label>Đính kèm ảnh (phiếu, hoá đơn, không bắt buộc)<input name="img" type="file" accept="image/*"></label>
    <button class="btn block">Ghi vào sổ</button><p class="note" style="margin-top:4px">Phiếu sẽ có số tự cấp và ghi tên người ghi sổ. Đã vào sổ thì không sửa, không xoá được.</p></form>
    <datalist id="dlNames">${S.list.filter((p) => p.living !== false).map((p) => `<option value="${esc(p.name)}">`).join('')}</datalist>`);
}
function txView(id) {
  const t = CT('tx').find((x) => x.id === id); if (!t) return;
  const camp = t.camp && CT('camp').find((c) => c.id === t.camp), plan = t.plan && CT('plan').find((p) => p.id === t.plan);
  const rows = [['Loại phiếu', t.dir === 'in' ? 'Thu vào' : 'Chi ra'], ['Ngày ghi sổ', fmtISO(t.date)], t.dir === 'in' ? ['Nộp vào', camp ? camp.name : 'Quỹ chung của họ'] : ['Nội dung', t.note], t.dir === 'in' ? ['Người nộp', whoShow(t)] : ['Người nhận', t.recv], t.dir === 'in' ? ['Hình thức', t.method === 'tm' ? 'Tiền mặt' : 'Chuyển khoản'] : ['Hạng mục', plan && plan.name], ['Người ghi sổ', t.by], ['Thời điểm ghi', t.at ? new Date(t.at).toLocaleString('vi-VN') : '']].filter((r) => r[1]);
  openSheet(`<div class="det"><div class="rc-h"><h2>${t.dir === 'in' ? 'Đóng góp quỹ họ' : 'Chi quỹ'}</h2><div class="small muted">Phiếu ${esc(t.no || '')}</div><div class="rc-v ${t.dir}">${t.dir === 'in' ? '+' : '−'}${vnd(t.amount)}</div></div><dl class="facts">${rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>${t.img && /^data:image\/jpeg;base64,/.test(t.img) ? `<div class="fl">Đính kèm</div><img class="rc-img" src="${t.img}" alt="Ảnh đính kèm phiếu">` : ''}<p class="note">Phiếu đã vào sổ không sửa được. Cần điều chỉnh thì ghi một phiếu mới để cân bằng lại quỹ.</p></div>`);
}
function campForm(c = {}) {
  openSheet(`<form class="det form" data-form="camp" data-id="${esc(c.id || '')}"><h2>${c.id ? 'Cập nhật chiến dịch' : 'Mở chiến dịch'}</h2>
    <label>Tên chiến dịch<input name="name" required value="${esc(c.name || '')}" placeholder="Ví dụ: Trùng tu mái từ đường"></label>
    <label>Mục tiêu quyên góp<input name="target" inputmode="numeric" class="amt-in" value="${c.target ? (+c.target).toLocaleString('vi-VN') : ''}" placeholder="0"></label>${chipAmt('target')}
    <div class="two"><label>Từ ngày<input type="date" name="from" value="${esc(c.from || todayISO())}"></label><label>Đến ngày<input type="date" name="to" value="${esc(c.to || '')}"></label></div>
    <label>Mô tả gửi con cháu<textarea name="desc" rows="4">${esc(c.desc || '')}</textarea></label>
    <label class="chk"><input type="checkbox" name="board" ${c.board !== false ? 'checked' : ''}> Hiện bảng công đức</label>
    <label class="chk"><input type="checkbox" name="prio" ${c.prio ? 'checked' : ''}> Đánh dấu ưu tiên</label>
    ${c.id ? `<label class="chk"><input type="checkbox" name="closed" ${c.status === 'closed' ? 'checked' : ''}> Đã đóng chiến dịch</label>` : ''}
    <button class="btn block">${c.id ? 'Lưu' : 'Mở chiến dịch'}</button></form>`);
}
function campView(id) {
  const c = CT('camp').find((x) => x.id === id); if (!c) return;
  const tx = CT('tx').filter((t) => t.dir === 'in' && t.camp === c.id), r = campRaised(c), pc = c.target ? Math.min(100, Math.round(r / c.target * 100)) : 0, dl = daysLeft(c.to);
  const by = {}; tx.forEach((t) => { const k = t.anon ? 'Ẩn danh' : t.who || 'Không ghi tên'; by[k] = (by[k] || 0) + (+t.amount || 0); });
  const top = Object.entries(by).sort((a, b) => b[1] - a[1]);
  const acct = CT('acct').find((a) => a.def) || CT('acct')[0];
  openSheet(`<div class="det"><h2>${esc(c.name)}</h2><div class="small muted">${c.status === 'closed' ? 'Đã đóng' : 'Chiến dịch đang kêu gọi'}</div>
    <section class="card"><div class="camp-v"><b>${vndS(r)}</b>${c.target ? ` <span class="muted">/ ${vndS(c.target)}</span><span class="pc">${pc}%</span>` : ''}</div>${c.target ? `<div class="pbar"><i style="width:${pc}%"></i></div>` : ''}</section>
    ${c.desc ? `<p style="white-space:pre-line">${esc(c.desc)}</p>` : ''}
    <dl class="facts"><dt>Trạng thái</dt><dd>${c.status === 'closed' ? 'Đã đóng' : 'Đang mở'}</dd>${c.from || c.to ? `<dt>Thời hạn</dt><dd>${esc(fmtISO(c.from))} → ${esc(fmtISO(c.to))}${dl != null && dl >= 0 && c.status !== 'closed' ? ' (còn ' + dl + ' ngày)' : ''}</dd>` : ''}<dt>Số người góp</dt><dd>${top.length} người</dd></dl>
    ${c.board !== false && top.length ? `<h3 class="small muted">Công đức</h3>${top.slice(0, 30).map(([n, v], i) => `<div class="prow"><span class="rk r${i + 1}">${i + 1}</span><span style="flex:1"><b>${esc(n)}</b></span><b>${vndS(v)}</b></div>`).join('')}` : ''}
    ${acct && c.status !== 'closed' ? `<h3 class="small muted">Góp qua chuyển khoản</h3>${acctCard(acct, 0, c.name)}` : ''}
    ${canW() ? `<div class="acts2"><button class="btn" data-act="tx-new" data-camp="${esc(c.id)}">Ghi khoản góp</button><button class="btn ghost" data-act="camp-edit" data-id="${esc(c.id)}">Cập nhật, đóng</button></div>` : ''}</div>`);
  fillQr();
}
function assetForm(a = {}) {
  const g = a.group && !GROUPS.includes(a.group) ? 'khac' : a.group || GROUPS[2];
  openSheet(`<form class="det form" data-form="asset" data-id="${esc(a.id || '')}"><h2>${a.id ? 'Sửa hiện vật' : 'Ghi sổ hiện vật'}</h2>
    <label>Tên hiện vật<input name="name" required value="${esc(a.name || '')}" placeholder="Ví dụ: Bộ hoành phi câu đối gian giữa"></label>
    <div class="fl">Nhóm tài sản</div><div class="chips3 col">${GROUPS.map((x) => `<label><input type="radio" name="group" value="${esc(x)}" ${g === x ? 'checked' : ''}><span>${esc(x)}</span></label>`).join('')}<label><input type="radio" name="group" value="khac" ${g === 'khac' ? 'checked' : ''}><span>Khác…</span></label></div>
    <label>Tên nhóm khác<input name="group2" value="${esc(g === 'khac' ? a.group : '')}" placeholder="Nếu chọn Khác"></label>
    <label>Giá trị ghi sổ<input name="value" inputmode="numeric" class="amt-in" value="${a.value ? (+a.value).toLocaleString('vi-VN') : ''}" placeholder="0"></label>
    <div class="two"><label>Số lượng<input name="qty" inputmode="numeric" value="${esc(a.qty || '1')}"></label><label>Đơn vị<input name="unit" value="${esc(a.unit || '')}" placeholder="bộ, cái, m²"></label></div>
    <label>Nơi lưu giữ<input name="place" value="${esc(a.place || '')}"></label><label>Người trông giữ<input name="keeper" value="${esc(a.keeper || '')}"></label>
    <label>Nguồn gốc<input name="origin" value="${esc(a.origin || '')}" placeholder="Ví dụ: Con cháu công đức năm 2015"></label><label>Tình trạng giấy tờ<input name="paper" value="${esc(a.paper || '')}"></label>
    ${a.id ? `<label class="chk"><input type="checkbox" name="gone" ${a.status === 'gone' ? 'checked' : ''}> Ghi giảm (không còn, đã thanh lý)</label>` : ''}
    <button class="btn block">Lưu</button></form>`);
}
function assetView(id) {
  const a = CT('asset').find((x) => x.id === id); if (!a) return;
  const rows = [['Nhóm tài sản', a.group], ['Giá trị ghi sổ', a.value ? vnd(a.value) : ''], ['Số lượng', [a.qty, a.unit].filter(Boolean).join(' ')], ['Nơi lưu giữ', a.place], ['Người trông giữ', a.keeper], ['Nguồn gốc', a.origin], ['Tình trạng giấy tờ', a.paper], ['Người ghi', a.by]].filter((r) => r[1]);
  openSheet(`<div class="det"><h2>${esc(a.name)}</h2><dl class="facts">${rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>${canW() ? `<div class="acts2"><button class="btn ghost" data-act="asset-edit" data-id="${esc(a.id)}">Sửa</button></div>` : ''}</div>`);
}
function fundSet() {
  const accts = CT('acct'), mgrs = CT('mgr'), yr = new Date().getFullYear(), plans = CT('plan').filter((p) => +p.year === yr);
  const del = (id) => `<button class="link" data-act="ct-del" data-id="${esc(id)}">Xoá</button>`;
  openSheet(`<div class="det"><h2>Cài đặt quỹ họ</h2>
    <h3 class="small muted">Tài khoản nhận tiền</h3>${accts.map((a) => `<div class="prow"><span style="flex:1"><b>${esc(bankName(a.bank))} · ${esc(a.acc)}</b><br><span class="small muted">${esc(a.holder || '')}${a.def ? ' · mặc định' : ''}</span></span>${del(a.id)}</div>`).join('')}
    <form class="form" style="padding:0" data-form="acct"><label>Ngân hàng<select name="bank">${BANKS.map(([b, n]) => `<option value="${b}">${n}</option>`).join('')}</select></label><label>Số tài khoản<input name="acc" inputmode="numeric" required></label><label>Chủ tài khoản<input name="holder" placeholder="VD: QUY HO PHAM VAN"></label><label>Dùng cho<input name="useFor" placeholder="Quỹ chung, chiến dịch trùng tu…"></label><label class="chk"><input type="checkbox" name="def" ${accts.length ? '' : 'checked'}> Đặt làm tài khoản mặc định</label><button class="btn ghost block">+ Thêm tài khoản</button></form>
    <p class="note">Mã VietQR được tạo ngay trên máy từ tài khoản này, quét bằng app ngân hàng nào cũng được.</p>
    <h3 class="small muted">Người phụ trách</h3>${mgrs.map((m) => `<div class="prow"><span style="flex:1"><b>${esc(m.name)}</b><br><span class="small muted">${esc(m.role || '')}</span></span>${del(m.id)}</div>`).join('')}
    <form class="form" style="padding:0" data-form="mgr"><div class="two"><label>Họ tên<input name="name" required list="dlNames2"></label><label>Vai trò<input name="role" placeholder="Trưởng họ, Thủ quỹ"></label></div><label>Điện thoại<input name="phone" inputmode="tel"></label><button class="btn ghost block">+ Thêm người phụ trách</button></form>
    <h3 class="small muted">Kế hoạch chi năm ${yr}</h3>${plans.map((p) => `<div class="prow"><span style="flex:1"><b>${esc(p.name)}</b><br><span class="small muted">Kế hoạch ${vndS(p.budget)}</span></span>${del(p.id)}</div>`).join('')}
    <form class="form" style="padding:0" data-form="plan"><div class="two"><label>Hạng mục<input name="name" required placeholder="Giỗ Tổ & lễ tiết"></label><label>Kế hoạch<input name="budget" inputmode="numeric" class="amt-in" placeholder="30.000.000"></label></div><button class="btn ghost block">+ Thêm hạng mục chi</button></form>
    <datalist id="dlNames2">${S.list.map((p) => `<option value="${esc(p.name)}">`).join('')}</datalist></div>`);
}
function fundPdfBlocks() {
  const F = fundData(), now = new Date();
  const blocks = [{ html: `<div class="rp-title">Sổ quỹ công khai</div><h2 class="pg-h">${esc(familyTitle())}</h2><p class="pg-note">Lập ngày ${now.toLocaleDateString('vi-VN')}</p>` }];
  blocks.push({ html: `<table class="rp-t"><tr><th>Quỹ tiền hiện có</th><td><b>${vnd(F.bal)}</b></td></tr><tr><th>Tổng thu</th><td>${vnd(F.tx.filter((t) => t.dir === 'in').reduce((s, t) => s + (+t.amount || 0), 0))}</td></tr><tr><th>Tổng chi</th><td>${vnd(F.tx.filter((t) => t.dir === 'out').reduce((s, t) => s + (+t.amount || 0), 0))}</td></tr><tr><th>Hiện vật (giá trị ghi sổ)</th><td>${vnd(F.av)}</td></tr></table>` });
  blocks.push({ head: true, html: '<h3 class="pg-sub">Chi tiết thu chi</h3>' });
  const asc = F.tx.slice().reverse(); let run = 0;
  for (let i = 0; i < asc.length; i += 14) {
    const part = asc.slice(i, i + 14);
    blocks.push({ html: `<table class="rp-t fund-t"><tr><th>Ngày</th><th>Số phiếu</th><th>Nội dung</th><th style="text-align:right">Thu</th><th style="text-align:right">Chi</th><th style="text-align:right">Tồn</th></tr>${part.map((t) => { run += (t.dir === 'in' ? 1 : -1) * (+t.amount || 0); const camp = t.camp && CT('camp').find((c) => c.id === t.camp); return `<tr><td>${esc(fmtISO(t.date))}</td><td>${esc(t.no || '')}</td><td>${esc(t.dir === 'in' ? (whoShow(t) || 'Đóng góp') + (camp ? ' · ' + camp.name : '') : (t.note || '') + (t.recv ? ' · ' + t.recv : ''))}</td><td style="text-align:right">${t.dir === 'in' ? vnd(t.amount) : ''}</td><td style="text-align:right">${t.dir === 'out' ? vnd(t.amount) : ''}</td><td style="text-align:right">${vnd(run)}</td></tr>`; }).join('')}</table>` });
  }
  if (F.assets.length) { blocks.push({ head: true, html: '<h3 class="pg-sub">Hiện vật</h3>' }); blocks.push({ html: `<table class="rp-t fund-t"><tr><th>Tên</th><th>Nhóm</th><th>Nơi giữ</th><th style="text-align:right">Giá trị</th></tr>${F.assets.map((a) => `<tr><td>${esc(a.name)}</td><td>${esc(a.group || '')}</td><td>${esc(a.place || '')}</td><td style="text-align:right">${a.value ? vnd(a.value) : ''}</td></tr>`).join('')}</table>` }); }
  return blocks;
}

/* ---------- Sự kiện: can chi, dải tuần, sự kiện của họ ---------- */
const CAN10 = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'], CHI12 = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
function canChiNow(dt = new Date()) {
  const jd = Math.floor(Date.UTC(dt.getFullYear(), dt.getMonth(), dt.getDate()) / DAY) + 2440588;
  const l = Core.solar2lunar(dt.getDate(), dt.getMonth() + 1, dt.getFullYear());
  const dc = (jd + 9) % 10, hc = Math.floor((dt.getHours() + 1) / 2) % 12;
  return { l, gio: CAN10[(dc * 2 + hc) % 10] + ' ' + CHI12[hc], ngay: CAN10[dc] + ' ' + CHI12[(jd + 1) % 12], thang: CAN10[(l.y * 12 + l.m + 3) % 10] + ' ' + CHI12[(l.m + 1) % 12], nam: Core.canChi(l.y) };
}
function nextOf(ev, from = new Date()) {
  const t0 = d0(from);
  if (ev.cal === 'lunar') { const ly = Core.solar2lunar(t0.getDate(), t0.getMonth() + 1, t0.getFullYear()).y; for (const y of [ly - 1, ly, ly + 1]) { const s = Core.lunar2solar(+ev.ld, +ev.lm, y, 0); const d = new Date(s.y, s.m - 1, s.d); if (d >= t0) return d; } return null; }
  const d = isoD(ev.date); if (!d) return null;
  if (ev.yearly) { let n = new Date(t0.getFullYear(), d.getMonth(), d.getDate()); if (n < t0) n = new Date(t0.getFullYear() + 1, d.getMonth(), d.getDate()); return n; }
  return d >= t0 ? d : null;
}
function upcomingEvents(days = 90) { const now = new Date(); return CT('event').map((e) => ({ e, d: nextOf(e, now) })).filter((x) => x.d && (x.d - d0(now)) / DAY <= days).sort((a, b) => a.d - b.d); }
function sukienHead() {
  const now = new Date(), c = canChiNow(now), off = S.wkOff || 0;
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay() + off * 7);
  const evDays = new Set(upcomingEvents(400).map((x) => d0(x.d).getTime()));
  const gioDays = new Set((S._ev || []).filter((e) => e.kind === 'gio').map((e) => d0(e.date).getTime()));
  const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i), l = Core.solar2lunar(d.getDate(), d.getMonth() + 1, d.getFullYear()), t = d0(d).getTime(); return `<div class="wk-d ${t === d0(now).getTime() ? 'on' : ''} ${l.d === 1 || l.d === 15 ? 'ram' : ''}"><b>${d.getDate()}</b><small>${l.d === 1 ? l.d + '/' + l.m : l.d}</small>${evDays.has(t) || gioDays.has(t) ? '<i></i>' : ''}</div>`; }).join('');
  return `<section class="cc"><div class="cc-g"><div><span>Giờ</span><b>${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}</b><small>${c.gio}</small></div><div><span>Ngày</span><b>${c.l.d}</b><small>${c.ngay}</small></div><div><span>Tháng</span><b>${c.l.m}${c.l.leap ? 'n' : ''}</b><small>${c.thang}</small></div><div><span>Năm</span><b>${c.l.y}</b><small>${c.nam}</small></div></div></section>
    <section class="card wk"><div class="wk-h"><button class="ib2" data-act="wk" data-v="-1" aria-label="Tuần trước">‹</button><b>${String(start.getMonth() + 1).padStart(2, '0')} / ${start.getFullYear()}</b><button class="ib2" data-act="wk" data-v="1" aria-label="Tuần sau">›</button></div><div class="wk-r">${['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'].map((x) => `<span>${x}</span>`).join('')}</div><div class="wk-r">${days}</div></section>`;
}
function eventsCard() {
  const up = upcomingEvents(365);
  return `<section class="card"><div class="sec-h"><h2>Sự kiện dòng họ</h2>${canW() ? '<button class="link" data-act="ev-new">+ Tạo sự kiện</button>' : ''}</div>${up.map(({ e, d }) => { const dd = Math.round((d - d0(new Date())) / DAY); return `<button class="evr k-su" data-act="ev-view" data-id="${esc(e.id)}"><span class="evd"><b>${d.getDate()}/${d.getMonth() + 1}</b><small>${dd === 0 ? 'hôm nay' : dd === 1 ? 'ngày mai' : 'còn ' + dd + ' ngày'}</small></span><span class="evt"><b>${esc(e.title)}</b><small>${esc([e.time, e.place, e.cal === 'lunar' ? 'ngày ' + e.ld + '/' + e.lm + ' âm lịch' : ''].filter(Boolean).join(' · '))}</small></span></button>`; }).join('') || '<p class="muted small">Chưa có sự kiện: họp họ, giỗ tổ, cưới hỏi, mừng thọ, khánh thành…</p>'}</section>`;
}
function evForm(e = {}) {
  openSheet(`<form class="det form" data-form="event" data-id="${esc(e.id || '')}"><h2>${e.id ? 'Sửa sự kiện' : 'Tạo sự kiện'}</h2>
    <label>Tên sự kiện<input name="title" required value="${esc(e.title || '')}" placeholder="Ví dụ: Họp họ cuối năm"></label>
    <div class="chips3"><label><input type="radio" name="cal" value="solar" ${e.cal !== 'lunar' ? 'checked' : ''}><span>Theo dương lịch</span></label><label><input type="radio" name="cal" value="lunar" ${e.cal === 'lunar' ? 'checked' : ''}><span>Âm lịch, lặp hằng năm</span></label></div>
    <label>Ngày (dương lịch)<input type="date" name="date" value="${esc(e.date || todayISO())}"></label><label class="chk"><input type="checkbox" name="yearly" ${e.yearly ? 'checked' : ''}> Lặp lại hằng năm (dương lịch)</label>
    <div class="two"><label>Ngày âm<input name="ld" inputmode="numeric" value="${esc(e.ld || '')}" placeholder="10"></label><label>Tháng âm<input name="lm" inputmode="numeric" value="${esc(e.lm || '')}" placeholder="3"></label></div>
    <div class="two"><label>Giờ<input name="time" value="${esc(e.time || '')}" placeholder="8:00"></label><label>Địa điểm<input name="place" value="${esc(e.place || '')}" placeholder="Nhà thờ họ"></label></div>
    <label>Ghi chú<textarea name="note" rows="3">${esc(e.note || '')}</textarea></label>
    <button class="btn block">Lưu</button>${e.id ? `<button type="button" class="btn ghost block" data-act="ct-del" data-id="${esc(e.id)}">Xoá sự kiện</button>` : ''}</form>`);
}
function evView(id) {
  const e = CT('event').find((x) => x.id === id); if (!e) return; const d = nextOf(e);
  openSheet(`<div class="det"><h2>${esc(e.title)}</h2><dl class="facts">${d ? `<dt>Ngày</dt><dd>${WD[d.getDay()]} ${fmtD(d)}${e.cal === 'lunar' ? ' (' + e.ld + '/' + e.lm + ' âm lịch)' : ''}</dd>` : ''}${e.time ? `<dt>Giờ</dt><dd>${esc(e.time)}</dd>` : ''}${e.place ? `<dt>Địa điểm</dt><dd>${esc(e.place)}</dd>` : ''}${e.note ? `<dt>Ghi chú</dt><dd style="white-space:pre-line">${esc(e.note)}</dd>` : ''}</dl>${canW() ? `<div class="acts2"><button class="btn ghost" data-act="ev-edit" data-id="${esc(e.id)}">Sửa</button></div>` : ''}</div>`);
}

/* ---------- Phả ký ---------- */
function phaKy() { const d = (S.content || []).find((x) => x.id === 'history'); return (d && d.sections) || []; }
function vPhaKy() {
  const secs = phaKy();
  let h = bar('Phả ký – lịch sử dòng họ', 'more') + '<div class="wrap pad">';
  h += secs.length ? secs.map((s) => `<section class="card pk"><h2>${esc(s.t)}</h2><div class="pk-b">${esc(s.b).replace(/\n{2,}/g, '</p><p>').replace(/\n/g, '<br>').replace(/^/, '<p>') + '</p>'}</div></section>`).join('') : '<section class="card"><p class="muted">Chưa có phả ký. Phả ký ghi nguồn gốc dòng họ, công đức tiền nhân, hương ước, gia huấn… để con cháu đời sau biết.</p></section>';
  if (canW()) h += `<button class="btn block" data-act="pk-edit">${secs.length ? 'Sửa phả ký' : 'Viết phả ký'}</button>`;
  return h + '</div>';
}
function pkForm() {
  const secs = phaKy().length ? phaKy() : [{ t: 'Nguồn gốc dòng họ', b: '' }, { t: 'Công đức tiền nhân', b: '' }, { t: 'Gia huấn, hương ước', b: '' }];
  openSheet(`<form class="det form" data-form="phaky"><h2>Phả ký</h2><p class="small muted" style="margin-top:0">Mỗi mục một tiêu đề và nội dung. Để trống tiêu đề để xoá mục.</p>${secs.concat([{ t: '', b: '' }]).map((s, i) => `<fieldset class="pkf"><label>Tiêu đề mục ${i + 1}<input name="t${i}" value="${esc(s.t)}"></label><label>Nội dung<textarea name="b${i}" rows="6">${esc(s.b)}</textarea></label></fieldset>`).join('')}<input type="hidden" name="n" value="${secs.length + 1}"><button class="btn block">Lưu phả ký</button></form>`);
}

/* ---------- Bảng tin ---------- */
function vBangTin() {
  const ps = CT('post').slice().sort((a, b) => (b.pin ? 1 : 0) - (a.pin ? 1 : 0) || (b.at || 0) - (a.at || 0));
  let h = bar('Bảng tin dòng họ', 'more') + '<div class="wrap pad">';
  if (canW()) h += `<button class="btn block" data-act="post-new">+ Đăng tin</button>`;
  h += ps.map((p) => `<section class="card post ${p.pin ? 'pin' : ''}"><div class="post-h">${p.pin ? '<span class="pill gold">📌 Ghim</span>' : ''}<span class="small muted">${esc(new Date(p.at || 0).toLocaleDateString('vi-VN'))}${p.by ? ' · ' + esc(p.by) : ''}</span></div><h2>${esc(p.title)}</h2>${p.body ? `<p style="white-space:pre-line">${esc(p.body)}</p>` : ''}${canW() ? `<div class="acts2"><button class="link" data-act="post-edit" data-id="${esc(p.id)}">Sửa</button><button class="link" data-act="ct-del" data-id="${esc(p.id)}">Xoá</button></div>` : ''}</section>`).join('') || '<section class="card"><p class="muted">Chưa có tin nào. Đăng thông báo họp họ, tin hiếu hỉ, khen thưởng con cháu học giỏi…</p></section>';
  return h + '</div>';
}
function postForm(p = {}, x = {}) { S.postX = x; openSheet(`<form class="det form" data-form="post" data-id="${esc(p.id || '')}"><h2>${p.id ? 'Sửa tin' : 'Đăng tin'}</h2><label>Tiêu đề<input name="title" required value="${esc(p.title || '')}"></label><label>Nội dung<textarea name="body" rows="7">${esc(p.body || '')}</textarea></label><label class="chk"><input type="checkbox" name="pin" ${p.pin ? 'checked' : ''}> Ghim lên đầu trang chủ</label>${x.ev && x.ev.date ? `<label class="chk"><input type="checkbox" name="addEv" checked> Thêm vào Sự kiện: ${esc(x.ev.title)} · ${esc(fmtISO(x.ev.date))}</label>` : ''}${x.mark ? `<label class="chk"><input type="checkbox" name="mark" checked> Ghi ${esc((P(x.mark.id) || {}).name || '')} là đã mất ngày ${x.mark.death.d}/${x.mark.death.m}/${x.mark.death.y}</label>` : ''}<button class="btn block">${p.id ? 'Lưu' : 'Đăng tin'}</button>${p.id ? '' : '<button type="button" class="link" data-act="post-new">← Chọn mẫu khác</button>'}</form>`); }

/* ---------- Mẫu tin: đám hiếu, đám hỉ, đầy tháng, lễ tang, giỗ, lễ tiết, mừng thọ ---------- */
const TPLS = [['hieu', 'Đám hiếu (cáo phó)'], ['hi', 'Đám hỉ (cưới)'], ['daythang', 'Đầy tháng, thôi nôi'], ['tang', 'Lễ 3, 7, 49, 100 ngày'], ['gio', 'Ngày giỗ'], ['le', 'Lễ tiết âm lịch'], ['tho', 'Mừng thọ']];
const hon = (p) => { const d = dn(p); return TITLE_RE.test(d) ? d : (p.sex === 'F' ? 'Bà ' : 'Ông ') + p.name; };
const lunarStr = (dt) => { const l = Core.solar2lunar(dt.getDate(), dt.getMonth() + 1, dt.getFullYear()); return `ngày ${l.d} tháng ${Core.thangTen(l.m)}${l.leap ? ' nhuận' : ''} năm ${Core.canChi(l.y)}`; };
const dayStr = (dt) => `${WD[dt.getDay()]}, ngày ${fmtD(dt)} (tức ${lunarStr(dt)} âm lịch)`;
const isoOf = (dt) => dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0');
const parentsOf = (p) => { const f = P(p.fatherId), m = P(p.motherId); return [f && hon(f), m && hon(m)].filter(Boolean).join(' và '); };
function nextLe(d, m) { const t0 = d0(new Date()), ly = Core.solar2lunar(t0.getDate(), t0.getMonth() + 1, t0.getFullYear()).y; for (const y of [ly, ly + 1]) { const s = Core.lunar2solar(d, m, y, 0); const dt = new Date(s.y, s.m - 1, s.d); if (dt >= t0) return dt; } return null; }
function tplPicker() {
  openSheet(`<div class="det"><h2>Chọn mẫu tin</h2><p class="small muted" style="margin-top:0">Chọn loại tin và người liên quan, app tự viết sẵn nội dung từ gia phả. Bạn xem lại, sửa nếu cần rồi đăng.</p><div class="menu">${TPLS.map(([k, n]) => `<button data-act="tpl" data-v="${k}"><span class="ic">${{ hieu: '🕯', hi: '💍', daythang: '🍼', tang: '🪷', gio: '🙏', le: '🏮', tho: '🎂' }[k]}</span><span class="tx"><b>${n}</b></span><span class="muted">${I.chev}</span></button>`).join('')}<button data-act="post-blank"><span class="ic">✎</span><span class="tx"><b>Tin tự viết</b></span><span class="muted">${I.chev}</span></button></div></div>`);
}
function tplForm(kind, pre = {}) {
  const T = Object.fromEntries(TPLS), p = pre.pid && P(pre.pid);
  const pick = `<label>${kind === 'hi' ? 'Cô dâu hoặc chú rể (trong gia phả)' : kind === 'daythang' ? 'Bé' : kind === 'hieu' || kind === 'tang' || kind === 'gio' ? 'Người đã khuất' : 'Người được mừng'}<input id="tpq" type="search" autocomplete="off" placeholder="Gõ tên để tìm" value="${esc(p ? p.name : '')}"></label><div class="sugg" id="tps"></div><input type="hidden" name="pid" value="${esc(p ? p.id : '')}">`;
  const tm = (n, ph, v = '') => `<label>${n}<input name="${n === 'Giờ' ? 'time' : n}" value="${esc(v)}" placeholder="${esc(ph)}"></label>`;
  let f = '';
  if (kind === 'hieu') {
    const dd = p && p.death && p.death.d ? isoOf(new Date(p.death.y, p.death.m - 1, p.death.d)) : todayISO();
    f = pick + `<div class="two"><label>Ngày mất<input type="date" name="date" value="${dd}"></label><label>Giờ mất<input name="time" placeholder="ví dụ 14 giờ 30"></label></div>
      <label>Lễ nhập quan<input name="nhapquan" placeholder="ví dụ 18 giờ ngày 26/12/2026"></label><label>Lễ viếng<input name="vieng" placeholder="từ 7 giờ ngày 27/12/2026"></label>
      <label>Lễ truy điệu, đưa tang<input name="duatang" placeholder="6 giờ ngày 28/12/2026"></label><label>An táng tại<input name="burial" value="${esc(p ? p.burial || '' : '')}" placeholder="Nghĩa trang thôn…"></label>
      <label>Tang lễ tổ chức tại<input name="place" value="${esc(p ? p.addr || '' : '')}" placeholder="Nhà riêng tại…"></label>
      ${p && p.living ? '<label class="chk"><input type="checkbox" name="markDead" checked> Ghi người này là đã mất, với ngày mất ở trên</label>' : ''}`;
  } else if (kind === 'hi') {
    f = pick + `<label>Người kia (để trống nếu đã có vợ/chồng trong gia phả)<input name="partner" placeholder="Họ tên"></label><label>Bố mẹ người kia (nếu biết)<input name="partnerParents" placeholder="Ông … và bà …"></label>
      <label>Loại lễ<select name="loai"><option>Lễ thành hôn</option><option>Lễ vu quy</option><option>Lễ tân hôn</option><option>Lễ ăn hỏi</option></select></label>
      <div class="two"><label>Ngày<input type="date" name="date" value="${todayISO()}"></label><label>Giờ<input name="time" placeholder="10 giờ"></label></div><label>Tại<input name="place" placeholder="Tư gia, nhà hàng…"></label>`;
  } else if (kind === 'daythang') {
    let def = todayISO();
    if (p && p.birth && p.birth.d && p.birth.m && p.birth.y) { const l = Core.solar2lunar(p.birth.d, p.birth.m, p.birth.y); const nm = l.m === 12 ? [1, l.y + 1] : [l.m + 1, l.y]; const s = Core.lunar2solar(Math.min(l.d, 29), nm[0], nm[1], 0); def = isoOf(new Date(s.y, s.m - 1, s.d)); }
    f = pick + `<label>Loại lễ<select name="loai"><option>Đầy tháng</option><option>Thôi nôi (đầy năm)</option><option>Đầy cữ</option></select></label><div class="two"><label>Ngày<input type="date" name="date" value="${def}"></label><label>Giờ<input name="time" placeholder="11 giờ"></label></div><label>Tại<input name="place" value="${esc(p ? (P(p.fatherId) || {}).addr || '' : '')}" placeholder="Tư gia"></label><p class="small muted" style="margin:0">Ngày đầy tháng tự tính theo âm lịch (tròn một tháng âm sau ngày sinh), sửa được.</p>`;
  } else if (kind === 'tang') {
    const ms = p ? tangMilestones(p) : [];
    f = pick + (p ? (ms.length ? `<label>Lễ<select name="ms">${ms.map((m, i) => `<option value="${i}">${esc(m.title)} · ${fmtD(m.date)}</option>`).join('')}</select></label>` : '<p class="small" style="color:#A3261B">Người này chưa có ngày mất đầy đủ (ngày/tháng/năm) nên chưa tính được các lễ. Hãy sửa ngày mất trong hồ sơ.</p>') : '') + `<div class="two"><label>Giờ<input name="time" placeholder="8 giờ"></label><label>Tại<input name="place" value="${esc(p ? p.addr || '' : '')}" placeholder="Tư gia"></label></div>`;
  } else if (kind === 'gio') {
    const g = p && Core.nextGio(p);
    f = pick + (p && !g ? '<p class="small" style="color:#A3261B">Người này chưa có ngày giỗ.</p>' : '') + `<div class="two"><label>Ngày<input type="date" name="date" value="${g ? isoOf(g.date) : todayISO()}"></label><label>Giờ<input name="time" placeholder="11 giờ"></label></div><label>Tại<input name="place" value="${esc(S.settings.diaChi || '')}" placeholder="Nhà thờ họ, tư gia"></label>`;
  } else if (kind === 'le') {
    const yr = new Date().getFullYear(), tmD = Core.thanhMinh(yr), tmDate = new Date(yr, 3, tmD.d) >= d0(new Date()) ? new Date(yr, 3, tmD.d) : new Date(yr + 1, 3, Core.thanhMinh(yr + 1).d);
    const opts = [...GUIDES.LE.filter((x) => !/Mùng [23]/.test(x[3])).map((x) => [x[3], nextLe(x[0], x[1])]), ['Tết Thanh minh (tảo mộ)', tmDate], ...CT('event').map((e) => [e.title, nextOf(e)])].filter((x) => x[1]);
    f = `<label>Dịp lễ<select name="le">${opts.map(([n, d], i) => `<option value="${esc(n)}|${isoOf(d)}" ${i === 0 ? 'selected' : ''}>${esc(n)} · ${fmtD(d)}</option>`).join('')}</select></label><div class="two"><label>Giờ<input name="time" placeholder="8 giờ"></label><label>Tại<input name="place" value="Nhà thờ họ" placeholder="Nhà thờ họ"></label></div><label>Đề nghị thêm (không bắt buộc)<input name="extra" placeholder="Mỗi chi cử đại diện, đóng góp…"></label>`;
  } else if (kind === 'tho') {
    f = pick + `<div class="two"><label>Tuổi mừng thọ<input name="age" inputmode="numeric" value="${p ? (p.birth && p.birth.y ? new Date().getFullYear() - p.birth.y + 1 : '') : ''}" placeholder="70, 80, 90"></label><label>Ngày<input type="date" name="date" value="${todayISO()}"></label></div><div class="two"><label>Giờ<input name="time" placeholder="10 giờ"></label><label>Tại<input name="place" placeholder="Tư gia"></label></div>`;
  }
  openSheet(`<form class="det form" data-form="tpl" data-kind="${kind}"><h2>${esc(T[kind])}</h2>${f}<button class="btn block">Viết nội dung</button><button type="button" class="link" data-act="post-new">← Chọn mẫu khác</button></form>`);
}
function tplBuild(kind, f) {
  const fv = (n) => (f.elements[n] ? f.elements[n].value.trim() : ''), p = P(fv('pid'));
  const needP = kind !== 'le'; if (needP && !p) return alertBox('Chưa chọn người', '<p>Hãy gõ tên rồi chọn người trong danh sách.</p>');
  const iso = fv('date'), dt = isoD(iso), at = [fv('time'), dt ? dayStr(dt) : ''].filter(Boolean).join(', '), place = fv('place');
  let title = '', body = '', ev = null, mark = null;
  if (kind === 'hieu') {
    const by = p.birth && p.birth.y ? (p.birth.approx ? 'sinh khoảng năm ' : 'sinh năm ') + p.birth.y + (p.birth.d ? ' (' + Core.canChi(Core.solar2lunar(p.birth.d, p.birth.m, p.birth.y).y) + ')' : '') : '';
    const age = p.birth && p.birth.y && dt ? dt.getFullYear() - p.birth.y + 1 : null;
    const sps = (p.spouses || []).map(P).filter(Boolean), kids = S.M.sortKids(S.M.kidsOf[p.id] || []);
    const inl = kids.flatMap((k) => (k.spouses || []).map(P).filter(Boolean).map((s) => s.name));
    title = 'Cáo phó: ' + hon(p);
    body = `Gia đình chúng tôi vô cùng thương tiếc báo tin:\n\n${hon(p).toUpperCase()}\n${[by, p.queQuan || p.place ? 'quê quán ' + (p.queQuan || p.place) : ''].filter(Boolean).join(', ')}\n\nđã từ trần hồi ${at}${age ? ', hưởng thọ ' + age + ' tuổi' : ''}.\n\n${fv('nhapquan') ? 'Lễ nhập quan: ' + fv('nhapquan') + '\n' : ''}${fv('vieng') ? 'Lễ viếng: ' + fv('vieng') + '\n' : ''}${fv('duatang') ? 'Lễ truy điệu và đưa tang: ' + fv('duatang') + '\n' : ''}${fv('burial') ? 'An táng tại: ' + fv('burial') + '\n' : ''}${place ? 'Tang lễ tổ chức tại: ' + place + '\n' : ''}\nTang gia đồng kính báo:\n${sps.length ? (p.sex === 'F' ? 'Chồng: ' : 'Vợ: ') + sps.map((s) => s.name).join(', ') + '\n' : ''}${kids.length ? 'Các con: ' + kids.map((k) => k.name).join(', ') + '\n' : ''}${inl.length ? 'Dâu, rể: ' + inl.join(', ') + '\n' : ''}Cùng toàn thể con cháu, họ hàng nội ngoại.`;
    const dm = fv('duatang').match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/); if (dm) ev = { title: 'Lễ đưa tang ' + hon(p), date: dm[3] + '-' + dm[2].padStart(2, '0') + '-' + dm[1].padStart(2, '0'), time: fv('duatang').replace(dm[0], '').replace(/ngày\s*$/, '').trim(), place: fv('burial') || place };
    if (f.elements.markDead && f.elements.markDead.checked && dt) mark = { id: p.id, death: { d: dt.getDate(), m: dt.getMonth() + 1, y: dt.getFullYear() } };
  } else if (kind === 'hi') {
    const sp = (p.spouses || []).map(P).filter(Boolean).slice(-1)[0], other = fv('partner') || (sp ? sp.name : '…'), op = fv('partnerParents') || (sp ? parentsOf(sp) : '');
    const [g, b] = p.sex === 'F' ? [other, p.name] : [p.name, other], gp = p.sex === 'F' ? op : parentsOf(p), bp = p.sex === 'F' ? parentsOf(p) : op;
    title = `Báo hỷ: ${fv('loai')} ${g} & ${b}`;
    body = `Trân trọng báo tin ${fv('loai').toLowerCase()} của:\n\nChú rể: ${g}${gp ? '\n(con ' + gp + ')' : ''}\nCô dâu: ${b}${bp ? '\n(con ' + bp + ')' : ''}\n\nHôn lễ được tổ chức vào ${at}${place ? '\ntại ' + place : ''}.\n\nRất hân hạnh được đón tiếp các cụ, các ông bà, cô bác và anh chị em trong họ.`;
    ev = { title: fv('loai') + ' ' + g + ' & ' + b, date: iso, time: fv('time'), place };
  } else if (kind === 'daythang') {
    title = `Mừng ${fv('loai').toLowerCase()} cháu ${p.name}`;
    body = `Gia đình ${parentsOf(p) || ''} xin báo tin vui: con chúng tôi là cháu ${p.name}${p.birth && p.birth.d ? ', sinh ngày ' + Core.fmtDate(p.birth) : ''}, đến nay tròn ${/Thôi nôi/.test(fv('loai')) ? 'một năm' : /cữ/.test(fv('loai')) ? 'ba tháng mười ngày' : 'một tháng'}.\n\nGia đình làm lễ ${fv('loai').toLowerCase()} vào ${at}${place ? ', tại ' + place : ''}.\n\nKính mời ông bà, cô bác, anh chị em đến chung vui.`;
    ev = { title: fv('loai') + ' cháu ' + p.name, date: iso, time: fv('time'), place };
  } else if (kind === 'tang') {
    const m = tangMilestones(p)[+fv('ms') || 0]; if (!m) return alertBox('Chưa tính được', '<p>Người này chưa có ngày mất đầy đủ.</p>');
    const at2 = [fv('time'), dayStr(m.date)].filter(Boolean).join(', ');
    title = `${m.title}: ${hon(p)}`;
    body = `Kính báo: gia đình tổ chức ${m.title.charAt(0).toLowerCase() + m.title.slice(1)} của ${hon(p)}${p.death ? ' (mất ngày ' + Core.fmtDate(p.death) + ')' : ''}.\n\nThời gian: ${at2}${place ? '\nĐịa điểm: ' + place : ''}\n\nKính mời các cụ, các ông bà, cô bác và anh chị em trong họ về dự, thắp hương tưởng nhớ.`;
    ev = { title: m.title + ' ' + hon(p), date: isoOf(m.date), time: fv('time'), place };
  } else if (kind === 'gio') {
    const l = Core.lunarOfDeath(p);
    title = `Giỗ ${hon(p)}${l ? ' (' + l.d + '/' + l.m + ' âm lịch)' : ''}`;
    body = `Kính báo: ngày giỗ ${hon(p)} năm nay vào ${at}${place ? ', tại ' + place : ''}.\n\nKính mời các cụ, các ông bà, cô bác và anh chị em con cháu về dự, thắp hương tưởng nhớ.`;
    ev = { title: 'Giỗ ' + hon(p), date: iso, time: fv('time'), place };
  } else if (kind === 'le') {
    const [nm, d2] = fv('le').split('|'), ldt = isoD(d2), at2 = [fv('time'), ldt ? dayStr(ldt) : ''].filter(Boolean).join(', ');
    title = `Thông báo ${nm} năm ${Core.canChi(Core.solar2lunar(ldt.getDate(), ldt.getMonth() + 1, ldt.getFullYear()).y)}`;
    body = `Kính gửi các chi, các gia đình trong họ,\n\nBan liên lạc dòng họ trân trọng thông báo tổ chức ${nm} vào ${at2}${place ? ', tại ' + place : ''}.\n${fv('extra') ? '\n' + fv('extra') + '\n' : ''}\nKính mời con cháu các chi thu xếp về dự đông đủ.`;
    ev = { title: nm, date: d2, time: fv('time'), place };
  } else if (kind === 'tho') {
    const age = +fv('age') || '';
    title = `Mừng thọ ${age} tuổi: ${hon(p)}`;
    body = `Nhân dịp ${hon(p)} tròn ${age} tuổi${age >= 90 ? ' (thượng thọ)' : age >= 80 ? ' (đại thọ)' : age >= 70 ? ' (thượng thọ)' : ''}, con cháu tổ chức lễ mừng thọ vào ${at}${place ? ', tại ' + place : ''}.\n\nKính chúc ${hon(p)} sống lâu trăm tuổi, mạnh khỏe, vui vầy cùng con cháu.\nKính mời họ hàng đến chung vui.`;
    ev = { title: 'Mừng thọ ' + hon(p), date: iso, time: fv('time'), place };
  }
  postForm({ title, body, pin: kind === 'hieu' || kind === 'hi' || kind === 'le' }, { ev, mark });
}

/* ---------- Tư liệu ---------- */
function vTuLieu() {
  const tab = S.tlTab || 'anh', al = (S.settings.albums || []).filter((a) => safeUrl(a.url));
  let h = bar('Tư liệu', 'more') + `<div class="wrap pad"><div class="seg" role="group" aria-label="Loại tư liệu"><button data-act="tl-tab" data-v="anh" aria-pressed="${tab === 'anh'}">Ảnh</button><button data-act="tl-tab" data-v="vb" aria-pressed="${tab === 'vb'}">Văn bản</button><button data-act="tl-tab" data-v="link" aria-pressed="${tab === 'link'}">Đường dẫn</button></div>`;
  if (tab === 'anh') h += `<section class="card" style="padding:4px 14px">${al.map(albumRow).join('') || '<p class="muted">Chưa có album.</p>'}</section>${hdrPhotos().length ? `<div class="tl-g">${hdrPhotos().map((u) => `<img src="${u}" alt="Ảnh nhà thờ họ">`).join('')}</div>` : ''}${canW() ? '<button class="btn ghost block" data-act="go" data-v="album">Quản lý album</button>' : ''}`;
  else if (tab === 'vb') { const ds = CT('doc').slice().sort((a, b) => (b.at || 0) - (a.at || 0)); h += `<section class="card" style="padding:4px 14px">${ds.map((d) => `<button class="prow" data-act="doc-view" data-id="${esc(d.id)}"><span class="ic">${I.doc}</span><span style="flex:1"><b>${esc(d.title)}</b><br><span class="small muted">${esc((d.body || '').slice(0, 60))}</span></span></button>`).join('') || '<p class="muted">Chưa có văn bản: văn tế, sắc phong (bản dịch), hương ước, biên bản họp họ…</p>'}</section>${canW() ? '<button class="btn block" data-act="doc-new">+ Thêm văn bản</button> <button class="btn ghost" data-act="ocr">📷 Chuyển ảnh thành chữ</button>' : ''}`; }
  else { const ls2 = CT('link').slice().sort((a, b) => (b.at || 0) - (a.at || 0)); h += `<section class="card" style="padding:4px 14px">${ls2.filter((l) => safeUrl(l.url)).map((l) => `<div class="prow"><span class="ic">${/youtu/.test(l.url) ? '▶' : '🔗'}</span><a style="flex:1" href="${esc(safeUrl(l.url))}" target="_blank" rel="noopener"><b>${esc(l.title)}</b><br><span class="small muted">${esc(l.url.replace(/^https?:\/\//, '').slice(0, 48))}</span></a>${canW() ? `<button class="link" data-act="link-home" data-id="${esc(l.id)}">${l.home ? 'Bỏ khỏi trang chủ' : 'Lên trang chủ'}</button><button class="link" data-act="ct-del" data-id="${esc(l.id)}">Xoá</button>` : ''}</div>`).join('') || '<p class="muted">Chưa có đường dẫn: video YouTube, bài báo, bản đồ mộ tổ…</p>'}</section>${canW() ? `<form class="card form" style="padding:16px" data-form="link"><label>Tên<input name="title" required placeholder="Ví dụ: Lễ giỗ Tổ 2026"></label><label>Đường dẫn<input name="url" type="url" required placeholder="https:// (YouTube, bài báo, bản đồ…)"></label><label class="chk"><input type="checkbox" name="home" checked> Hiện ở trang chủ (video YouTube phát ngay trên trang)</label><button class="btn block">+ Thêm đường dẫn</button></form>` : ''}`; }
  return h + '</div>';
}
function docForm(d = {}) { openSheet(`<form class="det form" data-form="doc" data-id="${esc(d.id || '')}"><h2>${d.id ? 'Sửa văn bản' : 'Thêm văn bản'}</h2><label>Tiêu đề<input name="title" required value="${esc(d.title || '')}"></label><label>Nội dung<textarea name="body" rows="12">${esc(d.body || '')}</textarea></label><button class="btn block">Lưu</button></form>`); }
function docView(id) { const d = CT('doc').find((x) => x.id === id); if (!d) return; openSheet(`<div class="det"><h2>${esc(d.title)}</h2><div style="white-space:pre-line;line-height:1.6">${esc(d.body || '')}</div>${canW() ? `<div class="acts2"><button class="btn ghost" data-act="doc-edit" data-id="${esc(d.id)}">Sửa</button><button class="btn ghost" data-act="ct-del" data-id="${esc(d.id)}">Xoá</button></div>` : ''}</div>`); }

/* ---------- Danh bạ ---------- */
function vDanhBa() {
  const q = (S.dbq || '').trim();
  const me = S.xA && P(S.xA), R = me ? relativesOf(me.id) : null, call = {};
  if (R) [...R.giadinh, ...R.noi, ...R.ngoai, ...R.vochong, ...(R.xa || [])].forEach((x) => { call[x.p.id] = x.r.call; });
  const L = S.list.filter((p) => p.living !== false && (p.phone || p.addr) && (!q || Core.nameMatch(p.name, q) || Core.nameMatch(p.nick || '', q))).sort((a, b) => (call[b.id] ? 1 : 0) - (call[a.id] ? 1 : 0) || (S.M.gen[a.id] || 99) - (S.M.gen[b.id] || 99) || a.name.localeCompare(b.name, 'vi'));
  let h = bar('Danh bạ họ hàng', 'more') + `<div class="wrap pad"><label class="search">${I.search}<input id="dbq" type="search" placeholder="Tìm theo tên" value="${esc(S.dbq || '')}" autocomplete="off"></label><section class="card" style="padding:4px 14px">`;
  h += L.map((p) => { const ph = p.phone && !hidden(p) ? p.phone.replace(/[^\d+]/g, '') : ''; return `<div class="prow">${avatar(p, 'sm')}<button class="link" style="flex:1;text-align:left;color:inherit" data-act="person" data-id="${esc(p.id)}"><b>${esc(dn(p))}</b>${call[p.id] ? ` <span class="callb">${esc(call[p.id])}</span>` : ''}<br><span class="small muted">${esc([ph && p.phone, !hidden(p) && p.addr].filter(Boolean).join(' · '))}</span></button>${ph ? `<a class="ib2" href="tel:${esc(ph)}" aria-label="Gọi ${esc(p.name)}">${I.phone}</a><a class="ib2 zl" href="https://zalo.me/${esc(ph.replace(/^\+84/, '0'))}" target="_blank" rel="noopener" aria-label="Zalo ${esc(p.name)}">Zalo</a>` : ''}</div>`; }).join('') || '<p class="muted">Chưa có ai ghi số điện thoại hoặc địa chỉ. Thêm ở mục Sửa thông tin của từng người.</p>';
  return h + '</section><p class="small muted">Số điện thoại chỉ ghi khi người đó đồng ý. Người xem có thể bấm để gọi hoặc nhắn Zalo.</p></div>';
}

/* ---------- Mã QR chia sẻ ---------- */
function qrShare() { const url = location.origin + location.pathname; openSheet(`<div class="det" style="text-align:center"><h2>Mã QR gia phả</h2><p class="small muted">Họ hàng mở camera điện thoại, quét mã để vào gia phả.</p><div class="qrbig" data-qr="${esc(url)}"></div><p class="mono small">${esc(url)}</p><div class="acts2" style="justify-content:center"><button class="btn" data-act="copy" data-v="${esc(url)}">Chép đường link</button><button class="btn ghost" data-act="invite">Gửi link</button></div></div>`); fillQr(); }

function ytEmbed(u) {
  u = String(u || ''); let m;
  if ((m = u.match(/[?&]list=([\w-]+)/)) && !/[?&]v=/.test(u)) return 'https://www.youtube-nocookie.com/embed/videoseries?list=' + m[1];
  if ((m = u.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/))) return 'https://www.youtube-nocookie.com/embed/' + m[1];
  return '';
}
function homeMedia() {
  const ls2 = CT('link').filter((l) => l.home && safeUrl(l.url)).sort((a, b) => (b.at || 0) - (a.at || 0));
  if (!ls2.length) return '';
  const vids = ls2.filter((l) => ytEmbed(l.url)), others = ls2.filter((l) => !ytEmbed(l.url));
  return `<section class="card"><div class="sec-h"><h2>Video và tư liệu</h2><button class="link" data-act="go" data-v="tulieu">Tất cả</button></div>${vids.slice(0, 3).map((l) => `<div class="ytw"><iframe src="${esc(ytEmbed(l.url))}" title="${esc(l.title)}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div><div class="small" style="margin:6px 0 12px"><b>${esc(l.title)}</b></div>`).join('')}${others.slice(0, 4).map((l) => `<a class="prow" href="${esc(safeUrl(l.url))}" target="_blank" rel="noopener"><span class="ic">🔗</span><span style="flex:1"><b>${esc(l.title)}</b></span></a>`).join('')}</section>`;
}
function headsCard() {
  const M = S.M; if (!M.root || (!M.truongNganh && !(M.chiHeads || []).length)) return '';
  const row = (lbl, p, auto, sub) => p ? `<button class="prow" data-act="person" data-id="${esc(p.id)}">${avatar(p, 'sm')}<span style="flex:1;min-width:0"><span class="small muted">${esc(lbl)}${auto ? '' : ' · do họ chọn'}</span><br><span class="pname">${esc(dn(p))}</span>${sub ? `<br><span class="pmeta">${esc(sub)}</span>` : ''}</span><span class="muted">${I.chev}</span></button>` : `<div class="prow"><span class="small muted">${esc(lbl)}: chưa xác định</span></div>`;
  const ho = M.truongHo ? row('Trưởng họ (cả họ Phạm Văn)', M.truongHo, false, M.truongHoNote) : M.truongHoName ? `<div class="prow"><span class="av sm" aria-hidden="true">${esc((M.truongHoName.split(' ').pop() || '?')[0])}</span><span style="flex:1;min-width:0"><span class="small muted">Trưởng họ (cả họ Phạm Văn)</span><br><span class="pname">${esc(M.truongHoName)}</span>${M.truongHoNote ? `<br><span class="pmeta">${esc(M.truongHoNote)}</span>` : ''}</span></div>` : (S.me.admin ? '<div class="prow"><span class="small muted">Trưởng họ: chưa ghi. Vào Cài đặt để ghi tên trưởng họ (thường ở ngành trưởng).</span></div>' : '');
  return `<section class="card"><div class="sec-h"><h2>${ho ? 'Trưởng họ, trưởng ngành, trưởng chi' : 'Trưởng ngành, trưởng chi'}</h2>${S.me.admin ? '<button class="link" data-act="go" data-v="caidat">Sửa</button>' : ''}</div>
    ${ho}
    ${row('Trưởng ngành', M.truongNganh, M.truongNganhAuto, years(M.truongNganh || {}) )}
    ${(M.chiHeads || []).map((h) => { const t = M.truongChi[h.no] || {}; return row('Trưởng ' + chiName(h.no).toLowerCase().replace('chi', 'chi'), t.p, t.auto, 'Tổ chi: ' + h.head.name); }).join('')}
    <p class="small muted" style="margin:8px 0 0">Tự tính theo lệ đích trưởng: người còn sống đứng đầu dòng con trai trưởng; dòng trưởng không còn con trai thì sang dòng thứ.</p></section>`;
}
function upcomingCard() {
  const now = new Date(), t0 = d0(now), dOf = (d) => Math.round((d0(d) - t0) / DAY);
  const fam = (e) => e.kind === 'gio' || e.kind === 'tang' || e.kind === 'cuoi' || e.kind === 'vui';
  const all = lunarEvents(now, 400).filter((e) => fam(e) || dOf(e.date) <= 1).map((e) => ({ d: e.date, e })).concat(upcomingEvents(400).map((x) => ({ d: x.d, su: x.e })));
  all.sort((a, b) => a.d - b.d);
  const items = all.filter((x) => dOf(x.d) <= 30);
  let show, note = '';
  if (items.length) show = items.slice(0, 3);
  else { show = all.filter((x) => x.su || fam(x.e)).slice(0, 2); if (show.length) note = 'Trong 30 ngày tới chưa có sự kiện. Gần nhất là:'; }
  if (!show.length) return '';
  S._evHome = show.filter((x) => x.e).map((x) => x.e);
  const rows = show.map((x) => {
    if (x.su) { const e = x.su, dd = dOf(x.d); return `<button class="evr k-su" data-act="ev-view" data-id="${esc(e.id)}"><span class="evd"><b>${x.d.getDate()}/${x.d.getMonth() + 1}</b><small>${dd === 0 ? 'hôm nay' : dd === 1 ? 'ngày mai' : 'còn ' + dd + ' ngày'}</small></span><span class="evt"><b>${esc(e.title)}</b><small>${esc([e.time, e.place].filter(Boolean).join(' · ') || 'Sự kiện dòng họ')}</small></span></button>`; }
    return evRow(x.e, S._evHome.indexOf(x.e)).replace('data-act="ev"', 'data-act="evh"');
  }).join('');
  const more = items.length > 3 ? ` · còn ${items.length - 3} sự kiện` : '';
  return `<section class="card upc"><div class="sec-h"><h2>Sự kiện sắp tới</h2><button class="link" data-act="go" data-v="gio">Xem tất cả${more}</button></div>${note ? `<p class="small muted" style="margin:0 0 4px">${note}</p>` : ''}${rows}</section>`;
}
/* ---------- Trang chủ: lối tắt, tin ghim, chiến dịch ---------- */
function homeExtras() {
  const tiles = [['go:phaky', I.book, 'Phả ký', 'Lịch sử dòng họ'], ['go:gio', I.event, 'Sự kiện', 'Giỗ, lễ, họp họ'], ['go:bangtin', I.news, 'Bảng tin', 'Thông báo, hiếu hỉ'], ['go:quy', I.coin, 'Quỹ họ', 'Thu chi, công đức'], ['go:tulieu', I.photo, 'Tư liệu', 'Ảnh, văn bản, video'], ['go:danhba', I.phone, 'Danh bạ', 'Điện thoại, địa chỉ']];
  let h = `<section class="tiles">${tiles.map(([a, ic, t, s]) => `<button class="tl2" data-act="${a}"><span class="ic">${ic}</span><b>${t}</b><small>${s}</small></button>`).join('')}</section>`;
  const posts = CT('post').slice().sort((a, b) => (b.pin ? 1 : 0) - (a.pin ? 1 : 0) || (b.at || 0) - (a.at || 0)).slice(0, 3);
  if (posts.length) h += `<section class="card"><div class="sec-h"><h2>Bảng tin</h2><button class="link" data-act="go" data-v="bangtin">Tất cả</button></div>${posts.map((p) => `<button class="post-row ${p.pin ? 'pin' : ''}" data-act="go" data-v="bangtin">${p.pin ? '<span class="pill gold">📌 Ghim</span> ' : ''}<span class="small muted">${esc(new Date(p.at || 0).toLocaleDateString('vi-VN'))}</span><b>${esc(p.title)}</b>${p.body ? `<span class="small pr-b">${esc(p.body)}</span>` : ''}</button>`).join('')}</section>`;
  const camp = CT('camp').filter((c) => c.status !== 'closed').sort((a, b) => (b.prio ? 1 : 0) - (a.prio ? 1 : 0))[0];
  if (camp) h += campCard(camp);
  h += homeMedia();
  return h;
}
/* ---------- Giờ hoàng đạo, mệnh nạp âm ---------- */
const HD_GIO = { 0: [0, 1, 3, 6, 8, 9], 6: [0, 1, 3, 6, 8, 9], 1: [2, 3, 5, 8, 10, 11], 7: [2, 3, 5, 8, 10, 11], 2: [0, 1, 4, 5, 7, 10], 8: [0, 1, 4, 5, 7, 10], 3: [0, 2, 3, 6, 7, 9], 9: [0, 2, 3, 6, 7, 9], 4: [2, 4, 5, 8, 9, 11], 10: [2, 4, 5, 8, 9, 11], 5: [1, 4, 6, 7, 10, 11], 11: [1, 4, 6, 7, 10, 11] };
function gioHoangDao(dt = new Date()) { const jd = Math.floor(Date.UTC(dt.getFullYear(), dt.getMonth(), dt.getDate()) / DAY) + 2440588, dchi = (jd + 1) % 12; return HD_GIO[dchi].map((c) => { const s = (c * 2 + 23) % 24, e = (s + 2) % 24; return CHI12[c] + ' (' + s + '–' + e + 'h)'; }); }
const NAPAM = ['Hải Trung Kim', 'Lư Trung Hỏa', 'Đại Lâm Mộc', 'Lộ Bàng Thổ', 'Kiếm Phong Kim', 'Sơn Đầu Hỏa', 'Giản Hạ Thủy', 'Thành Đầu Thổ', 'Bạch Lạp Kim', 'Dương Liễu Mộc', 'Tuyền Trung Thủy', 'Ốc Thượng Thổ', 'Tích Lịch Hỏa', 'Tùng Bách Mộc', 'Trường Lưu Thủy', 'Sa Trung Kim', 'Sơn Hạ Hỏa', 'Bình Địa Mộc', 'Bích Thượng Thổ', 'Kim Bạch Kim', 'Phú Đăng Hỏa', 'Thiên Hà Thủy', 'Đại Trạch Thổ', 'Thoa Xuyến Kim', 'Tang Đố Mộc', 'Đại Khê Thủy', 'Sa Trung Thổ', 'Thiên Thượng Hỏa', 'Thạch Lựu Mộc', 'Đại Hải Thủy'];
function tuoiMenh(p) {
  const b = p.birth; if (!b || !b.y || b.approx) return '';
  let y = b.y; if (b.d && b.m) y = Core.solar2lunar(b.d, b.m, b.y).y; else if (b.m && b.m <= 1) return '';
  return 'Tuổi ' + Core.canChi(y) + ' · mệnh ' + NAPAM[Math.floor((((y - 4) % 60) + 60) % 60 / 2)] + (b.d && b.m ? '' : ' (tính theo năm sinh)');
}

/* ---------- In ---------- */
const H2C = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
const JSPDF = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
const PAPER = { a4: [210, 297], a3: [297, 420], a2: [420, 594], a1: [594, 841], a0: [841, 1189] };
const BIGP = ['a2', 'a1', 'a0', 'cuon90', 'cuon120'];
function printDialog(pre = {}) {
  const k = pre.kind || 'chart';
  S.printWho = pre.who || S.chartRoot || S.xA || (S.M.root && S.M.root.id);
  const w = P(S.printWho), root = chartRootFor(S.chartStyle);
  const radio = (name, list, cur) => `<div class="chips3">${list.map(([v, n]) => `<label><input type="radio" name="${name}" value="${v}" ${v === cur ? 'checked' : ''}><span>${esc(n)}</span></label>`).join('')}</div>`;
  openSheet(`<form class="det form" data-form="print" data-k="${k}"><h2>In gia phả</h2>
    <div class="fl">Nội dung</div>${radio('kind', [['chart', 'Sơ đồ phả hệ'], ['book', 'Sách gia phả'], ['person', 'Hồ sơ một người'], ['family', 'Báo cáo gia đình']], k)}
    <div class="pk-chart"><label>Kiểu sơ đồ<select name="style">${CSTYLES.map(([v, n]) => `<option value="${v}" ${v === S.chartStyle ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
      <p class="small muted" style="margin:0">Gốc sơ đồ: <b>${esc(root ? dn(root) : '')}</b>${S.chartRoot ? ' (đang xem quanh người này)' : ''}. Kiểu thẻ: ${esc(BXTH[S.boxTheme][0])}.</p></div>
    <div class="pk-scope"><div class="fl">Phạm vi</div>${radio('scope', CSCOPES, pre.scope || curScope())}</div>
    <div class="pk-who"><label>Người<input id="prq" type="search" value="${esc(w ? w.name : '')}" autocomplete="off"></label><div class="sugg" id="prs"></div></div>
    <div class="pk-chart"><div class="fl">Khổ giấy · cỡ chữ khi in</div>${(() => { const ps = [['a2', 'A2'], ['a1', 'A1'], ['a0', 'A0'], ['cuon90', 'Bạt 0,9 m'], ['cuon120', 'Bạt 1,2 m'], ['a3', 'A3'], ['a4', 'A4']]; let C = null; try { C = buildChart(S.chartStyle); } catch (e) {} const est = (k) => (C ? bigGeom(k, C).name : 0); const lab = ps.map(([k, n]) => [k, BIGP.includes(k) && C ? `${n} · ${est(k).toFixed(0) < 1 ? '<1' : est(k).toFixed(0)} mm` : n]); const def = (C && ['a2', 'a1', 'a0', 'cuon90', 'cuon120'].find((k) => est(k) >= 5)) || 'cuon120'; return radio('paper', lab, def); })()}
      <p class="small muted" style="margin:0">Khổ lớn ra 1 tờ liền, mang PDF ra tiệm in. Chữ nên từ 5 mm.</p>
      <div class="pk-fit"><div class="fl">Cách in (khổ A4, A3)</div>${radio('fit', [['tile', 'Chia nhiều trang, chữ to (ghép lại)'], ['one', 'Thu gọn trong 1 trang']], 'tile')}
      </div></div>
    <button class="btn block">Tạo PDF</button></form>`);
}
function cutSegs(len, step, iv) {
  const segs = []; let cur = 0;
  while (len - cur > step + 1) {
    let best = null;
    for (let c = Math.floor(cur + step); c > cur + step * 0.5; c -= 3) if (!iv.some(([a, b]) => c > a - 4 && c < b + 4)) { best = c; break; }
    if (best != null) { segs.push([cur, best]); cur = best; } else { segs.push([cur, cur + step]); cur = cur + step - 40; }
  }
  segs.push([cur, len]); return segs;
}
function labelCv(left, right, wmm, hmm) {
  const W = 2000, H = Math.round(W * hmm / wmm), c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); x.textBaseline = 'middle';
  x.fillStyle = '#7A1712'; x.font = `700 ${Math.round(H * 0.5)}px "Noto Serif", Georgia, serif`; x.fillText(left, 0, H * 0.45, W * 0.6);
  x.textAlign = 'right'; x.fillStyle = '#6B5A48'; x.font = `500 ${Math.round(H * 0.38)}px "Be Vietnam Pro", Arial, sans-serif`; x.fillText(right, W, H * 0.45, W * 0.38);
  x.fillStyle = '#C99A3E'; x.fillRect(0, H - 4, W, 4); return c.toDataURL('image/jpeg', 0.92);
}
async function snapChart(C, cls, bg, x, y, w, h, sc) {
  const host = document.createElement('div');
  host.style.cssText = `position:fixed;left:-20000px;top:0;width:${w}px;height:${h}px;overflow:hidden;background:${bg}`;
  host.innerHTML = `<div class="${cls}" style="left:${-x}px;top:${-y}px;width:${C.W}px;height:${C.H}px;transform:none">${C.html}</div>`;
  document.body.appendChild(host);
  try { await new Promise((r) => setTimeout(r, 40)); return await html2canvas(host, { scale: sc, backgroundColor: bg, width: w, height: h, logging: false }); } finally { host.remove(); }
}
async function printChart(o) {
  S._scope = o.scope; let C; try { C = buildChart(o.style); } finally { S._scope = null; }
  if (!C) { toast(o.style === 'qh' ? 'Hãy chọn hai người trong sơ đồ Quan hệ trước' : 'Sơ đồ này chưa có dữ liệu'); return null; }
  const bg = C.paper ? '#F3E7CF' : C.theme ? BXTH[S.boxTheme][1] : '#ffffff', cls = 'chart' + (C.theme ? ' th-' + S.boxTheme : '');
  if (BIGP.includes(o.paper)) return printBig(o, C, bg, cls);
  const JS = window.jspdf.jsPDF, [PA, PB] = PAPER[o.paper], MG = 8, HD = 10;
  const area = (or) => (or === 'l' ? [PB - 2 * MG, PA - 2 * MG - HD] : [PA - 2 * MG, PB - 2 * MG - HD]);
  const title = familyTitle() + ' · ' + styleName(o.style) + (SCOPED.includes(o.style) ? ' · ' + cscopeName(o.scope) : '');
  const date = 'Lập ngày ' + new Date().toLocaleDateString('vi-VN');
  let pdf = null;
  const page = (or) => { if (!pdf) pdf = new JS({ unit: 'mm', format: o.paper, orientation: or }); else pdf.addPage(o.paper, or); };
  const head = (or, right) => { const [pw] = area(or); pdf.addImage(labelCv(title, right, pw, HD - 2), 'JPEG', MG, MG, pw, HD - 2); };
  const orOne = C.W >= C.H ? 'l' : 'p', [pw1, ph1] = area(orOne), r1 = Math.min(pw1 / C.W, ph1 / C.H);
  const sc1 = Math.max(0.25, Math.min(3, r1 * 8, Math.sqrt(14e6 / (C.W * C.H))));
  const onePage = async (right) => { page(orOne); head(orOne, right); return await snapChart(C, cls, bg, 0, 0, C.W, C.H, sc1); };
  const putOne = (cv) => pdf.addImage(cv.toDataURL('image/jpeg', 0.9), 'JPEG', MG + (pw1 - C.W * r1) / 2, MG + HD, C.W * r1, C.H * r1);
  const R = 0.26;
  const plan = (or) => {
    const [pw, ph] = area(or), tw = pw / R, th = ph / R, tiles = [];
    cutSegs(C.H, th, C.boxes.map((b) => [b[1], b[1] + b[3]])).forEach(([y0, y1], bi) => {
      const inB = C.boxes.filter((b) => b[1] < y1 && b[1] + b[3] > y0);
      cutSegs(C.W, tw, inB.map((b) => [b[0], b[0] + b[2]])).forEach(([x0, x1], ci) => { if (C.boxes.length && !inB.some((b) => b[0] < x1 && b[0] + b[2] > x0)) return; tiles.push({ x0, y0, x1, y1, bi, ci }); });
    });
    return tiles;
  };
  const tl = plan('l'), tp = plan('p'), orT = tp.length < tl.length ? 'p' : 'l', tiles = orT === 'p' ? tp : tl;
  if (o.fit === 'one' || tiles.length <= 1) { putOne(await onePage(date)); return pdf.output('blob'); }
  const ov = await onePage(`Sơ đồ tổng · ${tiles.length} trang ghép · ${date}`), ctx = ov.getContext('2d');
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const fs = Math.round(Math.max(16, ov.width / 45));
  tiles.forEach((t, i) => { ctx.lineWidth = Math.max(2, ov.width / 500); ctx.strokeStyle = 'rgba(180,30,20,.8)'; ctx.setLineDash([ov.width / 120, ov.width / 200]); ctx.strokeRect(t.x0 * sc1, t.y0 * sc1, (t.x1 - t.x0) * sc1, (t.y1 - t.y0) * sc1); ctx.setLineDash([]); ctx.fillStyle = 'rgba(180,30,20,.9)'; ctx.font = `700 ${fs}px sans-serif`; ctx.fillText(String(i + 1), t.x0 * sc1 + fs * 0.4, t.y0 * sc1 + fs * 1.1); });
  putOne(ov);
  for (let i = 0; i < tiles.length; i++) {
    const t = tiles[i], w = t.x1 - t.x0, h = t.y1 - t.y0;
    toast(`Đang tạo trang ${i + 1}/${tiles.length}…`, 120000);
    page(orT); head(orT, `Trang ${i + 1}/${tiles.length} · hàng ${t.bi + 1}, cột ${t.ci + 1}`);
    const cv = await snapChart(C, cls, bg, t.x0, t.y0, w, h, Math.min(2.4, R * 8, Math.sqrt(12e6 / (w * h))));
    pdf.addImage(cv.toDataURL('image/jpeg', 0.9), 'JPEG', MG, MG + HD, w * R, h * R);
  }
  return pdf.output('blob');
}
function bigGeom(paper, C) {
  let PW, PH, or, fmt;
  if (paper.startsWith('cuon')) { PH = paper === 'cuon90' ? 900 : 1200; const k = PH / 210, MG0 = 8 * Math.sqrt(k), HD0 = 10 * Math.pow(k, 0.8); PW = Math.min(5000, Math.max(PH, (PH - 2 * MG0 - HD0) * C.W / C.H + 2 * MG0)); fmt = [PW, PH]; or = 'l'; }
  else { const [a, b] = PAPER[paper]; or = C.W >= C.H ? 'l' : 'p'; [PW, PH] = or === 'l' ? [b, a] : [a, b]; fmt = paper; }
  const k = Math.min(PW, PH) / 210, MG = 8 * Math.sqrt(k), HD = 10 * Math.pow(k, 0.8), aw = PW - 2 * MG, ah = PH - 2 * MG - HD, r = Math.min(aw / C.W, ah / C.H);
  return { PW, PH, or, fmt, k, MG, HD, aw, ah, r, name: 13.5 * r };
}
async function printBig(o, C, bg, cls) {
  const JS = window.jspdf.jsPDF, { PW, PH, or, fmt, k, MG, HD, aw, ah, r } = bigGeom(o.paper, C);
  const pdf = new JS({ unit: 'mm', format: fmt, orientation: or });
  const title = familyTitle() + ' · ' + styleName(o.style) + (SCOPED.includes(o.style) ? ' · ' + cscopeName(o.scope) : '');
  pdf.addImage(labelCv(title, 'Lập ngày ' + new Date().toLocaleDateString('vi-VN'), aw, HD - 2 * Math.sqrt(k)), 'JPEG', MG, MG, aw, HD - 2 * Math.sqrt(k));
  const ox = MG + (aw - C.W * r) / 2, oy = MG + HD;
  // độ nét ~200 dpi, mỗi mảnh tối đa 3000×3000 điểm để điện thoại vẽ được
  const sc = Math.max(0.6, Math.min(4, r * 200 / 25.4)), step = Math.floor(3000 / sc);
  const pieces = [];
  for (let y = 0; y < C.H; y += step) for (let x = 0; x < C.W; x += step) pieces.push([x, y, Math.min(step, C.W - x), Math.min(step, C.H - y)]);
  const keep = pieces;
  for (let i = 0; i < keep.length; i++) {
    const [x, y, w, h] = keep[i]; toast(`Đang vẽ phần ${i + 1}/${keep.length}…`, 120000);
    const cv = await snapChart(C, cls, bg, x, y, w, h, sc);
    pdf.addImage(cv.toDataURL('image/jpeg', 0.9), 'JPEG', ox + x * r, oy + y * r, w * r + 0.05, h * r + 0.05);
  }
  S._bigInfo = { name: (13.5 * r).toFixed(1), size: Math.round(PW / 10) + '×' + Math.round(PH / 10) + ' cm' };
  return pdf.output('blob');
}
function factLine(k, v) { return v ? `<div class="bk-l"><b>${esc(k)}:</b> ${esc(v)}</div>` : ''; }
function bookCard(p, sc) {
  const M = S.M, l = Core.lunarOfDeath(p), fa = P(p.fatherId), mo = P(p.motherId), ph = okPhoto(p);
  const sps = sc === 'huyet' ? [] : (p.spouses || []).map(P).filter(Boolean);
  const kids = M.sortKids(M.kidsOf[p.id] || []).filter((k) => sc === 'all' || M.blood.has(k.id) || !M.blood.has(p.id));
  const jb = Core.jobText(p);
  return `<div class="bk-card">${ph ? `<img class="bk-ph" src="${ph}" alt="">` : ''}<div class="bk-n">${esc(dn(p))} <span>${esc(years(p))}</span></div>
    ${factLine('Tên húy', p.tenHuy)}${factLine('Tên tự', p.tenTu)}${factLine('Sinh', p.birth && p.birth.y && !hidden(p) ? Core.fmtDate(p.birth) + (p.place ? ' · ' + p.place : '') : '')}${factLine('Mất', !p.living ? (p.death && p.death.y ? Core.fmtDate(p.death) : 'Đã mất') : '')}${factLine('Ngày giỗ', l ? l.d + ' tháng ' + Core.thangTen(l.m) + ' âm lịch' : '')}${factLine('An táng', p.burial)}${factLine('Nghề nghiệp', jb && !hidden(p) ? jb.text : '')}
    ${factLine('Cha mẹ', [fa, mo].filter(Boolean).map((x) => x.name).join(' – '))}${factLine(p.sex === 'F' ? 'Chồng' : 'Vợ', sps.map((s) => s.name + (s.death && s.death.y ? ' (mất ' + s.death.y + ')' : '')).join('; '))}${factLine('Con', kids.map((k) => k.name).join(', '))}${factLine('Ghi chú', hidden(p) ? '' : p.note)}</div>`;
}
function reportHead(p, big) { const ph = okPhoto(p); return `<div class="rp-h ${big ? 'big' : ''}">${ph ? `<img src="${ph}" alt="">` : `<span class="rp-sil">${SIL(p.sex === 'F')}</span>`}<div><div class="rp-r">${esc(role(p))}</div><div class="rp-n">${esc(dn(p))}</div><div class="rp-y">${esc(years(p))}</div></div></div>`; }
function reportFacts(p) { const f = factsOf(p); return f.length ? `<table class="rp-t">${f.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v).replace(/\n/g, '<br>')}</td></tr>`).join('')}</table>` : ''; }
function bookFor(o) {
  const M = S.M, sc = o.scope || 'noi';
  if (o.kind === 'person' || o.kind === 'family') {
    const p = P(o.who) || M.root, blocks = [], sps = (p.spouses || []).map(P).filter(Boolean), kids = M.sortKids(M.kidsOf[p.id] || []);
    const fa = P(p.fatherId), mo = P(p.motherId);
    const sib = fa || mo ? M.sortKids([...new Set([...(fa ? M.kidsOf[fa.id] || [] : []), ...(mo ? M.kidsOf[mo.id] || [] : [])])]).filter((x) => x.id !== p.id) : [];
    const fam = (rows) => `<table class="rp-t">${rows.filter((r) => r[1]).map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</table>`;
    if (o.kind === 'person') {
      blocks.push({ html: `<div class="rp-title">Hồ sơ thành viên</div>${reportHead(p, true)}` }, { html: reportFacts(p) });
      blocks.push({ head: true, html: '<h3 class="pg-sub">Gia đình</h3>' }, { html: fam([['Cha', fa && fa.name], ['Mẹ', mo && mo.name], [p.sex === 'F' ? 'Chồng' : 'Vợ', sps.map((s) => { const m = (p.marriage || {})[s.id] || (s.marriage || {})[p.id]; return s.name + (m && m.y ? ' (cưới ' + Core.fmtDate(m) + ')' : ''); }).join('; ')], ['Con', kids.map((k) => k.name + (k.birth && k.birth.y && !hidden(k) ? ' (' + k.birth.y + ')' : '')).join(', ')], ['Anh chị em', sib.map((x) => x.name).join(', ')]]) });
      if (S.xA && S.xA !== p.id) { const r = Core.relation(M, S.xA, p.id); if (r && r.call) blocks.push({ html: `<p class="bk-l">Theo người đang dùng máy (${esc(P(S.xA).name)}): gọi là <b>${esc(r.call)}</b>.</p>` }); }
      return { blocks, title: 'Hồ sơ ' + p.name, file: 'ho-so-' + Core.fold(p.name).replace(/[^a-z0-9]+/g, '-') + '.pdf' };
    }
    blocks.push({ html: `<div class="rp-title">Báo cáo gia đình</div><h2 class="pg-h">Gia đình ${esc(dn(p))}</h2>` });
    [p, ...sps].forEach((x, i) => { blocks.push({ head: true, html: `<h3 class="pg-sub">${i ? (x.sex === 'F' ? 'Vợ' : 'Chồng') : 'Chủ gia đình'}</h3>${reportHead(x)}` }, { html: reportFacts(x) }); });
    if (kids.length) { blocks.push({ head: true, html: `<h3 class="pg-sub">Các con (${kids.length})</h3>` }); kids.forEach((k) => blocks.push({ html: bookCard(k, 'all') })); }
    return { blocks, title: 'Gia đình ' + p.name, file: 'gia-dinh-' + Core.fold(p.name).replace(/[^a-z0-9]+/g, '-') + '.pdf' };
  }
  const blocks = [{ cover: true, html: `<div class="pcover"><div class="pcv-in"><div class="pcv-han">${esc(FAM.han)}</div><div class="pcv-t">${esc(familyTitle())}</div><div class="pcv-s">Uống nước nhớ nguồn</div><div class="pcv-m">${esc(cscopeName(sc))} · ${M.maxGen} đời</div><div class="pcv-d">Lập ngày ${new Date().toLocaleDateString('vi-VN')}</div></div></div>` }];
  const pk = phaKy(); if (pk.length) { blocks.push({ head: true, brk: true, html: '<h2 class="pg-h">Phả ký</h2>' }); pk.forEach((x) => blocks.push({ html: `<h3 class="pg-sub">${esc(x.t)}</h3><div class="bk-l" style="font-size:14px;white-space:pre-line">${esc(x.b)}</div>` })); }
  const by = {}; S.list.forEach((p) => { const g = M.gen[p.id]; if (g && M.blood.has(p.id)) (by[g] = by[g] || []).push(p); });
  for (let g = 1; g <= M.maxGen; g++) { const L = by[g] || []; if (!L.length) continue; blocks.push({ head: true, brk: true, html: `<h2 class="pg-h">Đời thứ ${Core.roman(g)}</h2><p class="pg-note">${L.length} người</p>` }); L.forEach((p) => blocks.push({ html: bookCard(p, sc) })); }
  if (sc === 'all') {
    const grp = {}; S.list.forEach((p) => { const n = M.ngoai[p.id]; if (n && !n.spouse) (grp[n.via] = grp[n.via] || []).push(p); });
    const vias = Object.keys(grp);
    if (vias.length) {
      blocks.push({ head: true, brk: true, html: '<h2 class="pg-h">Ngoại tộc</h2><p class="pg-note">Con cháu bên các con gái trong họ</p>' });
      vias.forEach((v) => { const d = P(v); blocks.push({ head: true, html: `<h3 class="pg-sub">Con cháu ${esc(d ? dn(d) : '')}</h3>` }); grp[v].sort((a, b) => M.ngoai[a.id].depth - M.ngoai[b.id].depth || (((a.birth || {}).y) || 0) - (((b.birth || {}).y) || 0)).forEach((p) => blocks.push({ html: bookCard(p, 'all') })); });
    }
  }
  return { blocks, title: familyTitle(), file: 'gia-pha-' + sc + '.pdf' };
}
async function printBlocks(blocks, footTitle) {
  const JS = window.jspdf.jsPDF, PW = 794, PH = 1123, PX = 56, PT = 52, PBm = 64, CW = PW - 2 * PX, AV = PH - PT - PBm;
  const meas = document.createElement('div'); meas.className = 'pbook';
  meas.style.cssText = `position:fixed;left:-20000px;top:0;width:${CW}px;background:#fff`;
  meas.innerHTML = blocks.map((b) => `<div class="pb">${b.cover ? '' : b.html}</div>`).join(''); document.body.appendChild(meas);
  await new Promise((r) => setTimeout(r, 60));
  const hs = [...meas.children].map((e) => e.getBoundingClientRect().height); meas.remove();
  const pages = []; let cur = [], used = 0;
  blocks.forEach((b, i) => {
    if (b.cover) { if (cur.length) pages.push(cur); pages.push([b]); cur = []; used = 0; return; }
    const keep = b.head && blocks[i + 1] && !blocks[i + 1].cover ? hs[i + 1] : 0;
    if (cur.length && (b.brk || used + hs[i] + keep > AV)) { pages.push(cur); cur = []; used = 0; }
    cur.push(b); used += hs[i];
  });
  if (cur.length) pages.push(cur);
  const pdf = new JS({ unit: 'mm', format: 'a4' });
  for (let i = 0; i < pages.length; i++) {
    toast(`Đang tạo trang ${i + 1}/${pages.length}…`, 120000);
    const pg = pages[i], host = document.createElement('div'); host.className = 'pbook';
    host.style.cssText = `position:fixed;left:-20000px;top:0;width:${PW}px;height:${PH}px;background:#fff;overflow:hidden`;
    host.innerHTML = pg[0].cover ? pg[0].html : `<div style="position:absolute;left:${PX}px;top:${PT}px;width:${CW}px">${pg.map((b) => `<div class="pb">${b.html}</div>`).join('')}</div><div class="pfoot" style="left:${PX}px;right:${PX}px"><span>${esc(footTitle)}</span><span>Trang ${i + 1}/${pages.length}</span></div>`;
    document.body.appendChild(host);
    let cv; try { await new Promise((r) => setTimeout(r, 30)); cv = await html2canvas(host, { scale: 2, backgroundColor: '#ffffff', width: PW, height: PH, logging: false }); } finally { host.remove(); }
    if (i) pdf.addPage('a4', 'p');
    pdf.addImage(cv.toDataURL('image/jpeg', 0.9), 'JPEG', 0, 0, 210, 297);
  }
  return pdf.output('blob');
}
async function doPrint(o) {
  if (!S.M.root) return;
  closeSheet(); toast('Đang tạo PDF…', 120000);
  try {
    await loadScript(H2C); await loadScript(JSPDF);
    try { await document.fonts.ready; } catch (e) {}
    let blob, name;
    if (o.kind === 'chart') { blob = await printChart(o); name = 'so-do-' + o.style + '-' + o.scope + '.pdf'; }
    else { const r = bookFor(o); blob = await printBlocks(r.blocks, r.title); name = r.file; }
    if (!blob) return;
    $('#toast').classList.remove('on');
    if (o.kind === 'chart' && BIGP.includes(o.paper)) name = name.replace('.pdf', '-' + o.paper + '.pdf');
    await saveFile(name, blob);
    if (o.kind === 'chart' && BIGP.includes(o.paper) && S._bigInfo) toast(`Đã tạo bản in ${S._bigInfo.size}. Chữ tên cao khoảng ${S._bigInfo.name} mm${+S._bigInfo.name < 4 ? ', hơi nhỏ: chọn khổ lớn hơn hoặc cuộn bạt' : ''}.`, 8000);
  } catch (e) { console.error(e); toast('Chưa tạo được PDF, vui lòng thử lại'); }
}

function applyZoom(sc, keep) {
  const c = $('#chart'), sz = $('#chartSize'), wr = $('#chartWrap'); if (!c) return;
  const W = +c.dataset.w, H = +c.dataset.h, old = S.chartScale || 1;
  const cx = (wr.scrollLeft + wr.clientWidth / 2) / old, cy = (wr.scrollTop + wr.clientHeight / 2) / old;
  if (!sc) sc = Math.max(0.15, Math.min(1, (wr.clientWidth - 8) / W));
  sc = Math.max(0.15, Math.min(1.6, sc)); S.chartScale = sc;
  c.style.transform = `scale(${sc})`; sz.style.width = W * sc + 'px'; sz.style.height = H * sc + 'px';
  if (keep) { wr.scrollLeft = cx * sc - wr.clientWidth / 2; wr.scrollTop = cy * sc - wr.clientHeight / 2; }
}
function setupChart() {
  const wr = $('#chartWrap'); if (!wr) return;
  if (S.xA) try { hlChart(S.xA); } catch (e) {}
  const first = !S.chartScale; applyZoom(S.chartScale || ({ doi: 0.85, dongtoc: 0.8, quat: 0, ngang: 0.8, co: 0.8, hd: 0.9, geno: 0.9, totien: 0.7, qh: 0.8, dong: 0.8, vuong: 0.6, hour: 0.6 }[S.chartStyle] ?? 0.6));
  if (first || !wr.dataset.ready) {
    const st = S.chartStyle, r = $('#chart .focus') || $('#chart .dz.me') || $('#chart .fc, #chart .dz, #chart .cn, #chart .hn, #chart .co-n, #chart .bx, #chart .dn, #chart .gn, #chart .tl');
    if (st === 'dongtoc') { const fc = $('#chart .fc'); wr.scrollTop = 0; if (fc) wr.scrollLeft = Math.max(0, (parseFloat(fc.style.left) + 116) * S.chartScale - wr.clientWidth / 2); }
    else if (st === 'quat') { wr.scrollLeft = Math.max(0, (+$('#chart').dataset.w * S.chartScale - wr.clientWidth) / 2); wr.scrollTop = Math.max(0, (+$('#chart').dataset.h * S.chartScale - wr.clientHeight) / 2); }
    else if (st === 'ngang' && r) { wr.scrollLeft = Math.max(0, (parseFloat(r.style.left) - 20) * S.chartScale); wr.scrollTop = Math.max(0, (parseFloat(r.style.top) + 27) * S.chartScale - wr.clientHeight / 2); }
    else if (r) { wr.scrollLeft = Math.max(0, (parseFloat(r.style.left) + r.offsetWidth / 2) * S.chartScale - wr.clientWidth / 2); wr.scrollTop = Math.max(0, (parseFloat(r.style.top) - 90) * S.chartScale); }
  }
  wr.dataset.ready = '1';
  let d0 = 0, s0 = 1, mid = null;
  wr.addEventListener('touchstart', (e) => { if (e.touches.length === 2) { const [a, b] = e.touches; d0 = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); s0 = S.chartScale; const r = wr.getBoundingClientRect(); mid = { x: (a.clientX + b.clientX) / 2 - r.left, y: (a.clientY + b.clientY) / 2 - r.top, sl: wr.scrollLeft, st: wr.scrollTop }; } }, { passive: true });
  wr.addEventListener('touchmove', (e) => { if (e.touches.length === 2 && d0) { e.preventDefault(); const [a, b] = e.touches; const k = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) / d0; applyZoom(s0 * k); const f = S.chartScale / s0; wr.scrollLeft = (mid.sl + mid.x) * f - mid.x; wr.scrollTop = (mid.st + mid.y) * f - mid.y; } }, { passive: false });
  wr.addEventListener('touchend', () => { d0 = 0; });
  wr.addEventListener('wheel', (e) => { if (e.ctrlKey) { e.preventDefault(); applyZoom(S.chartScale * (e.deltaY < 0 ? 1.1 : 0.9), true); } }, { passive: false });
}
async function chartPng() {
  const c = $('#chart'); if (!c) return;
  toast('Đang tạo ảnh sơ đồ…', 60000);
  try {
    await loadScript('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js');
    const W = +c.dataset.w, H = +c.dataset.h, old = c.style.transform;
    c.style.transform = 'none';
    const sc = Math.min(2, Math.sqrt(14e6 / (W * H)));
    const cv = await html2canvas(c, { backgroundColor: getComputedStyle(document.body).backgroundColor, scale: sc, width: W, height: H, windowWidth: W, windowHeight: H });
    c.style.transform = old;
    const blob = await new Promise((r) => cv.toBlob(r, 'image/png'));
    $('#toast').classList.remove('on');
    await saveFile('so-do-gia-pha-' + S.chartStyle + '.png', blob);
  } catch (e) { console.error(e); toast('Chưa tạo được ảnh, vui lòng thử lại'); }
}

/* ---------- Lịch âm: các ngày lễ, giỗ, lễ sau tang ---------- */
const DAY = 864e5;
const d0 = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const fmtD = (d) => d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear();
const WD = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];
function gioKind(p, ly) { const l = Core.lunarOfDeath(p); if (!l || !l.y) return 'gio'; const n = ly - l.y; return n === 1 ? 'giodau' : n === 2 ? 'giohet' : 'gio'; }
const GIO_NAME = { gio: 'Giỗ', giodau: 'Giỗ đầu', giohet: 'Giỗ hết (mãn tang)' };
function tangMilestones(p) {
  if (p.living) return [];
  let D = null;
  if (p.death && p.death.d && p.death.m && p.death.y && !p.death.approx) D = new Date(p.death.y, p.death.m - 1, p.death.d);
  else if (p.lunarDeath && p.lunarDeath.d && p.lunarDeath.m && p.lunarDeath.y) { const s0 = Core.lunar2solar(p.lunarDeath.d, p.lunarDeath.m, p.lunarDeath.y, p.lunarDeath.leap ? 1 : 0); if (s0 && s0.y) D = new Date(s0.y, s0.m - 1, s0.d); }
  if (!D) return [];
  const out = [[3, 'tang3', 'Lễ 3 ngày (mở cửa mả)'], [7, 'tuan7', 'Lễ 7 ngày (tuần đầu)'], [49, 'tuan49', 'Lễ 49 ngày (chung thất)'], [100, 'tuan100', 'Lễ 100 ngày (tốt khốc)']]
    .map(([n, k, t]) => ({ date: new Date(D.getFullYear(), D.getMonth(), D.getDate() + (S.settings.tangCount === 'excl' ? n : n - 1)), key: k, title: t, kind: 'tang', p }));
  const l = Core.lunarOfDeath(p);
  if (l && l.y) [[1, 'giodau'], [2, 'giohet']].forEach(([n, k]) => { const s0 = Core.gioInLunarYear(l.d, l.m, l.y + n); if (s0) out.push({ date: new Date(s0.y, s0.m - 1, s0.d), key: k, title: GIO_NAME[k], kind: 'tang', p }); });
  return out;
}
function lunarEvents(from, days, opt = {}) {
  const start = d0(from), end = new Date(start.getTime() + days * DAY), ev = [];
  const tm = {}; for (let y = start.getFullYear(); y <= end.getFullYear(); y++) { const t = Core.thanhMinh(y); tm[fmtD(new Date(y, 3, t.d))] = 1; }
  for (let t = start.getTime(); t < end.getTime(); t += DAY) {
    const d = new Date(t), l = Core.solar2lunar(d.getDate(), d.getMonth() + 1, d.getFullYear());
    const tmr = new Date(t + DAY), ln = Core.solar2lunar(tmr.getDate(), tmr.getMonth() + 1, tmr.getFullYear());
    let fixed = null;
    if (!l.leap) fixed = GUIDES.LE.find(([dd, mm]) => dd === l.d && mm === l.m);
    if (fixed) ev.push({ date: d, lunar: l, key: fixed[2], title: fixed[3], kind: 'le' });
    else if (l.m === 12 && ln.d === 1 && ln.m === 1) ev.push({ date: d, lunar: l, key: 'tatnien', title: 'Tất niên, giao thừa', kind: 'le' });
    else if (l.d === 1 && !opt.noMonthly) ev.push({ date: d, lunar: l, key: 'mung1', title: 'Mùng 1 tháng ' + Core.thangTen(l.m) + (l.leap ? ' (nhuận)' : ''), kind: 'thang' });
    else if (l.d === 15 && !opt.noMonthly) ev.push({ date: d, lunar: l, key: 'ram', title: 'Rằm tháng ' + Core.thangTen(l.m) + (l.leap ? ' (nhuận)' : ''), kind: 'thang' });
    if (tm[fmtD(d)]) ev.push({ date: d, lunar: l, key: 'thanhminh', title: 'Tiết Thanh minh', kind: 'le' });
  }
  if (!opt.noGio) {
    const tl = Core.solar2lunar(start.getDate(), start.getMonth() + 1, start.getFullYear());
    S.list.forEach((p) => {
      if (p.living || !inView(p)) return;
      const recent = tangMilestones(p);
      recent.forEach((e) => { if (e.date >= start && e.date < end) ev.push(Object.assign({ lunar: Core.solar2lunar(e.date.getDate(), e.date.getMonth() + 1, e.date.getFullYear()) }, e)); });
      const l = Core.lunarOfDeath(p); if (!l) return;
      for (let ly = tl.y; ly <= tl.y + Math.ceil(days / 354) + 1; ly++) {
        if (l.y && ly - l.y <= 2) continue; // giỗ đầu, giỗ hết đã có ở trên
        const s0 = Core.gioInLunarYear(l.d, l.m, ly); if (!s0) continue;
        const dt = new Date(s0.y, s0.m - 1, s0.d); if (dt < start || dt >= end) continue;
        ev.push({ date: dt, lunar: { d: l.d, m: l.m, y: ly }, key: 'gio', title: 'Giỗ ' + dn(p), kind: 'gio', p });
      }
    });
  }
  if (!opt.noGio) S.list.forEach((p) => { if (p.sex === 'F' || !p.marriage || !inView(p)) return; Object.entries(p.marriage).forEach(([sid, m]) => { const q = P(sid); if (!q || !m || !m.d || !m.m || !m.y || m.approx || !p.living || !q.living) return; for (let y = start.getFullYear(); y <= end.getFullYear(); y++) { const dt = new Date(y, m.m - 1, m.d); if (dt >= start && dt < end && y > m.y) ev.push({ date: dt, key: '', title: 'Kỷ niệm ' + (y - m.y) + ' năm ngày cưới ' + p.name.split(' ').pop() + ' – ' + q.name.split(' ').pop(), kind: 'cuoi', p, lunar: Core.solar2lunar(dt.getDate(), dt.getMonth() + 1, y) }); } }); });
  if (!opt.noGio) S.list.forEach((p) => {
    const b = p.birth; if (!p.living || !b || !b.d || !b.m || b.approx || hidden(p) || !inView(p)) return;
    const push = (dt, title, key) => { if (dt >= start && dt < end) ev.push({ date: dt, key: key || '', title, kind: 'vui', p, lunar: Core.solar2lunar(dt.getDate(), dt.getMonth() + 1, dt.getFullYear()) }); };
    const nm = dn(p);
    if (b.y) {
      const bl = Core.solar2lunar(b.d, b.m, b.y);
      const at = (ld, lm, ly) => { const s0 = Core.gioInLunarYear(ld, lm, ly); return s0 && new Date(s0.y, s0.m - 1, s0.d); };
      const m1 = bl.m === 12 ? [1, bl.y + 1] : [bl.m + 1, bl.y];
      const dtm = at(bl.d, m1[0], m1[1]); if (dtm) push(dtm, 'Đầy tháng cháu ' + nm);
      const tn = at(bl.d, bl.m, bl.y + 1); if (tn) push(tn, 'Thôi nôi cháu ' + nm);
    }
    for (let y = start.getFullYear(); y <= end.getFullYear(); y++) {
      if (b.y && y <= b.y) continue;
      const dt = new Date(y, b.m - 1, b.d), age = b.y ? y - b.y : 0, mu = age + 1;
      const tho = { 60: 'lục tuần', 70: 'thất tuần', 80: 'bát tuần', 90: 'cửu tuần', 100: 'bách tuế' }[mu];
      push(dt, tho ? 'Mừng thọ ' + mu + ' tuổi (' + tho + ') · ' + nm : 'Sinh nhật ' + nm + (age ? ' · tròn ' + age + ' tuổi' : ''));
    }
  });
  ev.forEach((e) => { if (e.p && e.kind === 'tang') e.title = e.title + ' · ' + dn(e.p); });
  return ev.sort((a, b) => a.date - b.date || (a.kind === 'thang') - (b.kind === 'thang'));
}
function vanKhanCtx(e) {
  const l = e.lunar || Core.solar2lunar(e.date.getDate(), e.date.getMonth() + 1, e.date.getFullYear());
  const c = { ngay: l.d, thang: Core.thangTen(l.m), nam: Core.canChi(l.y), nguoi: S.settings.nguoiKhan || S.me.name || '……', diachi: S.settings.diaChi || '……', ho: S.settings.hoKhan || 'họ Phạm' };
  if (e.p) { const p = e.p, ld = Core.lunarOfDeath(p); c.who = dn(p); c.mat = (p.death && p.death.y ? Core.fmtDate(p.death) : '') + (ld ? (p.death && p.death.y ? ', tức ' : 'ngày ') + ld.d + ' tháng ' + Core.thangTen(ld.m) + (ld.y ? ' năm ' + Core.canChi(ld.y) : '') + ' âm lịch' : ''); c.tho = Core.ageAm(p) || ''; }
  return c;
}
function eventSheet(e) {
  const G = GUIDES.G[e.key]; if (!G) return;
  const text = G.khan(vanKhanCtx(e));
  S._vk = text;
  openSheet(`<div class="det"><div class="pmeta">${WD[e.date.getDay()]}, ${fmtD(e.date)} · âm lịch ${e.lunar ? e.lunar.d + '/' + e.lunar.m : ''}</div><h2>${esc(e.title)}</h2>
    <p class="small" style="margin:6px 0 12px"><b>Thời gian:</b> ${esc(G.when)}</p>
    <h3 class="small muted" style="margin:0 0 6px">Chuẩn bị</h3><ul class="prep">${G.prep.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
    <div class="sec-h" style="margin:16px 0 6px"><h3 class="small muted" style="margin:0">Văn khấn</h3><button class="btn ghost" data-act="copyvk">Sao chép</button></div>
    <div class="vk">${esc(text)}</div>
    ${!S.settings.diaChi || !(S.settings.nguoiKhan || S.me.name) ? '<p class="small muted">Chỗ “……” là tên người khấn và địa chỉ. Người quản lý điền sẵn trong Cài đặt để văn khấn tự ghi.</p>' : ''}
    <p class="small muted">Văn khấn theo lối truyền thống miền Bắc, mỗi nhà có thể thêm bớt cho phù hợp.</p></div>`);
}
function evRow(e, i) {
  const t0 = d0(new Date()), n = Math.round((d0(e.date) - t0) / DAY);
  const cls = e.kind === 'vui' ? 'k-vui' : e.kind === 'cuoi' ? 'k-cuoi' : e.kind === 'gio' ? 'k-gio' : e.kind === 'tang' ? 'k-tang' : e.kind === 'le' ? 'k-le' : 'k-thang';
  return `<button class="evr ${cls}" data-act="ev" data-i="${i}"><span class="evd"><b>${e.date.getDate()}/${e.date.getMonth() + 1}</b><small>${e.lunar ? e.lunar.d + '/' + e.lunar.m + ' âm' : ''}</small></span><span style="flex:1;min-width:0"><span class="pname">${esc(e.title)}</span><br><span class="pmeta">${WD[e.date.getDay()]} · ${n === 0 ? 'Hôm nay' : n === 1 ? 'Ngày mai' : 'Còn ' + n + ' ngày'}</span></span><span class="muted">${I.chev}</span></button>`;
}

/* ---------- Lịch giỗ ---------- */
function vGio() {
  const now = new Date(), tl = Core.solar2lunar(now.getDate(), now.getMonth() + 1, now.getFullYear());
  const ev = lunarEvents(now, 60); S._ev = ev;
  const today = ev.filter((e) => Math.round((d0(e.date) - d0(now)) / DAY) <= 1);
  const gl = gioList();
  const recent = S.list.filter((p) => inView(p) && tangMilestones(p).some((e) => e.date >= d0(now)));
  const unknown = S.list.filter((p) => !p.living && !Core.lunarOfDeath(p));
  let h = bar('Sự kiện, lịch âm') + `<div class="wrap pad"><div style="margin:10px 0 0">${viewToggle(false)}</div>${sukienHead()}<section class="card hd"><div class="sec-h"><h2>Giờ hoàng đạo hôm nay</h2></div><div class="chips2">${gioHoangDao().map((g) => `<span class="pill">${g}</span>`).join('')}</div><p class="small muted" style="margin:6px 0 0">Giờ tốt theo lịch truyền thống, để tham khảo khi chọn giờ cho việc hiếu hỉ.</p></section><section class="card" style="background:var(--head);color:var(--hink)"><div class="small" style="opacity:.85">Hôm nay · ${WD[now.getDay()]} ${fmtD(now)}</div><div class="serif" style="font-size:1.3rem;font-weight:700">Ngày ${tl.d} tháng ${esc(Core.thangTen(tl.m))}${tl.leap ? ' (nhuận)' : ''}</div><div class="small" style="opacity:.85">Năm ${esc(Core.canChi(tl.y))}</div></section>`;
  h += eventsCard();
  if (today.length) h += `<section class="card hl"><div class="sec-h"><h2>Hôm nay và ngày mai</h2></div>${today.map((e) => evRow(e, ev.indexOf(e))).join('')}</section>`;
  h += `<section class="card" style="padding:10px 12px"><div class="sec-h" style="margin:4px 4px 6px"><h2>60 ngày tới</h2><span class="legend"><i class="k-gio"></i>giỗ <i class="k-le"></i>lễ tết <i class="k-thang"></i>mùng 1, rằm</span></div>${ev.map((e, i) => evRow(e, i)).join('') || '<p class="muted">Không có ngày lễ nào.</p>'}</section>
    <div class="acts2"><button class="btn" data-act="ics">${I.cal} Thêm ngày giỗ vào lịch điện thoại</button><button class="btn ghost" data-act="ics-le">${I.cal} Thêm mùng 1, rằm, lễ tết vào lịch</button></div>
    <p class="small muted" style="margin:0">Lịch điện thoại sẽ nhắc lúc 20 giờ tối hôm trước. Trang web không tự gửi thông báo được, nên hãy thêm vào lịch để được nhắc.</p>`;
  if (recent.length) h += `<section class="card"><div class="sec-h"><h2>Lễ sau tang</h2></div>${recent.map((p) => `<div style="margin-bottom:10px"><div class="pname">${esc(dn(p))}</div>${tangMilestones(p).map((e) => { const i = S._ev.length; S._ev.push(Object.assign({ lunar: Core.solar2lunar(e.date.getDate(), e.date.getMonth() + 1, e.date.getFullYear()) }, e)); return evRow(S._ev[i], i); }).join('')}</div>`).join('')}</section>`;
  h += `<section class="card" style="padding:6px 14px"><div class="sec-h" style="margin:8px 0 4px"><h2>Ngày giỗ các cụ</h2><span class="muted small">${gl.length} người</span></div>${gl.map(({ p, g }) => { const k = gioKind(p, g.lunarYear); return `<button class="prow" data-act="person" data-id="${esc(p.id)}"><span class="dbox" style="width:54px;height:58px"><b style="font-size:1.25rem">${g.lunar.d}</b><span>${boxM(g.lunar.m)}</span></span><span style="flex:1"><span class="pname">${esc(title(p))}</span><br><span class="pmeta">${esc(role(p))}</span><br><span class="pill ${g.days <= 30 ? 'hot' : ''}">${k !== 'gio' ? GIO_NAME[k] + ' · ' : ''}${dayText(g.days)} · ${g.solar.d}/${g.solar.m}/${g.solar.y}</span></span></button>`; }).join('') || '<p class="muted">Chưa có ngày giỗ nào.</p>'}</section>`;
  if (unknown.length) h += `<section class="card"><div class="sec-h"><h2>Chưa rõ ngày giỗ</h2><span class="muted small">${unknown.length} người</span></div><p class="small muted" style="margin-top:0">Thiếu ngày mất. Bấm vào từng người, chọn Sửa thông tin để bổ sung ngày mất âm lịch.</p><div class="ppl">${unknown.slice(0, 40).map((p) => prow(p)).join('')}</div></section>`;
  return h + '</div>';
}
async function doIcsLe() {
  const ev = lunarEvents(new Date(), 730, { noGio: true });
  const pad = (n) => String(n).padStart(2, '0'), ymd = (d) => d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate());
  const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//GiaPhaPhamVan//VI', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:Lịch âm – lễ tết'];
  const st = ymd(new Date()) + 'T000000Z';
  ev.forEach((e, i) => { const nx = new Date(e.date.getTime() + DAY); L.push('BEGIN:VEVENT', 'UID:le-' + ymd(e.date) + '-' + e.key + '@giapha', 'DTSTAMP:' + st, 'DTSTART;VALUE=DATE:' + ymd(e.date), 'DTEND;VALUE=DATE:' + ymd(nx), 'SUMMARY:' + e.title.replace(/[,;]/g, ' '), 'DESCRIPTION:Ngày ' + e.lunar.d + '/' + e.lunar.m + ' âm lịch', 'BEGIN:VALARM', 'TRIGGER:-PT4H', 'ACTION:DISPLAY', 'DESCRIPTION:Ngày mai: ' + e.title.replace(/[,;]/g, ' '), 'END:VALARM', 'END:VEVENT'); });
  L.push('END:VCALENDAR');
  await saveFile('lich-am-le-tet.ics', L.join('\r\n'));
}

/* ---------- Thêm ---------- */
function vMore() {
  const pend = pending().length, a = S.me.admin;
  const item = (act, ic, t, sub, badge = '') => `<button data-act="${act}"><span class="ic">${ic}</span><span class="tx"><b>${t} ${badge}</b><span>${sub}</span></span><span class="muted">${I.chev}</span></button>`;
  let h = bar('Thêm') + `<div class="wrap pad"><section class="card" style="padding:4px 14px"><div class="menu">
    ${item('go:hohang', I.users, 'Họ hàng của tôi', 'Bên nội, bên ngoại, bên vợ chồng và cách xưng hô')}
    ${item('ai', I.users, 'Trợ lý gia phả', 'Hỏi giỗ, con cháu, xưng hô')}
    ${item('go:xungho', I.users, 'Tra cách xưng hô', 'Chọn hai người, xem gọi nhau là gì')}
    ${item('poster', I.photo, 'Thẻ dòng họ', 'Ảnh cây, mỗi chấm một người')}
    ${item('go:duyet', I.check, a ? 'Duyệt đề xuất' : 'Đề xuất của tôi', a ? 'Họ hàng xác nhận, sửa, bổ sung' : 'Theo dõi các đề xuất đã gửi', pend && a ? `<span class="badge">${pend}</span>` : '')}
    ${item('go:phaky', I.book, 'Phả ký', 'Lịch sử dòng họ, công đức tiền nhân, gia huấn')}
    ${item('go:bangtin', I.news, 'Bảng tin', 'Thông báo họp họ, tin hiếu hỉ')}
    ${item('go:quy', I.coin, 'Quỹ họ', 'Thu chi công khai, chiến dịch, hiện vật')}
    ${item('go:tulieu', I.photo, 'Tư liệu', 'Album ảnh, văn bản, đường dẫn, video')}
    ${item('go:danhba', I.phone, 'Danh bạ', 'Điện thoại, Zalo, địa chỉ họ hàng')}
    ${item('qr', I.qr, 'Mã QR gia phả', 'Cho họ hàng quét để vào xem')}
    ${item('invite', I.share, 'Mời họ hàng', 'Gửi link để họ xem và xác nhận')}
    ${item('pdf', I.print, 'In / xuất PDF', 'Sách gia phả theo từng đời')}
    ${item('ics', I.cal, 'Lịch giỗ cho điện thoại', 'Tải file lịch (.ics) có nhắc trước 1 ngày')}
    ${item('go:caidat', I.gear, 'Cài đặt', 'Màu giao diện, chữ to' + (a ? ', thông tin dòng họ' : ''))}
  </div></section>`;
  if (a) h += `<section class="card" style="padding:4px 14px"><div class="menu">
    ${item('import', I.up, 'Nhập file gia phả', 'File Excel theo mẫu, hoặc .ged/.zip từ MyFamilyTree')}
    ${item('export-xlsx', I.down, 'Xuất ra Excel', 'Tải cả gia phả, sửa hoặc thêm rồi nhập lại')}
    ${item('export', I.down, 'Sao lưu (xuất GEDCOM)', 'Tải toàn bộ gia phả về máy')}
    ${item('go:hangloat', I.check, 'Chỉnh hàng loạt', 'Điền nơi sinh, quê quán… cho nhiều người một lúc')}
    ${item('go:log', I.hist, 'Nhật ký chỉnh sửa', 'Ai sửa gì, khôi phục khi cần')}
  </div></section>`;
  return h + '</div>';
}

/* ---------- Album ---------- */
function albumRow(a, i) {
  const u = safeUrl(a.url);
  return `<a href="${esc(u)}" target="_blank" rel="noopener" style="display:flex;align-items:center;gap:14px;min-height:60px;padding:8px 4px;border-bottom:1px solid var(--line);text-decoration:none;color:inherit"><span class="ic" style="width:40px;height:40px;border-radius:12px;background:var(--soft);color:var(--pri);display:grid;place-items:center;flex:none">${I.photo}</span><span style="flex:1"><b>${esc(a.title || 'Album')}</b><br><span class="small muted">Mở trong Google Photos</span></span><span class="muted">${I.chev}</span></a>`;
}
function vAlbum() {
  const al = S.settings.albums || [];
  let h = bar('Album ảnh', 'more') + `<div class="wrap pad"><section class="card" style="padding:4px 14px"><div>${al.filter((a) => safeUrl(a.url)).map(albumRow).join('') || '<p class="muted">Chưa có album nào.</p>'}</div></section>`;
  if (S.me.admin && !S.sample) h += `<section class="card"><div class="sec-h"><h2>Thêm album</h2></div><form class="form" style="padding:0" data-form="album"><label>Tên album<input name="title" placeholder="Ví dụ: Giỗ tổ 2025" required></label><label>Link chia sẻ Google Photos<input name="url" type="url" inputmode="url" placeholder="https://photos.app.goo.gl/…" required></label><button class="btn">Lưu album</button></form>
    ${al.length ? `<div class="ppl" style="margin-top:12px">${al.map((a, i) => `<div class="prow"><span style="flex:1">${esc(a.title)}</span><button class="btn ghost" data-act="album-del" data-i="${i}">Xóa</button></div>`).join('')}</div>` : ''}</section>`;
  return h + '<p class="small muted">Ảnh mở trong Google Photos, không hiện bên trong app. Gắn link album riêng cho từng người trong mục “Sửa thông tin”.</p></div>';
}

/* ---------- Xưng hô ---------- */
function personOptions(sel, ph) {
  const arr = S.list.slice().sort((a, b) => (S.M.gen[a.id] || 99) - (S.M.gen[b.id] || 99) || a.name.localeCompare(b.name, 'vi'));
  return `<option value="">${esc(ph)}</option>` + arr.map((p) => `<option value="${esc(p.id)}" ${p.id === sel ? 'selected' : ''}>${esc(p.name)}${S.M.gen[p.id] ? ' (đời ' + S.M.gen[p.id] + ')' : ''}</option>`).join('');
}
function pickBox(side, sel, label) {
  const p = sel && P(sel);
  if (p) return `<div class="pick"><span class="pmeta">${label}</span><div class="pickp">${avatar(p, 'sm')}<span style="flex:1"><b>${esc(dn(p))}</b><br><span class="pmeta">${esc(role(p))}</span></span><button class="btn ghost" data-act="xclear" data-v="${side}">Đổi</button></div></div>`;
  return `<label class="pick"><span class="pmeta">${label}</span><input id="x${side}q" type="search" autocomplete="off" placeholder="Gõ tên, ví dụ: Mùi, Thế, Vân…" value="${esc(S['xq' + side] || '')}"></label><div class="sugg" id="x${side}s">${suggHtml(side)}</div>`;
}
function suggHtml(side) {
  const q = (S['xq' + side] || '').trim(); if (!q) return '';
  const res = S.list.filter((p) => Core.nameMatch(p.name, q) || Core.nameMatch(p.nick || '', q)).sort((a, b) => Core.nameScore(a.name, q) - Core.nameScore(b.name, q) || (S.M.gen[a.id] || 99) - (S.M.gen[b.id] || 99)).slice(0, 8);
  return res.map((p) => `<button class="prow" data-act="xpick" data-v="${side}" data-id="${esc(p.id)}">${avatar(p, 'sm')}<span style="flex:1"><span class="pname">${esc(dn(p))}</span><br><span class="pmeta">${esc([role(p), years(p)].filter(Boolean).join(' · '))}</span></span></button>`).join('') || '<p class="muted small" style="margin:6px 4px">Không thấy ai tên như vậy.</p>';
}
function vXungho() {
  let h = bar('Tra cách xưng hô', 'more') + `<div class="wrap pad"><section class="card form" style="padding:16px">${pickBox('A', S.xA, 'Tôi là')}${pickBox('B', S.xB, 'Người cần gọi')}</section>`;
  if (S.xA && S.xB && P(S.xA) && P(S.xB)) {
    const r = Core.relation(S.M, S.xA, S.xB), r2 = Core.relation(S.M, S.xB, S.xA);
    h += `<section class="card"><div class="muted small">${esc(P(S.xA).name)} gọi ${esc(P(S.xB).name)} là</div><div class="big-call">${esc(r.call)}</div>${r.note ? `<p class="small muted" style="margin:4px 0 0">${esc(r.note)}</p>` : ''}
      <hr style="border:0;border-top:1px solid var(--line);margin:14px 0"><div class="muted small">Ngược lại, ${esc(P(S.xB).name)} gọi ${esc(P(S.xA).name)} là</div><div class="serif" style="font-size:1.3rem;font-weight:700">${esc(r2.call)}</div>
      <button class="btn ghost" style="margin-top:12px" data-act="xswap">Đổi chiều</button></section>
      <p class="small muted">Cách gọi theo miền Bắc. Mỗi vùng và mỗi gia đình có thể gọi khác một chút.</p>`;
  }
  return h + '</div>';
}

/* ---------- Cửa chào: khai báo và câu hỏi xưng hô ---------- */
const CALLS = ['Bố', 'Mẹ', 'Ông nội', 'Bà nội', 'Ông ngoại', 'Bà ngoại', 'Bác', 'Chú', 'Cô', 'Cậu', 'Dì', 'Anh', 'Chị', 'Em', 'Anh họ', 'Chị họ', 'Em họ', 'Cháu', 'Con', 'Thím', 'Mợ', 'Cụ ông', 'Cụ bà', 'Bác họ', 'Chú họ', 'Cháu họ', 'Chị dâu', 'Anh rể', 'Vợ', 'Chồng', 'Bố vợ', 'Mẹ vợ', 'Bố chồng', 'Mẹ chồng'];
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const cleanCall = (c) => c && !/hoặc|xa|Chưa|\(/.test(c);
function gateNeeded() {
  if (S.gate == null && ls.get('gp-req', '')) S.gate = { step: 'wait' };
  if (!S.db || (S.db.preview && !(window.GP_PREVIEW && window.GP_PREVIEW.gate)) || S.sample || !S.loaded || S.me.admin) return false;
  const w = ls.get('gp-who', null); return !(w && w.id && P(w.id));
}
function gateMatch(name, dob) {
  const fn = Core.fold(name).replace(/\s+/g, ' ').trim(), words = fn.split(' ');
  const d = Core.parseDateText(dob);
  const dobOk = (p) => { if (!d || !d.y) return false; if (!p.birth || !p.birth.y) return true; return Math.abs(p.birth.y - d.y) <= (p.birth.approx ? 2 : 1); };
  const nm = (p) => Core.fold(p.name.replace(/\s*\(.*?\)/g, '')).replace(/\s+/g, ' ').trim();
  let c = S.list.filter((p) => nm(p) === fn && dobOk(p));
  let partial = false;
  if (!c.length && words.length <= 2) { c = S.list.filter((p) => nm(p).endsWith(' ' + fn) && dobOk(p)); partial = c.length > 0; }
  return { cands: c, partial, d };
}
function gateQuestions(id) {
  const G = relativesOf(id); if (!G) return [];
  const real = (p) => p && p.name && !/chưa rõ tên/.test(p.name);
  const allRel = [...G.giadinh, ...G.noi, ...G.ngoai, ...G.vochong, ...(G.xa || [])].filter((x) => real(x.p) && x.p.id !== id);
  const all = allRel.filter((x) => cleanCall(x.r.call));
  const close = all.filter((x) => !x.r.inlaw && x.r.dA != null && x.r.dA <= 2 && x.r.dB <= 3);
  const pool = close.length >= 2 ? close : all;
  // tên gây nhiễu: người cùng giới, ưu tiên họ hàng của chính người khai báo
  const names = (ans) => { const src = shuffle(allRel.map((x) => x.p)).concat(shuffle(S.list.filter(real))); const out = [], seen = new Set([Core.fold(ans.name)]); for (const p of src) { if (out.length >= 3) break; const k = Core.fold(p.name); if (p.sex !== ans.sex || seen.has(k)) continue; seen.add(k); out.push(p.name); } return shuffle([ans.name, ...out]); };
  const special = [];
  const ph = shuffle(allRel.filter((x) => okPhoto(x.p) && !(x.p.living && hidden(x.p))))[0];
  if (ph) special.push({ q: 'Đây là ai?', img: okPhoto(ph.p), a: ph.p.name, opts: names(ph.p) });
  const nk = shuffle(allRel.filter((x) => x.p.nick && x.p.nick.trim() && !(' ' + Core.fold(x.p.name) + ' ').includes(' ' + Core.fold(x.p.nick.trim()) + ' ')))[0];
  if (nk) special.push(Math.random() < 0.5 ? { q: `“${nk.p.nick.trim()}” là tên thường gọi của ai?`, a: nk.p.name, opts: names(nk.p) }
    : (() => { const others = shuffle([...new Set(S.list.filter((p) => p.nick && p.nick.trim() && Core.fold(p.nick) !== Core.fold(nk.p.nick)).map((p) => p.nick.trim()))]).slice(0, 3); return others.length >= 2 ? { q: `${nk.p.name} thường được gọi là gì?`, a: nk.p.nick.trim(), opts: shuffle([nk.p.nick.trim(), ...others]) } : { q: `“${nk.p.nick.trim()}” là tên thường gọi của ai?`, a: nk.p.name, opts: names(nk.p) }; })());
  const calls = [];
  const pick = shuffle(pool)[0];
  if (pick) calls.push({ q: `Bạn gọi ${pick.p.name} là gì?`, a: pick.r.call });
  for (const x of shuffle(pool)) { if (pick && x.p.id === pick.p.id) continue; let done = false; for (const y of shuffle(pool).slice(0, 12)) { if (y.p.id === x.p.id) continue; const r = Core.relation(S.M, x.p.id, y.p.id); if (r && cleanCall(r.call) && r.dA != null && r.dA <= 3) { calls.push({ q: `${x.p.name} gọi ${y.p.name} là gì?`, a: r.call }); done = true; break; } } if (done) break; }
  const callQ = calls.map((x) => ({ q: x.q, a: x.a, opts: shuffle([x.a, ...shuffle(CALLS.filter((c) => c !== x.a)).slice(0, 3)]) }));
  // 2 câu: một câu ảnh hoặc tên thường gọi (nếu có), một câu xưng hô
  const sp = shuffle(special), out = [];
  if (sp.length) out.push(sp[0]);
  if (callQ.length) out.push(callQ[0]);
  for (const q of [...callQ.slice(1), ...sp.slice(1)]) { if (out.length >= 2) break; out.push(q); }
  return shuffle(out);
}
function gateHtml() {
  const g = S.gate || (S.gate = { step: 'info' });
  const lock = ls.get('gp-lock', 0);
  const head = `<div class="gate-head"><span class="seal" aria-hidden="true">${esc(FAM.seal)}</span><h1>${esc(familyTitle())}</h1><p>${esc(PROVERB)}</p></div>`;
  const foot = `<div class="gate-foot"><button class="link" data-act="gate-req">Chưa có tên trong gia phả? Gửi yêu cầu</button><br><button class="link" data-act="login">Người quản lý đăng nhập</button></div>`;
  if (lock > Date.now()) return head + `<div class="gate-card"><h2>Tạm khóa</h2><p>Bạn đã trả lời sai nhiều lần. Vui lòng thử lại sau ${Math.ceil((lock - Date.now()) / 60000)} phút, hoặc hỏi người thân trong họ.</p></div>` + foot;
  if (g.step === 'wait') return head + `<div class="gate-card"><h2>Đã gửi yêu cầu</h2><p>Người quản lý gia phả sẽ xem và thêm bạn vào cây. Khi được duyệt, mở lại trang này là vào được.</p><button class="btn block" data-act="gate-check">Kiểm tra lại</button>${g.msg ? `<p class="small" style="color:#A3261B">${esc(g.msg)}</p>` : ''}</div>` + foot;
  if (g.step === 'req') return head + `<form class="gate-card form" style="padding:18px" data-form="gatereq"><h2>Gửi yêu cầu vào gia phả</h2>
    <label>Họ và tên đầy đủ<input name="name" value="${esc(g.name || '')}" required placeholder="Ví dụ: Phạm Văn Hải"></label>
    <label>Năm sinh<input name="dob" value="${esc(g.dob || '')}" required inputmode="numeric" placeholder="ví dụ 1990, hoặc ngày/tháng/năm"></label>
    <div class="two"><label>Bạn là<select name="rel"><option>Con của</option><option>Cháu của</option><option>Vợ của</option><option>Chồng của</option><option>Anh, chị, em của</option></select></label><label>Ai trong họ<input name="of" required placeholder="Ví dụ: Phạm Văn Thế"></label></div>
    <label>Số điện thoại (không bắt buộc)<input name="phone" inputmode="tel"></label>
    <label>Lời nhắn<input name="note" placeholder="Ví dụ: con trai thứ hai của ông Thế"></label>
    <button class="btn block">Gửi yêu cầu</button><button type="button" class="link" data-act="gate-back">← Quay lại</button></form>` + foot;
  if (g.step === 'pick') return head + `<div class="gate-card"><h2>Bạn là ai trong số này?</h2>${g.cands.map((p) => { const f = P(p.fatherId); return `<button class="prow" data-act="gate-pick" data-id="${esc(p.id)}">${avatar(p, 'sm')}<span style="flex:1"><span class="pname">${esc(p.name)}</span><br><span class="pmeta">${esc(f ? 'con ông ' + f.name : role(p))}</span></span></button>`; }).join('')}<button class="link" data-act="gate-back">← Nhập lại</button></div>` + foot;
  if (g.step === 'quiz') { const q = g.qs[g.qi]; return head + `<div class="gate-card"><div class="small muted">Câu hỏi ${g.qi + 1}/${g.qs.length} · để xác nhận bạn là người trong họ</div><h2 style="margin-top:6px">${esc(q.q)}</h2>${q.img ? `<img class="gate-img" src="${q.img}" alt="Ảnh người cần đoán">` : ''}<div class="gate-opts">${q.opts.map((o, i) => `<button class="btn ghost" data-act="gate-ans" data-i="${i}">${esc(o)}</button>`).join('')}</div>${g.msg ? `<p class="small" style="color:#A3261B">${esc(g.msg)}</p>` : ''}</div>` + foot; }
  return head + `<form class="gate-card form" style="padding:18px" data-form="gate"><h2>Xin chào! Bạn là ai?</h2><p class="small muted" style="margin:-4px 0 4px">Gia phả chỉ dành cho người trong họ và họ hàng. Hãy khai báo để vào xem.</p>
    <label>Họ và tên đầy đủ<input name="name" value="${esc(g.name || '')}" required autocomplete="name" placeholder="Ví dụ: Phạm Văn Hải"></label>
    <label>Năm sinh<input name="dob" value="${esc(g.dob || '')}" required inputmode="numeric" placeholder="ví dụ 1990 (không cần ngày tháng)"></label>
    ${g.msg ? `<p class="small" style="color:#A3261B;margin:0">${esc(g.msg)}</p>` : ''}
    <button class="btn block">Tiếp tục</button></form>` + foot;
}
function renderGate() {
  let el = $('#gate');
  if (!gateNeeded()) { if (el) el.remove(); return; }
  if (!el) { el = document.createElement('div'); el.id = 'gate'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); document.body.appendChild(el); }
  el.innerHTML = '<div class="gate-in">' + gateHtml() + '</div>';
}
function gatePass(p) {
  ls.set('gp-who', { id: p.id, at: Date.now() }); ls.set('gp-me', p.id); S.xA = p.id; S.gate = null;
  renderGate(); render(); toast('Chào mừng ' + p.name.split(' ').pop() + ' về với gia phả!');
}
function gateStartQuiz(p) {
  const qs = gateQuestions(p.id);
  if (!qs.length) return gatePass(p);
  S.gate = Object.assign(S.gate, { step: 'quiz', person: p.id, qs, qi: 0, msg: '' }); renderGate();
}

/* ---------- Họ hàng ở khu vực bạn đang đứng ---------- */
async function locate(ask) {
  if (!navigator.geolocation) { if (ask) alertBox('Không dùng được vị trí', '<p>Trình duyệt này không hỗ trợ vị trí.</p>'); return; }
  const cached = (() => { try { return JSON.parse(sessionStorage.getItem('gp-here') || 'null'); } catch (e) { return null; } })();
  if (cached && !ask) { S.here = cached; render(true); return; }
  navigator.geolocation.getCurrentPosition(async (pos) => {
    try {
      const { latitude: la, longitude: lo } = pos.coords;
      const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${la}&lon=${lo}&zoom=8&accept-language=vi`);
      const j = await r.json(), a = j.address || {};
      const raw = a.state || a.city || a.province || a.county || '';
      S.here = { prov: newProv(raw) || raw.replace(/^(Tỉnh|Thành phố)\s*/i, ''), raw, at: Date.now() };
      try { sessionStorage.setItem('gp-here', JSON.stringify(S.here)); } catch (e) {}
      ls.set('gp-loc', 1); render(true);
    } catch (e) { if (ask) toast('Chưa xác định được tỉnh, thử lại sau'); }
  }, (err) => { if (ask) alertBox('Chưa bật được vị trí', '<p>Bạn cần cho phép trang web dùng vị trí. Trên iPhone: Cài đặt → Safari → Vị trí → Hỏi hoặc Cho phép.</p>'); ls.set('gp-loc', 0); }, { enableHighAccuracy: false, timeout: 15000, maximumAge: 3600000 });
}
function nearbyRelatives() {
  if (!S.here || !S.here.prov || !S.xA || !P(S.xA)) return null;
  const G = relativesOf(S.xA); if (!G) return null;
  const all = [...G.giadinh, ...G.noi, ...G.ngoai, ...G.vochong, ...G.xa];
  return all.filter((x) => x.p.living && (newProv(x.p.addr || '') === S.here.prov || (!x.p.addr && newProv(x.p.place || '') === S.here.prov && false)));
}
function nearHtml() {
  if (!S.xA) return '';
  if (!S.here) return ls.get('gp-loc', 0) ? '' : `<button class="banner" style="border:0;width:100%;text-align:left;color:inherit" data-act="loc-on"><span style="font-size:1.4rem" aria-hidden="true">📍</span><span style="flex:1"><b>Họ hàng gần bạn</b><br><span class="small muted">Bật vị trí để biết người thân nào đang sống ở tỉnh bạn đến</span></span><span class="btn">Bật</span></button>`;
  const list = nearbyRelatives() || [];
  return `<button class="banner" style="border:0;width:100%;text-align:left;color:inherit" data-act="near"><span style="font-size:1.4rem" aria-hidden="true">📍</span><span style="flex:1"><b>Bạn đang ở ${esc(S.here.prov)}</b><br><span class="small muted">${list.length ? list.length + ' người thân sống ở khu vực này' : 'Chưa thấy người thân nào ghi địa chỉ ở đây'}</span></span>${list.length ? `<span class="badge" style="background:var(--pri);color:var(--on);height:28px;min-width:28px">${list.length}</span>` : ''}</button>`;
}

/* ---------- Họ hàng của tôi ---------- */
function relativesOf(meId) {
  const me = P(meId); if (!me) return null;
  const G = { giadinh: [], noi: [], ngoai: [], vochong: [], xa: [] };
  S.list.forEach((p) => {
    if (p.id === meId) return;
    const r = Core.relation(S.M, meId, p.id); if (!r || r.call === 'Chưa xác định') return;
    let g = r.side || 'xa';
    if (g === 'nội' || g === 'ngoại') { if ((r.dA <= 1 && r.dB <= 1) || r.dA === 0 || (r.dB === 0 && r.dA === 1)) g = 'giadinh'; else g = g === 'nội' ? 'noi' : 'ngoai'; }
    if (r.dA === 0 && r.dB <= 2 && !r.inlaw) g = 'giadinh';
    if (g === 'xa' && r.gen != null && Math.abs(r.gen) > 3) return;
    const order = r.dA != null ? (r.dB - r.dA) : -(r.gen || 0);
    G[g].push({ p, r, order });
  });
  Object.values(G).forEach((a) => a.sort((x, y) => x.order - y.order || ((x.p.birth && x.p.birth.y) || 9999) - ((y.p.birth && y.p.birth.y) || 9999)));
  return G;
}
function vHohang() {
  let h = bar('Họ hàng của tôi', 'more') + `<div class="wrap pad"><section class="card form" style="padding:16px">${pickBox('A', S.xA, 'Tôi là')}</section>`;
  const G = S.xA && relativesOf(S.xA);
  if (!G) return h + '<p class="small muted">Chọn mình là ai để xem họ hàng hai bên nội, ngoại và cách xưng hô với từng người.</p></div>';
  const SEC = [['giadinh', 'Gia đình', 'Cha mẹ, vợ chồng, anh chị em ruột, con cháu'], ['noi', 'Bên nội', 'Họ hàng bên bố'], ['ngoai', 'Bên ngoại', 'Họ hàng bên mẹ'], ['vochong', 'Bên ' + (P(S.xA).sex === 'F' ? 'chồng' : 'vợ'), 'Họ hàng bên ' + (P(S.xA).sex === 'F' ? 'nhà chồng' : 'nhà vợ')], ['xa', 'Họ hàng xa, thông gia', 'Liên hệ qua nhiều đời hoặc qua hôn nhân']];
  const total = Object.values(G).reduce((a, x) => a + x.length, 0);
  h += `<div class="chips2">${SEC.map(([k, t]) => G[k].length ? `<a href="#hh-${k}" class="chip2">${t} <b>${G[k].length}</b></a>` : '').join('')}</div>`;
  SEC.forEach(([k, t, sub]) => {
    if (!G[k].length) return;
    h += `<section class="card" id="hh-${k}" style="padding:10px 14px"><div class="sec-h" style="margin:4px 0 2px"><h2>${t}</h2><span class="muted small">${G[k].length} người</span></div><p class="small muted" style="margin:0 0 6px">${sub}</p>
      ${G[k].map(({ p, r }) => `<button class="prow" data-act="person" data-id="${esc(p.id)}">${avatar(p, 'sm')}<span style="flex:1;min-width:0"><span class="pname">${esc(dn(p))}</span><br><span class="pmeta">${esc(r.note || years(p))}</span></span><span class="callb">${esc(r.call)}</span></button>`).join('')}</section>`;
  });
  return h + `<p class="small muted">Tìm thấy ${total} người có liên hệ với ${esc(P(S.xA).name)}. Cách gọi theo miền Bắc; với họ hàng xa, app gợi ý theo vai vế (trên hay dưới mấy đời).</p></div>`;
}

/* ---------- Duyệt ---------- */
const FIELD = { chiNo: 'Số chi', link: 'Nối vào phả đồ', queQuan: 'Quê quán', hocVan: 'Trình độ học vấn', lopHoc: 'Học đến lớp', truong: 'Trường', addr: 'Nơi ở', nick: 'Tên thường gọi', job: 'Nghề nghiệp', place: 'Nơi sinh', name: 'Họ tên', sex: 'Giới tính', tenHuy: 'Tên húy', tenTu: 'Tên tự', birth: 'Ngày sinh', death: 'Ngày mất', lunarDeath: 'Ngày giỗ (âm)', living: 'Còn sống', burial: 'An táng', note: 'Ghi chú', fatherId: 'Cha', motherId: 'Mẹ', album: 'Album ảnh', order: 'Con thứ' };
function showVal(k, v) {
  if (v == null || v === '') return '—';
  if (k === 'birth' || k === 'death') return Core.fmtDate(v) || '—';
  if (k === 'lunarDeath') return v.d + '/' + v.m + (v.y ? '/' + v.y : '') + ' âm lịch';
  if (k === 'hocVan') return Core.HV[v] || v;
  if (k === 'link') { const q = P(v.of); return ((REL.find((r) => r[0] === v.rel) || [, ''])[1]) + ' ' + (q ? q.name : '?'); }
  if (k === 'living') return v ? 'Còn sống' : 'Đã mất';
  if (k === 'sex') return v === 'F' ? 'Nữ' : v === 'M' ? 'Nam' : '—';
  if (k === 'fatherId' || k === 'motherId') return P(v) ? P(v).name : '—';
  return String(v);
}
function diffHtml(it) {
  const p = P(it.pid), ch = it.changes || {};
  return Object.keys(ch).filter((k) => FIELD[k]).map((k) => `<div><b>${FIELD[k]}:</b> ${p && it.type === 'edit' ? `<s>${esc(showVal(k, p[k]))}</s> → ` : ''}${esc(showVal(k, ch[k]))}</div>`).join('');
}
function whoName(u) { if (u === S.me.id) return 'Bạn'; return (S.sugg[u] && S.sugg[u].name) || S.names[u] || u && !/^[A-Za-z0-9]{20,}$/.test(u) && u || 'Một người họ hàng'; }
function vDuyet() {
  const a = S.me.admin;
  let h = bar(a ? 'Duyệt đề xuất' : 'Đề xuất của tôi', 'more') + '<div class="wrap pad">';
  if (a && (S.reqs || []).filter((r) => r.status === 'pending').length) {
    h += `<section class="card"><div class="sec-h"><h2>Yêu cầu vào gia phả</h2></div>${S.reqs.filter((r) => r.status === 'pending').map((r) => `<div class="prow" style="align-items:flex-start;flex-direction:column;gap:6px"><div><b>${esc(r.name)}</b> · sinh ${esc(r.dob)}</div><div class="small">${esc(r.rel)} <b>${esc(r.of)}</b>${r.phone ? ' · ĐT ' + esc(r.phone) : ''}</div>${r.note ? `<div class="small muted">“${esc(r.note)}”</div>` : ''}<div class="acts2"><button class="btn ok" data-act="req-add" data-id="${esc(r.id)}">Thêm vào gia phả</button><button class="btn ghost" data-act="req-exist" data-id="${esc(r.id)}">Đã có trong cây</button><button class="btn ghost" data-act="req-no" data-id="${esc(r.id)}">Từ chối</button></div></div>`).join('')}</section>`;
  }
  if (a) {
    const pend = pending();
    h += pend.length ? pend.map((it) => {
      const p = P(it.pid);
      const head = it.type === 'add' ? 'Đề xuất thêm người mới' + (it.changes && it.changes.name ? ': ' + it.changes.name : '') : 'Sửa thông tin ' + (p ? p.name : '(đã xóa)');
      return `<section class="card"><div class="pmeta">${esc(whoName(it.uid))} · ${new Date(it.at).toLocaleDateString('vi-VN')}</div><div class="pname" style="margin:4px 0">${esc(head)}</div><div class="diff">${diffHtml(it)}</div>${it.note ? `<p class="small" style="margin:8px 0 0">“${esc(it.note)}”</p>` : ''}
        <div class="acts2" style="margin-top:12px"><button class="btn ok" data-act="approve" data-u="${esc(it.uid)}" data-i="${esc(it.id)}">${I.check} Chấp nhận</button><button class="btn ghost" data-act="reject" data-u="${esc(it.uid)}" data-i="${esc(it.id)}">Từ chối</button></div></section>`;
    }).join('') : '<section class="card"><p class="muted" style="margin:0">Không có đề xuất nào đang chờ.</p></section>';
    const cb = confirmsBy(), blood = S.list.filter((p) => S.M.gen[p.id]);
    const n = blood.filter((p) => cb[p.id]).length;
    h += `<section class="card"><div class="sec-h"><h2>Mức độ xác nhận</h2><b>${blood.length ? Math.round(n * 100 / blood.length) : 0}%</b></div><div class="prog"><i style="width:${blood.length ? n * 100 / blood.length : 0}%"></i></div><p class="small muted">${n}/${blood.length} người đã được ít nhất một người họ hàng xác nhận thông tin đúng.</p></section>`;
  } else {
    const mine = (S.sugg[S.me.id] && S.sugg[S.me.id].items) || [];
    const st = { pending: ['Đang chờ duyệt', ''], ok: ['Đã chấp nhận', 'ok'], no: ['Không được duyệt', ''] };
    h += mine.length ? `<section class="card" style="padding:4px 14px">${mine.slice().reverse().map((it) => { const p = P(it.pid); return `<div class="prow"><span style="flex:1"><span class="pname">${esc(it.type === 'confirm' ? 'Xác nhận đúng: ' : it.type === 'add' ? 'Thêm: ' : 'Sửa: ')}${esc(it.type === 'add' ? (it.changes || {}).name : p ? p.name : '')}</span><br><span class="pmeta">${new Date(it.at).toLocaleDateString('vi-VN')}</span></span><span class="pill ${st[it.status][1]}">${st[it.status][0]}</span></div>`; }).join('')}</section>` : '<section class="card"><p class="muted" style="margin:0">Bạn chưa gửi đề xuất nào. Mở thông tin một người trên phả đồ để xác nhận hoặc đề xuất sửa.</p></section>';
  }
  return h + '</div>';
}

/* ---------- Chỉnh hàng loạt ---------- */
const BK_FIELDS = [
  ['place', 'Nơi sinh', 'text'], ['queQuan', 'Quê quán', 'text'], ['addr', 'Địa chỉ hiện nay', 'text'], ['burial', 'Nơi an táng', 'text'],
  ['job', 'Nghề nghiệp', 'text'], ['hocVan', 'Trình độ học vấn', 'hv'], ['living', 'Tình trạng', 'living'],
];
function bkMatches() {
  const M = S.M, b = S.bk, f = b.field;
  return S.list.filter((p) => {
    if (b.scope === 'blood' && !M.blood.has(p.id)) return false;
    if (b.scope === 'noi' && !isNoi(p)) return false;
    if (b.scope === 'family' && !M.gen[p.id]) return false;
    if (b.gen && M.gen[p.id] !== +b.gen) return false;
    if (b.chi && M.chi[p.id] !== +b.chi) return false;
    if (b.sex && p.sex !== b.sex) return false;
    if (b.onlyEmpty) { if (f === 'living') return p.living; const v = p[f]; if (v != null && String(v).trim() !== '') return false; }
    return true;
  }).sort((a, c) => (M.gen[a.id] || 99) - (M.gen[c.id] || 99) || ((a.birth && a.birth.y) || 9999) - ((c.birth && c.birth.y) || 9999));
}
function vBulk() {
  if (!S.me.admin || S.sample) return bar('Chỉnh hàng loạt', 'more') + '<div class="wrap pad"><p class="notice">Chỉ người quản lý mới dùng được chức năng này.</p></div>';
  const M = S.M, b = S.bk, F = BK_FIELDS.find((x) => x[0] === b.field) || BK_FIELDS[0];
  const list = bkMatches();
  if (!b.sel || b.selKey !== JSON.stringify([b.field, b.onlyEmpty, b.gen, b.chi, b.sex, b.scope])) { b.sel = new Set(list.map((p) => p.id)); b.selKey = JSON.stringify([b.field, b.onlyEmpty, b.gen, b.chi, b.sex, b.scope]); }
  const used = {}; S.list.forEach((p) => { const v = p[b.field]; if (v && typeof v === 'string') used[v] = (used[v] || 0) + 1; });
  const sugg = Object.entries(used).sort((x, y) => y[1] - x[1]).slice(0, 6);
  const sons = M.rootSons.filter((x) => x.sex !== 'F');
  const valInput = F[2] === 'hv' ? `<select id="bkVal">${Object.entries(Core.HV).map(([k, v]) => `<option value="${k}" ${b.val === k ? 'selected' : ''}>${v}</option>`).join('')}</select>`
    : F[2] === 'living' ? `<select id="bkVal"><option value="dead" ${b.val !== 'alive' ? 'selected' : ''}>Đã mất</option><option value="alive" ${b.val === 'alive' ? 'selected' : ''}>Còn sống</option></select>`
    : `<input id="bkVal" value="${esc(b.val || '')}" placeholder="Gõ giá trị, ví dụ: Hiệp Lực, Ninh Giang, Hải Dương" autocomplete="off">`;
  return bar('Chỉnh hàng loạt', 'more') + `<div class="wrap pad">
    <section class="card form" style="padding:16px;gap:10px">
      <label>1. Chọn thông tin cần điền<select id="bkField">${BK_FIELDS.map(([k, n]) => `<option value="${k}" ${b.field === k ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
      <label>2. Giá trị mới${valInput}</label>
      ${F[2] === 'text' && sugg.length ? `<div class="acts2">${sugg.map(([v]) => `<button class="pill" style="border:0;min-height:36px;cursor:pointer" data-act="bkuse" data-v="${esc(v)}">${esc(v)}</button>`).join('')}</div>` : ''}
      <div class="small muted">3. Lọc người cần điền</div>
      <label class="chk"><input type="checkbox" id="bkEmpty" ${b.onlyEmpty ? 'checked' : ''}> ${F[2] === 'living' ? 'Chỉ người đang ghi “còn sống”' : 'Chỉ người chưa có thông tin này'}</label>
      <div class="two"><label>Đời<select id="bkGen"><option value="">Tất cả</option>${Array.from({ length: M.maxGen }, (_, i) => `<option value="${i + 1}" ${+b.gen === i + 1 ? 'selected' : ''}>Đời ${Core.roman(i + 1)}</option>`).join('')}</select></label>
      <label>Chi<select id="bkChi"><option value="">Tất cả</option>${(M.chiHeads || []).map((h) => `<option value="${h.no}" ${+b.chi === h.no ? 'selected' : ''}>${esc(chiName(h.no))} · ${esc(h.head.name.split(' ').pop())}</option>`).join('')}</select></label></div>
      <div class="two"><label>Giới tính<select id="bkSex"><option value="">Tất cả</option><option value="M" ${b.sex === 'M' ? 'selected' : ''}>Nam</option><option value="F" ${b.sex === 'F' ? 'selected' : ''}>Nữ</option></select></label>
      <label>Phạm vi<select id="bkScope"><option value="">Tất cả mọi người</option><option value="family" ${b.scope === 'family' ? 'selected' : ''}>Nội tộc + con rể</option><option value="noi" ${b.scope === 'noi' ? 'selected' : ''}>Nội tộc (gồm con dâu)</option><option value="blood" ${b.scope === 'blood' ? 'selected' : ''}>Chỉ huyết thống</option></select></label></div>
    </section>
    <section class="card" style="padding:10px 14px">
      <div class="sec-h" style="margin:4px 0 6px"><h2>${list.length} người phù hợp</h2><span><button class="link" data-act="bkall" data-v="1">Chọn hết</button> · <button class="link" data-act="bkall" data-v="0">Bỏ chọn</button></span></div>
      <div class="ppl">${list.map((p) => `<label class="prow bkrow"><input type="checkbox" class="bkc" data-id="${esc(p.id)}" ${b.sel.has(p.id) ? 'checked' : ''}>${avatar(p, 'sm')}<span style="flex:1"><span class="pname">${esc(dn(p))}</span><br><span class="pmeta">${esc([role(p), years(p), F[2] === 'living' ? '' : p[b.field] ? 'hiện: ' + (F[2] === 'hv' ? Core.HV[p[b.field]] : p[b.field]) : ''].filter(Boolean).join(' · '))}</span></span></label>`).join('') || '<p class="muted">Không còn ai cần điền. 🎉</p>'}</div>
    </section>
    <button class="btn block" data-act="bkapply" id="bkBtn">Áp dụng cho ${b.sel.size} người đã chọn</button>
    <p class="small muted">Mỗi thay đổi đều ghi vào Nhật ký chỉnh sửa, có thể khôi phục từng người.</p></div>`;
}
async function bkApply() {
  const b = S.bk, F = BK_FIELDS.find((x) => x[0] === b.field);
  const val = ($('#bkVal') || {}).value;
  if (F[2] === 'text' && !(val || '').trim()) return alertBox('Chưa có giá trị', '<p>Hãy gõ giá trị cần điền ở bước 2.</p>');
  const ids = [...b.sel].filter((id) => P(id)); if (!ids.length) return toast('Chưa chọn ai');
  const shown = F[2] === 'hv' ? Core.HV[val] : F[2] === 'living' ? (val === 'alive' ? 'Còn sống' : 'Đã mất') : val.trim();
  const ok = await confirmBox('Chỉnh hàng loạt', `<p>Điền <b>${esc(F[1])}: ${esc(shown)}</b> cho <b>${ids.length}</b> người?</p>`, 'Áp dụng');
  if (!ok) return;
  const d = $('#dlg'); d.innerHTML = `<h3>Đang lưu…</h3><div class="prog"><i id="ip"></i></div><p class="small muted" id="it">0/${ids.length}</p>`; d.classList.add('on'); $('#dlgScrim').classList.add('on'); d.onclick = null; $('#dlgScrim').onclick = null;
  let n = 0;
  try {
    await pool(ids, 5, async (id) => {
      const before = clean(P(id)); const after = clean(before); delete after._autoDead;
      if (F[2] === 'living') { after.living = val === 'alive'; if (after.living) after.death = null; }
      else after[b.field] = F[2] === 'hv' ? val : val.trim();
      await S.db.doc('people/' + id).set(after);
      await S.db.collection('log').add({ at: Date.now(), by: S.me.name || '', summary: F[1] + ' → ' + shown + ': ' + before.name + ' (hàng loạt)', pid: id, before, after });
      n++; $('#ip').style.width = (n * 100 / ids.length) + '%'; $('#it').textContent = n + '/' + ids.length;
    });
  } finally { d.classList.remove('on'); $('#dlgScrim').classList.remove('on'); }
  b.sel = null; b.val = F[2] === 'text' ? '' : b.val; toast('Đã cập nhật ' + n + ' người'); render();
}

/* ---------- Nhật ký ---------- */
function vLog() {
  let h = bar('Nhật ký chỉnh sửa', 'more') + '<div class="wrap pad">';
  h += S.logs.length ? `<section class="card" style="padding:4px 14px">${S.logs.map((l) => `<div class="prow" style="align-items:flex-start"><span style="flex:1"><span class="pname">${esc(l.summary)}</span><br><span class="pmeta">${esc(whoName(l.by))} · ${new Date(l.at).toLocaleString('vi-VN')}</span></span>${l.pid && l.restorable !== false ? `<button class="btn ghost" data-act="restore" data-id="${esc(l.id)}">Khôi phục</button>` : ''}</div>`).join('')}</section>` : '<section class="card"><p class="muted" style="margin:0">Chưa có chỉnh sửa nào.</p></section>';
  return h + '<p class="small muted">“Khôi phục” đưa thông tin người đó về trạng thái trước lần sửa.</p></div>';
}

/* ---------- Cài đặt ---------- */
function vCaidat() {
  const cur = document.body.className.replace('t-', ''), big = ls.get('gp-big', false);
  let h = bar('Cài đặt', 'more') + `<div class="wrap pad"><section class="card"><div class="sec-h"><h2>Màu giao diện</h2></div><div class="sw" role="group" aria-label="Màu giao diện">${THEMES.map(([k, n, a, b]) => `<button data-act="theme" data-v="${k}" aria-pressed="${cur === k}"><i style="background:linear-gradient(135deg,${a} 50%,${b} 50%)"></i>${n}</button>`).join('')}</div><p class="small muted">Màu chỉ đổi trên máy của bạn.</p></section>
    <section class="card form" style="padding:16px"><label class="chk"><input type="checkbox" id="optBig" ${big ? 'checked' : ''}> Chữ to, dễ đọc</label></section>
    ${ls.get('gp-who', null) && P(ls.get('gp-who', null).id) ? `<section class="card"><div class="sec-h"><h2>Bạn đã khai báo là</h2></div><p style="margin:0 0 10px"><b>${esc(P(ls.get('gp-who', null).id).name)}</b></p><button class="btn ghost" data-act="who-out">Khai báo lại / người khác dùng máy này</button></section>` : ''}
    <section class="card"><div class="sec-h"><h2>Tài khoản</h2></div>${S.me.signedIn ? `<p style="margin:0 0 10px">Đang đăng nhập: <b>${esc(S.me.name)}</b>${S.me.admin ? ' · <span class="pill ok">Quản lý</span>' : ''}</p><button class="btn ghost" data-act="logout">Đăng xuất</button>` : `<p class="muted" style="margin:0 0 10px">Đăng nhập để xác nhận, đề xuất sửa, hoặc quản lý gia phả.</p><button class="btn" data-act="login">Đăng nhập Google</button>`}</section>`;
  if (S.me.owner) h += `<section class="card"><div class="sec-h"><h2>Người cùng quản lý</h2></div><p class="small muted" style="margin-top:0">Những Gmail này được sửa trực tiếp và duyệt đề xuất.</p><div class="ppl">${(S.admins || []).map((em) => `<div class="prow"><span style="flex:1;word-break:break-all">${esc(em)}</span><button class="btn ghost" data-act="admin-del" data-v="${esc(em)}">Bỏ</button></div>`).join('') || '<p class="muted small">Chưa có ai.</p>'}</div><form class="form" style="padding:0;margin-top:10px" data-form="admin"><label>Thêm Gmail<input name="email" type="email" inputmode="email" placeholder="ten@gmail.com" required></label><button class="btn">Thêm người quản lý</button></form></section>`;
  if (S.me.admin && !S.sample) h += `<section class="card"><div class="sec-h"><h2>Ảnh đầu trang chủ</h2></div><p class="small muted" style="margin-top:0">Ảnh nhà thờ họ, từ đường, mộ tổ… tối đa 4 ảnh, tự chuyển như trình chiếu. Ảnh ngang đẹp nhất.</p><div class="hdrg">${HDRK.map((k, i) => S.photos[k] ? `<div class="hdrc"><img src="${S.photos[k]}" alt="Ảnh ${i + 1}"><button class="btn ghost" data-act="hdr-del" data-id="${k}">Xoá</button></div>` : `<button class="hdrc add" data-act="hdr-add" data-id="${k}">＋<br><span class="small">Thêm ảnh ${i + 1}</span></button>`).join('')}</div></section>`;
  if (S.me.admin && !S.sample) {
    const st = S.settings;
    h += `<section class="card"><div class="sec-h"><h2>Thông tin dòng họ</h2></div><form class="form" style="padding:0" data-form="settings">
      <label>Tên hiển thị<input name="title" value="${esc(st.title || FAM.title)}"></label>
      <label>Dòng họ (dùng trong văn khấn)<input name="hoKhan" value="${esc(st.hoKhan || 'họ Phạm')}"></label>
      <label>Người đứng khấn<input name="nguoiKhan" value="${esc(st.nguoiKhan || '')}" placeholder="ví dụ: Phạm Minh Hoàng"></label>
      <label>Địa chỉ nhà (dùng trong văn khấn)<input name="diaChi" value="${esc(st.diaChi || '')}" placeholder="ví dụ: thôn …, xã Hiệp Lực, huyện Ninh Giang, tỉnh Hải Dương"></label>
      <label>Thủy tổ (gốc của phả đồ)<select name="rootId">${personOptions(st.rootId || '', 'Tự động chọn')}</select></label>
      <label>Màu mặc định cho người mới mở<select name="defaultTheme">${THEMES.map(([k, n]) => `<option value="${k}" ${(st.defaultTheme || 'do') === k ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
      <div class="two"><label>Ghi “Cụ ông / Cụ bà” cho đời từ I đến<select name="titleGen">${[0, 1, 2, 3, 4, 5].map((n) => `<option value="${n}" ${(st.titleGen == null ? 3 : +st.titleGen) === n ? 'selected' : ''}>${n ? 'Đời ' + Core.roman(n) : 'Không ghi'}</option>`).join('')}</select></label>
      <label>Cách tính ngày lễ 3, 7, 49, 100 ngày<select name="tangCount"><option value="incl" ${S.settings.tangCount !== 'excl' ? 'selected' : ''}>Tính cả ngày mất (ngày mất là ngày thứ 1)</option><option value="excl" ${S.settings.tangCount === 'excl' ? 'selected' : ''}>Không tính ngày mất (cộng đủ số ngày)</option></select></label>
      <p class="small muted" style="margin:-6px 0 4px">Ví dụ mất ngày 18/12: cách thứ nhất lễ 7 ngày là 24/12, lễ 49 ngày là 4/2; cách thứ hai lễ 7 ngày là 25/12, lễ 49 ngày là 5/2. Mỗi địa phương một lệ, chọn theo lệ của họ.</p>
      <label>Chế độ xem mặc định khi mở app<select name="ngoaiMode"><option value="quiet" ${S.settings.ngoaiMode !== 'show' ? 'selected' : ''}>Nội tộc (con cháu dòng nội và con dâu)</option><option value="show" ${S.settings.ngoaiMode === 'show' ? 'selected' : ''}>Cả nội tộc và ngoại tộc</option></select></label>
      <p class="small muted" style="margin:-6px 0 4px">Ở chế độ Nội tộc: trang chủ, ngày giỗ, lễ sau tang, phả đồ và sách in chỉ tính nội tộc. Con cháu bên ngoại vẫn tra được trong “Họ hàng của tôi” và ô tìm kiếm. Mỗi người có thể tự bấm nút “Nội tộc / Cả ngoại tộc” ở đầu trang chủ.</p>
      <label>Trưởng họ (nếu có trong gia phả này)<select name="truongHo">${personOptions(st.truongHo || '', 'Không có trong gia phả này')}</select></label>
      <div class="two"><label>Hoặc ghi tên trưởng họ<input name="truongHoName" value="${esc(st.truongHoName || '')}" placeholder="Ví dụ: Ông Phạm Văn A"></label><label>Ghi chú<input name="truongHoNote" value="${esc(st.truongHoNote || '')}" placeholder="Ngành 1, thôn…, điện thoại"></label></div>
      <label>Trưởng ngành<select name="truongNganh">${personOptions(st.truongNganh || '', 'Tự động theo dòng trưởng' + (S.M.truongNganhAuto && S.M.truongNganh ? ' (' + S.M.truongNganh.name + ')' : ''))}</select></label>
      ${(S.M.chiHeads || []).map((h) => { const t = S.M.truongChi[h.no] || {}; return `<label>Trưởng ${esc(chiName(h.no).toLowerCase())}<select name="truongChi${h.no}">${personOptions((st.truongChi || {})[h.no] || '', 'Tự động' + (t.auto && t.p ? ' (' + t.p.name + ')' : ''))}</select></label>`; }).join('')}
      <label>Chia chi từ đời<select name="chiGen">${[2, 3, 4, 5].map((n) => `<option value="${n}" ${chiGen() === n ? 'selected' : ''}>Đời ${Core.roman(n)}${n === 2 ? ' (các con trai của cụ thủy tổ)' : ''}</option>`).join('')}</select></label>
      <p class="small muted" style="margin:-6px 0 4px">Mỗi con trai ở đời này lập một chi. Chi 1 (chi trưởng) là dòng con trai trưởng, chi 2 là con trai thứ hai… xếp theo “Con thứ”, không có thì theo năm sinh. Con gái không lập chi, con dâu thuộc chi của chồng. Muốn đổi số chi, mở hồ sơ ông tổ chi → Sửa → Số chi.</p>
      <label>Người không có năm sinh, coi như đã mất: đời I đến<select name="deadGen">${[0, 1, 2, 3, 4].map((n) => `<option value="${n}" ${(st.deadGen == null ? 3 : +st.deadGen) === n ? 'selected' : ''}>${n ? 'Đời ' + Core.roman(n) : 'Không áp dụng'}</option>`).join('')}</select></label></div>
      <label class="chk"><input type="checkbox" name="hideLiving" ${st.hideLiving ? 'checked' : ''}> Ẩn ngày sinh của người còn sống với người xem</label>
      <button class="btn">Lưu cài đặt</button></form></section>`;
  }
  return h + '</div>';
}

/* ---------- Chi tiết một người ---------- */
function factsOf(p) {
  const l = Core.lunarOfDeath(p), g = !p.living ? Core.nextGio(p) : null, age = Core.ageAm(p);
  const facts = [];
  if (p.tenHuy) facts.push(['Tên húy', p.tenHuy]);
  if (p.tenTu) facts.push(['Tên tự / hiệu', p.tenTu]);
  if (p.nick) facts.push(['Tên thường gọi', p.nick]);
  const qq = queOf(p); if (qq) facts.push(['Quê quán', qq.text + (qq.from ? ' (theo ' + qq.from + ')' : '')]);
  if (p.place && !hidden(p)) facts.push(['Nơi sinh', p.place]);
  if (p.addr && !hidden(p)) facts.push(['Nơi ở', p.addr]);
  const ed = Core.eduText(p); if (ed && !hidden(p)) facts.push(['Học vấn', ed.text + (ed.auto ? ' (tự tính theo năm sinh)' : '')]);
  const jb = Core.jobText(p); if (jb) facts.push(['Nghề nghiệp', jb.text + (p.workPlace ? ' · ' + p.workPlace : '') + (jb.auto ? ' (tự tính)' : '')]);
  if (p.birth && p.birth.y) facts.push(['Sinh', hidden(p) ? 'Đã ẩn' : Core.fmtDate(p.birth) + (Core.lunarText(p.birth) ? '\nÂm lịch: ' + Core.lunarText(p.birth) : '')]);
  if (!p.living) facts.push(['Mất', (p.death && p.death.y ? Core.fmtDate(p.death) : 'Đã mất, chưa rõ năm') + (age ? ' · hưởng thọ ' + age + ' tuổi' : '') + (p.death && Core.lunarText(p.death) ? '\nÂm lịch: ' + Core.lunarText(p.death) : '')]);
  if (l) facts.push(['Ngày giỗ', l.d + ' tháng ' + Core.thangTen(l.m) + ' âm lịch' + (g ? '\nLần tới: ' + g.solar.d + '/' + g.solar.m + '/' + g.solar.y + ' dương lịch' : '')]);
  const tm = !hidden(p) ? tuoiMenh(p) : ''; if (tm) facts.push(['Tuổi, mệnh', tm]);
  if (p.phone && !hidden(p)) facts.push(['Điện thoại', p.phone]);
  if (p.burial) facts.push(['An táng', p.burial]);
  if (p.note && !hidden(p)) facts.push(['Ghi chú', p.note]);
  return facts;
}
function personSheet(id) {
  const p = P(id); if (!p) return;
  try { hlChart(id); } catch (e) {}
  const M = S.M, l = Core.lunarOfDeath(p), g = !p.living ? Core.nextGio(p) : null;
  const fa = P(p.fatherId), mo = P(p.motherId), sps = (p.spouses || []).map(P).filter(Boolean), kids = M.sortKids(M.kidsOf[p.id] || []);
  const cb = confirmsBy()[p.id], age = Core.ageAm(p);
  const relBtn = (x) => `<button data-act="person" data-id="${esc(x.id)}">${avatar(x, 'sm')}${esc(dn(x))}</button>`;
  const facts = factsOf(p);
  const alb = safeUrl(p.album);
  const canSug = S.me.canWrite && !S.sample && S.db;
  openSheet(`<div class="det"><div style="display:flex;gap:14px;align-items:center">${avatar(p, 'lg')}<div><div class="pmeta">${esc(role(p))}</div><h2>${esc(dn(p))}</h2><div class="pmeta">${esc(years(p))}${cb ? ` · <span class="pill ok">✓ ${cb.size} người xác nhận</span>` : ''}</div></div></div>
    <dl class="facts" style="margin-top:16px">${facts.map(([k, v]) => `<dt>${esc(k)}</dt><dd style="white-space:pre-line">${esc(v)}</dd>`).join('')}</dl>
    ${fa || mo ? `<h3 class="small muted" style="margin:18px 0 8px">Cha mẹ</h3><div class="rel">${[fa, mo].filter(Boolean).map(relBtn).join('')}</div>` : ''}
    ${sps.length ? `<h3 class="small muted" style="margin:18px 0 8px">${p.sex === 'F' ? 'Chồng' : 'Vợ'}</h3><div class="rel">${sps.map((x) => { const m = (p.marriage || {})[x.id] || (x.marriage || {})[p.id]; return relBtn(x).replace('</button>', m ? `<small class="muted" style="margin-left:4px">· cưới ${esc(Core.fmtDate(m))}</small></button>` : '</button>'); }).join('')}</div>` : ''}
    ${kids.length ? `<h3 class="small muted" style="margin:18px 0 8px">Con (${kids.length})</h3><div class="rel">${kids.map(relBtn).join('')}</div>` : ''}
    ${(() => { if (p.living || tangMilestones(p).length || !S.me.admin) return ''; const d = p.death, ld = p.lunarDeath; const why = !d && !ld ? 'chưa có ngày mất' : d && d.approx ? 'ngày mất đang ghi là “khoảng”' : d && (!d.d || !d.m) ? 'ngày mất thiếu ngày hoặc tháng (đang ghi: ' + [d.d, d.m, d.y].filter(Boolean).join('/') + ')' : ld && !ld.y ? 'chỉ có ngày giỗ âm ' + ld.d + '/' + ld.m + ', thiếu năm mất' : 'ngày mất chưa đọc được'; return `<p class="note">Chưa tính được lễ 3, 7, 49, 100 ngày: ${esc(why)}. Bấm Sửa, ghi Ngày mất đủ ngày/tháng/năm (ví dụ 20/12/2026) rồi Lưu.</p>`; })()}
    ${(() => { const ms = tangMilestones(p); const t0 = d0(new Date()); if (!ms.length || ms[ms.length - 1].date < new Date(t0.getTime() - 30 * DAY)) return ''; return `<h3 class="small muted" style="margin:18px 0 8px">Các lễ sau tang</h3>${ms.map((e, i) => `<button class="evr ${e.date < t0 ? 'past' : 'k-tang'}" data-act="vktang" data-id="${esc(p.id)}" data-i="${i}"><span class="evd"><b>${e.date.getDate()}/${e.date.getMonth() + 1}</b><small>${e.date.getFullYear()}</small></span><span style="flex:1"><span class="pname">${esc(e.title)}</span><br><span class="pmeta">${e.date < t0 ? 'Đã qua' : WD[e.date.getDay()]}</span></span></button>`).join('')}`; })()}
    ${alb ? `<a class="btn ghost" style="margin-top:16px;text-decoration:none" href="${esc(alb)}" target="_blank" rel="noopener">${I.photo} Xem album ảnh</a>` : ''}
    ${safeUrl(p.fb) ? `<a class="btn ghost" style="margin-top:16px;text-decoration:none" href="${esc(safeUrl(p.fb))}" target="_blank" rel="noopener">Facebook</a>` : ''}
    <div class="acts2" style="margin-top:20px">
      ${l ? `<button class="btn ghost" data-act="vkgio" data-id="${esc(p.id)}">📜 Văn khấn, chuẩn bị giỗ</button><button class="btn ghost" data-act="ics-one" data-id="${esc(p.id)}">${I.cal} Thêm ngày giỗ vào lịch</button>` : ''}
      <button class="btn ghost" data-act="xh-with" data-id="${esc(p.id)}">${I.users} Xưng hô</button>
      <button class="btn ghost" data-act="hh-of" data-id="${esc(p.id)}">Họ hàng của người này</button>
      <button class="btn ghost" data-act="chart-from" data-id="${esc(p.id)}">Sơ đồ quanh người này</button><button class="btn ghost" data-act="pr-person" data-id="${esc(p.id)}">In hồ sơ</button>
    </div>
    ${S.me.admin && !S.sample ? `<div class="acts2" style="margin-top:10px"><button class="btn" data-act="edit" data-id="${esc(p.id)}">Sửa thông tin</button><button class="btn ghost" data-act="add-child" data-id="${esc(p.id)}">${I.plus} Thêm con</button><button class="btn ghost" data-act="add-spouse" data-id="${esc(p.id)}">${I.plus} Thêm ${p.sex === 'F' ? 'chồng' : 'vợ'}</button>${p.living ? `<button class="btn ghost" data-act="markdead" data-id="${esc(p.id)}">✝ Đánh dấu đã mất</button>` : ''}<button class="btn ghost" data-act="photo" data-id="${esc(p.id)}">${I.photo} ${S.photos[p.id] ? 'Đổi ảnh' : 'Thêm ảnh'}</button><button class="btn ghost" data-act="merge" data-id="${esc(p.id)}">Gộp người trùng</button><button class="btn ghost" data-act="del" data-id="${esc(p.id)}">Xóa</button></div>`
      : canSug ? `<div class="acts2" style="margin-top:10px"><button class="btn ok" data-act="confirm" data-id="${esc(p.id)}">${I.check} Thông tin đúng</button><button class="btn" data-act="suggest" data-id="${esc(p.id)}">Đề xuất sửa</button><button class="btn ghost" data-act="suggest-child" data-id="${esc(p.id)}">${I.plus} Bổ sung con</button></div>` : S.db && !S.sample && !S.me.signedIn ? `<div class="notice" style="margin-top:14px">Thông tin này đúng hay cần sửa? Đăng nhập để xác nhận hoặc đề xuất sửa.<div class="acts2" style="margin-top:10px"><button class="btn" data-act="login">Đăng nhập Google</button></div></div>` : ''}
  </div>`);
}

/* ---------- Biểu mẫu ---------- */
const REL = [['con', 'Con của'], ['vochong', 'Vợ / chồng của'], ['chame', 'Cha / mẹ của'], ['anhem', 'Anh, chị, em ruột của'], ['', 'Chưa nối với ai']];
function linkBoxHtml(ctx) {
  const rel = ctx.rel != null ? ctx.rel : (ctx.spouseOf ? 'vochong' : ctx.fatherId || ctx.motherId ? 'con' : S.list.length ? 'con' : '');
  const of = ctx.of || ctx.spouseOf || (ctx.fatherId && P(ctx.fatherId) ? ctx.fatherId : '') || (ctx.motherId && P(ctx.motherId) ? ctx.motherId : '');
  return `<div class="linkbox"><div class="small" style="font-weight:700">Nối vào phả đồ</div>
    <div class="two"><label>Người này là<select name="rel" id="lkRel">${REL.map(([k, n]) => `<option value="${k}" ${rel === k ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
    <div id="lkWho">${linkWhoHtml(of)}</div></div>
    <div id="lkExtra">${linkExtraHtml(rel, of)}</div></div>`;
}
function linkWhoHtml(of) {
  const q = P(of);
  if (q) return `<label>Ai<span class="pickp" style="padding:4px 4px 4px 6px">${avatar(q, 'sm')}<span style="flex:1;font-size:.9rem;color:var(--ink)"><b>${esc(dn(q))}</b></span><button type="button" class="btn ghost" data-act="lkclear" style="min-height:36px;padding:0 10px">Đổi</button></span><input type="hidden" name="linkId" value="${esc(q.id)}"></label>`;
  return `<label>Ai<input id="lkq" type="search" autocomplete="off" placeholder="Gõ tên người đã có"><input type="hidden" name="linkId" value=""></label><div class="sugg" id="lks"></div>`;
}
function linkExtraHtml(rel, of) {
  const q = P(of); if (!q) return '';
  const sps = (q.spouses || []).map(P).filter(Boolean);
  if (rel === 'con') {
    if (!sps.length) return `<p class="small muted" style="margin:6px 0 0">Sẽ là con của ${esc(dn(q))}.</p>`;
    return `<label style="margin-top:8px">${q.sex === 'F' ? 'Cha' : 'Mẹ'} là<select name="linkOther">${sps.map((x) => `<option value="${esc(x.id)}">${esc(dn(x))}</option>`).join('')}<option value="">Không rõ</option></select></label>`;
  }
  if (rel === 'vochong') return `<label style="margin-top:8px">Ngày cưới (nếu biết)<input name="marNew" placeholder="ngày/tháng/năm hoặc chỉ năm"></label><p class="small muted" style="margin:4px 0 0">Sẽ là ${q.sex === 'F' ? 'chồng' : 'vợ'} của ${esc(dn(q))} và hiện trong cây của nhà đó.</p>`;
  if (rel === 'chame') return `<p class="small muted" style="margin:6px 0 0">Sẽ là ${q.fatherId && q.motherId ? '' : 'cha hoặc mẹ (theo giới tính bên dưới) '}của ${esc(dn(q))}.${q.fatherId && q.motherId ? ' Người này đã có đủ cha mẹ, kiểm tra lại nhé.' : ''}</p>`;
  if (rel === 'anhem') return `<p class="small muted" style="margin:6px 0 0">Sẽ có cùng cha mẹ với ${esc(dn(q))}.</p>`;
  return '';
}
function personForm(mode, p, ctx) {
  // mode: edit | add | suggest | suggest-add
  p = p || { name: '', sex: 'M', living: true };
  const d2 = (o) => (o ? Core.fmtDate(o).replace('khoảng ', '~') : '');
  const titleTxt = { edit: 'Sửa thông tin', add: 'Thêm người', suggest: 'Đề xuất sửa thông tin', 'suggest-add': 'Đề xuất thêm người' }[mode];
  openSheet(`<form class="form" data-form="person" data-mode="${mode}" data-id="${esc(p.id || '')}" data-ctx="${esc(JSON.stringify(ctx || {}))}">
    <h2 class="serif" style="margin:6px 0 0">${titleTxt}</h2>${ctx && ctx.label ? `<p class="muted small" style="margin:0">${esc(ctx.label)}</p>` : ''}
    ${mode === 'add' || mode === 'suggest-add' ? linkBoxHtml(ctx || {}) : ''}
    <label>Họ và tên<input name="name" value="${esc(p.name)}" required autocomplete="off"></label>
    <div class="two"><label>Giới tính<select name="sex"><option value="M" ${p.sex !== 'F' ? 'selected' : ''}>Nam</option><option value="F" ${p.sex === 'F' ? 'selected' : ''}>Nữ</option></select></label>
    <label>Con thứ<input name="order" inputmode="numeric" value="${esc(p.order || '')}" placeholder="1, 2, 3…"></label></div>
    ${p.id && S.M.gen[p.id] === chiGen() && S.M.blood.has(p.id) && p.sex !== 'F' ? `<label>Số chi (ông tổ chi; để trống thì tự tính, hiện là chi ${S.M.chi[p.id] ?? '?'})<input name="chiNo" inputmode="numeric" value="${esc(p.chiNo || '')}" placeholder="1, 2, 3…"></label>` : ''}
    <div class="two"><label>Tên húy<input name="tenHuy" value="${esc(p.tenHuy || '')}"></label><label>Tên tự / hiệu<input name="tenTu" value="${esc(p.tenTu || '')}"></label></div>
    <label>Số điện thoại / Zalo (khi người đó đồng ý)<input name="phone" inputmode="tel" value="${esc(p.phone || '')}"></label>
    <div class="two"><label>Tên thường gọi<input name="nick" value="${esc(p.nick || '')}"></label><label>Nghề nghiệp<input name="job" value="${esc(p.job || '')}"></label></div>
    <div class="two"><label>Quê quán<input name="queQuan" value="${esc(p.queQuan || '')}" placeholder="để trống: theo cha ông"></label><label>Nơi sinh<input name="place" value="${esc(p.place || '')}"></label></div>
    <div class="two"><label>Trình độ học vấn${(() => { const a = Core.autoSchool(p); return a ? ' <span class="small" style="color:var(--ok)">(tự tính: ' + esc(a.label) + ')</span>' : ''; })()}<select name="hocVan"><option value="">— Tự tính theo tuổi —</option>${Object.entries(Core.HV).map(([k, v]) => `<option value="${k}" ${p.hocVan === k ? 'selected' : ''}>${v}</option>`).join('')}</select></label><label>Học đến lớp<input name="lopHoc" value="${esc(p.lopHoc || '')}" placeholder="ví dụ 3, 7/10, 12/12"></label></div>
    <label>Trường<input name="truong" value="${esc(p.truong || '')}" placeholder="ví dụ: Đại học Thương Mại"></label>
    <label>Địa chỉ hiện nay (xã/phường, huyện, tỉnh)<input name="addr" value="${esc(p.addr || '')}" placeholder="ví dụ: Hiệp Lực, Ninh Giang, Hải Dương"></label>
    <label>Ngày sinh (dương lịch)<input name="birth" value="${esc(d2(p.birth))}" placeholder="ngày/tháng/năm hoặc chỉ năm"></label>
    <label class="chk"><input type="checkbox" name="dead" id="fDead" ${!p.living ? 'checked' : ''}> Đã mất <span class="small muted">(không tích nghĩa là còn sống)</span></label>
    <div id="deathBox" class="form" style="padding:0;gap:12px;${p.living ? 'display:none' : ''}"><p class="small muted" style="margin:0">Không biết năm mất thì chỉ cần tích “Đã mất”, để trống các ô dưới.</p>
    <label>Ngày mất (dương lịch)<input name="death" value="${esc(d2(p.death))}" placeholder="ngày/tháng/năm"></label>
    <label>Ngày mất âm lịch (ngày/tháng/năm)<input name="lunarDeath" value="${p.lunarDeath ? p.lunarDeath.d + '/' + p.lunarDeath.m + (p.lunarDeath.y ? '/' + p.lunarDeath.y : '') : ''}" placeholder="ví dụ 6/9/2010 — có năm thì app tự tính ngày dương"></label>
    <label>Nơi an táng<input name="burial" value="${esc(p.burial || '')}"></label>
    </div>
    <div class="two"><label>Cha<select name="fatherId">${personOptions(p.fatherId || (ctx && ctx.fatherId) || '', '— Không rõ —')}</select></label>
    <label>Mẹ<select name="motherId">${personOptions(p.motherId || (ctx && ctx.motherId) || '', '— Không rõ —')}</select></label></div>
    ${(p.spouses || []).map(P).filter(Boolean).map((x) => `<label>Ngày cưới với ${esc(dn(x))}<input name="mar_${esc(x.id)}" value="${esc(d2((p.marriage || {})[x.id]))}" placeholder="ngày/tháng/năm hoặc chỉ năm"></label>`).join('')}
    <label>Link album ảnh (Google Photos)<input name="album" type="url" inputmode="url" value="${esc(p.album || '')}" placeholder="https://photos.app.goo.gl/…"></label>
    <label>Link Facebook<input name="fb" type="url" inputmode="url" value="${esc(p.fb || '')}" placeholder="https://facebook.com/…"></label>
    <label>Ghi chú, tiểu sử<textarea name="note">${esc(p.note || '')}</textarea></label>
    ${mode.startsWith('suggest') ? '<label>Lời nhắn cho người duyệt<input name="msg" placeholder="Ví dụ: theo lời bác Hải kể"></label>' : ''}
    <div class="acts2"><button type="button" class="btn ghost" data-act="close">Hủy</button><button class="btn">${mode.startsWith('suggest') ? 'Gửi đề xuất' : 'Lưu'}</button></div></form>`);
}
function readForm(f) {
  const v = (n) => (f.elements[n] ? f.elements[n].value.trim() : '');
  const living = !f.elements.dead.checked;
  const ld = v('lunarDeath').match(/(\d{1,2})\D+(\d{1,2})(?:\D+(\d{3,4}))?/);
  return {
    name: v('name'), sex: v('sex'), order: +v('order') || 0, chiNo: +v('chiNo') || 0, tenHuy: v('tenHuy'), tenTu: v('tenTu'), nick: v('nick'), phone: v('phone'), job: v('job'), place: v('place'), addr: v('addr'), queQuan: v('queQuan'), hocVan: v('hocVan'), lopHoc: v('lopHoc'), truong: v('truong'),
    birth: Core.parseDateText(v('birth')), death: living ? null : Core.parseDateText(v('death')), living,
    lunarDeath: !living && ld && +ld[1] <= 30 && +ld[2] <= 12 ? Object.assign({ d: +ld[1], m: +ld[2] }, ld[3] ? { y: +ld[3] } : {}) : null,
    burial: v('burial'), fatherId: v('fatherId') || null, motherId: v('motherId') || null, album: safeUrl(v('album')), fb: /^https:\/\/([a-z]+\.)?(facebook\.com|fb\.com|fb\.me)\//i.test(v('fb')) ? safeUrl(v('fb')) : '', note: v('note'),
  };
}
function lunarFirst(o) { // ngày âm có năm là chuẩn: tính lại ngày dương
  if (o.lunarDeath && o.lunarDeath.y) { const s = Core.lunar2solar(o.lunarDeath.d, o.lunarDeath.m, o.lunarDeath.y, 0); if (s) o.death = { d: s.d, m: s.m, y: s.y }; }
  return o;
}
function readMarriage(f, p) {
  const m = Object.assign({}, p.marriage || {});
  [...f.elements].forEach((el) => { if (el.name && el.name.startsWith('mar_')) { const id = el.name.slice(4), v = Core.parseDateText(el.value); if (v) m[id] = v; else delete m[id]; } });
  return m;
}
const clean = (o) => JSON.parse(JSON.stringify(o));

/* ---------- Ghi dữ liệu ---------- */
async function writeLog(summary, pid, before, after) {
  if (!S.db) return;
  try { await S.db.collection('log').add({ at: Date.now(), by: S.me.name || S.me.email || '', summary, pid: pid || null, before: before ? clean(before) : null, after: after ? clean(after) : null }); } catch (e) {}
}
async function savePerson(p, summary) {
  const before = S.M.byId[p.id] ? clean(S.M.byId[p.id]) : null;
  const doc = clean(p); delete doc._autoDead;
  await S.db.doc('people/' + p.id).set(doc);
  await writeLog(summary || (before ? 'Sửa ' : 'Thêm ') + p.name, p.id, before, doc);
}
async function linkSpouse(a, b) {
  for (const [x, y] of [[a, b], [b, a]]) {
    const px = clean(P(x)); px.spouses = Array.from(new Set([...(px.spouses || []), y]));
    await S.db.doc('people/' + x).set(px);
  }
}
async function addSuggestion(item) {
  const ref = S.db.doc('suggestions/' + S.me.id);
  const snap = await ref.get();
  const items = snap.exists ? (snap.data().items || []).slice() : [];
  items.push(Object.assign({ id: Core.uid(), at: Date.now(), status: 'pending' }, item));
  await ref.set({ name: S.me.name || 'Họ hàng', items: items.slice(-300) });
}
async function setItemStatus(uid, itemId, status) {
  const ref = S.db.doc('suggestions/' + uid), snap = await ref.get();
  if (!snap.exists) return;
  const items = (snap.data().items || []).map((it) => (it.id === itemId ? Object.assign({}, it, { status }) : it));
  await ref.set(Object.assign({}, snap.data(), { items }));
}
function guard(fn) { return async (...a) => { try { await fn(...a); } catch (e) { console.error(e); alertBox('Không lưu được', `<p>${esc(e && e.code === 'quota_exceeded' ? 'Kho dữ liệu đã đầy.' : e && (e.code === 'invalid_argument' || e.code === 'permission-denied') ? (S.me.signedIn ? 'Tài khoản của bạn chưa có quyền ghi dữ liệu này.' : 'Bạn cần đăng nhập Google trước.') : 'Có lỗi kết nối, vui lòng thử lại.')}</p>`); } }; }

/* ---------- Nhập / xuất ---------- */
function loadScript(src) { return new Promise((res, rej) => { if (document.querySelector(`script[src="${src}"]`)) return res(); const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
async function saveFile(name, data) {
  try {
    const type = /\.ics$/.test(name) ? 'text/calendar' : /\.pdf$/.test(name) ? 'application/pdf' : /\.zip$/.test(name) ? 'application/zip' : /\.xlsx$/.test(name) ? 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' : 'application/octet-stream';
    const blob = data instanceof Blob ? data : new Blob([data], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    toast('Đã tạo tệp ' + name); return true;
  } catch (e) { toast('Chưa lưu được tệp'); return false; }
}
async function resizePhoto(blob, size = 256) {
  let img;
  try { img = await createImageBitmap(blob); }
  catch (e) { img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = URL.createObjectURL(blob); }); }
  const w = img.width, h = img.height, sz = Math.min(w, h), c = document.createElement('canvas');
  c.width = c.height = size;
  c.getContext('2d').drawImage(img, (w - sz) / 2, (h - sz) / 2 * 0.6, sz, sz, 0, 0, size, size);
  return c.toDataURL('image/jpeg', 0.82);
}
async function doImport(file) {
  let text, images = {};
  if (/\.zip$/i.test(file.name) || file.type === 'application/zip') {
    toast('Đang mở file zip…', 30000);
    await loadScript('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js');
    const zip = await JSZip.loadAsync(file);
    const ged = Object.values(zip.files).find((f) => !f.dir && /\.ged$/i.test(f.name));
    if (!ged) { $('#toast').classList.remove('on'); return alertBox('Không thấy file gia phả', '<p>Trong file zip không có file .ged.</p>'); }
    text = Core.decodeGed(await ged.async('uint8array'));
    Object.values(zip.files).forEach((f) => { if (!f.dir && /\.(png|jpe?g|gif|webp)$/i.test(f.name)) images[f.name.split('/').pop()] = f; });
    $('#toast').classList.remove('on');
  } else text = Core.decodeGed(await file.arrayBuffer());
  const list = Core.parseGedcom(text);
  if (!list.length) return alertBox('Không đọc được file', '<p>File này không có dữ liệu người nào. Hãy chọn file .ged hoặc file .zip xuất từ MyFamilyTree.</p>');
  const M = Core.build(list);
  const withPhoto = list.filter((p) => p.photo && images[p.photo]);
  const ok = await confirmBox('Nhập gia phả', `<p>Tìm thấy <b>${list.length}</b> người, ${M.maxGen} đời${withPhoto.length ? `, <b>${withPhoto.length}</b> ảnh chân dung` : ''}.</p><p>Thủy tổ: <b>${esc(M.root ? M.root.name : '—')}</b> (có thể đổi trong Cài đặt).</p>${list.filter((p) => !M.gen[p.id]).length ? `<p class="small muted">${list.filter((p) => !M.gen[p.id]).length} người chưa nối được vào cây, sẽ nằm ở mục “Chưa xếp vào cây”.</p>` : ''}${!S.sample ? '<p><b>Lưu ý:</b> dữ liệu hiện có sẽ được thay bằng dữ liệu trong file này. Nên “Sao lưu” trước.</p>' : ''}`, 'Nhập ngay');
  if (!ok) return;
  const old = S.sample ? [] : S.list.slice();
  const total = list.length + old.length + withPhoto.length;
  let done = 0;
  const d = $('#dlg'); d.innerHTML = `<h3>Đang nhập…</h3><div class="prog"><i id="ip"></i></div><p class="small muted" id="it">0/${total}</p><p class="small muted">Đừng tắt trang cho đến khi xong.</p>`; d.classList.add('on'); $('#dlgScrim').classList.add('on'); d.onclick = null; $('#dlgScrim').onclick = null;
  const tick = () => { done++; $('#ip').style.width = (done * 100 / total) + '%'; $('#it').textContent = done + '/' + total; };
  try {
    await pool(old, 6, async (p) => { await S.db.doc('people/' + p.id).delete(); tick(); });
    await pool(list, 6, async (p) => { await S.db.doc('people/' + p.id).set(clean(p)); tick(); });
    await pool(withPhoto, 3, async (p) => { try { const blob = await images[p.photo].async('blob'); await S.db.doc('photos/' + p.id).set({ data: await resizePhoto(blob) }); } catch (e) {} tick(); });
    await S.db.doc('settings/main').set(Object.assign({}, S.settings, { rootId: null }));
    await writeLog('Nhập ' + list.length + ' người từ file ' + file.name, null, null, null);
    d.classList.remove('on'); $('#dlgScrim').classList.remove('on');
    toast('Đã nhập ' + list.length + ' người');
    go('home');
  } catch (e) { d.classList.remove('on'); $('#dlgScrim').classList.remove('on'); guard(() => { throw e; })(); }
}
/* ---------- Nhập gia phả từ Excel ---------- */
const XLSXLIB = 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';
const XCOL = { 'ma': 'code', 'ho va ten': 'name', 'ho ten': 'name', 'gioi tinh': 'sex', 'ma cha': 'f', 'ma me': 'm', 'ma vo/chong': 'sp', 'ma vo chong': 'sp', 'con thu': 'order', 'ngay sinh': 'birth', 'noi sinh': 'place', 'que quan': 'que', 'da mat': 'dead', 'ngay mat': 'death', 'ngay gio': 'gio', 'noi an tang': 'burial', 'ten thuong goi': 'nick', 'ten huy': 'tenHuy', 'nghe nghiep': 'job', 'dia chi hien nay': 'addr', 'dia chi': 'addr', 'dien thoai': 'phone', 'ghi chu': 'note', 'cha': 'f', 'me': 'm', 'vo/chong': 'sp', 'vo chong': 'sp', 'ma he thong': 'sys' };
function importPicker() {
  openSheet(`<div class="det"><h2>Nhập file gia phả</h2><div class="menu">
    <button data-act="imp-xlsx"><span class="ic">${I.doc}</span><span class="tx"><b>Từ file Excel</b><span>File .xlsx điền theo mẫu, hoặc .csv</span></span><span class="muted">${I.chev}</span></button>
    <button data-act="imp-ged"><span class="ic">${I.up}</span><span class="tx"><b>Từ MyFamilyTree, MacFamilyTree</b><span>File .ged hoặc .zip (kèm ảnh)</span></span><span class="muted">${I.chev}</span></button></div>
    <a class="btn ghost block" href="mau-nhap-gia-pha.xlsx" download="mau-nhap-gia-pha.xlsx">${I.down} Tải file Excel mẫu</a>
    <p class="note">File mẫu có 3 sheet: <b>Nhập liệu</b> (điền vào đây), <b>Ví dụ</b> và <b>Hướng dẫn</b>. Mỗi người một dòng; cột Cha, Mẹ, Vợ/chồng chọn tên trong danh sách thả xuống. Muốn sửa gia phả đang có: <b>Thêm → Xuất ra Excel</b>, sửa rồi nhập lại.</p></div>`);
}
function xCell(v) { if (v == null) return ''; if (v instanceof Date) return v; return String(v).trim(); }
function xDate(v) {
  if (!v) return null;
  if (v instanceof Date && !isNaN(v)) return { d: v.getDate(), m: v.getMonth() + 1, y: v.getFullYear() };
  const s = String(v).trim(); if (/^\d{4}$/.test(s)) return { y: +s };
  return Core.parseDateText(s) || null;
}
async function importXlsx(file) {
  toast('Đang đọc file Excel…', 30000);
  await loadScript(XLSXLIB);
  const wb = XLSX.read(await file.arrayBuffer(), { type: 'array', cellDates: true });
  const name = wb.SheetNames.find((n) => Core.fold(n) === 'nhap lieu') || wb.SheetNames.find((n) => !/vi du|huong dan/.test(Core.fold(n))) || wb.SheetNames[0];
  const rows = XLSX.utils.sheet_to_json(wb.Sheets[name], { header: 1, raw: true, defval: '' });
  $('#toast').classList.remove('on');
  const hi = rows.findIndex((r) => r.some((c) => /ho (va )?ten/.test(Core.fold(String(c)))));
  if (hi < 0) return alertBox('Chưa đúng mẫu', '<p>Không thấy cột “Họ và tên”. Hãy dùng file Excel mẫu tải trong mục Nhập file gia phả.</p>');
  const map = rows[hi].map((h) => XCOL[Core.fold(String(h)).replace(/\(.*?\)/g, '').replace(/[*:]/g, '').replace(/\s+/g, ' ').trim()] || null);
  const recs = rows.slice(hi + 1).map((r, i) => { const o = { _row: hi + i + 2 }; map.forEach((k, j) => { if (k) o[k] = xCell(r[j]); }); return o; }).filter((o) => o.name && String(o.name).trim());
  if (!recs.length) return alertBox('File trống', '<p>Sheet “' + esc(name) + '” chưa có người nào. Điền vào sheet “Nhập liệu” rồi lưu lại.</p>');
  const warn = [], byCode = {}, people = [], hasCode = map.includes('code');
  recs.forEach((o) => {
    const code = hasCode && String(o.code || '').trim() ? String(o.code).trim() : '#' + o._row;
    if (byCode[code]) warn.push(`Dòng ${o._row}: Mã “${code}” bị trùng, đã bỏ qua dòng này`);
    else byCode[code] = o;
  });
  const nk = (t) => Core.fold(String(t).replace(/\(.*?\)/g, '')).replace(/\s+/g, ' ').trim();
  const yOf = (t) => { const m = String(t).match(/\([^)]*?(\d{4})[^)]*\)/); return m ? +m[1] : null; };
  const recsAll = Object.values(byCode), byName = {};
  recsAll.forEach((o) => { const sys = String(o.sys || '').trim(); o.upd = !!(sys && !S.sample && P(sys)); o.id = o.upd ? sys : Core.uid(); (byName[nk(o.name)] = byName[nk(o.name)] || []).push(o); });
  const fileIds = new Set(recsAll.map((o) => o.id));
  const ref = (t, o, what, sex) => {
    if (!t) return null; t = String(t).trim(); if (!t) return null;
    if (hasCode && byCode[t]) return byCode[t].id;
    const k = nk(t), y = yOf(t);
    let c = (byName[k] || []).filter((r) => r !== o && (!y || (xDate(r.birth) || {}).y === y));
    if (c.length > 1 && sex) { const c2 = c.filter((r) => (/^nu|^f/.test(Core.fold(String(r.sex || ''))) ? 'F' : 'M') === sex); if (c2.length) c = c2; }
    if (c.length === 1) return c[0].id;
    if (c.length > 1) { warn.push(`Dòng ${o._row}: có ${c.length} người tên “${t}”, hãy ghi thêm năm sinh, ví dụ ${t} (1930)`); return null; }
    let e = S.sample ? [] : S.list.filter((p) => nk(p.name) === k && (!y || (p.birth && p.birth.y === y)) && !fileIds.has(p.id));
    if (e.length > 1 && sex) { const e2 = e.filter((p) => p.sex === sex); if (e2.length) e = e2; }
    if (e.length === 1) { o._ext = true; return e[0].id; }
    if (e.length > 1) { warn.push(`Dòng ${o._row}: gia phả có ${e.length} người tên “${t}”, hãy ghi thêm năm sinh`); return null; }
    warn.push(`Dòng ${o._row}: không tìm thấy ${what} “${t}”`); return null;
  };
  const extSp = {};
  recsAll.forEach((o) => {
    const dead = !!o.dead || !!o.death, death = xDate(o.death), g = String(o.gio || '').match(/(\d{1,2})\D+(\d{1,2})(?:\D+(\d{3,4}))?/);
    const sps = String(o.sp || '').split(/;/).map((x) => ref(x, o, 'vợ/chồng')).filter(Boolean);
    const p = { id: o.id, name: String(o.name).trim(), sex: /^nu|^f/.test(Core.fold(String(o.sex || ''))) || (!o.sex && /\bthi\b/.test(Core.fold(String(o.name)))) ? 'F' : 'M', nick: o.nick || '', fatherId: ref(o.f, o, 'cha', 'M'), motherId: ref(o.m, o, 'mẹ', 'F'), spouses: sps, birth: xDate(o.birth), death: dead ? death : null, living: !dead, lunarDeath: dead && g && +g[1] <= 30 && +g[2] <= 12 ? Object.assign({ d: +g[1], m: +g[2] }, g[3] ? { y: +g[3] } : {}) : null, tenHuy: o.tenHuy || '', burial: o.burial || '', place: o.place || '', queQuan: o.que || '', job: o.job || '', addr: o.addr || '', phone: o.phone || '', note: o.note || '', order: +o.order || 0 };
    if (!o.upd) Object.assign(p, { prefix: '', tenTu: '' });
    p._upd = o.upd;
    people.push(p);
    sps.forEach((sid) => { if (!fileIds.has(sid)) (extSp[sid] = extSp[sid] || []).push(p.id); });
  });
  people.forEach((p) => p.spouses.forEach((s) => { const q = people.find((x) => x.id === s); if (q && !q.spouses.includes(p.id)) q.spouses.push(p.id); }));
  const hasOld = !S.sample && S.list.length, nUpd = people.filter((p) => p._upd).length, usesExt = recsAll.some((o) => o._ext) || nUpd > 0;
  const body = `<p>Đọc được <b>${people.length}</b> người từ sheet “${esc(name)}”${nUpd ? `: cập nhật <b>${nUpd}</b> người đã có, thêm <b>${people.length - nUpd}</b> người mới` : ''}.</p>${warn.length ? `<p class="small" style="color:#A3261B">${warn.slice(0, 8).map(esc).join('<br>')}${warn.length > 8 ? '<br>… và ' + (warn.length - 8) + ' lỗi khác' : ''}</p>` : ''}${hasOld ? `<p class="small muted">Gia phả hiện có ${S.list.length} người. ${usesExt ? 'File có nối vào hoặc cập nhật người đã có, nên chỉ thêm vào được.' : 'Chọn thêm vào hoặc thay toàn bộ.'}</p>` : ''}`;
  const btns = [{ label: 'Hủy', cls: 'ghost', value: '' }];
  if (hasOld) btns.push({ label: nUpd ? 'Cập nhật và thêm' : 'Thêm vào gia phả', value: 'add' });
  if (!usesExt) btns.push({ label: hasOld ? 'Thay toàn bộ' : 'Nhập', cls: hasOld ? 'danger' : '', value: 'replace' });
  const mode = await dialog('Nhập từ Excel', body, btns);
  if (!mode) return;
  if (mode === 'replace' && hasOld && !(await confirmBox('Thay toàn bộ gia phả', `<p>Xoá <b>${S.list.length}</b> người đang có và thay bằng <b>${people.length}</b> người trong file? Nên <b>Sao lưu</b> trước.</p>`, 'Thay toàn bộ', 'danger'))) return;
  const old = mode === 'replace' ? (S.sample ? [] : S.list.slice()) : [];
  const d = $('#dlg'), total = old.length + people.length + Object.keys(extSp).length; let done = 0;
  d.innerHTML = `<h3>Đang nhập…</h3><div class="prog"><i id="ip"></i></div><p class="small muted" id="it">0/${total}</p>`; d.classList.add('on'); $('#dlgScrim').classList.add('on');
  const tick = () => { done++; $('#ip').style.width = (done * 100 / total) + '%'; $('#it').textContent = done + '/' + total; };
  try {
    await pool(old, 6, async (p) => { await S.db.doc('people/' + p.id).delete(); tick(); });
    await pool(people, 6, async (p) => { const u = p._upd; delete p._upd; if (u && mode === 'add') await S.db.doc('people/' + p.id).set(clean(p), { merge: true }); else await S.db.doc('people/' + p.id).set(clean(p)); tick(); });
    await pool(Object.keys(extSp), 4, async (id) => { const q = P(id); if (q) await S.db.doc('people/' + id).update({ spouses: [...new Set([...(q.spouses || []), ...extSp[id]])] }); tick(); });
    if (mode === 'replace') await S.db.doc('settings/main').set(Object.assign({}, S.settings, { rootId: null }));
    await writeLog((mode === 'replace' ? 'Thay gia phả bằng ' : 'Thêm ') + people.length + ' người từ file Excel ' + file.name, null, null, null);
    d.classList.remove('on'); $('#dlgScrim').classList.remove('on');
    toast('Đã nhập ' + people.length + ' người'); go('home');
  } catch (e) { d.classList.remove('on'); $('#dlgScrim').classList.remove('on'); guard(() => { throw e; })(); }
}

async function exportXlsx() {
  toast('Đang tạo file Excel…', 30000);
  await loadScript(XLSXLIB);
  const cnt = {}; S.list.forEach((p) => { const k = Core.fold(p.name); cnt[k] = (cnt[k] || 0) + 1; });
  const lab = (p) => (!p ? '' : p.name + (cnt[Core.fold(p.name)] > 1 && p.birth && p.birth.y ? ' (' + p.birth.y + ')' : ''));
  const ds = (d) => (!d || !d.y ? '' : d.d && d.m && !d.approx ? d.d + '/' + d.m + '/' + d.y : (d.approx ? 'khoảng ' : '') + d.y);
  const head = ['Họ và tên*', 'Giới tính*', 'Cha (họ tên)', 'Mẹ (họ tên)', 'Vợ/chồng (họ tên)', 'Con thứ', 'Ngày sinh', 'Nơi sinh', 'Quê quán', 'Đã mất', 'Ngày mất (dương lịch)', 'Ngày giỗ (âm lịch)', 'Nơi an táng', 'Tên thường gọi', 'Tên húy', 'Nghề nghiệp', 'Địa chỉ hiện nay', 'Điện thoại', 'Ghi chú', 'Mã hệ thống (app tự điền)'];
  const L = S.list.slice().sort((a, b) => (S.M.gen[a.id] || 99) - (S.M.gen[b.id] || 99) || (a.order || 0) - (b.order || 0) || a.name.localeCompare(b.name, 'vi'));
  const rows = L.map((p) => { const l = p.lunarDeath; return [p.name, p.sex === 'F' ? 'Nữ' : 'Nam', lab(P(p.fatherId)), lab(P(p.motherId)), (p.spouses || []).map(P).filter(Boolean).map(lab).join('; '), p.order || '', ds(p.birth), p.place || '', p.queQuan || '', p.living ? '' : 'x', ds(p.death), l ? l.d + '/' + l.m : '', p.burial || '', p.nick || '', p.tenHuy || '', p.job || '', p.addr || '', p.phone || '', p.note || '', p.id]; });
  const ws = XLSX.utils.aoa_to_sheet([head, ...rows]);
  ws['!cols'] = [28, 10, 26, 26, 30, 8, 13, 22, 22, 8, 15, 14, 22, 14, 13, 16, 24, 13, 30, 16].map((w) => ({ wch: w }));
  const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, 'Nhập liệu');
  const blob = new Blob([XLSX.write(wb, { type: 'array', bookType: 'xlsx' })], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  $('#toast').classList.remove('on');
  const dt = new Date(); await saveFile(`gia-pha-${FAM.slug}-${dt.getFullYear()}-${dt.getMonth() + 1}-${dt.getDate()}.xlsx`, blob);
}
async function pool(arr, n, fn) { let i = 0; await Promise.all(Array.from({ length: Math.min(n, arr.length) }, async () => { while (i < arr.length) { const x = arr[i++]; await fn(x); } })); }
async function doExport() {
  toast('Đang chuẩn bị tệp…');
  try {
    await loadScript('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js');
    const zip = new JSZip(); zip.file('gia-pha-' + FAM.slug + '.ged', Core.toGedcom(S.list));
    const blob = await zip.generateAsync({ type: 'blob' });
    const dt = new Date(); await saveFile(`gia-pha-${FAM.slug}-${dt.getFullYear()}-${dt.getMonth() + 1}-${dt.getDate()}.zip`, blob);
  } catch (e) { toast('Không tạo được tệp sao lưu'); }
}
function doPdf() { printDialog(); }
async function doIcs(list) {
  const items = list.map((p) => ({ p, title: title(p) }));
  if (!items.length) return toast('Chưa có ngày giỗ nào');
  await saveFile(items.length === 1 ? 'gio-' + Core.fold(items[0].p.name).replace(/\s+/g, '-') + '.ics' : 'lich-gio-' + FAM.slug + '.ics', Core.icsFor(items, 5));
}

/* ---------- Điều hướng ---------- */
const VIEWS = { quy: vQuy, phaky: vPhaKy, bangtin: vBangTin, tulieu: vTuLieu, danhba: vDanhBa, hohang: vHohang, hangloat: vBulk, home: vHome, tree: vTree, gio: vGio, more: vMore, xungho: vXungho, duyet: vDuyet, log: vLog, caidat: vCaidat, album: vAlbum };
const TABOF = { quy: 'more', phaky: 'more', bangtin: 'more', tulieu: 'more', danhba: 'more', hohang: 'more', hangloat: 'more', home: 'home', tree: 'tree', gio: 'gio', more: 'more', xungho: 'more', duyet: 'more', log: 'more', caidat: 'more', album: 'more' };
function go(v) { if (location.hash !== '#' + v) location.hash = v; else render(); }
function render(keepFocus) {
  const v = VIEWS[S.view] ? S.view : 'home';
  const active = document.activeElement, fid = active && active.id, pos = active && active.selectionStart;
  $('#view').innerHTML = VIEWS[v]();
  document.querySelectorAll('nav.tabs a').forEach((a) => { if (a.dataset.tab === TABOF[v]) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  const pend = S.me.admin ? pending().length + pendingReqCount() : 0; $('#moreBadge').innerHTML = pend ? `<span class="badge">${pend}</span>` : '';
  renderGate();
  fillQr();
  if (document.title !== familyTitle()) document.title = familyTitle();
  if (S.view === 'home') startHero();
  if (S.view === 'tree' && S.treeMode === 'chart') setupChart();
  if (keepFocus && fid && $('#' + fid)) { const e = $('#' + fid); e.focus(); try { e.setSelectionRange(pos, pos); } catch (_) {} }
}
function route() { const h = location.hash.slice(1); if (/^hh-/.test(h)) { const el = document.getElementById(h); if (el) el.scrollIntoView({ behavior: 'smooth' }); return; } S.view = VIEWS[h] ? h : 'home'; render(); scrollTo(0, 0); }
addEventListener('hashchange', route);

/* ---------- Sự kiện ---------- */
document.addEventListener('input', (e) => {
  if (e.target.id === 'bkVal') S.bk.val = e.target.value;
  if (e.target.id === 'lkq') { const q = e.target.value.trim(), box = $('#lks'); if (box) box.innerHTML = q ? S.list.filter((p) => Core.nameMatch(p.name, q) || Core.nameMatch(p.nick || '', q)).sort((a, b) => Core.nameScore(a.name, q) - Core.nameScore(b.name, q)).slice(0, 7).map((p) => `<button type="button" class="prow" data-act="lkpick" data-id="${esc(p.id)}">${avatar(p, 'sm')}<span style="flex:1"><span class="pname">${esc(dn(p))}</span><br><span class="pmeta">${esc([role(p), years(p)].filter(Boolean).join(' · '))}</span></span></button>`).join('') || '<p class="muted small" style="margin:6px">Không thấy ai.</p>' : ''; }
  if (e.target.id === 'mgq') { const q = e.target.value.trim(), box = $('#mgs'), keep = box.dataset.keep; box.innerHTML = q ? S.list.filter((p) => p.id !== keep && (Core.nameMatch(p.name, q) || Core.nameMatch(p.nick || '', q))).sort((a, b) => Core.nameScore(a.name, q) - Core.nameScore(b.name, q)).slice(0, 8).map((p) => `<button class="prow" data-act="mgpick" data-id="${esc(p.id)}">${avatar(p, 'sm')}<span style="flex:1"><span class="pname">${esc(dn(p))}</span><br><span class="pmeta">${esc([role(p), years(p), P(p.fatherId) ? 'con ' + P(p.fatherId).name : ''].filter(Boolean).join(' · '))}</span></span></button>`).join('') || '<p class="muted small" style="margin:6px">Không thấy ai.</p>' : ''; }
  if (e.target.id === 'rqq') { const q = e.target.value.trim(), box = $('#rqs'); box.innerHTML = q ? S.list.filter((p) => Core.nameMatch(p.name, q)).slice(0, 8).map((p) => `<button class="prow" data-act="rq-pick" data-id="${esc(p.id)}">${avatar(p, 'sm')}<span style="flex:1"><span class="pname">${esc(dn(p))}</span><br><span class="pmeta">${esc([role(p), years(p)].filter(Boolean).join(' · '))}</span></span></button>`).join('') : ''; }
  if (e.target.id === 'tpq') { const q = e.target.value.trim(), box = $('#tps'); if (box) box.innerHTML = q ? S.list.filter((p) => Core.nameMatch(p.name, q)).sort((a, b) => Core.nameScore(a.name, q) - Core.nameScore(b.name, q)).slice(0, 8).map((p) => `<button type="button" class="prow" data-act="tp-pick" data-id="${esc(p.id)}">${avatar(p, 'sm')}<span style="flex:1"><span class="pname">${esc(dn(p))}</span><br><span class="pmeta">${esc([role(p), years(p)].filter(Boolean).join(' · '))}</span></span></button>`).join('') : ''; }
  if (e.target.id === 'qhq' || e.target.id === 'prq') { const q = e.target.value.trim(), box = $(e.target.id === 'qhq' ? '#qhs' : '#prs'), act = e.target.id === 'qhq' ? 'qh-pick' : 'pr-pick'; if (box) box.innerHTML = q ? S.list.filter((p) => Core.nameMatch(p.name, q)).sort((a, b) => Core.nameScore(a.name, q) - Core.nameScore(b.name, q)).slice(0, 8).map((p) => `<button type="button" class="prow" data-act="${act}" data-id="${esc(p.id)}">${avatar(p, 'sm')}<span style="flex:1"><span class="pname">${esc(dn(p))}</span><br><span class="pmeta">${esc([role(p), years(p)].filter(Boolean).join(' · '))}</span></span></button>`).join('') : ''; }
  if (e.target.classList && e.target.classList.contains('amt-in')) { const d = e.target.value.replace(/[^\d]/g, ''); e.target.value = d ? (+d).toLocaleString('vi-VN') : ''; }
  if (e.target.id === 'dbq') { S.dbq = e.target.value; render(true); const n = $('#dbq'); if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); } }
  if (e.target.id === 'q') { S.q = e.target.value; render(true); }
  if (e.target.id === 'xAq' || e.target.id === 'xBq') { const side = e.target.id[1]; S['xq' + side] = e.target.value; const box = $('#x' + side + 's'); if (box) box.innerHTML = suggHtml(side); }
});
document.addEventListener('change', (e) => {
  const t = e.target;
  if (t.name === 'kind' && t.form && t.form.dataset.form === 'print') t.form.dataset.k = t.value;
  if (t.name === 'dir' && t.form && t.form.dataset.form === 'tx') t.form.dataset.dir = t.value;
  if (t.id === 'bxTheme') { S.boxTheme = BXTH_OK(t.value); ls.set('gp-bxth', S.boxTheme); render(); }
  if (t.id === 'lkRel') { const of = (t.form.elements.linkId || {}).value; $('#lkExtra').innerHTML = linkExtraHtml(t.value, of); if (t.value === 'vochong' && P(of)) t.form.elements.sex.value = P(of).sex === 'F' ? 'M' : 'F'; }
  if (t.id === 'fDead') { const bx = $('#deathBox'); if (bx) bx.style.display = t.checked ? '' : 'none'; }
  if (t.id === 'bkField') { S.bk.field = t.value; S.bk.val = t.value === 'hocVan' ? 'tieuhoc' : t.value === 'living' ? 'dead' : ''; render(); }
  if (t.id === 'bkEmpty') { S.bk.onlyEmpty = t.checked; render(); }
  if (t.id === 'bkGen') { S.bk.gen = t.value; render(); }
  if (t.id === 'bkChi') { S.bk.chi = t.value; render(); }
  if (t.id === 'bkSex') { S.bk.sex = t.value; render(); }
  if (t.id === 'bkScope') { S.bk.scope = t.value; render(); }
  if (t.id === 'bkVal') S.bk.val = t.value;
  if (t.classList && t.classList.contains('bkc')) { t.checked ? S.bk.sel.add(t.dataset.id) : S.bk.sel.delete(t.dataset.id); const bb = $('#bkBtn'); if (bb) bb.textContent = 'Áp dụng cho ' + S.bk.sel.size + ' người đã chọn'; }
  if (t.id === 'xA') { S.xA = t.value; ls.set('gp-me', t.value); render(); }
  if (t.id === 'xB') { S.xB = t.value; render(); }
  if (t.id === 'optBig') { ls.set('gp-big', t.checked); applyTheme(); }
  if (t.id === 'xlsxFile' && t.files[0]) { const f = t.files[0]; t.value = ''; guard(importXlsx)(f); }
  if (t.id === 'gedFile' && t.files[0]) { const f = t.files[0]; t.value = ''; guard(doImport)(f); }
});
document.addEventListener('submit', (e) => {
  const f = e.target.closest('form[data-form]'); if (!f) return;
  e.preventDefault();
  const kind = f.dataset.form;
  const rv = (n) => { const el = f.querySelector(`[name="${n}"]:checked`); return el ? el.value : ''; }, fv = (n) => (f.elements[n] ? f.elements[n].value.trim() : ''), fc = (n) => !!(f.elements[n] && f.elements[n].checked);
  if (kind === 'tx') return guard(async () => {
    const dir = rv('dir') || 'in', amount = money(fv('amount')); if (!amount) return alertBox('Thiếu số tiền', '<p>Hãy nhập số tiền.</p>');
    const date = fv('date') || todayISO(), yr = date.slice(0, 4), n = CT('tx').filter((t) => (t.no || '').startsWith('GS-' + yr)).length + 1, no = 'GS-' + yr + '-' + String(n).padStart(4, '0');
    const o = { kind: 'tx', dir, amount, date, no };
    if (dir === 'in') Object.assign(o, { camp: rv('camp') || '', method: rv('method') || 'ck', anon: fc('anon'), who: fc('anon') ? '' : fv('who') }); else Object.assign(o, { note: fv('note'), recv: fv('recv'), plan: fv('plan') });
    const file = f.elements.img && f.elements.img.files[0]; if (file) o.img = await resizeWide(file, 1000);
    if (!(await confirmBox('Ghi vào sổ', `<p>${dir === 'in' ? 'Thu vào' : 'Chi ra'} <b>${vnd(amount)}</b>, phiếu <b>${no}</b>.</p><p class="small muted">Phiếu đã vào sổ không sửa, không xoá được.</p>`, 'Ghi vào sổ'))) return;
    await addContent(o); closeSheet(); toast('Đã vào sổ · phiếu ' + no);
  })();
  if (kind === 'camp') return guard(async () => { const o = { kind: 'camp', name: fv('name'), target: money(fv('target')), from: fv('from'), to: fv('to'), desc: fv('desc'), board: fc('board'), prio: fc('prio'), status: fc('closed') ? 'closed' : 'open' }; if (f.dataset.id) await setContent(f.dataset.id, o); else await addContent(o); closeSheet(); toast('Đã lưu chiến dịch'); })();
  if (kind === 'asset') return guard(async () => { const g = rv('group'); const o = { kind: 'asset', name: fv('name'), group: g === 'khac' ? fv('group2') || 'Khác' : g, value: money(fv('value')), qty: fv('qty'), unit: fv('unit'), place: fv('place'), keeper: fv('keeper'), origin: fv('origin'), paper: fv('paper'), status: fc('gone') ? 'gone' : 'active' }; if (f.dataset.id) await setContent(f.dataset.id, o); else await addContent(o); closeSheet(); toast('Đã lưu hiện vật'); })();
  if (kind === 'acct') return guard(async () => { const o = { kind: 'acct', bank: fv('bank'), acc: fv('acc').replace(/\s/g, ''), holder: fv('holder').toUpperCase(), useFor: fv('useFor'), def: fc('def') }; if (o.def) for (const a of CT('acct').filter((x) => x.def)) await setContent(a.id, { def: false }); await addContent(o); toast('Đã thêm tài khoản'); setTimeout(fundSet, 300); })();
  if (kind === 'mgr') return guard(async () => { await addContent({ kind: 'mgr', name: fv('name'), role: fv('role'), phone: fv('phone') }); toast('Đã thêm'); setTimeout(fundSet, 300); })();
  if (kind === 'plan') return guard(async () => { await addContent({ kind: 'plan', name: fv('name'), budget: money(fv('budget')), year: new Date().getFullYear() }); toast('Đã thêm hạng mục'); setTimeout(fundSet, 300); })();
  if (kind === 'event') return guard(async () => { const o = { kind: 'event', title: fv('title'), cal: rv('cal') || 'solar', date: fv('date'), yearly: fc('yearly'), ld: +fv('ld') || null, lm: +fv('lm') || null, time: fv('time'), place: fv('place'), note: fv('note') }; if (o.cal === 'lunar' && !(o.ld && o.lm)) return alertBox('Thiếu ngày âm', '<p>Hãy nhập ngày và tháng âm lịch.</p>'); if (f.dataset.id) await setContent(f.dataset.id, o); else await addContent(o); closeSheet(); toast('Đã lưu sự kiện'); })();
  if (kind === 'phaky') return guard(async () => { const n = +fv('n'), secs = []; for (let i = 0; i < n; i++) { const t = fv('t' + i), b2 = f.elements['b' + i] ? f.elements['b' + i].value : ''; if (t) secs.push({ t, b: b2 }); } await setContent('history', { kind: 'history', sections: secs, at: Date.now(), by: S.me.name || '' }); closeSheet(); toast('Đã lưu phả ký'); })();
  if (kind === 'post') return guard(async () => { const o = { kind: 'post', title: fv('title'), body: f.elements.body.value, pin: fc('pin') }; if (f.dataset.id) await setContent(f.dataset.id, o); else await addContent(o); const x = S.postX || {}; if (fc('addEv') && x.ev) await addContent(Object.assign({ kind: 'event', cal: 'solar', yearly: false, note: '' }, x.ev)); if (fc('mark') && x.mark) { const q = P(x.mark.id); if (q) await savePerson(Object.assign({}, q, { living: false, death: x.mark.death }), 'Ghi đã mất: ' + q.name); } S.postX = null; closeSheet(); toast('Đã đăng'); })();
  if (kind === 'tpl') return guard(async () => tplBuild(f.dataset.kind, f))();
  if (kind === 'ai') { aiAsk(fv('q')); return; }
  if (kind === 'doc') return guard(async () => { const o = { kind: 'doc', title: fv('title'), body: f.elements.body.value }; if (f.dataset.id) await setContent(f.dataset.id, o); else await addContent(o); closeSheet(); toast('Đã lưu văn bản'); })();
  if (kind === 'link') return guard(async () => { if (!safeUrl(fv('url'))) return alertBox('Đường dẫn chưa đúng', '<p>Đường dẫn phải bắt đầu bằng https://</p>'); await addContent({ kind: 'link', title: fv('title'), url: fv('url'), home: fc('home') }); f.reset(); toast('Đã thêm'); })();
  if (kind === 'print') { const v = (n) => { const el = f.querySelector(`[name="${n}"]:checked`) || f.elements[n]; return el ? el.value : ''; }; return doPrint({ kind: v('kind'), style: v('style'), scope: v('scope'), paper: v('paper'), fit: v('fit'), who: S.printWho }); }
  if (kind === 'person') guard(submitPerson)(f);
  if (kind === 'settings') guard(async () => {
    const st = Object.assign({}, S.settings, { title: f.elements.title.value.trim(), rootId: f.elements.rootId.value || null, defaultTheme: f.elements.defaultTheme.value, hideLiving: f.elements.hideLiving.checked, titleGen: +f.elements.titleGen.value, hoKhan: f.elements.hoKhan.value.trim(), nguoiKhan: f.elements.nguoiKhan.value.trim(), diaChi: f.elements.diaChi.value.trim(), deadGen: +f.elements.deadGen.value, chiGen: +f.elements.chiGen.value, ngoaiMode: f.elements.ngoaiMode.value, tangCount: f.elements.tangCount.value, truongHo: f.elements.truongHo.value || null, truongHoName: f.elements.truongHoName.value.trim(), truongHoNote: f.elements.truongHoNote.value.trim(), truongNganh: f.elements.truongNganh.value || null, truongChi: Object.fromEntries((S.M.chiHeads || []).map((h) => [h.no, (f.elements['truongChi' + h.no] || {}).value || null])) });
    await S.db.doc('settings/main').set(st); toast('Đã lưu cài đặt');
  })();
  if (kind === 'gate') {
    const name = f.elements.name.value.trim(), dob = f.elements.dob.value.trim(); S.gate = Object.assign(S.gate || {}, { name, dob, msg: '' });
    if (name.split(/\s+/).length < 2) { S.gate.msg = 'Hãy nhập đầy đủ họ và tên, ví dụ "Phạm Văn Hải".'; return renderGate(); }
    const m = gateMatch(name, dob);
    if (!m.d || !m.d.y) { S.gate.msg = 'Hãy nhập năm sinh, ví dụ 1990.'; return renderGate(); }
    if (!m.cands.length) { S.gate.msg = 'Chưa tìm thấy tên và năm sinh này trong gia phả. Kiểm tra lại, hoặc bấm “Gửi yêu cầu” bên dưới.'; return renderGate(); }
    if (m.partial) S.gate.msg = '';
    if (m.cands.length > 1) { S.gate.step = 'pick'; S.gate.cands = m.cands; return renderGate(); }
    return gateStartQuiz(m.cands[0]);
  }
  if (kind === 'gatereq') guard(async () => {
    const v = (n) => f.elements[n].value.trim();
    const ref = await S.db.collection('requests').add({ name: v('name'), dob: v('dob'), rel: v('rel'), of: v('of'), phone: v('phone'), note: v('note'), at: Date.now(), status: 'pending' });
    ls.set('gp-req', ref.id); S.gate = { step: 'wait' }; renderGate();
  })();
  if (kind === 'admin') guard(async () => {
    const em = f.elements.email.value.trim().toLowerCase(); if (!em) return;
    await S.db.doc('config/admins').set({ emails: Array.from(new Set([...(S.admins || []), em])) }); toast('Đã thêm người quản lý');
  })();
  if (kind === 'album') guard(async () => {
    const url = safeUrl(f.elements.url.value.trim());
    if (!url) return alertBox('Link chưa đúng', '<p>Hãy dán link chia sẻ bắt đầu bằng https://</p>');
    const st = Object.assign({}, S.settings, { albums: [...(S.settings.albums || []), { title: f.elements.title.value.trim(), url }] });
    await S.db.doc('settings/main').set(st); toast('Đã thêm album');
  })();
});
async function submitPerson(f) {
  const mode = f.dataset.mode, data = lunarFirst(readForm(f)), ctx = JSON.parse(f.dataset.ctx || '{}');
  if (!data.name) return;
  if (mode === 'edit' || mode === 'add') {
    const base = mode === 'edit' ? clean(P(f.dataset.id)) : { id: Core.uid(), spouses: [] };
    const p = Object.assign(base, data);
    if (mode === 'edit') {
      const oldM = JSON.stringify(base.marriage || {}); const oldSex = (P(f.dataset.id) || {}).sex; p.marriage = readMarriage(f, base);
      await savePerson(p, 'Sửa thông tin ' + p.name);
      if (oldSex && oldSex !== p.sex) { // đổi giới tính: đảo vai cha/mẹ của các con cho khớp
        for (const k of (S.M.kidsOf[p.id] || [])) { const c = clean(k); delete c._autoDead; if ((p.sex === 'M' && c.motherId === p.id) || (p.sex === 'F' && c.fatherId === p.id)) { [c.fatherId, c.motherId] = [c.motherId, c.fatherId]; await S.db.doc('people/' + c.id).set(c); } }
      }
      if (JSON.stringify(p.marriage) !== oldM) for (const sid of (p.spouses || [])) { const q = P(sid); if (!q) continue; const qq = clean(q); delete qq._autoDead; qq.marriage = Object.assign({}, qq.marriage || {}); if (p.marriage[sid]) qq.marriage[p.id] = p.marriage[sid]; else delete qq.marriage[p.id]; await S.db.doc('people/' + sid).set(qq); }
      closeSheet(); toast('Đã lưu'); return;
    }
    const link = readLink(f);
    applyLinkToNew(p, link);
    await savePerson(p, 'Thêm ' + p.name + (link.text ? ' (' + link.text + ')' : ''));
    S.M.byId[p.id] = p;
    await applyLinkToOthers(p, link);
    if (ctx.reqId) await S.db.doc('requests/' + ctx.reqId).update({ status: 'ok', personId: p.id });
    closeSheet(); toast('Đã thêm ' + p.name);
    const focus = link.rel === 'vochong' ? link.of : link.rel === 'chame' ? link.of : p.id;
    if (link.of || link.rel) { S.chartRoot = focus; S.treeMode = 'chart'; S.chartScale = 0; setTimeout(() => go('tree'), 400); }
  } else {
    const old = mode === 'suggest' ? P(f.dataset.id) : null;
    const changes = {};
    for (const k of Object.keys(data)) { const a = JSON.stringify(old ? old[k] ?? null : null), b = JSON.stringify(data[k] ?? null); if (!old || a !== b) if (old || (data[k] !== '' && data[k] != null && data[k] !== 0)) changes[k] = data[k]; }
    if (old && !Object.keys(changes).length) return toast('Bạn chưa thay đổi gì');
    if (ctx.spouseOf) changes.spouseOf = ctx.spouseOf;
    if (!old) { const link = readLink(f); if (link.rel && link.of) changes.link = { rel: link.rel, of: link.of, other: link.other || '', mar: link.mar || null }; if (link.rel === 'con' || link.rel === 'anhem') { const t = {}; applyLinkToNew(t, link); if (t.fatherId) changes.fatherId = t.fatherId; if (t.motherId) changes.motherId = t.motherId; } }
    await addSuggestion({ type: old ? 'edit' : 'add', pid: old ? old.id : null, changes, note: f.elements.msg ? f.elements.msg.value.trim() : '' });
    closeSheet(); alertBox('Đã gửi đề xuất', '<p>Cảm ơn bạn! Người quản lý gia phả sẽ xem và duyệt.</p>');
  }
}
function readLink(f) {
  const el = f.elements; const rel = el.rel ? el.rel.value : '', of = el.linkId ? el.linkId.value : '';
  const other = el.linkOther ? el.linkOther.value : '', mar = el.marNew ? Core.parseDateText(el.marNew.value) : null;
  const q = P(of); const text = q && rel ? (REL.find((r) => r[0] === rel) || [, ''])[1].toLowerCase() + ' ' + q.name : '';
  return { rel: q ? rel : '', of: q ? of : '', other, mar, text };
}
function applyLinkToNew(p, L) {
  const q = P(L.of); if (!q || !L.rel) return;
  if (L.rel === 'con') { if (q.sex === 'F') { p.motherId = q.id; if (L.other) p.fatherId = L.other; } else { p.fatherId = q.id; if (L.other) p.motherId = L.other; } }
  if (L.rel === 'anhem') { p.fatherId = q.fatherId || null; p.motherId = q.motherId || null; }
  if (L.rel === 'vochong') { p.spouses = Array.from(new Set([...(p.spouses || []), q.id])); if (L.mar) p.marriage = Object.assign({}, p.marriage || {}, { [q.id]: L.mar }); if (!p.sex || p.sex === q.sex) p.sex = q.sex === 'F' ? 'M' : 'F'; }
}
async function applyLinkToOthers(p, L) {
  const q = P(L.of); if (!q || !L.rel) return;
  const put = async (x) => { const d = clean(x); delete d._autoDead; await S.db.doc('people/' + d.id).set(d); };
  if (L.rel === 'vochong') { const d = clean(q); d.spouses = Array.from(new Set([...(d.spouses || []), p.id])); if (L.mar) d.marriage = Object.assign({}, d.marriage || {}, { [p.id]: L.mar }); await put(d); }
  if (L.rel === 'chame') {
    const d = clean(q); if (p.sex === 'F') d.motherId = p.id; else d.fatherId = p.id; await put(d);
    const other = P(p.sex === 'F' ? q.fatherId : q.motherId); // nối vợ chồng với người cha/mẹ còn lại
    if (other) { const o = clean(other); o.spouses = Array.from(new Set([...(o.spouses || []), p.id])); await put(o); const pp = clean(p); pp.spouses = Array.from(new Set([...(pp.spouses || []), other.id])); await put(pp); }
  }
}
async function approve(uid, itemId) {
  const it = ((S.sugg[uid] || {}).items || []).find((x) => x.id === itemId); if (!it) return;
  const ch = Object.assign({}, it.changes || {}); const spouseOf = ch.spouseOf; delete ch.spouseOf; const lk = ch.link; delete ch.link;
  if (it.type === 'edit') {
    const p = P(it.pid); if (!p) { await setItemStatus(uid, itemId, 'no'); return toast('Người này đã bị xóa'); }
    await savePerson(Object.assign(clean(p), ch), 'Duyệt sửa ' + p.name + ' (đề xuất của ' + whoName(uid) + ')');
  } else if (it.type === 'add') {
    const p = Object.assign({ id: Core.uid(), spouses: [], living: true, sex: 'M' }, ch);
    await savePerson(p, 'Duyệt thêm ' + p.name + ' (đề xuất của ' + whoName(uid) + ')');
    if (spouseOf && P(spouseOf)) { S.M.byId[p.id] = p; await linkSpouse(spouseOf, p.id); }
    if (lk && P(lk.of)) { const L = { rel: lk.rel, of: lk.of, other: lk.other, mar: lk.mar }; applyLinkToNew(p, L); await savePerson(p, 'Nối ' + p.name + ' vào phả đồ'); S.M.byId[p.id] = p; await applyLinkToOthers(p, L); }
  }
  await setItemStatus(uid, itemId, 'ok'); toast('Đã chấp nhận');
}
function mergeSheet(id) {
  const a = P(id);
  openSheet(`<div class="det"><h2>Gộp người trùng</h2><p class="small muted" style="margin:4px 0 10px">Giữ lại <b>${esc(dn(a))}</b>. Chọn người bị nhập trùng: cha mẹ, vợ chồng, con, ảnh và các thông tin còn thiếu của người đó sẽ chuyển sang ${esc(a.name)}, rồi người trùng bị xóa.</p>
    <label class="pick"><span class="pmeta">Người trùng</span><input id="mgq" type="search" autocomplete="off" placeholder="Gõ tên, ví dụ: Lịch"></label><div class="sugg" id="mgs" data-keep="${esc(id)}"></div></div>`);
  setTimeout(() => { const n = $('#mgq'); n && n.focus(); }, 60);
}
async function mergePeople(keepId, dupId) {
  const A = P(keepId), B = P(dupId); if (!A || !B || keepId === dupId) return;
  const ok = await confirmBox('Gộp hai người?', `<p>Giữ <b>${esc(A.name)}</b>, gộp và xóa <b>${esc(B.name)}</b>.</p><p class="small muted">Có thể khôi phục trong Nhật ký chỉnh sửa.</p>`, 'Gộp', 'danger');
  if (!ok) return;
  const put = async (x) => { const d = clean(x); delete d._autoDead; await S.db.doc('people/' + d.id).set(d); };
  const a = clean(A), b = clean(B); delete a._autoDead;
  ['fatherId', 'motherId', 'birth', 'death', 'lunarDeath', 'tenHuy', 'tenTu', 'nick', 'place', 'addr', 'queQuan', 'job', 'burial', 'note', 'album', 'hocVan', 'lopHoc', 'truong', 'order', 'sex'].forEach((k) => { if ((a[k] == null || a[k] === '' || a[k] === 0) && b[k] != null && b[k] !== '') a[k] = b[k]; });
  if (!b.living) a.living = a.living && b.living;
  a.spouses = Array.from(new Set([...(a.spouses || []), ...(b.spouses || [])].filter((x) => x !== a.id && x !== b.id)));
  a.marriage = Object.assign({}, b.marriage || {}, a.marriage || {});
  await put(a);
  await S.db.collection('log').add({ at: Date.now(), by: S.me.name || '', summary: 'Gộp ' + b.name + ' vào ' + a.name, pid: b.id, before: b, after: null });
  for (const k of (S.M.kidsOf[b.id] || [])) { const c = clean(k); if (c.fatherId === b.id) c.fatherId = a.id; if (c.motherId === b.id) c.motherId = a.id; await put(c); }
  for (const sid of (b.spouses || [])) { const q = P(sid); if (!q || sid === a.id) continue; const c = clean(q); c.spouses = Array.from(new Set((c.spouses || []).map((x) => (x === b.id ? a.id : x)))); if (c.marriage && c.marriage[b.id]) { c.marriage[a.id] = c.marriage[b.id]; delete c.marriage[b.id]; } await put(c); }
  if (S.photos[b.id] && !S.photos[a.id]) await S.db.doc('photos/' + a.id).set({ data: S.photos[b.id] });
  if (S.photos[b.id]) await S.db.doc('photos/' + b.id).delete();
  await S.db.doc('people/' + b.id).delete();
  toast('Đã gộp'); personSheet(a.id);
}
async function delPerson(id) {
  const p = P(id); if (!p) return;
  const ok = await confirmBox('Xóa ' + p.name + '?', '<p>Người này sẽ bị xóa khỏi gia phả. Các con vẫn giữ lại nhưng không còn nối với người này. Có thể khôi phục trong Nhật ký chỉnh sửa.</p>', 'Xóa', 'danger');
  if (!ok) return;
  const before = clean(p);
  for (const k of (S.M.kidsOf[id] || [])) { const c = clean(k); if (c.fatherId === id) c.fatherId = null; if (c.motherId === id) c.motherId = null; await S.db.doc('people/' + c.id).set(c); }
  for (const s of (p.spouses || [])) if (P(s)) { const c = clean(P(s)); c.spouses = (c.spouses || []).filter((x) => x !== id); await S.db.doc('people/' + c.id).set(c); }
  await S.db.doc('people/' + id).delete();
  if (S.photos[id]) await S.db.doc('photos/' + id).delete();
  await writeLog('Xóa ' + p.name, id, before, null);
  closeSheet(); toast('Đã xóa');
}
async function restore(logId) {
  const l = S.logs.find((x) => x.id === logId); if (!l) return;
  const ok = await confirmBox('Khôi phục?', `<p>${esc(l.summary)}</p><p>Thông tin sẽ trở về như trước lần thay đổi này.</p>`, 'Khôi phục');
  if (!ok) return;
  if (l.before) { await S.db.doc('people/' + l.pid).set(l.before); await writeLog('Khôi phục ' + l.before.name, l.pid, l.after, l.before); }
  else { await S.db.doc('people/' + l.pid).delete(); await writeLog('Hoàn tác: ' + l.summary, l.pid, l.after, null); }
  toast('Đã khôi phục');
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  let act = b.dataset.act, id = b.dataset.id;
  if (act.startsWith('go:')) { b.dataset.v = act.slice(3); act = 'go'; }
  const A = {
    go: () => { closeSheet(); go(b.dataset.v); },
    person: () => personSheet(id),
    close: closeSheet,
    tog: () => { S.open.has(id) ? S.open.delete(id) : S.open.add(id); render(); },
    'open-all': () => { S.list.forEach((p) => S.open.add(p.id)); render(); },
    'close-all': () => { S.open = new Set([S.M.root.id]); render(); },
    tmode: () => { S.treeMode = b.dataset.v; render(); },
    zoom: () => { const v = +b.dataset.v; applyZoom(v === 0 ? 0 : S.chartScale * (v > 0 ? 1.25 : 0.8), v !== 0); },
    'chart-png': () => chartPng(),
    poster: () => posterSheet(),
    'poster-dl': () => posterPng().catch((e) => toast('Không tạo được ảnh: ' + e.message)),
    ai: () => aiSheet(),
    'ai-q': () => aiAsk(b.dataset.v),
    ocr: () => ocrSheet(),
    xpick: () => { const side = b.dataset.v; S['x' + side] = id; S['xq' + side] = ''; if (side === 'A') ls.set('gp-me', id); render(); setTimeout(() => { const n = $('#xBq'); if (side === 'A' && n) n.focus(); }, 30); },
    xclear: () => { const side = b.dataset.v; S['x' + side] = ''; render(); setTimeout(() => { const n = $('#x' + side + 'q'); n && n.focus(); }, 30); },
    xswap: () => { [S.xA, S.xB] = [S.xB, S.xA]; render(); },
    pmode: () => { S.provMode = b.dataset.v; render(); },
    bkuse: () => { S.bk.val = b.dataset.v; const i = $('#bkVal'); if (i) i.value = b.dataset.v; },
    bkall: () => { if (b.dataset.v === '1') S.bk.sel = new Set(bkMatches().map((p) => p.id)); else S.bk.sel = new Set(); render(); },
    bkapply: guard(bkApply),
    bkfrom: () => { S.bk.field = b.dataset.v; S.bk.onlyEmpty = true; S.bk.sel = null; closeSheet(); go('hangloat'); },
    markdead: guard(async () => { const q = clean(P(id)); delete q._autoDead; q.living = false; await savePerson(q, 'Đánh dấu đã mất: ' + q.name); toast('Đã cập nhật'); personSheet(id); }),
    ev: () => { const e = (S._ev || [])[+b.dataset.i]; if (e) (e.key ? eventSheet(e) : e.p && personSheet(e.p.id)); },
    evh: () => { const e = (S._evHome || [])[+b.dataset.i]; if (e) (e.key ? eventSheet(e) : e.p && personSheet(e.p.id)); },
    'ics-le': () => doIcsLe(),
    copyvk: async () => { try { await navigator.clipboard.writeText(S._vk || ''); toast('Đã sao chép văn khấn'); } catch (e) { toast('Hãy nhấn giữ để chọn và sao chép'); } },
    vkgio: () => { const p = P(id), g = Core.nextGio(p); if (!g) return; eventSheet({ date: g.date, lunar: { d: g.lunar.d, m: g.lunar.m, y: g.lunarYear }, key: gioKind(p, g.lunarYear), title: GIO_NAME[gioKind(p, g.lunarYear)] + ' ' + dn(p), kind: 'gio', p }); },
    vktang: () => { const p = P(id), e = tangMilestones(p)[+b.dataset.i]; if (e) eventSheet(Object.assign({ lunar: Core.solar2lunar(e.date.getDate(), e.date.getMonth() + 1, e.date.getFullYear()) }, e)); },
    lkpick: () => { const f = b.closest('form'); $('#lkWho').innerHTML = linkWhoHtml(id); const rel = f.elements.rel.value; $('#lkExtra').innerHTML = linkExtraHtml(rel, id); const q = P(id); if (rel === 'vochong' && q) f.elements.sex.value = q.sex === 'F' ? 'M' : 'F'; if (rel === 'con' || rel === 'anhem') { const t = {}; applyLinkToNew(t, { rel, of: id, other: (f.elements.linkOther || {}).value }); if (f.elements.fatherId) f.elements.fatherId.value = t.fatherId || ''; if (f.elements.motherId) f.elements.motherId.value = t.motherId || ''; } },
    lkclear: () => { $('#lkWho').innerHTML = linkWhoHtml(''); $('#lkExtra').innerHTML = ''; setTimeout(() => { const n = $('#lkq'); n && n.focus(); }, 30); },
    scope: () => { S.statScope = b.dataset.v; ls.set('gp-scope', S.statScope); render(); },
    merge: () => mergeSheet(id),
    mgpick: guard(() => mergePeople($('#mgs').dataset.keep, id)),
    'hh-of': () => { S.xA = id; closeSheet(); go('hohang'); },
    'req-add': () => { const r = S.reqs.find((x) => x.id === id); if (!r) return; personForm('add', { name: r.name, sex: /\bthị\b/i.test(r.name) ? 'F' : 'M', living: true, birth: Core.parseDateText(r.dob) }, { label: 'Từ yêu cầu: ' + r.rel.toLowerCase() + ' ' + r.of, reqId: r.id, rel: /vợ|chồng/i.test(r.rel) ? 'vochong' : /anh|chị|em/i.test(r.rel) ? 'anhem' : 'con' }); },
    'req-exist': () => { const r = S.reqs.find((x) => x.id === id); if (!r) return; openSheet(`<div class="det"><h2>Chọn người trong cây</h2><p class="small muted">${esc(r.name)} · sinh ${esc(r.dob)}</p><label class="pick"><input id="rqq" type="search" placeholder="Gõ tên" value="${esc(r.name)}"></label><div class="sugg" id="rqs" data-req="${esc(r.id)}"></div></div>`); setTimeout(() => { const n = $('#rqq'); n && n.dispatchEvent(new Event('input', { bubbles: true })); }, 50); },
    'rq-pick': guard(async () => { const rid = $('#rqs').dataset.req; await S.db.doc('requests/' + rid).update({ status: 'ok', personId: id }); closeSheet(); toast('Đã duyệt'); }),
    'req-no': guard(async () => { await S.db.doc('requests/' + id).update({ status: 'no' }); toast('Đã từ chối'); }),
    'loc-on': () => locate(true),
    near: () => { const l = nearbyRelatives() || []; openSheet(`<div class="det"><h2>Người thân ở ${esc(S.here.prov)}</h2><p class="small muted" style="margin:2px 0 8px">Theo địa chỉ hiện nay đã ghi trong gia phả. Người chưa ghi địa chỉ sẽ không hiện ở đây.</p><div class="ppl">${l.map(({ p, r }) => `<button class="prow" data-act="person" data-id="${esc(p.id)}">${avatar(p, 'sm')}<span style="flex:1;min-width:0"><span class="pname">${esc(dn(p))}</span><br><span class="pmeta">${esc(p.addr || '')}</span></span><span class="callb">${esc(r.call)}</span></button>`).join('') || '<p class="muted">Chưa có ai.</p>'}</div><button class="link" data-act="loc-on">Cập nhật vị trí</button></div>`); },
    'gate-pick': () => { const p = P(id); if (p) gateStartQuiz(p); },
    'gate-back': () => { S.gate = { step: 'info', name: (S.gate || {}).name, dob: (S.gate || {}).dob }; renderGate(); },
    'gate-req': () => { S.gate = Object.assign(S.gate || {}, { step: 'req' }); renderGate(); },
    'gate-ans': () => { const g = S.gate, q = g.qs[g.qi]; if (q.opts[+b.dataset.i] === q.a) { g.qi++; g.msg = ''; if (g.qi >= g.qs.length) return gatePass(P(g.person)); renderGate(); } else { g.tries = (g.tries || 0) + 1; if (g.tries >= 3) { ls.set('gp-lock', Date.now() + 15 * 60000); S.gate = { step: 'info' }; } else { g.msg = 'Chưa đúng, bạn thử lại (còn ' + (3 - g.tries) + ' lần).'; g.qs = gateQuestions(g.person); g.qi = 0; } renderGate(); } },
    'gate-check': guard(async () => { const rid = ls.get('gp-req', ''); if (!rid) { S.gate = { step: 'info' }; return renderGate(); } const sn = await S.db.doc('requests/' + rid).get(); const d = sn.exists ? sn.data() : null; if (d && d.status === 'ok' && d.personId && P(d.personId)) { ls.set('gp-req', ''); return gatePass(P(d.personId)); } S.gate.msg = d && d.status === 'no' ? 'Yêu cầu chưa được chấp nhận. Hãy liên hệ người quản lý gia phả.' : 'Yêu cầu vẫn đang chờ duyệt.'; renderGate(); }),
    'who-out': () => { ls.set('gp-who', null); S.gate = { step: 'info' }; renderGate(); },
    slist: () => statSheet(b.dataset.v, b.dataset.a),
    qr: () => qrShare(),
    copy: () => { const v = b.dataset.v; (navigator.clipboard ? navigator.clipboard.writeText(v) : Promise.reject()).then(() => toast('Đã chép')).catch(() => { prompt('Chép nội dung này:', v); }); },
    'fund-tab': () => { S.fundTab = b.dataset.v; render(true); },
    'tx-f': () => { S.txFilter = b.dataset.v; render(true); },
    'fund-new': () => fundNew(),
    'tx-new': () => txForm({ camp: b.dataset.camp || '' }),
    'tx-view': () => txView(id),
    'camp-new': () => campForm(),
    'camp-view': () => campView(id),
    'camp-edit': () => campForm(CT('camp').find((x) => x.id === id) || {}),
    'asset-new': () => assetForm(),
    'asset-view': () => assetView(id),
    'asset-edit': () => assetForm(CT('asset').find((x) => x.id === id) || {}),
    'fund-set': () => fundSet(),
    'fund-pdf': guard(async () => { toast('Đang tạo PDF…', 60000); await loadScript(H2C); await loadScript(JSPDF); const blob = await printBlocks(fundPdfBlocks(), 'Sổ quỹ · ' + familyTitle()); $('#toast').classList.remove('on'); await saveFile('so-quy-ho.pdf', blob); }),
    amt: () => { const f = b.closest('form'), n = f && f.elements[b.dataset.n]; if (n) n.value = (+b.dataset.v).toLocaleString('vi-VN'); },
    'ct-del': guard(async () => { if (!(await confirmBox('Xoá', '<p>Xoá mục này?</p>', 'Xoá', 'danger'))) return; await delContent(id); closeSheet(); toast('Đã xoá'); }),
    wk: () => { S.wkOff = (S.wkOff || 0) + +b.dataset.v; render(true); },
    'ev-new': () => evForm(),
    'ev-view': () => evView(id),
    'ev-edit': () => evForm(CT('event').find((x) => x.id === id) || {}),
    'pk-edit': () => pkForm(),
    'post-new': () => tplPicker(),
    'post-blank': () => postForm(),
    tpl: () => tplForm(b.dataset.v),
    'tp-pick': () => { const f = b.closest('form'); if (!f) return; tplForm(f.dataset.kind, { pid: id }); },
    'post-edit': () => postForm(CT('post').find((x) => x.id === id) || {}),
    'link-home': guard(async () => { const l = CT('link').find((x) => x.id === id); if (l) { await setContent(id, { home: !l.home }); toast(l.home ? 'Đã bỏ khỏi trang chủ' : 'Đã đưa lên trang chủ'); } }),
    'tl-tab': () => { S.tlTab = b.dataset.v; render(true); },
    'doc-new': () => docForm(),
    'doc-view': () => docView(id),
    'doc-edit': () => docForm(CT('doc').find((x) => x.id === id) || {}),
    'hdr-add': () => { const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*'; inp.onchange = guard(async () => { const f = inp.files[0]; if (!f) return; toast('Đang tải ảnh…', 30000); await S.db.doc('photos/' + id).set({ data: await resizeWide(f) }); toast('Đã thêm ảnh'); }); inp.click(); },
    'hdr-del': guard(async () => { if (!(await confirmBox('Xoá ảnh', '<p>Xoá ảnh này khỏi trang chủ?</p>', 'Xoá'))) return; await S.db.doc('photos/' + id).delete(); toast('Đã xoá'); }),
    'fc-tog': () => { const c = S.fcColl || (S.fcColl = new Set()); c.has(id) ? c.delete(id) : c.add(id); render(true); },
    'fc-all': () => { const c = S.fcColl || (S.fcColl = new Set()); if (b.dataset.v === 'open') c.clear(); else S.list.forEach((p) => { if ((S.M.gen[p.id] || 9) >= (S.M.gen[(chartRootFor('dongtoc') || {}).id] || 1) + 1) c.add(p.id); }); render(true); },
    view: () => { S.viewMode = b.dataset.v; ls.set('gp-view', S.viewMode); S.chartScope = null; ls.set('gp-cscope', null); S.statScope = S.viewMode === 'all' ? 'all' : 'noi'; render(); toast(S.viewMode === 'all' ? 'Đang xem cả nội tộc và ngoại tộc' : 'Đang xem nội tộc'); },
    cscope: () => { S.chartScope = b.dataset.v; ls.set('gp-cscope', S.chartScope); S.viewMode = b.dataset.v === 'all' ? 'all' : 'noi'; ls.set('gp-view', S.viewMode); S.chartScale = 0; render(); },
    'qh-set': () => { S.qhPick = b.dataset.v; render(); setTimeout(() => { const n = $('#qhq'); n && n.focus(); }, 60); },
    'qh-pick': () => { if (S.qhPick === 'a') { S.xA = id; ls.set('gp-me', id); } else { S.qhB = id; ls.set('gp-qhb', id); S.chartRoot = null; } S.qhPick = null; S.chartScale = 0; render(); },
    'pr-pick': () => { S.printWho = id; const n = $('#prq'); if (n) n.value = (P(id) || {}).name || ''; $('#prs').innerHTML = ''; },
    'pr-person': () => printDialog({ kind: 'person', who: id }),
    cstyle: () => { S.chartStyle = b.dataset.v; ls.set('gp-cstyle3', S.chartStyle); S.chartScale = 0; render(); },
    'chart-all': () => { S.chartRoot = null; S.chartScale = 0; render(); },
    'chart-from': () => { S.chartRoot = id; S.treeMode = 'chart'; S.chartScale = 0; closeSheet(); go('tree'); },
    theme: () => { ls.set('gp-theme', b.dataset.v); applyTheme(); render(); },
    'xh-with': () => { S.xB = id; closeSheet(); go('xungho'); },
    edit: () => personForm('edit', P(id)),
    'add-child': () => { const p = P(id); const sp = (p.spouses || [])[0]; personForm('add', null, { rel: 'con', of: p.id, label: 'Con của ' + p.name, fatherId: p.sex === 'F' ? sp || '' : p.id, motherId: p.sex === 'F' ? p.id : sp || '' }); },
    'add-spouse': () => { const p = P(id); personForm('add', { name: '', sex: p.sex === 'F' ? 'M' : 'F', living: p.living }, { label: (p.sex === 'F' ? 'Chồng' : 'Vợ') + ' của ' + p.name, rel: 'vochong', of: p.id }); },
    'add-new': () => S.sample ? noticeSample() : personForm('add'),
    'suggest-new': () => S.sample || !S.me.canWrite ? noticeSample() : personForm('suggest-add'),
    suggest: () => personForm('suggest', P(id)),
    'suggest-child': () => { const p = P(id); const sp = (p.spouses || [])[0]; personForm('suggest-add', null, { rel: 'con', of: p.id, label: 'Con của ' + p.name, fatherId: p.sex === 'F' ? sp || '' : p.id, motherId: p.sex === 'F' ? p.id : sp || '' }); },
    confirm: guard(async () => { await addSuggestion({ type: 'confirm', pid: id, status: 'ok' }); toast('Cảm ơn bạn đã xác nhận!'); closeSheet(); }),
    del: guard(() => delPerson(id)),
    approve: guard(() => approve(b.dataset.u, b.dataset.i)),
    reject: guard(async () => { await setItemStatus(b.dataset.u, b.dataset.i, 'no'); toast('Đã từ chối'); }),
    restore: guard(() => restore(id)),
    import: () => { if (!S.db || !S.me.admin) return noticeSample(); importPicker(); },
    'export-xlsx': guard(exportXlsx),
    'imp-ged': () => { closeSheet(); $('#gedFile').click(); },
    'imp-xlsx': () => { closeSheet(); $('#xlsxFile').click(); },
    'start-blank': () => personForm('add', null, { label: 'Người đầu tiên — thường là thủy tổ', rel: '' }),
    export: () => doExport(),
    pdf: () => doPdf(),
    ics: () => doIcs(gioList().map((x) => x.p)),
    'ics-one': () => doIcs([P(id)]),
    'album-del': guard(async () => { const al = (S.settings.albums || []).slice(); al.splice(+b.dataset.i, 1); await S.db.doc('settings/main').set(Object.assign({}, S.settings, { albums: al })); }),
    invite: () => alertBox('Mời họ hàng', `<p>Gửi đường link trang web này qua Zalo, Messenger hoặc tin nhắn:</p><p style="word-break:break-all"><b>${esc(location.origin + location.pathname)}</b></p><button class="btn ghost" data-act="copy-link">Sao chép link</button><ul style="padding-left:18px"><li>Ai có link cũng <b>xem</b> được, không cần đăng nhập.</li><li>Muốn <b>xác nhận</b> hoặc <b>đề xuất sửa</b>: bấm “Đăng nhập Google” trong trang.</li><li>Muốn cho ai <b>cùng quản lý</b>: thêm Gmail của họ trong Cài đặt.</li></ul>`),
    photo: () => { const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*'; inp.onchange = guard(async () => { const f = inp.files[0]; if (!f) return; toast('Đang tải ảnh…'); await S.db.doc('photos/' + id).set({ data: await resizePhoto(f) }); await writeLog('Đổi ảnh ' + P(id).name, null, null, null); toast('Đã lưu ảnh'); personSheet(id); }); inp.click(); },
    'copy-link': async () => { try { await navigator.clipboard.writeText(location.origin + location.pathname); toast('Đã sao chép link'); } catch (e) { toast('Hãy nhấn giữ vào link để sao chép'); } },
    login: () => signIn(),
    logout: () => { firebase.auth().signOut(); toast('Đã đăng xuất'); },
    'admin-del': guard(async () => { const em = (S.admins || []).filter((x) => x !== b.dataset.v); await S.db.doc('config/admins').set({ emails: em }); toast('Đã bỏ quyền quản lý'); }),
  };
  if (A[act]) { e.preventDefault(); A[act](); }
});
function noticeSample() { alertBox('Chưa dùng được', S.sample ? '<p>Đây đang là dữ liệu mẫu. Hãy nhập file GEDCOM trước.</p>' : '<p>Bạn cần được mời với quyền Contributor để gửi đề xuất.</p>'); }

/* ---------- Khởi động (Firebase) ---------- */
async function signIn() {
  const prov = new firebase.auth.GoogleAuthProvider();
  prov.setCustomParameters({ prompt: 'select_account' });
  toast('Đang mở đăng nhập Google…');
  try { await firebase.auth().signInWithPopup(prov); toast('Đã đăng nhập'); }
  catch (e) {
    const code = (e && e.code) || 'unknown';
    if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') return;
    if (code === 'auth/popup-blocked' || code === 'auth/operation-not-supported-in-this-environment' || code === 'auth/web-storage-unsupported') { try { await firebase.auth().signInWithRedirect(prov); return; } catch (_) {} }
    const MSG = {
      'auth/unauthorized-domain': 'Firebase chưa cho phép tên miền <b>' + esc(location.hostname) + '</b>. Vào Firebase → Authentication → Settings → Authorized domains → Add domain và thêm đúng tên miền này.',
      'auth/operation-not-allowed': 'Đăng nhập Google chưa được bật. Vào Firebase → Authentication → Sign-in method → Google → Enable → Save.',
      'auth/configuration-not-found': 'Authentication chưa được khởi tạo. Vào Firebase → Authentication → bấm Get started, rồi bật Google.',
      'auth/popup-blocked': 'Trình duyệt đã chặn cửa sổ đăng nhập. Hãy cho phép cửa sổ bật lên (pop-up) rồi thử lại.',
      'auth/network-request-failed': 'Không kết nối được mạng. Vui lòng thử lại.',
      'auth/internal-error': 'Có lỗi khi mở đăng nhập. Nếu bạn đang mở trong Zalo hoặc Messenger, hãy mở bằng Safari hoặc Chrome.',
    };
    alertBox('Chưa đăng nhập được', `<p>${MSG[code] || 'Vui lòng thử lại. Nếu vẫn lỗi, hãy mở trang bằng Safari hoặc Chrome (không mở trong Zalo).'}</p><p class="small muted">Mã lỗi: ${esc(code)}</p>`);
  }
}
function updateRole() {
  const em = (S.me.email || '').toLowerCase(), owner = (window.GP_CONFIG.ownerEmail || '').toLowerCase();
  S.me.owner = !!em && em === owner;
  S.me.admin = S.me.owner || (!!em && (S.admins || []).includes(em));
}
applyTheme(); rebuild(); route();
// Tự lấy bản mới khi trang vừa được cập nhật (tránh trình duyệt giữ bản cũ)
(function checkVer() {
  if (!window.GP_VER || /__V__/.test(window.GP_VER) || !window.fetch) return;
  fetch('version.txt?t=' + Date.now(), { cache: 'no-store' }).then((r) => (r.ok ? r.text() : '')).then((v) => {
    v = (v || '').trim(); if (!v || v === window.GP_VER) return;
    let tried = ''; try { tried = sessionStorage.getItem('gp-ver-try') || ''; } catch (e) {}
    if (tried === v) return; try { sessionStorage.setItem('gp-ver-try', v); } catch (e) {}
    location.replace(location.pathname + '?v=' + encodeURIComponent(v) + location.hash);
  }).catch(() => {});
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') setTimeout(checkVer, 500); }, { once: true });
})();
if (ls.get('gp-loc', 0)) setTimeout(() => locate(false), 2500);
(() => {
  const cfg = window.GP_CONFIG;
  if (!cfg || !cfg.firebase || !cfg.firebase.apiKey || !window.firebase) {
    if (window.GP_PREVIEW) { S.list = window.GP_PREVIEW.list; S.photos = window.GP_PREVIEW.photos || {}; S.sample = false; S.db = { preview: true }; S.me.admin = !!window.GP_PREVIEW.admin; rebuild(); }
    else S.db = null;
    S.loaded = true; render(); return;
  }
  firebase.initializeApp(cfg.firebase);
  firebase.auth().getRedirectResult().catch((e) => { if (e && e.code) alertBox('Chưa đăng nhập được', `<p class="small muted">Mã lỗi: ${esc(e.code)}</p>`); });
  const db = firebase.firestore(); S.db = db; S.admins = [];
  const timer = setTimeout(() => { if (!S.loaded) { S.loaded = true; render(); } }, 10000);
  let unLog = null;
  firebase.auth().onAuthStateChanged((u) => {
    S.me.signedIn = !!u; S.me.id = u ? u.uid : null; S.me.name = u ? (u.displayName || u.email) : ''; S.me.email = u ? u.email : '';
    S.me.canWrite = !!u; updateRole();
    if (unLog) { unLog(); unLog = null; }
    if (S.me.admin) { subscribeLog(); subscribeReq(); }
    render(true);
  });
  let unReq = null;
  function subscribeReq() { if (unReq) return; unReq = db.collection('requests').orderBy('at', 'desc').limit(100).onSnapshot((snap) => { S.reqs = snap.docs.map((d) => Object.assign({ id: d.id }, d.data())); render(true); }, () => {}); }
  function subscribeLog() {
    unLog = db.collection('log').orderBy('at', 'desc').limit(150).onSnapshot((snap) => { S.logs = snap.docs.map((d) => Object.assign({ id: d.id }, d.data())); if (S.view === 'log') render(); }, () => {});
  }
  db.collection('config').doc('admins').onSnapshot((s) => { S.admins = s.exists ? (s.data().emails || []) : []; const was = S.me.admin; updateRole(); if (S.me.admin && !was && !unLog) { subscribeLog(); subscribeReq(); } render(true); }, () => {});
  db.collection('people').onSnapshot((snap) => {
    if (snap.metadata.fromCache && snap.empty) return;
    clearTimeout(timer); S.loaded = true;
    if (snap.empty) { S.sample = true; S.list = SAMPLE; }
    else { S.sample = false; S.list = snap.docs.map((d) => Object.assign({ spouses: [] }, d.data(), { id: d.id })); }
    rebuild(); render(true);
  }, () => { S.loaded = true; render(); });
  db.collection('settings').doc('main').onSnapshot((s) => { S.settings = s.exists ? Object.assign({}, s.data()) : {}; applyTheme(); rebuild(); render(true); }, () => {});
  db.collection('content').onSnapshot((snap) => { S.content = snap.docs.map((d) => Object.assign({ id: d.id }, d.data())); render(true); }, () => {});
  db.collection('photos').onSnapshot((snap) => { S.photos = {}; snap.docs.forEach((d) => (S.photos[d.id] = d.data().data)); render(true); }, () => {});
  db.collection('suggestions').onSnapshot((snap) => { S.sugg = {}; snap.docs.forEach((d) => (S.sugg[d.id] = d.data())); render(true); }, () => {});
})();
new MutationObserver(() => applyTheme()).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
}
