/* Hướng dẫn chuẩn bị và văn khấn cho các ngày lễ, giỗ.
   Văn khấn soạn gọn theo lối truyền thống miền Bắc; mỗi nhà có thể thêm bớt. */
const GUIDES = (() => {
  const NAM_MO = 'Nam mô A Di Đà Phật! (3 lần)';
  const MO = 'Con lạy chín phương Trời, mười phương chư Phật, chư Phật mười phương.\nCon kính lạy Hoàng thiên Hậu thổ, chư vị Tôn thần, ngài Đông trù Tư mệnh Táo phủ Thần quân, các ngài Thổ công, Long mạch cai quản trong nhà.\nCon kính lạy các cụ tổ tiên nội ngoại {ho}.';
  const KET = 'Chúng con lễ bạc tâm thành, cúi xin chứng giám.\n' + NAM_MO;
  const head = (c) => `Hôm nay là ngày ${c.ngay} tháng ${c.thang} năm ${c.nam} (âm lịch).\nTín chủ con là: ${c.nguoi}, ngụ tại: ${c.diachi}.`;

  const giaTien = (c, dip, cau) => [NAM_MO, MO.replace('{ho}', c.ho), head(c) + `\nNhân ${dip}, con thành tâm sắm sửa hương hoa, phẩm vật, kính dâng trước án.`, cau || 'Cúi xin chư vị Tôn thần và tổ tiên chứng giám lòng thành, phù hộ cho cả gia đình mạnh khỏe, bình an, làm ăn thuận lợi, mọi việc hanh thông.', KET].join('\n\n');

  const gio = (c, loai, them) => [NAM_MO, MO.replace('{ho}', c.ho),
    head(c) + `\nHôm nay là ngày ${loai} của ${c.who}${c.mat ? ', mất ngày ' + c.mat : ''}${c.tho ? ', hưởng thọ ' + c.tho + ' tuổi' : ''}.`,
    `Nhớ ơn sinh thành, dưỡng dục, con cháu chúng con thành tâm sắm sửa lễ vật, hương hoa, trà quả, kính dâng trước linh vị.${them ? '\n' + them : ''}`,
    `Kính mời hương linh ${c.who} về chứng giám, thụ hưởng lễ vật, phù hộ cho con cháu mạnh khỏe, bình an, gia đạo hòa thuận.\nCon cũng kính mời các cụ tổ tiên nội ngoại, các vị thần linh cùng về chứng giám.`, KET].join('\n\n');

  const G = {
    mung1: { title: 'Mùng 1 (sóc)', when: 'Sáng mùng 1, hoặc tối 30 hay 29 tháng trước.',
      prep: ['Hương, đèn hoặc nến, nước sạch', 'Hoa tươi (cúc, huệ, hồng), 5 loại quả theo mùa', 'Trầu cau, rượu; có thể thêm xôi, chè', 'Lau dọn bàn thờ trước khi thắp hương'],
      khan: (c) => giaTien(c, 'ngày mùng Một') },
    ram: { title: 'Ngày Rằm (vọng)', when: 'Ngày 15 hoặc tối 14 âm lịch.',
      prep: ['Hương, đèn hoặc nến, nước sạch', 'Hoa tươi, 5 loại quả theo mùa', 'Trầu cau, rượu; có thể thêm xôi, chè', 'Nhà có ban Phật thì dâng lễ chay ở ban Phật trước'],
      khan: (c) => giaTien(c, 'ngày Rằm') },
    tet: { title: 'Tết Nguyên Đán', when: 'Chiều 30 (hoặc 29) rước ông bà, giao thừa, mùng 1–3; mùng 3 đến mùng 7 hóa vàng tiễn ông bà.',
      prep: ['Chiều 30: mâm cỗ tất niên, khấn mời tổ tiên về ăn Tết', 'Đêm giao thừa: mâm lễ ngoài trời (gà luộc, xôi, hoa quả, hương, rượu) và mâm trong nhà', 'Mâm ngũ quả, bánh chưng, cành đào hoặc mai', 'Mùng 1–3: thắp hương sáng, chiều', 'Lễ hóa vàng: mâm cỗ, đốt vàng mã tiễn tổ tiên'],
      khan: (c) => giaTien(c, 'Tết Nguyên Đán, năm cũ qua đi, năm mới đến', 'Con kính mời các cụ tổ tiên về vui Tết cùng con cháu. Cúi xin phù hộ cho cả nhà năm mới mạnh khỏe, bình an, vạn sự như ý.') },
    ramgieng: { title: 'Rằm tháng Giêng (Tết Thượng nguyên)', when: 'Ngày 15 tháng Giêng. Lễ rằm lớn nhất năm.',
      prep: ['Lễ chay dâng Phật (nếu có ban Phật): hoa, quả, xôi chè', 'Mâm cỗ gia tiên: xôi, gà, giò, canh, món mặn', 'Hoa quả, hương, đèn, trầu cau, rượu', 'Nhiều nhà đi lễ chùa đầu năm'],
      khan: (c) => giaTien(c, 'ngày Rằm tháng Giêng, Tết Thượng nguyên', 'Cúi xin chư vị Tôn thần và tổ tiên chứng giám, phù hộ cho cả gia đình cả năm mạnh khỏe, bình an, công việc hanh thông.') },
    hanthuc: { title: 'Tết Hàn thực', when: 'Ngày 3 tháng 3 âm lịch.',
      prep: ['Bánh trôi, bánh chay', 'Hoa, quả, hương, nước'],
      khan: (c) => giaTien(c, 'Tết Hàn thực') },
    thanhminh: { title: 'Tiết Thanh minh (tảo mộ)', when: 'Khoảng 4–5/4 dương lịch, kéo dài khoảng nửa tháng.',
      prep: ['Dụng cụ dọn mộ: dao, cuốc, chổi; đất để đắp, sơn tô lại bia', 'Lễ ở mộ: hương, hoa, quả, nước, rượu, vàng mã', 'Thắp hương khấn thổ thần nghĩa trang trước, rồi mới đến mộ người thân', 'Về nhà thắp hương gia tiên báo đã tảo mộ'],
      khan: (c) => [NAM_MO, 'Con kính lạy ngài Sơn thần, Thổ địa, chư vị Tôn thần cai quản nghĩa trang này.\nCon kính lạy hương linh các cụ tổ tiên ' + c.ho + ' an nghỉ nơi đây.', head(c) + '\nNhân tiết Thanh minh, con cháu chúng con đến tảo mộ, sửa sang phần mộ, dâng lễ vật, hương hoa.', 'Cúi xin các ngài cho phép con cháu được sửa sang phần mộ. Kính mong hương linh tổ tiên được yên nghỉ, phù hộ cho con cháu mạnh khỏe, bình an.', KET].join('\n\n') },
    phatdan: { title: 'Lễ Phật đản', when: 'Ngày 15 tháng 4 âm lịch.',
      prep: ['Lễ chay: hoa sen hoặc hoa tươi, quả, xôi chè, nước sạch', 'Đi chùa dâng hương, nghe giảng'],
      khan: (c) => giaTien(c, 'ngày Rằm tháng Tư, Lễ Phật đản') },
    doanngo: { title: 'Tết Đoan ngọ (diệt sâu bọ)', when: 'Sáng mùng 5 tháng 5 âm lịch.',
      prep: ['Rượu nếp, hoa quả (mận, vải, dưa hấu)', 'Bánh tro hoặc bánh gio, chè', 'Hương, hoa, nước'],
      khan: (c) => giaTien(c, 'Tết Đoan ngọ') },
    ram7: { title: 'Rằm tháng Bảy (Vu Lan, xá tội vong nhân)', when: 'Từ mùng 2 đến 15 tháng 7. Cúng gia tiên buổi sáng; cúng chúng sinh buổi chiều, ngoài sân.',
      prep: ['Ban Phật (nếu có): lễ chay', 'Mâm gia tiên: cỗ mặn hoặc chay, hoa quả, hương, vàng mã', 'Mâm chúng sinh ngoài trời: cháo trắng loãng, bỏng ngô, gạo, muối, bánh kẹo, nước, hương, tiền vàng nhỏ', 'Sau lễ chúng sinh, rải gạo muối ra đường, không mang đồ cúng vào nhà'],
      khan: (c) => giaTien(c, 'ngày Rằm tháng Bảy, lễ Vu Lan báo hiếu, ngày xá tội vong nhân', 'Con kính mời các cụ tổ tiên về thụ hưởng lễ vật. Nhớ công ơn sinh thành, con cháu nguyện sống hiếu thảo. Cúi xin phù hộ cho cả nhà bình an, mạnh khỏe.') },
    trungthu: { title: 'Tết Trung thu', when: 'Ngày 15 tháng 8 âm lịch.',
      prep: ['Bánh nướng, bánh dẻo, hoa quả (bưởi, hồng)', 'Hương, hoa, nước'],
      khan: (c) => giaTien(c, 'ngày Rằm tháng Tám, Tết Trung thu') },
    hanguyen: { title: 'Tết Hạ nguyên (Tết cơm mới)', when: 'Ngày 10 tháng 10 âm lịch.',
      prep: ['Cơm gạo mới, cốm, xôi', 'Hoa quả, hương, nước'],
      khan: (c) => giaTien(c, 'Tết Hạ nguyên, dâng cơm mới') },
    ongtao: { title: 'Ông Công ông Táo', when: 'Ngày 23 tháng Chạp, cúng trước 12 giờ trưa.',
      prep: ['Bộ mũ áo: 2 mũ ông, 1 mũ bà, áo, hia', '1 hoặc 3 con cá chép sống (thả sông, hồ sau lễ)', 'Mâm cỗ hoặc mâm lễ: xôi, gà, hoa quả, hương, vàng mã', 'Hết tuần hương thì hóa mũ áo, vàng mã'],
      khan: (c) => [NAM_MO, 'Con kính lạy ngài Đông trù Tư mệnh Táo phủ Thần quân.\nCon kính lạy các ngài Thổ công, Long mạch cai quản trong nhà.', head(c) + '\nNhân ngày 23 tháng Chạp, Táo quân về chầu Trời, con thành tâm sắm sửa lễ vật, mũ áo, cá chép tiễn ngài.', 'Một năm qua ngài đã che chở cho gia đình. Cúi xin ngài tâu với Ngọc Hoàng những điều tốt lành, bỏ qua lỗi lầm, phù hộ cho gia đình năm mới bình an, mạnh khỏe, làm ăn thuận lợi.', KET].join('\n\n') },
    tatnien: { title: 'Tất niên, giao thừa', when: 'Chiều 30 (hoặc 29) tháng Chạp: cúng tất niên, rước ông bà. Đêm giao thừa: cúng ngoài trời và trong nhà.',
      prep: ['Mâm cỗ tất niên: bánh chưng, gà, giò, canh, xôi, món Tết', 'Mâm giao thừa ngoài trời: gà luộc, xôi, hoa quả, hương, rượu, vàng mã', 'Mâm ngũ quả, hoa tươi, dọn dẹp bàn thờ, bao sái trước 23 tháng Chạp'],
      khan: (c) => giaTien(c, 'ngày cuối năm, năm cũ sắp qua, năm mới sắp đến', 'Con kính mời các cụ tổ tiên về ăn Tết, sum vầy cùng con cháu. Cúi xin phù hộ cho cả nhà năm mới mạnh khỏe, bình an, vạn sự như ý.') },

    gio: { title: 'Giỗ thường (cát kỵ)', when: 'Ngày mất theo âm lịch, từ năm thứ ba trở đi. Hôm trước là lễ tiên thường (cáo giỗ).',
      prep: ['Hôm trước: thắp hương cáo giỗ, ra thăm và sửa sang mộ', 'Mâm cỗ: xôi, gà luộc, giò, canh, nem, và món người mất lúc sinh thời ưa thích', 'Hoa quả, hương, đèn, rượu, trầu cau, vàng mã (tùy nhà)', 'Báo và mời họ hàng, con cháu'],
      khan: (c) => gio(c, 'giỗ') },
    giodau: { title: 'Giỗ đầu (tiểu tường)', when: 'Tròn một năm theo âm lịch. Con cháu vẫn đang để tang.',
      prep: ['Lễ lớn hơn giỗ thường, mời đông đủ họ hàng, bạn bè', 'Con cháu mặc tang phục theo phong tục', 'Mâm cỗ (nhiều nhà làm cỗ chay), hoa quả, hương, đèn, vàng mã', 'Có thể mời nhà chùa tụng kinh cầu siêu', 'Hôm trước ra thăm mộ, thắp hương cáo giỗ'],
      khan: (c) => gio(c, 'giỗ đầu', 'Thấm thoắt đã tròn một năm ngày ' + c.who + ' khuất bóng, con cháu chúng con vô cùng thương nhớ.') },
    giohet: { title: 'Giỗ hết (đại tường, mãn tang)', when: 'Tròn hai năm theo âm lịch (có nơi ba năm). Sau lễ này là mãn tang.',
      prep: ['Mâm cỗ lớn, mời họ hàng', 'Chuẩn bị tang phục để hóa (đốt) sau lễ, là lễ bỏ tang', 'Hoa quả, hương, vàng mã; có thể mời nhà chùa cầu siêu', 'Sau lễ này con cháu hết tang, có thể lo việc cưới hỏi'],
      khan: (c) => gio(c, 'giỗ hết, mãn tang', 'Đến nay đã mãn tang, con cháu xin làm lễ trừ phục (bỏ tang), nguyện giữ mãi lòng hiếu kính.') },
    tang3: { title: 'Lễ 3 ngày (mở cửa mả)', when: 'Khoảng 3 ngày sau khi an táng (nhiều nhà tính cả ngày mất).',
      prep: ['Ra mộ: đắp sửa lại mộ, thắp hương', 'Lễ vật: hương, hoa, quả, trầu cau, rượu, vàng mã; có nơi thêm 3 bộ quần áo giấy, 3 cây mía, gà luộc', 'Về nhà cúng cơm ở bàn thờ người mất'],
      khan: (c) => gio(c, 'lễ mở cửa mả (3 ngày)', 'Con cháu ra mộ sửa sang, kính mong hương linh được yên nghỉ nơi mới.') },
    tuan7: { title: 'Lễ tuần đầu (7 ngày)', when: '7 ngày sau ngày mất. Từ đây đến 49 ngày, cứ 7 ngày làm lễ một lần.',
      prep: ['Hằng ngày cúng cơm ở bàn thờ người mất đến 49 ngày (hoặc 100 ngày)', 'Lễ 7 ngày: cơm canh, hoa quả, hương, nước'],
      khan: (c) => gio(c, 'tuần đầu (7 ngày)') },
    tuan49: { title: 'Lễ 49 ngày (chung thất)', when: '49 ngày sau ngày mất (tính cả ngày mất).',
      prep: ['Mâm cỗ (nhiều nhà làm cỗ chay), hoa quả, hương, vàng mã', 'Thường mời nhà chùa tụng kinh cầu siêu', 'Mời họ hàng thân thiết'],
      khan: (c) => gio(c, 'lễ chung thất (49 ngày)', 'Kính mong hương linh sớm siêu thoát, về cõi an lành.') },
    tuan100: { title: 'Lễ 100 ngày (tốt khốc)', when: '100 ngày sau ngày mất. Từ đây thôi cúng cơm hằng ngày, chỉ cúng mùng 1, rằm và giỗ.',
      prep: ['Mâm cỗ, hoa quả, hương, vàng mã', 'Mời họ hàng thân thiết; có thể mời nhà chùa', 'Sau lễ thôi khóc, thôi cúng cơm hằng ngày'],
      khan: (c) => gio(c, 'lễ tốt khốc (100 ngày)') },
  };

  // Các ngày lễ âm lịch cố định (ngày/tháng âm). Thanh minh tính theo tiết khí.
  const LE = [
    [1, 1, 'tet', 'Tết Nguyên Đán (mùng 1)'], [2, 1, 'tet', 'Mùng 2 Tết'], [3, 1, 'tet', 'Mùng 3 Tết'],
    [15, 1, 'ramgieng', 'Rằm tháng Giêng'], [3, 3, 'hanthuc', 'Tết Hàn thực'], [15, 4, 'phatdan', 'Lễ Phật đản'],
    [5, 5, 'doanngo', 'Tết Đoan ngọ'], [15, 7, 'ram7', 'Rằm tháng Bảy (Vu Lan)'], [15, 8, 'trungthu', 'Tết Trung thu'],
    [10, 10, 'hanguyen', 'Tết Hạ nguyên (cơm mới)'], [23, 12, 'ongtao', 'Ông Công ông Táo'],
  ];
  return { G, LE };
})();
