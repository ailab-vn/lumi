// =========================================================================
// CẤU HÌNH WEBSITE PILATES STUDIO "1-CLICK CLONE" — AI POSTURE LAB 2026
// Đồng bộ trực tiếp với admin.html (đổi tên Studio, bảng giá, SĐT trong 30 giây)
// =========================================================================
window.DEFAULT_PILATES_CONFIG = {
  presetId: "lumi",
  brandMain: "LUMI",
  brandSub: "PILATES & POSTURE STUDIO",
  promoEnabled: true,
  promoText: "Ưu đãi tuần này: Đánh giá tư thế & cột sống AI miễn phí + Tập thử Reformer 1:1 giảm 50% khi đặt qua Zalo",
  locationShort: "Tầng 3, 68 Nguyễn Du, Hai Bà Trưng, Hà Nội",
  mapsUrl: "https://maps.google.com/?q=68+Nguyen+Du+Hai+Ba+Trung+Ha+Noi",
  hotlineDisplay: "0358 385 745",
  zaloUrl: "https://zalo.me/0358385745",
  requirePhoneToUnlock: true,
  leadWebhookUrl: "",
  googleFormLead: {
    actionUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdy3GskDypeVJbWLANthuwikpnWDfbZKBbXXMIjrcTy8VmN4Q/formResponse",
    fields: {
      name: "entry.840238227",
      phone: "entry.762862593",
      spa: "entry.2012476469",
      service: "entry.474311359",
      note: "entry.461436779"
    }
  },
  openHours: "07:00 – 21:00, tất cả các ngày trong tuần",
  footerNote: "Website vận hành bởi hệ sinh thái công nghệ AI Posture Lab 2026 • Trợ lý AI giữ lịch tập thử 24/7.",

  images: {
    heroBg: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1600&q=85",
    spaceBanner: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1400&q=85",
    studioPhoto: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=1200&q=85"
  },

  hero: {
    headline: "Căn chỉnh cột sống, kiến tạo dáng thon bền vững",
    subcopy:
      "Lumi Pilates & Posture Studio — không gian tập luyện riêng tư chuẩn Hàn Quốc với hệ máy Reformer, Cadillac & Barrel nhập khẩu. Mỗi học viên đều được đo trục tư thế trước khi lên giáo án riêng.",
    stats: [
      { value: "100%", label: "máy Reformer chuẩn quốc tế" },
      { value: "1:1 & 1:4", label: "lớp kèm sát từng nhịp thở" },
      { value: "AI 3 giây", label: "đo cổ rùa, lệch vai, võng lưng" }
    ]
  },

  servicesIntro:
    "Không tập đại trà theo phong trào. Huấn luyện viên chứng chỉ quốc tế kiểm tra rõ điểm lệch vai, cổ rùa hay võng thắt lưng trước buổi tập đầu tiên.",
  services: [
    {
      icon: "spine",
      title: "Pilates 1:1 Căn Chỉnh Tư Thế",
      desc: "Thiết kế giáo án riêng xử lý cổ rùa (Tech Neck), gù lưng trên, lệch vai hông và đau mỏi thắt lưng cho dân văn phòng."
    },
    {
      icon: "reformer",
      title: "Reformer Nhóm Nhỏ Tối Đa 4 Người",
      desc: "Tập trên máy Reformer & Tower giúp kéo giãn cột sống, siết cơ lõi (Core) và định hình đường cong săn chắc không thô cơ."
    },
    {
      icon: "mom",
      title: "Pilates Phục Hồi Sau Sinh",
      desc: "Đóng tách cơ bụng (Diastasis Recti), khỏe cơ sàn chậu, giảm đau lưng dưới và lấy lại vòng eo an toàn theo thể trạng mẹ bỉm."
    },
    {
      icon: "cadillac",
      title: "Trị Liệu Cột Sống Trên Cadillac",
      desc: "Hỗ trợ giảm áp lực đĩa đệm nhẹ, mở khớp vai – khớp háng linh hoạt và cải thiện giấc ngủ sâu rõ rệt sau 4 tuần."
    }
  ],

  combosIntro:
    "Học phí công khai trọn gói, đã gồm đánh giá tư thế định kỳ bằng máy & khăn/tất chống trượt. Lịch tập linh hoạt đặt qua Zalo.",
  combos: [
    {
      name: "Gói 12 buổi Căn Chỉnh",
      subtitle: "Hết đau cổ vai gáy & mở dáng lưng thẳng trong 4 tuần",
      price: "4.800.000đ",
      oldPrice: "7.200.000đ",
      discountBadge: "tiết kiệm 33%",
      perSessionNote: "Tính ra 400k / buổi nhóm nhỏ 1:4 (hoặc nâng cấp 1:1)",
      items: [
        { label: "Đo phân tích 6 chỉ số cột sống đầu & cuối khóa", detail: "Miễn phí × 2" },
        { label: "10 buổi Reformer căn chỉnh trục lưng – vai", detail: "550k/buổi × 10" },
        { label: "2 buổi chuyên sâu giải phóng cơ cổ vai gáy", detail: "650k/buổi × 2" },
        { label: "Giáo án 5 phút giãn cơ tại văn phòng gửi Zalo", detail: "Tặng kèm" }
      ]
    },
    {
      name: "Gói 30 buổi Biến Đổi Vóc Dáng",
      subtitle: "Siết Core sâu, phẳng bụng dưới & giữ dáng chuẩn cả quý",
      price: "9.900.000đ",
      oldPrice: "18.000.000đ",
      discountBadge: "tiết kiệm 45%",
      perSessionNote: "Tính ra chỉ 330k / buổi • Bảo lưu lịch linh hoạt 45 ngày",
      items: [
        { label: "Đánh giá trục tư thế & chỉ số cơ lõi định kỳ", detail: "Miễn phí × 4" },
        { label: "24 buổi Reformer & Barrel siết eo – nâng hông", detail: "550k/buổi × 24" },
        { label: "4 buổi Cadillac trị liệu mở khớp vai & lưng dưới", detail: "750k/buổi × 4" },
        { label: "2 buổi PT 1:1 kiểm tra kỹ thuật riêng cùng Master", detail: "900k/buổi × 2" }
      ]
    }
  ],

  priceTabs: [
    {
      id: "pt",
      label: "Lớp PT 1:1 Cá Nhân",
      caption: "1 Huấn luyện viên kèm riêng 1 học viên trong phòng riêng tư, lịch tập chọn theo giờ trống của chị.",
      rows: [
        { zone: "Buổi tập thử 1:1 + Soi tư thế chuyên sâu (60p)", listPrice: "850k", spaPrice: "390k", savePercent: 54 },
        { zone: "Gói 10 buổi PT 1:1 Căn chỉnh tư thế", listPrice: "8,5tr", spaPrice: "6,9tr", savePercent: 19 },
        { zone: "Gói 20 buổi PT 1:1 Phục hồi sau sinh / Cột sống", listPrice: "17tr", spaPrice: "12,8tr", savePercent: 25 },
        { zone: "Gói 30 buổi PT 1:1 Biến đổi hình thể toàn diện", listPrice: "25,5tr", spaPrice: "17,9tr", savePercent: 30 },
        { zone: "Gói Tập Đôi 1:2 (Đi cùng bạn thân / Chồng)", listPrice: "12tr", spaPrice: "8,8tr", savePercent: 27 }
      ]
    },
    {
      id: "group",
      label: "Lớp Nhóm Nhỏ (1:4)",
      caption: "Mỗi lớp tối đa 4 máy Reformer — đảm bảo HLV chỉnh chuẩn từng tư thế, không tập đông xô bồ.",
      rows: [
        { zone: "Buổi trải nghiệm nhóm 1:4 + Đo tư thế", listPrice: "550k", spaPrice: "249k", savePercent: 55 },
        { zone: "Gói 12 buổi Reformer Cơ bản / Văn phòng", listPrice: "7,2tr", spaPrice: "4,8tr", savePercent: 33 },
        { zone: "Gói 20 buổi Reformer Siết Core & Thon dáng", listPrice: "11tr", spaPrice: "7,2tr", savePercent: 35 },
        { zone: "Gói 30 buổi Reformer + Cadillac toàn diện", listPrice: "18tr", spaPrice: "9,9tr", savePercent: 45 }
      ]
    }
  ],

  trustTitle: "Tập đúng kỹ thuật — Không đau mỏi sai khớp",
  trustBullets: [
    "<strong>100% HLV có chứng chỉ Pilates quốc tế:</strong> Chỉnh sát từng nhịp thở và trục cột sống, người mới tinh chưa từng tập vẫn theo mượt.",
    "<strong>Máy Reformer & Cadillac gỗ sồi nhập khẩu:</strong> Lò xo kháng lực êm, an toàn tuyệt đối cho mẹ sau sinh và người đau cổ vai gáy.",
    "<strong>Không gian yên tĩnh, ánh sáng tự nhiên:</strong> Tối đa 4 học viên/ca, có phòng thay đồ sạch sẽ, trà thảo mộc và chỗ đỗ xe tiện lợi.",
    "<strong>Minh bạch học phí — Không chèo kéo:</strong> Tập thử ưng ý mới đăng ký gói, có chính sách bảo lưu khi đi công tác."
  ],

  reviews: [
    {
      text: "Mình ngồi máy tính 9 tiếng mỗi ngày bị cổ rùa với đau vai gáy kinh khủng. Tập gói 12 buổi 1:4 ở đây HLV chỉnh vai rất kỹ, tuần thứ 3 thấy nhẹ hẳn lưng, ngủ sâu hơn nhiều.",
      author: "Chị Minh Thư • 31 tuổi, Văn phòng"
    },
    {
      text: "Sinh bé thứ 2 xong bụng dưới cứ bị phình dù người gầy, soi tư thế mới biết bị võng lưng trước. Tập 2 tháng ở Lumi đóng tách cơ bụng ổn hơn hẳn, không gian lại cực chill.",
      author: "Chị Lan Hương • 34 tuổi, Mẹ sau sinh"
    },
    {
      text: "Thích nhất là có soi tư thế AI trước khi tập, nhìn ảnh chụp kẻ trục mới giật mình thấy vai mình lệch hẳn 1 bên. Giá công khai rõ ràng nên rất yên tâm.",
      author: "Bạn Thảo Vy • 27 tuổi, Khách gói 30 buổi"
    }
  ],

  bookingServices: [
    "Buổi tập thử 1:1 + Soi tư thế (390k)",
    "Buổi trải nghiệm nhóm 1:4 (249k)",
    "Gói 12 buổi Căn Chỉnh (4.800.000đ)",
    "Gói 30 buổi Biến Đổi Vóc Dáng (9.900.000đ)",
    "Tư vấn Pilates Phục hồi sau sinh",
    "Đo phân tích tư thế trực tiếp miễn phí"
  ],

  aiTraining: {
    consultantName: "HLV Hà My",
    toneRule: "Năng lượng tích cực, ấm áp, xưng em gọi chị; mỗi tin nhắn chỉ 1–2 câu cực ngắn (25–45 chữ) và kết thúc bằng đúng 1 câu hỏi mở dễ trả lời.",
    extraKnowledge:
      "- Tập thử 1:1 chỉ 390k (giá gốc 850k), tập thử nhóm 1:4 chỉ 249k — đã bao gồm đo tư thế & kiểm tra cột sống.\n- Người mới tinh chưa từng tập thể thao hoặc cứng người vẫn tập Pilates cực kỳ dễ vì máy Reformer có hệ lò xo trợ lực.\n- Có lịch sáng sớm từ 7h00, trưa 12h00 và tối muộn 19h30 cho dân văn phòng.",
    customFaqs: [
      {
        keywords: "cứng người, chưa tập, người mới, mới tinh",
        answer: "Dạ Pilates trên máy Reformer có hệ lò xo trợ lực nên người mới tinh hay cứng người tập lại càng dễ và cực kỳ đã lưng chị nhé! Chị đang muốn tập cải thiện đau vai gáy hay siết gọn dáng ạ?"
      },
      {
        keywords: "sau sinh, mổ, sinh mổ, tách cơ",
        answer: "Dạ mẹ sinh thường sau 6–8 tuần và sinh mổ sau 3 tháng (hết đau vết mổ) là tập phục hồi sàn chậu & đóng tách cơ bụng rất tốt chị ạ. Bé nhà chị nay được mấy tháng rồi ạ?"
      },
      {
        keywords: "đau lưng, thoát vị, cổ rùa, vai gáy",
        answer: "Dạ bên em có lộ trình 1:1 & nhóm nhỏ căn chỉnh trục cổ – lưng dưới cực nhẹ nhàng, không chạy nhảy mạnh nên rất an toàn cho cột sống ạ. Chị hay bị mỏi vùng cổ vai hay thắt lưng nhiều hơn?"
      }
    ]
  }
};

(function () {
  try {
    const saved = localStorage.getItem("NEX_PILATES_LIVE_CONFIG");
    window.PILATES_CONFIG = saved ? Object.assign({}, window.DEFAULT_PILATES_CONFIG, JSON.parse(saved)) : window.DEFAULT_PILATES_CONFIG;
  } catch (e) {
    window.PILATES_CONFIG = window.DEFAULT_PILATES_CONFIG;
  }
})();
