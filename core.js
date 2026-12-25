/* ===== CORE (logic thuần, không đụng giao diện) ===== */
const Core = (() => {
  const INT = Math.floor, PI = Math.PI, TZ = 7;

  /* --- Âm lịch (thuật toán Hồ Ngọc Đức, múi giờ +7) --- */
  function jdFromDate(dd, mm, yy) {
    const a = INT((14 - mm) / 12), y = yy + 4800 - a, m = mm + 12 * a - 3;
    let jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - INT(y / 100) + INT(y / 400) - 32045;
    if (jd < 2299161) jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - 32083;
    return jd;
  }
  function jdToDate(jd) {
    let a, b, c;
    if (jd > 2299160) { a = jd + 32044; b = INT((4 * a + 3) / 146097); c = a - INT((b * 146097) / 4); }
    else { b = 0; c = jd + 32082; }
    const d = INT((4 * c + 3) / 1461), e = c - INT((1461 * d) / 4), m = INT((5 * e + 2) / 153);
    return [e - INT((153 * m + 2) / 5) + 1, m + 3 - 12 * INT(m / 10), b * 100 + d - 4800 + INT(m / 10)];
  }
  function newMoon(k) {
    const T = k / 1236.85, T2 = T * T, T3 = T2 * T, dr = PI / 180;
    let Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
    Jd1 += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
    const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
    const Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
    const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
    let C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
    C1 = C1 - 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
    C1 = C1 - 0.0004 * Math.sin(dr * 3 * Mpr);
    C1 = C1 + 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
    C1 = C1 - 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
    C1 = C1 - 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
    C1 = C1 + 0.0010 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));
    const deltat = T < -11
      ? 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3
      : -0.000278 + 0.000265 * T + 0.000262 * T2;
    return Jd1 + C1 - deltat;
  }
  function sunLongitude(jdn) {
    const T = (jdn - 2451545.0) / 36525, T2 = T * T, dr = PI / 180;
    const M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
    const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
    let DL = (1.914600 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
    DL += (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.000290 * Math.sin(dr * 3 * M);
    let L = (L0 + DL) * dr;
    return L - PI * 2 * INT(L / (PI * 2));
  }
  const getSunLong = (dn) => INT(sunLongitude(dn - 0.5 - TZ / 24) / PI * 6);
  const getNewMoonDay = (k) => INT(newMoon(k) + 0.5 + TZ / 24);
  function getLunarMonth11(yy) {
    const off = jdFromDate(31, 12, yy) - 2415021, k = INT(off / 29.530588853);
    let nm = getNewMoonDay(k);
    if (getSunLong(nm) >= 9) nm = getNewMoonDay(k - 1);
    return nm;
  }
  function getLeapMonthOffset(a11) {
    const k = INT((a11 - 2415021.076998695) / 29.530588853 + 0.5);
    let last, i = 1, arc = getSunLong(getNewMoonDay(k + i));
    do { last = arc; i++; arc = getSunLong(getNewMoonDay(k + i)); } while (arc !== last && i < 14);
    return i - 1;
  }
  function solar2lunar(dd, mm, yy) {
    const dayNumber = jdFromDate(dd, mm, yy), k = INT((dayNumber - 2415021.076998695) / 29.530588853);
    let monthStart = getNewMoonDay(k + 1);
    if (monthStart > dayNumber) monthStart = getNewMoonDay(k);
    let a11 = getLunarMonth11(yy), b11 = a11, lunarYear;
    if (a11 >= monthStart) { lunarYear = yy; a11 = getLunarMonth11(yy - 1); }
    else { lunarYear = yy + 1; b11 = getLunarMonth11(yy + 1); }
    const lunarDay = dayNumber - monthStart + 1, diff = INT((monthStart - a11) / 29);
    let leap = 0, lunarMonth = diff + 11;
    if (b11 - a11 > 365) {
      const lmd = getLeapMonthOffset(a11);
      if (diff >= lmd) { lunarMonth = diff + 10; if (diff === lmd) leap = 1; }
    }
    if (lunarMonth > 12) lunarMonth -= 12;
    if (lunarMonth >= 11 && diff < 4) lunarYear -= 1;
    return { d: lunarDay, m: lunarMonth, y: lunarYear, leap };
  }
  function lunar2solar(ld, lm, ly, leap) {
    let a11, b11;
    if (lm < 11) { a11 = getLunarMonth11(ly - 1); b11 = getLunarMonth11(ly); }
    else { a11 = getLunarMonth11(ly); b11 = getLunarMonth11(ly + 1); }
    const k = INT(0.5 + (a11 - 2415021.076998695) / 29.530588853);
    let off = lm - 11; if (off < 0) off += 12;
    if (b11 - a11 > 365) {
      const leapOff = getLeapMonthOffset(a11);
      let leapMonth = leapOff - 2; if (leapMonth < 0) leapMonth += 12;
      if (leap && lm !== leapMonth) return null;
      if (leap || off >= leapOff) off += 1;
    }
    const [d, m, y] = jdToDate(getNewMoonDay(k + off) + ld - 1);
    return { d, m, y };
  }
  // Ngày dương của ngày giỗ (âm lịch d/m) trong năm âm ly; tháng thiếu thì lấy ngày 29
  function gioInLunarYear(ld, lm, ly) {
    for (let d = ld; d >= ld - 1; d--) {
      const s = lunar2solar(d, lm, ly, 0);
      if (!s) continue;
      const back = solar2lunar(s.d, s.m, s.y);
      if (back.m === lm && !back.leap) return s;
    }
    return lunar2solar(Math.min(ld, 29), lm, ly, 0);
  }
  // Ngày tiết Thanh minh (Mặt Trời ở 15°), theo giờ Việt Nam
  function thanhMinh(y) {
    const lon = (d) => sunLongitude(jdFromDate(d, 4, y) - 0.5 - TZ / 24) * 180 / PI;
    for (let d = 2; d <= 7; d++) if (lon(d) < 15 && lon(d + 1) >= 15) return { d, m: 4, y };
    return { d: 5, m: 4, y };
  }
  const CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
  const CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
  const canChi = (y) => CAN[(y + 6) % 10] + ' ' + CHI[(y + 8) % 12];
  const THANG = ['', 'Giêng', 'Hai', 'Ba', 'Tư', 'Năm', 'Sáu', 'Bảy', 'Tám', 'Chín', 'Mười', 'Một', 'Chạp'];
  const thangTen = (m) => (m === 11 ? 'Mười Một' : THANG[m]);

  /* --- Tiện ích --- */
  const fold = (s) => (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
  // Gõ có dấu thì so đúng dấu ("Vân" không ra "Văn"); gõ không dấu thì so bỏ dấu ("van" ra cả hai)
  const hasMark = (q) => /[^\x00-\x7F]/.test(q);
  function nameMatch(text, q) {
    q = (q || '').trim().normalize('NFC').toLowerCase(); if (!q) return true;
    const t = (text || '').normalize('NFC').toLowerCase();
    const words = q.split(/\s+/);
    if (hasMark(q)) return words.every((w) => new RegExp('(^|\\s)' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'u').test(t) || t.includes(w) && w.length > 2);
    const ft = fold(t);
    return words.every((w) => new RegExp('(^|\\s)' + fold(w).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).test(ft));
  }
  function nameScore(text, q) { // càng nhỏ càng khớp tốt
    const t = (text || '').normalize('NFC').toLowerCase(), qq = (q || '').trim().normalize('NFC').toLowerCase();
    if (t === qq) return 0; const last = t.split(/\s+/).pop();
    if (last === qq || fold(last) === fold(qq)) return 1; if (t.startsWith(qq)) return 2; return 3;
  }
  const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX'];
  const roman = (n) => ROMAN[n] || String(n);
  const uid = () => 'p' + Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-3);
  function fmtDate(o) {
    if (!o || !o.y) return '';
    const pre = o.approx ? 'khoảng ' : '';
    if (o.d && o.m) return pre + String(o.d).padStart(2, '0') + '/' + String(o.m).padStart(2, '0') + '/' + o.y;
    if (o.m) return pre + String(o.m).padStart(2, '0') + '/' + o.y;
    return pre + o.y;
  }
  function parseDateText(t) { // "12/3/1920", "1920", "khoảng 1920"
    t = (t || '').trim(); if (!t) return null;
    const approx = /kho[aả]ng|~|abt|c\./i.test(t);
    const n = t.match(/\d+/g); if (!n) return null;
    if (n.length >= 3 && +n[0] > 31) return { d: +n[2], m: +n[1], y: +n[0], approx }; // 2026-12-20
    if (n.length >= 3) return { d: +n[0], m: +n[1], y: +n[2] < 100 ? 2000 + +n[2] - (+n[2] > 40 ? 100 : 0) : +n[2], approx };
    if (n.length === 2) return { m: +n[0], y: +n[1], approx };
    return { y: +n[0], approx };
  }

  /* --- GEDCOM --- */
  const MON = { JAN: 1, FEB: 2, MAR: 3, APR: 4, MAY: 5, JUN: 6, JUL: 7, AUG: 8, SEP: 9, OCT: 10, NOV: 11, DEC: 12 };
  function gedDate(s, mdFirst) {
    if (!s) return null;
    s = String(s).trim().toUpperCase();
    const approx = /\b(ABT|EST|CAL|BEF|AFT|BET|ABOUT)\b/.test(s);
    const n = s.match(/(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{3,4})/);
    if (n) {
      let a = +n[1], b = +n[2], y = +n[3];
      if (a === 1 && b === 1) return { y, approx: true, placeholder: true }; // 1/1/YYYY = chỉ biết năm
      let d, m;
      if (a > 12) { d = a; m = b; } else if (b > 12) { m = a; d = b; } else if (mdFirst === false) { d = a; m = b; } else { m = a; d = b; }
      const o = { d, m, y }; if (a <= 12 && b <= 12 && a !== b) o.ambiguous = true; if (approx) o.approx = true; return o;
    }
    const m = s.match(/(?:(\d{1,2})\s+)?(?:(JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC)\s+)?(\d{3,4})/);
    if (m) { const o = { y: +m[3] }; if (m[2]) o.m = MON[m[2]]; if (m[1] && m[2]) o.d = +m[1]; if (approx) o.approx = true; return o; }
    return null;
  }
  function decodeGed(buf) {
    try { return new TextDecoder('utf-8', { fatal: true }).decode(buf).replace(/^\uFEFF/, ''); }
    catch (e) {
      try { const u16 = new TextDecoder('utf-16').decode(buf); if (/0 HEAD/.test(u16)) return u16; } catch (_) {}
      try { return new TextDecoder('windows-1258').decode(buf); } catch (_) { return new TextDecoder('latin1').decode(buf); }
    }
  }
  function eduOf(r) {
    const e = r.kids.find((k) => k.tag === 'GRAD' || k.tag === 'EDUC'); if (!e) return {};
    const get = (t) => ((e.kids.find((k) => k.tag === t) || {}).val || '').trim();
    const school = get('AGNC') || get('ADDR') || get('PLAC') || e.val.trim();
    const lv = /đại học|university|học viện/i.test(school) ? 'daihoc' : /cao đẳng/i.test(school) ? 'caodang' : /trung cấp/i.test(school) ? 'trungcap' : /thpt|cấp 3/i.test(school) ? 'thpt' : '';
    const dt = e.kids.find((k) => k.tag === 'DATE'); const y = dt ? (dt.val.match(/\d{4}/) || [])[0] : '';
    return { hocVan: lv, truong: school + (y ? ' (tốt nghiệp ' + y + ')' : '') };
  }
  // Học vấn tự tính theo năm sinh cho trẻ em và người trẻ
  const HV = { khong: 'Không đi học', nhatre: 'Nhà trẻ', maugiao: 'Mẫu giáo', tieuhoc: 'Tiểu học', thcs: 'THCS', thpt: 'THPT', trungcap: 'Trung cấp', caodang: 'Cao đẳng', daihoc: 'Đại học', thacsi: 'Thạc sĩ', tiensi: 'Tiến sĩ' };
  // Tuổi đi học tính theo năm học (bắt đầu tháng 9): năm học sy, trẻ sinh năm by thì "tuổi đi học" = sy - by.
  // 1–2 tuổi: nhà trẻ · 3, 4, 5 tuổi: mẫu giáo bé, nhỡ, lớn · 6 tuổi: lớp 1 … 17 tuổi: lớp 12.
  function autoSchool(p, now) {
    if (!p.living || !p.birth || !p.birth.y || p.birth.approx) return null;
    now = now || new Date();
    const sy = now.getMonth() >= 8 ? now.getFullYear() : now.getFullYear() - 1;
    const t = sy - p.birth.y, grade = t - 5, age = now.getFullYear() - p.birth.y;
    if (t < 1) return { label: 'Chưa đi học', level: '', job: 'Trẻ nhỏ' };
    if (t <= 2) return { label: 'Nhà trẻ', level: 'nhatre', job: 'Trẻ nhỏ' };
    if (t <= 5) return { label: 'Mẫu giáo lớp ' + ['Bé', 'Nhỡ', 'Lớn'][t - 3], level: 'maugiao', job: 'Trẻ nhỏ' };
    if (grade <= 5) return { label: 'Lớp ' + grade + ' · Tiểu học', level: 'tieuhoc', job: 'Học sinh' };
    if (grade <= 9) return { label: 'Lớp ' + grade + ' · THCS', level: 'thcs', job: 'Học sinh' };
    if (grade <= 12) return { label: 'Lớp ' + grade + ' · THPT', level: 'thpt', job: 'Học sinh' };
    if (grade <= 16 && age <= 22) return { label: 'Có thể đang học đại học, cao đẳng (năm ' + (grade - 12) + ')', level: 'daihoc', job: age < 19 ? 'Sinh viên' : '' };
    return null;
  }
  function eduLevel(p) { if (p.hocVan) return p.hocVan; const a = autoSchool(p); return a ? a.level : ''; }
  function eduText(p) {
    if (p.hocVan || p.lopHoc || p.truong) {
      const parts = [];
      if (p.lopHoc) parts.push('Học đến lớp ' + p.lopHoc);
      if (p.hocVan) parts.push(HV[p.hocVan] || p.hocVan);
      if (p.truong) parts.push(p.truong);
      return { text: parts.join(' · '), auto: false };
    }
    const a = autoSchool(p); return a ? { text: a.label, auto: true } : null;
  }
  function jobText(p) { if (p.job) return { text: p.job, auto: false }; const a = autoSchool(p); return a && a.job ? { text: a.job, auto: true } : null; }
  const PREFIX_WORDS = /^(cụ|cụ ông|cụ bà|ông|bà|kỵ|cố)$/i;
  function parseGedcom(text) {
    const lines = text.split(/\r\n|\r|\n/);
    const recs = []; const stack = [];
    for (const raw of lines) {
      const mm = raw.match(/^\s*(\d+)\s+(@[^@]+@\s+)?(\S+)(?:\s(.*))?$/);
      if (!mm) continue;
      const lvl = +mm[1], xref = mm[2] ? mm[2].trim() : null, tag = mm[3].toUpperCase(), val = mm[4] || '';
      if (tag === 'CONC' || tag === 'CONT') {
        const p = stack[lvl - 1]; if (p) p.val += (tag === 'CONT' && p.val ? '\n' : '') + val; continue;
      }
      const node = { tag, val, xref, kids: [] };
      if (lvl === 0) { recs.push(node); stack.length = 0; stack[0] = node; }
      else if (stack[lvl - 1]) { stack[lvl - 1].kids.push(node); stack[lvl] = node; stack.length = lvl + 1; }
    }
    const first = (n, t) => n && n.kids.find((k) => k.tag === t);
    const all = (n, t) => (n ? n.kids.filter((k) => k.tag === t) : []);
    const noteRec = {}, objRec = {};
    for (const r of recs) {
      if (r.tag === 'NOTE' && r.xref) noteRec[r.xref] = r.val.trim();
      if (r.tag === 'OBJE' && r.xref) { const f = first(r, 'FILE'); if (f) objRec[r.xref] = f.val.trim(); }
    }
    const noteText = (n) => { const v = (n.val || '').trim(); return /^@[^@]+@$/.test(v) ? (noteRec[v] || '') : v; };
    const subText = (n) => { if (!n) return ''; const out = []; const walk = (x) => { x.kids.forEach((k) => { if (k.tag === 'NOTE') out.push(noteText(k)); else if (/^(AGNC|CAUS|TYPE|_[A-Z]+)$/.test(k.tag) && k.val && !/^@/.test(k.val)) out.push(k.val); }); }; walk(n); return out.join('\n'); };
    const findLunar = (t) => { const g = (t || '').match(/(\d{1,2})\s*[\/\-.]\s*(\d{1,2})(?:\s*[\/\-.]\s*(\d{2,4}))?[^\n]{0,15}?(âm|al\b|a\.l)/i); return g && +g[1] <= 30 && +g[2] <= 12 ? { d: +g[1], m: +g[2], y: g[3] ? +g[3] : null } : null; };
    const people = {}, map = {};
    for (const r of recs) if (r.tag === 'INDI' && r.xref) {
      const id = 'g' + r.xref.replace(/[^A-Za-z0-9]/g, '');
      map[r.xref] = id;
      const names = all(r, 'NAME');
      const typeOf = (n) => { const t = first(n, 'TYPE'); return t ? t.val.trim().toLowerCase() : ''; };
      const main = names.find((n) => !typeOf(n)) || names.find((n) => typeOf(n) !== 'nick' && typeOf(n) !== 'married') || null;
      const nickN = names.find((n) => typeOf(n) === 'nick');
      let prefix = '';
      [...names, r].forEach((n) => { const x = first(n, 'NPFX'); if (x && !prefix) prefix = x.val.trim(); });
      let name = '', sur = '', given = '';
      if (main) {
        const g = first(main, 'GIVN'), su = first(main, 'SURN'), sec = first(main, 'SECG');
        const mt = main.val.match(/^([^\/]*)\/([^\/]*)\/?(.*)$/);
        given = g ? g.val.trim() : mt ? (mt[1] + ' ' + mt[3]).trim() : main.val.trim();
        sur = su ? su.val.trim() : mt ? mt[2].trim() : '';
        if (sec && sec.val.trim() && g) given = sec.val.trim() + ' ' + g.val.trim();
        else if (!sec && g && mt && mt[1].trim() && mt[1].trim() !== g.val.trim()) { // "Khiếu Trọng /Trần/" không có SECG
          const parts = mt[1].trim().split(/\s+/); if (parts[0] === g.val.trim() && parts.length > 1) given = parts.slice(1).join(' ') + ' ' + parts[0];
        }
      }
      if (PREFIX_WORDS.test(given)) { if (!prefix) prefix = given; given = ''; }
      if (given) name = sur && !fold(given).startsWith(fold(sur)) ? sur + ' ' + given : given;
      const sexN = first(r, 'SEX');
      const sex = sexN && /^F/i.test(sexN.val) ? 'F' : (sexN && /^M/i.test(sexN.val) ? 'M' : '');
      if (!name) {
        const pf = prefix ? prefix.charAt(0).toUpperCase() + prefix.slice(1) : '';
        name = ((pf || (sex === 'F' ? 'Bà' : 'Ông')) + (pf && sex === 'F' && !/bà/i.test(pf) ? ' bà' : '') + (sur ? ' ' + sur : '') + ' (chưa rõ tên)').replace(/\s+/g, ' ');
      }
      name = name.replace(/\s+/g, ' ').trim();
      const b = first(r, 'BIRT'), d = first(r, 'DEAT'), bu = first(r, 'BURI'), occ = first(r, 'OCCU');
      const birth = b && first(b, 'DATE') ? gedDate(first(b, 'DATE').val) : null;
      let death = d && first(d, 'DATE') ? gedDate(first(d, 'DATE').val) : null;
      const deathTxt = subText(d);
      let lunarDeath = findLunar(deathTxt);
      if (death && death.ambiguous && lunarDeath) { // chọn cách đọc ngày/tháng khớp với ngày âm đã ghi
        const alt = { d: death.m, m: death.d, y: death.y };
        const l1 = solar2lunar(death.d, death.m, death.y), l2 = solar2lunar(alt.d, alt.m, alt.y);
        if (!(l1.d === lunarDeath.d && l1.m === lunarDeath.m) && l2.d === lunarDeath.d && l2.m === lunarDeath.m) death = alt;
      }
      if (lunarDeath && lunarDeath.y && lunarDeath.y > 1000) { // có ngày âm đủ năm: lấy âm lịch làm chuẩn, tính lại ngày dương
        const sol = lunar2solar(lunarDeath.d, lunarDeath.m, lunarDeath.y, 0);
        if (sol && (!death || death.d !== sol.d || death.m !== sol.m || death.y !== sol.y)) { if (death && death.d) lunarDeath.oldSolar = fmtDate(death); death = { d: sol.d, m: sol.m, y: sol.y }; }
      }
      if (death) { delete death.ambiguous; delete death.placeholder; }
      if (lunarDeath) lunarDeath = Object.assign({ d: lunarDeath.d, m: lunarDeath.m }, lunarDeath.y > 1000 ? { y: lunarDeath.y } : {}, lunarDeath.oldSolar ? { oldSolar: lunarDeath.oldSolar } : {});
      const notes = all(r, 'NOTE').map(noteText).filter(Boolean);
      const place = b ? (first(b, 'PLAC') || {}).val || '' : '';
      const ob = first(r, 'OBJE');
      const p = {
        id, name, sex, prefix, nick: nickN ? ((first(nickN, 'GIVN') || {}).val || nickN.val.replace(/\//g, '')).trim() : '',
        fatherId: null, motherId: null, spouses: [], birth: birth && !birth.placeholder ? (delete birth.ambiguous, birth) : birth ? { y: birth.y, approx: true } : null, death,
        living: !d, lunarDeath, tenHuy: '', tenTu: '',
        burial: bu && first(bu, 'PLAC') ? first(bu, 'PLAC').val : '',
        place: place.replace(/,\s*Việt Nam$/, ''), job: occ ? ((first(occ, 'AGNC') || {}).val || occ.val || '').trim() : '',
        ...eduOf(r),
        workPlace: occ ? (((first(occ, 'PLAC') || {}).val || (first(occ, 'ADDR') || {}).val || '').replace(/,\s*Việt Nam$/, '')).trim() : '',
        note: notes.join('\n'), order: 0, photo: ob && objRec[ob.val.trim()] ? objRec[ob.val.trim()] : '',
      };
      if (!p.lunarDeath) { const g = findLunar(p.note) || (/gi[ỗo]/i.test(p.note) ? (p.note.match(/gi[ỗo]\D{0,20}?(\d{1,2})\s*[\/\-.]\s*(\d{1,2})/i) || null) : null); if (g) p.lunarDeath = Array.isArray(g) ? { d: +g[1], m: +g[2] } : { d: g.d, m: g.m }; }
      people[id] = p;
    }
    for (const r of recs) if (r.tag === 'FAM') {
      const h = first(r, 'HUSB'), w = first(r, 'WIFE');
      const hid = h && map[h.val.trim()], wid = w && map[w.val.trim()];
      if (hid && wid) {
        if (!people[hid].spouses.includes(wid)) people[hid].spouses.push(wid);
        if (!people[wid].spouses.includes(hid)) people[wid].spouses.push(hid);
      }
      const mar = first(r, 'MARR'), md = mar && first(mar, 'DATE') ? gedDate(first(mar, 'DATE').val) : null;
      if (hid && wid && md) { delete md.ambiguous; if (md.placeholder) { delete md.placeholder; md.approx = true; } people[hid].marriage = Object.assign(people[hid].marriage || {}, { [wid]: md }); people[wid].marriage = Object.assign(people[wid].marriage || {}, { [hid]: md }); }
      all(r, 'CHIL').forEach((c, i) => {
        const cid = map[c.val.trim()]; if (!cid) return;
        if (hid) people[cid].fatherId = hid;
        if (wid) people[cid].motherId = wid;
        people[cid].order = i + 1;
      });
    }
    // Người không có ngày sinh, không ghi đã mất nhưng có con sinh trước 1950 thì coi như đã mất
    const list = Object.values(people), kids = {};
    list.forEach((p) => [p.fatherId, p.motherId].forEach((x) => x && (kids[x] = kids[x] || []).push(p)));
    const oldest = (id, depth) => { let mn = 9999; (kids[id] || []).forEach((k) => { if (k.birth && k.birth.y) mn = Math.min(mn, k.birth.y); if (depth < 4) mn = Math.min(mn, oldest(k.id, depth + 1) + 25 * 0); }); return mn; };
    const yr = new Date().getFullYear();
    list.forEach((p) => {
      if (!p.living) return;
      if (p.birth && p.birth.y) { if (p.birth.y < yr - 100) p.living = false; return; }
      const o = oldest(p.id, 0); if (o < 1950) p.living = false;
      if (/^cụ/i.test(p.prefix || '')) p.living = false;
    });
    list.forEach((p) => { if (!p.living) return; (p.spouses || []).forEach((s) => { const q = people[s]; if (q && !q.living && /^cụ/i.test(q.prefix || '') && !(p.birth && p.birth.y)) p.living = false; }); });
    return list;
  }
  function toGedcom(list, title) {
    const L = ['0 HEAD', '1 SOUR GiaPhaPhamVan', '1 GEDC', '2 VERS 5.5.1', '2 FORM LINEAGE-LINKED', '1 CHAR UTF-8'];
    const M = ['', 'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    const gd = (o) => (o.approx ? 'ABT ' : '') + (o.d && o.m ? o.d + ' ' : '') + (o.m ? M[o.m] + ' ' : '') + o.y;
    const byId = Object.fromEntries(list.map((p) => [p.id, p]));
    const xr = {}; list.forEach((p, i) => (xr[p.id] = '@I' + (i + 1) + '@'));
    const fams = {}; // key "f|m"
    const famKey = (f, m) => (f || '') + '|' + (m || '');
    list.forEach((p) => {
      if (p.fatherId || p.motherId) {
        const k = famKey(byId[p.fatherId] ? p.fatherId : '', byId[p.motherId] ? p.motherId : '');
        (fams[k] = fams[k] || { f: k.split('|')[0], m: k.split('|')[1], c: [] }).c.push(p);
      }
      (p.spouses || []).forEach((s) => {
        if (!byId[s]) return;
        const f = p.sex === 'F' ? s : p.id, m = p.sex === 'F' ? p.id : s;
        const k = famKey(f, m); fams[k] = fams[k] || { f, m, c: [] };
      });
    });
    const famList = Object.values(fams); famList.forEach((f, i) => (f.x = '@F' + (i + 1) + '@'));
    for (const p of list) {
      const parts = p.name.split(' '), sur = parts[0], giv = parts.slice(1).join(' ');
      L.push('0 ' + xr[p.id] + ' INDI', '1 NAME ' + giv + ' /' + sur + '/', '2 SURN ' + sur, '2 GIVN ' + giv);
      if (p.tenTu) L.push('2 NICK ' + p.tenTu);
      if (p.sex) L.push('1 SEX ' + p.sex);
      if (p.birth && p.birth.y) L.push('1 BIRT', '2 DATE ' + gd(p.birth));
      if (!p.living) { L.push('1 DEAT' + (p.death && p.death.y ? '' : ' Y')); if (p.death && p.death.y) L.push('2 DATE ' + gd(p.death)); }
      if (p.burial) L.push('1 BURI', '2 PLAC ' + p.burial);
      const notes = [];
      if (p.tenHuy) notes.push('Tên húy: ' + p.tenHuy);
      if (p.lunarDeath) notes.push('Giỗ: ' + p.lunarDeath.d + '/' + p.lunarDeath.m + (p.lunarDeath.y ? '/' + p.lunarDeath.y : '') + ' âm lịch');
      if (p.note) notes.push(p.note);
      if (notes.length) {
        const ls = notes.join('\n').split('\n');
        L.push('1 NOTE ' + ls[0]); ls.slice(1).forEach((x) => L.push('2 CONT ' + x));
      }
      famList.forEach((f) => { if (f.f === p.id || f.m === p.id) L.push('1 FAMS ' + f.x); if (f.c.includes(p)) L.push('1 FAMC ' + f.x); });
    }
    for (const f of famList) {
      L.push('0 ' + f.x + ' FAM');
      if (f.f) L.push('1 HUSB ' + xr[f.f]);
      if (f.m) L.push('1 WIFE ' + xr[f.m]);
      const md = f.f && f.m && byId[f.f] && (byId[f.f].marriage || {})[f.m]; if (md && md.y) L.push('1 MARR', '2 DATE ' + gd(md));
      f.c.sort((a, b) => (a.order || 99) - (b.order || 99)).forEach((c) => L.push('1 CHIL ' + xr[c.id]));
    }
    L.push('0 TRLR');
    return L.join('\n') + '\n';
  }

  /* --- Mô hình dòng họ --- */
  function build(list, rootId) {
    const byId = {}; list.forEach((p) => (byId[p.id] = p));
    const kidsOf = {}; list.forEach((p) => {
      [p.fatherId, p.motherId].forEach((par) => { if (par && byId[par]) (kidsOf[par] = kidsOf[par] || []).push(p); });
    });
    const birthKey = (p) => (p.order ? p.order : 50) * 1e4 + (p.birth && p.birth.y ? p.birth.y : 9999);
    const sortKids = (a) => a.slice().sort((x, y) => (x.order && y.order ? x.order - y.order : 0) || (x.birth && y.birth && x.birth.y && y.birth.y ? x.birth.y - y.birth.y : 0) || (x.order || 99) - (y.order || 99));
    // gốc: theo cài đặt, hoặc tổ tiên không cha mẹ có nhiều hậu duệ nhất
    const descCount = {};
    const count = (id, seen) => { if (seen.has(id)) return 0; seen.add(id); let n = 0; (kidsOf[id] || []).forEach((k) => (n += 1 + count(k.id, seen))); return n; };
    let root = rootId && byId[rootId] ? byId[rootId] : null;
    if (!root) {
      let best = -1;
      list.forEach((p) => { if (!byId[p.fatherId] && !byId[p.motherId]) { const c = count(p.id, new Set()); descCount[p.id] = c; if (c > best || (c === best && p.sex === 'M' && root && root.sex !== 'M')) { best = c; root = p; } } });
    }
    const blood = new Set(), gen = {}, branch = {}, ngoai = {};
    if (root) {
      // Đời chỉ tính theo con trai: con (cả trai, gái) của người nam trong họ là người trong họ;
      // con của con gái là ngoại tộc, không đánh số đời.
      const q = [root]; blood.add(root.id); gen[root.id] = 1;
      while (q.length) {
        const p = q.shift();
        if (p.sex === 'F' && p.id !== root.id) continue;
        for (const k of (kidsOf[p.id] || [])) {
          if (blood.has(k.id)) continue;
          if (k.fatherId !== p.id && k.fatherId && byId[k.fatherId]) continue; // chỉ đi theo đường cha
          blood.add(k.id); gen[k.id] = gen[p.id] + 1;
          branch[k.id] = gen[p.id] === 1 ? k.id : branch[p.id];
          q.push(k);
        }
      }
      // ngoại tộc: hậu duệ của con gái trong họ
      const nq = [];
      list.forEach((p) => { if (blood.has(p.id) && p.sex === 'F') (kidsOf[p.id] || []).forEach((k) => { if (!blood.has(k.id) && !ngoai[k.id]) { ngoai[k.id] = { via: p.id, depth: 1 }; nq.push(k); } }); });
      while (nq.length) { const p = nq.shift(); (kidsOf[p.id] || []).forEach((k) => { if (!blood.has(k.id) && !ngoai[k.id]) { ngoai[k.id] = { via: ngoai[p.id].via, depth: ngoai[p.id].depth + 1 }; nq.push(k); } }); }
      list.forEach((p) => { if (!blood.has(p.id) && !ngoai[p.id]) { const s = (p.spouses || []).find((x) => blood.has(x)); if (s) { gen[p.id] = gen[s]; branch[p.id] = branch[s]; } else { const n = (p.spouses || []).find((x) => ngoai[x]); if (n) ngoai[p.id] = Object.assign({ spouse: true }, ngoai[n]); } } });
    }
    // Thông gia: có liên hệ với cây (qua cha mẹ, con, vợ chồng) nhưng không thuộc nội tộc, dâu rể, ngoại tộc
    const thongGia = {};
    if (root) {
      const inTree = (id) => blood.has(id) || gen[id] || ngoai[id];
      const nb = (p) => [p.fatherId, p.motherId, ...(p.spouses || []), ...((kidsOf[p.id] || []).map((k) => k.id))].filter((x) => x && byId[x]);
      const q = [];
      list.forEach((p) => { if (!inTree(p.id)) return; nb(p).forEach((x) => { if (!inTree(x) && !thongGia[x]) { thongGia[x] = { via: p.id }; q.push(byId[x]); } }); });
      while (q.length) { const p = q.shift(); nb(p).forEach((x) => { if (!inTree(x) && !thongGia[x]) { thongGia[x] = { via: thongGia[p.id].via }; q.push(byId[x]); } }); }
    }
    const maxGen = Math.max(0, ...Object.values(gen));
    const rootSons = root ? sortKids(kidsOf[root.id] || []) : [];
    return { byId, kidsOf, root, blood, gen, branch, ngoai, thongGia, maxGen, rootSons, sortKids, treeKids: (p) => sortKids((kidsOf[p.id] || []).filter((k) => k.fatherId === p.id || !byId[k.fatherId] || !blood.has(k.fatherId))) };
  }
  function ageAm(p) { return p.birth && p.birth.y && p.death && p.death.y ? p.death.y - p.birth.y + 1 : null; }
  function lunarOfDeath(p) {
    if (p.lunarDeath && p.lunarDeath.d && p.lunarDeath.m) return { d: p.lunarDeath.d, m: p.lunarDeath.m, y: p.lunarDeath.y || null, manual: true };
    if (p.death && p.death.d && p.death.m && p.death.y && !p.death.approx) { const l = solar2lunar(p.death.d, p.death.m, p.death.y); return { d: l.d, m: l.m, y: l.y, leap: l.leap }; }
    return null;
  }
  function nextGio(p, today) {
    const l = lunarOfDeath(p); if (!l) return null;
    const t = today || new Date(); const t0 = new Date(t.getFullYear(), t.getMonth(), t.getDate());
    const tl = solar2lunar(t.getDate(), t.getMonth() + 1, t.getFullYear());
    for (let ly = tl.y - 1; ly <= tl.y + 1; ly++) {
      const s = gioInLunarYear(l.d, l.m, ly); if (!s) continue;
      const dt = new Date(s.y, s.m - 1, s.d);
      if (dt >= t0) return { date: dt, solar: s, lunar: l, lunarYear: ly, days: Math.round((dt - t0) / 864e5) };
    }
    return null;
  }

  /* --- Xưng hô --- */
  function relation(M, aId, bId) {
    const { byId } = M; const A = byId[aId], B = byId[bId];
    if (!A || !B) return null;
    if (aId === bId) return { call: 'Chính mình', note: '' };
    const blood = bloodRel(M, A, B);
    if (blood) return blood;
    if ((A.spouses || []).includes(bId)) return { call: B.sex === 'F' ? 'Vợ' : 'Chồng', note: '', side: 'giadinh', dA: 0, dB: 0 };
    // B là vợ/chồng của người có quan hệ máu với A
    for (const x of (B.spouses || [])) {
      const X = byId[x]; if (!X) continue;
      const r = bloodRel(M, A, X); if (!r) continue;
      return { call: inLaw(r.key, X, B), note: (B.sex === 'F' ? 'Vợ' : 'Chồng') + ' của ' + X.name + ' (' + r.call.toLowerCase() + ' của bạn)', side: r.side, dA: r.dA, dB: r.dB, inlaw: true };
    }
    // vợ/chồng của A có quan hệ máu với B
    for (const s of (A.spouses || [])) {
      const S = byId[s]; if (!S) continue;
      const r = bloodRel(M, S, B); if (!r) continue;
      const side = S.sex === 'F' ? 'vợ' : 'chồng';
      let call = r.call;
      if (r.key === 'up1') call = (B.sex === 'F' ? 'Mẹ ' : 'Bố ') + side;
      else if (/^(Anh|Chị|Em)( ruột)?$/.test(r.call)) call = r.call.replace(' ruột', '') + ' ' + side;
      else call = r.call + ' bên ' + side;
      return { call, note: 'Họ hàng bên ' + side + ': ' + r.call.toLowerCase() + ' của ' + S.name, side: 'vochong', dA: r.dA, dB: r.dB };
    }
    for (const s of (A.spouses || [])) { // vợ/chồng của họ hàng bên vợ (chồng) mình
      const Sp = byId[s]; if (!Sp) continue;
      for (const x of (B.spouses || [])) { const X = byId[x]; if (!X) continue; const r = bloodRel(M, Sp, X); if (!r) continue;
        const side = Sp.sex === 'F' ? 'vợ' : 'chồng';
        const call = r.key === 'up1' ? (B.sex === 'F' ? 'Mẹ ' + side + ' (mẹ kế)' : 'Bố ' + side + ' (bố dượng)') : r.key === 'up2' ? (B.sex === 'F' ? 'Bà ' : 'Ông ') + 'bên ' + side : inLaw(r.key, X, B) + ' bên ' + side;
        return { call, note: (B.sex === 'F' ? 'Vợ' : 'Chồng') + ' của ' + X.name + ' (' + r.call.toLowerCase() + ' của ' + Sp.name + ')', side: 'vochong', dA: r.dA, dB: r.dB, inlaw: true }; }
    }
    const pr = pathRel(M, A, B); if (pr) return pr;
    return { call: 'Chưa xác định', note: 'Không tìm thấy quan hệ nào trong dữ liệu.' };
  }
  // Đường liên hệ ngắn nhất qua cha mẹ, con, vợ chồng; gợi ý cách gọi theo vai vế
  function pathRel(M, A, B) {
    const byId = M.byId, kids = M.kidsOf;
    const edges = (p) => {
      const out = [];
      if (byId[p.fatherId]) out.push([p.fatherId, 'bố', 1]); if (byId[p.motherId]) out.push([p.motherId, 'mẹ', 1]);
      (p.spouses || []).forEach((s) => byId[s] && out.push([s, byId[s].sex === 'F' ? 'vợ' : 'chồng', 0]));
      (kids[p.id] || []).forEach((k) => out.push([k.id, k.sex === 'F' ? 'con gái' : 'con trai', -1]));
      return out;
    };
    const prev = { [A.id]: null }, q = [A.id];
    while (q.length && !(B.id in prev)) { const id = q.shift(); if ((prev[id] && prev[id].d) >= 7) continue; for (const [x, lab, g] of edges(byId[id])) if (!(x in prev)) { prev[x] = { from: id, lab, g, d: ((prev[id] && prev[id].d) || 0) + 1 }; q.push(x); } }
    if (!(B.id in prev)) return null;
    const steps = []; let cur = B.id; while (prev[cur]) { steps.unshift(prev[cur]); cur = prev[cur].from; }
    const back = []; let c2 = B.id; while (prev[c2]) { back.unshift(c2); c2 = prev[c2].from; }
    const chain = []; // gộp "bố/mẹ" rồi "con" thành anh chị em
    for (let i = 0; i < back.length; i++) {
      const s0 = prev[back[i]], s1 = back[i + 1] && prev[back[i + 1]];
      if (s1 && s0.g === 1 && s1.g === -1) { const sib = byId[back[i + 1]]; chain.push({ lab: sib.sex === 'F' ? 'chị em gái' : 'anh em trai', g: 0, id: back[i + 1] }); i++; }
      else chain.push({ lab: s0.lab, g: s0.g, id: back[i] });
    }
    const gen = chain.reduce((a, s) => a + s.g, 0), male = B.sex !== 'F';
    const ageB = B.birth && B.birth.y, ageA = A.birth && A.birth.y;
    let call;
    if (gen >= 3) call = male ? 'Cụ ông' : 'Cụ bà'; else if (gen === 2) call = male ? 'Ông' : 'Bà';
    else if (gen === 1) call = male ? 'Bác hoặc chú' : 'Bác hoặc cô, dì';
    else if (gen === 0) call = ageA && ageB ? (ageB < ageA ? (male ? 'Anh' : 'Chị') : 'Em') : (male ? 'Anh hoặc em' : 'Chị hoặc em');
    else call = 'Cháu';
    const desc = chain.map((s) => s.lab + ' ' + byId[s.id].name);
    const path = 'Theo đường: bạn → ' + desc.join(' → ');
    return { call: call + ' (họ hàng xa)', note: path + '. Gọi theo vai vế ' + (gen > 0 ? 'trên bạn ' + gen + ' đời' : gen < 0 ? 'dưới bạn ' + -gen + ' đời' : 'ngang hàng') + '.', side: 'xa', gen };
  }
  function ancestors(M, id) {
    const res = new Map(); res.set(id, [id]); const q = [id];
    while (q.length) {
      const c = q.shift(), p = M.byId[c];
      for (const par of [p.fatherId, p.motherId]) if (par && M.byId[par] && !res.has(par)) { res.set(par, res.get(c).concat(par)); q.push(par); }
    }
    return res;
  }
  function olderThan(M, x, y) { // x lớn hơn y?
    const bx = x.birth && x.birth.y, by = y.birth && y.birth.y;
    if (bx && by && bx !== by) return bx < by;
    if (x.order && y.order && x.order !== y.order) return x.order < y.order;
    if (bx && by && x.birth.m && y.birth.m) return x.birth.m * 40 + (x.birth.d || 0) < y.birth.m * 40 + (y.birth.d || 0);
    return x.id < y.id;
  }
  function bloodRel(M, A, B) { const r = bloodRel0(M, A, B); if (r && r._m) { r.dA = r._m.dA; r.dB = r._m.dB; r.side = r._m.side; delete r._m; } return r; }
  function bloodRel0(M, A, B) {
    const aA = ancestors(M, A.id), aB = ancestors(M, B.id);
    let best = null;
    for (const [anc, pa] of aA) if (aB.has(anc)) { const pb = aB.get(anc); const s = pa.length + pb.length; if (!best || s < best.s) best = { anc, pa, pb, s }; }
    if (!best) return null;
    const dA = best.pa.length - 1, dB = best.pb.length - 1, byId = M.byId;
    const side = dA >= 1 && best.pa[1] === A.motherId ? 'ngoại' : 'nội';
    const male = B.sex !== 'F';
    const _m = { dA, dB, side };
    const R = (o) => Object.assign(o, { _m });
    if (dB === 0) { // B là tổ tiên của A
      const t = dA === 1 ? (male ? 'Bố' : 'Mẹ') : dA === 2 ? (male ? 'Ông ' : 'Bà ') + side : dA === 3 ? (male ? 'Cụ ông' : 'Cụ bà') : dA === 4 ? (male ? 'Kỵ ông' : 'Kỵ bà') : 'Tổ tiên ' + dA + ' đời trên';
      return R({ call: t, key: 'up' + dA, note: '' });
    }
    if (dA === 0) {
      const t = ['', 'Con', 'Cháu', 'Chắt', 'Chít'][dB] || 'Hậu duệ đời thứ ' + dB;
      return R({ call: t, key: 'down' + dB, note: '' });
    }
    const cA = byId[best.pa[dA - 1]], cB = byId[best.pb[dB - 1]];
    const senior = cA && cB && cA.id !== cB.id ? olderThan(M, cB, cA) : olderThan(M, B, A);
    const ancName = byId[best.anc].name;
    const note = 'Cùng là con cháu của ' + ancName + '.';
    const ho = dA >= 2 ? ' họ' : '';
    if (dA === dB) {
      if (dA === 1) { const old = olderThan(M, B, A); return R({ call: old ? (male ? 'Anh' : 'Chị') : 'Em', key: old ? 'sibOld' : 'sibYoung', note: 'Anh chị em ruột.' }); }
      return R({ call: senior ? (male ? 'Anh họ' : 'Chị họ') : 'Em họ', key: senior ? 'sibOld' : 'sibYoung', note: note + ' Vai vế tính theo ngành trên, ngành dưới, không theo tuổi.' });
    }
    if (dB === dA - 1) {
      let t;
      if (senior) t = 'Bác';
      else if (side === 'nội') t = male ? 'Chú' : 'Cô';
      else t = male ? 'Cậu' : 'Dì';
      return R({ call: t + (dB >= 2 ? ' họ' : ''), key: t, note: (dA === 2 ? 'Anh chị em của ' + (side === 'nội' ? 'bố' : 'mẹ') + ' bạn.' : note) });
    }
    if (dB === dA - 2) return R({ call: (male ? 'Ông' : 'Bà') + (senior ? ' bác' : side === 'nội' ? (male ? ' chú' : ' cô') : (male ? ' cậu' : ' dì')), key: 'up2x', note });
    if (dB < dA - 2) return R({ call: male ? 'Cụ ông' : 'Cụ bà', key: 'up3x', note });
    if (dB === dA + 1) return R({ call: 'Cháu' + ho, key: 'nephew', note });
    if (dB === dA + 2) return R({ call: 'Cháu (hai đời)', key: 'nephew2', note });
    return R({ call: 'Chắt', key: 'nephew3', note });
  }
  function inLaw(key, X, B) {
    const xm = X.sex !== 'F';
    switch (key) {
      case 'sibOld': return xm ? 'Chị dâu' : 'Anh rể';
      case 'sibYoung': return xm ? 'Em dâu' : 'Em rể';
      case 'Chú': return 'Thím';
      case 'Cô': return 'Chú (chồng cô)';
      case 'Bác': return xm ? 'Bác gái' : 'Bác trai';
      case 'Cậu': return 'Mợ';
      case 'Dì': return 'Chú (chồng dì)';
      case 'down1': return xm ? 'Con dâu' : 'Con rể';
      case 'down2': case 'nephew': return xm ? 'Cháu dâu' : 'Cháu rể';
      case 'up1': return B.sex === 'F' ? 'Mẹ (kế)' : 'Bố (dượng)';
      case 'up2': return B.sex === 'F' ? 'Bà' : 'Ông';
      default: return (B.sex === 'F' ? 'Vợ' : 'Chồng') + ' của ' + X.name.split(' ').pop();
    }
  }

  /* --- Lịch .ics --- */
  function icsFor(items, years) {
    const pad = (n) => String(n).padStart(2, '0');
    const esc = (s) => String(s).replace(/([,;\\])/g, '\\$1').replace(/\n/g, '\\n');
    const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//GiaPhaPhamVan//VI', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:Lịch giỗ họ Phạm Văn'];
    const now = new Date(), stamp = now.getUTCFullYear() + pad(now.getUTCMonth() + 1) + pad(now.getUTCDate()) + 'T000000Z';
    const tl = solar2lunar(now.getDate(), now.getMonth() + 1, now.getFullYear());
    for (const it of items) {
      const l = lunarOfDeath(it.p); if (!l) continue;
      for (let ly = tl.y; ly < tl.y + years; ly++) {
        const s = gioInLunarYear(l.d, l.m, ly); if (!s) continue;
        const dt = new Date(s.y, s.m - 1, s.d); if (dt < new Date(now.getFullYear(), now.getMonth(), now.getDate())) continue;
        const nx = new Date(s.y, s.m - 1, s.d + 1);
        const ds = s.y + pad(s.m) + pad(s.d), de = nx.getFullYear() + pad(nx.getMonth() + 1) + pad(nx.getDate());
        L.push('BEGIN:VEVENT', 'UID:' + it.p.id + '-' + ly + '@giapha', 'DTSTAMP:' + stamp, 'DTSTART;VALUE=DATE:' + ds, 'DTEND;VALUE=DATE:' + de,
          'SUMMARY:' + esc('Giỗ ' + it.title), 'DESCRIPTION:' + esc('Ngày ' + l.d + ' tháng ' + thangTen(l.m) + ' âm lịch (năm ' + canChi(ly) + ')'),
          'BEGIN:VALARM', 'TRIGGER:-PT4H', 'ACTION:DISPLAY', 'DESCRIPTION:' + esc('Ngày mai giỗ ' + it.title), 'END:VALARM', 'END:VEVENT');
      }
    }
    L.push('END:VCALENDAR');
    return L.join('\r\n');
  }

  function lunarText(o) { // ngày dương đầy đủ -> "d/m năm Can Chi (âm lịch)"
    if (!o || !o.d || !o.m || !o.y || o.approx) return '';
    const l = solar2lunar(o.d, o.m, o.y);
    return l.d + '/' + l.m + (l.leap ? ' nhuận' : '') + ' năm ' + canChi(l.y);
  }
  return { thanhMinh, nameMatch, nameScore, HV, autoSchool, eduLevel, eduText, jobText, lunarText, solar2lunar, lunar2solar, gioInLunarYear, canChi, thangTen, fold, roman, uid, fmtDate, parseDateText, parseGedcom, decodeGed, toGedcom, build, ageAm, lunarOfDeath, nextGio, relation, icsFor };
})();
if (typeof module !== 'undefined') module.exports = Core;
