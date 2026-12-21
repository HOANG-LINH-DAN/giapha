/* Dữ liệu mẫu (chỉ để xem thử, không lưu) */
const SAMPLE = (() => {
  const P = [];
  const add = (id, name, sex, b, d, fa, mo, sp, extra) => P.push(Object.assign({
    id, name, sex, birth: b ? { y: b } : null,
    death: d ? (Array.isArray(d) ? { d: d[0], m: d[1], y: d[2] } : { y: d }) : null,
    living: !d, fatherId: fa || null, motherId: mo || null, spouses: sp || [], lunarDeath: null,
    tenHuy: '', tenTu: '', burial: '', note: '', order: 0,
  }, extra || {}));
  add('s1', 'Phạm Văn Lộc', 'M', 1855, [22, 1, 1928], null, null, ['s2'], { tenHuy: 'Phạm Quý Công', burial: 'Nghĩa trang họ Phạm, đồng Mả Tổ', note: 'Thủy tổ, người lập ấp và dựng nhà thờ họ.' });
  add('s2', 'Nguyễn Thị Hiền', 'F', 1860, [10, 2, 1935], null, null, ['s1']);
  add('s3', 'Phạm Văn Phúc', 'M', 1880, [5, 12, 1950], 's1', 's2', ['w3'], { order: 1 });
  add('w3', 'Trần Thị Mai', 'F', 1883, [3, 4, 1958], null, null, ['s3']);
  add('s4', 'Phạm Văn Thọ', 'M', 1884, [19, 7, 1956], 's1', 's2', ['w4'], { order: 2 });
  add('w4', 'Lê Thị Đào', 'F', 1887, [28, 9, 1966], null, null, ['s4']);
  add('s5', 'Phạm Thị Lan', 'F', 1887, [2, 3, 1962], 's1', 's2', [], { order: 3 });
  add('s6', 'Phạm Văn An', 'M', 1905, [14, 9, 1978], 's3', 'w3', ['w6'], { order: 1 });
  add('w6', 'Vũ Thị Hoa', 'F', 1908, [20, 1, 1985], null, null, ['s6']);
  add('s7', 'Phạm Văn Bình', 'M', 1909, [30, 11, 1983], 's3', 'w3', [], { order: 2 });
  add('s8', 'Phạm Thị Cúc', 'F', 1912, [8, 4, 1990], 's3', 'w3', [], { order: 3 });
  add('s9', 'Phạm Văn Dũng', 'M', 1910, [21, 6, 1985], 's4', 'w4', ['w9'], { order: 1 });
  add('w9', 'Đỗ Thị Hằng', 'F', 1914, [11, 10, 1992], null, null, ['s9']);
  add('s10', 'Phạm Văn Đức', 'M', 1915, [3, 10, 1997], 's4', 'w4', [], { order: 2 });
  add('s11', 'Phạm Văn Hải', 'M', 1932, [17, 2, 2008], 's6', 'w6', ['w11'], { order: 1 });
  add('w11', 'Hoàng Thị Nga', 'F', 1935, [6, 8, 2018], null, null, ['s11']);
  add('s12', 'Phạm Văn Hùng', 'M', 1936, [25, 8, 2015], 's6', 'w6', [], { order: 2 });
  add('s13', 'Phạm Thị Hạnh', 'F', 1940, [5, 1, 2020], 's6', 'w6', [], { order: 3 });
  add('s14', 'Phạm Văn Khoa', 'M', 1938, [12, 5, 2012], 's7', null, [], { order: 1 });
  add('s15', 'Phạm Văn Long', 'M', 1940, [8, 12, 2019], 's9', 'w9', [], { order: 1 });
  add('s16', 'Phạm Văn Minh', 'M', 1945, null, 's9', 'w9', [], { order: 2 });
  add('s17', 'Phạm Văn Nam', 'M', 1958, null, 's11', 'w11', ['w17'], { order: 1 });
  add('w17', 'Bùi Thị Yến', 'F', 1960, null, null, null, ['s17']);
  add('s18', 'Phạm Văn Sơn', 'M', 1962, null, 's11', 'w11', [], { order: 2 });
  add('s19', 'Phạm Thị Thu', 'F', 1965, null, 's11', 'w11', [], { order: 3 });
  add('s20', 'Phạm Văn Tuấn', 'M', 1965, null, 's12', null, [], { order: 1 });
  add('s21', 'Phạm Văn Việt', 'M', 1968, null, 's15', null, [], { order: 1 });
  add('s22', 'Phạm Văn Quang', 'M', 1985, null, 's17', 'w17', [], { order: 1 });
  add('s23', 'Phạm Thị Linh', 'F', 1988, null, 's17', 'w17', [], { order: 2 });
  add('s24', 'Phạm Văn Phong', 'M', 1990, null, 's18', null, [], { order: 1 });
  add('s25', 'Phạm Minh Đức', 'M', 1995, null, 's20', null, [], { order: 1 });
  return P;
})();
if (typeof module !== 'undefined') module.exports = SAMPLE;
