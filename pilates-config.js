// =========================================================================
// CẤU HÌNH WEBSITE PILATES STUDIO "1-CLICK CLONE" — AI POSTURE LAB 2026
// Lưu ý khi bàn giao Studio thật:
// 1. Thay googleFormLead bằng Google Form RIÊNG của từng Studio (không dùng chung!)
// 2. Thay 3 link ảnh mẫu bằng ảnh không gian & máy tập THẬT của Studio
// =========================================================================
window.DEFAULT_PILATES_CONFIG = {
  presetId: "lumi",
  brandMain: "LUMI",
  brandSub: "PILATES & POSTURE STUDIO",
  promoEnabled: true,
  promoText: "Ưu đãi tuần này: Trải nghiệm soi tư thế AI miễn phí & đăng ký buổi tập thử Reformer 1:1 ưu đãi 50% qua Zalo",
  locationShort: "Tầng 3, 68 Nguyễn Du, Hai Bà Trưng, Hà Nội",
  mapsUrl: "https://maps.google.com/?q=68+Nguyen+Du+Hai+Ba+Trung+Ha+Noi",
  hotlineDisplay: "0358 385 745",
  zaloUrl: "https://zalo.me/0358385745",
  requirePhoneToUnlock: true,
  leadWebhookUrl: "",
  // MỖI STUDIO PHẢI DÙNG 1 GOOGLE FORM + SHEET RIÊNG (link dưới đây chỉ là bản demo test)
  googleFormLead: {
    actionUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdy3GskDypeVJbWLANthuwikpnWDfbZKBbXXMIjrcTy8VmN4Q/formResponse",
    sheetUrl: "https://docs.google.com/spreadsheets/d/1FEHPjD4YiZWRzmsm8Bnpd3UWFvlF_NXgHq9Vz-eJUXc/edit",
    fields: {
      name: "entry.840238227",
      phone: "entry.762862593",
      spa: "entry.2012476469",
      service: "entry.474311359",
      note: "entry.461436779"
    }
  },
  openHours: "07:00 – 21:00, tất cả các ngày trong tuần",
  footerNote: "Website vận hành bởi AILab VN • Công cụ soi tư thế AI mang tính tham khảo vận động, không thay thế thăm khám y tế.",

  // ẢNH MẪU MINH HỌA — BẮT BUỘC THAY BẰNG ẢNH THẬT CỦA STUDIO KHI BÀN GIAO
  images: {
    heroBg: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1600&q=85",
    spaceBanner: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1400&q=85",
    studioPhoto: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=1200&q=85"
  },

  hero: {
    headline: "Hỗ trợ cải thiện tư thế, rèn luyện dáng thon linh hoạt",
    subcopy:
      "Lumi Pilates & Posture Studio — không gian tập luyện riêng tư với hệ máy Reformer, Cadillac & Barrel hiện đại. Mỗi học viên đều được đánh giá tư thế trực quan trước khi lên giáo án phù hợp thể trạng.",
    stats: [
      { value: "100%", label: "máy Reformer hiện đại" },
      { value: "1:1 & 1:4", label: "lớp kèm sát kỹ thuật" },
      { value: "33 điểm", label: "AI MediaPipe đo trục thật" }
    ]
  },

  servicesIntro:
    "Không tập đại trà theo phong trào. Huấn luyện viên đánh giá trực quan độ cân đối vai, hông và độ đổ cổ trước buổi tập đầu tiên để thiết kế bài tập vừa sức.",
  services: [
    {
      icon: "spine",
      title: "Pilates 1:1 Hỗ Trợ Căn Chỉnh Tư Thế",
      desc: "Thiết kế bài tập riêng hỗ trợ cải thiện thói quen cổ đổ về trước, vai cuộn và độ cân bằng vai – hông cho dân văn phòng."
    },
    {
      icon: "reformer",
      title: "Reformer Nhóm Nhỏ Tối Đa 4 Người",
      desc: "Tập trên máy Reformer & Tower giúp kéo giãn linh hoạt, tăng sức bền cơ lõi (Core) và rèn luyện vóc dáng săn chắc."
    },
    {
      icon: "mom",
      title: "Pilates Vận Động Dịu Nhẹ Cho Mẹ Sau Sinh",
      desc: "Lộ trình vận động kiểm soát nhịp thở, hỗ trợ rèn luyện cơ lõi & thể lực nhẹ nhàng cho mẹ sau sinh theo hướng dẫn sát sao của HLV."
    },
    {
      icon: "cadillac",
      title: "Kéo Giãn & Tăng Linh Hoạt Trên Cadillac",
      desc: "Hỗ trợ mở khớp vai – khớp háng, giải tỏa cảm giác căng cứng cơ sau ngày dài ngồi máy tính và mang lại sự thư thái, dễ chịu."
    }
  ],

  combosIntro:
    "Học phí công khai trọn gói, đã gồm đánh giá tư thế trực quan đầu – cuối khóa & tất chống trượt. Lịch tập linh hoạt đặt qua Zalo.",
  combos: [
    {
      name: "Gói 12 buổi Làm Quen & Cải Thiện Tư Thế",
      subtitle: "Xây dựng thói quen giữ dáng thẳng & kéo giãn linh hoạt",
      price: "4.800.000đ",
      oldPrice: "7.200.000đ",
      discountBadge: "tiết kiệm 33%",
      perSessionNote: "Tính ra 400k / buổi nhóm nhỏ 1:4 (hoặc nâng cấp 1:1)",
      items: [
        { label: "Đánh giá tư thế trực quan đầu & cuối khóa", detail: "Miễn phí × 2" },
        { label: "10 buổi Reformer cơ bản & cải thiện trục vai – lưng", detail: "550k/buổi × 10" },
        { label: "2 buổi chuyên sâu kéo giãn vùng cổ vai gáy", detail: "650k/buổi × 2" },
        { label: "Gợi ý bài tập giãn cơ 5 phút tại văn phòng", detail: "Tặng kèm" }
      ]
    },
    {
      name: "Gói 30 buổi Rèn Luyện Cơ Lõi & Dáng Thon",
      subtitle: "Duy trì kỷ luật tập luyện, tăng sức bền Core & độ dẻo dai",
      price: "9.900.000đ",
      oldPrice: "18.000.000đ",
      discountBadge: "tiết kiệm 45%",
      perSessionNote: "Tính ra chỉ 330k / buổi • Bảo lưu lịch linh hoạt 45 ngày",
      items: [
        { label: "Đánh giá tư thế định kỳ theo dõi tiến độ", detail: "Miễn phí × 4" },
        { label: "24 buổi Reformer & Barrel tăng sức bền Core", detail: "550k/buổi × 24" },
        { label: "4 buổi Cadillac kéo giãn & mở khớp linh hoạt", detail: "750k/buổi × 4" },
        { label: "2 buổi PT 1:1 kiểm tra kỹ thuật riêng cùng HLV", detail: "900k/buổi × 2" }
      ]
    }
  ],

  priceTabs: [
    {
      id: "pt",
      label: "Lớp PT 1:1 Cá Nhân",
      caption: "1 Huấn luyện viên kèm riêng 1 học viên trong phòng riêng tư, lịch tập chọn theo giờ trống của chị.",
      rows: [
        { zone: "Buổi tập thử 1:1 + Đánh giá tư thế trực quan (60p)", listPrice: "850k", spaPrice: "390k", savePercent: 54 },
        { zone: "Gói 10 buổi PT 1:1 Hỗ trợ cải thiện tư thế", listPrice: "8,5tr", spaPrice: "6,9tr", savePercent: 19 },
        { zone: "Gói 20 buổi PT 1:1 Vận động linh hoạt / Sau sinh", listPrice: "17tr", spaPrice: "12,8tr", savePercent: 25 },
        { zone: "Gói 30 buổi PT 1:1 Rèn luyện vóc dáng toàn diện", listPrice: "25,5tr", spaPrice: "17,9tr", savePercent: 30 },
        { zone: "Gói Tập Đôi 1:2 (Đi cùng bạn thân / Người nhà)", listPrice: "12tr", spaPrice: "8,8tr", savePercent: 27 }
      ]
    },
    {
      id: "group",
      label: "Lớp Nhóm Nhỏ (1:4)",
      caption: "Mỗi lớp tối đa 4 máy Reformer — đảm bảo HLV chỉnh chuẩn từng tư thế, không tập đông xô bồ.",
      rows: [
        { zone: "Buổi trải nghiệm nhóm 1:4 + Đánh giá tư thế", listPrice: "550k", spaPrice: "249k", savePercent: 55 },
        { zone: "Gói 12 buổi Reformer Cơ bản / Văn phòng", listPrice: "7,2tr", spaPrice: "4,8tr", savePercent: 33 },
        { zone: "Gói 20 buổi Reformer Rèn Core & Săn chắc", listPrice: "11tr", spaPrice: "7,2tr", savePercent: 35 },
        { zone: "Gói 30 buổi Reformer + Cadillac toàn diện", listPrice: "18tr", spaPrice: "9,9tr", savePercent: 45 }
      ]
    }
  ],

  trustTitle: "Tập đúng kỹ thuật — Thoải mái & vừa sức",
  trustBullets: [
    "<strong>HLV giàu kinh nghiệm kèm sát từng nhịp thở:</strong> Chỉnh trực tiếp từng động tác, người mới tinh chưa từng tập vẫn theo kịp dễ dàng.",
    "<strong>Máy Reformer & Cadillac gỗ sồi hiện đại:</strong> Hệ lò xo kháng lực êm ái, dễ điều chỉnh mức nặng nhẹ phù hợp thể trạng từng người.",
    "<strong>Không gian yên tĩnh, ánh sáng tự nhiên:</strong> Tối đa 4 học viên/ca, phòng thay đồ sạch sẽ, trà thảo mộc và chỗ đỗ xe thuận tiện.",
    "<strong>Minh bạch học phí — Không chèo kéo:</strong> Tập thử ưng ý mới đăng ký gói, hỗ trợ bảo lưu linh hoạt khi bận công tác."
  ],

  reviews: [
    {
      text: "Mình ngồi máy tính 9 tiếng mỗi ngày nên cổ vai hay căng cứng. Tập gói 12 buổi 1:4 ở đây HLV chỉnh tư thế rất kỹ, cảm giác người nhẹ nhàng và ý thức giữ thẳng lưng tốt hơn hẳn.",
      author: "Chị Minh Thư • 31 tuổi, Văn phòng"
    },
    {
      text: "Sau khi sinh bé mình muốn vận động lại thật nhẹ nhàng. Tập ở Lumi được HLV hướng dẫn hít thở và tập Core vừa sức, không gian lại cực kỳ dễ chịu.",
      author: "Chị Lan Hương • 34 tuổi, Học viên lớp 1:1"
    },
    {
      text: "Thích nhất là công cụ soi tư thế AI trước khi tập, kẻ trục trên chính ảnh thật mới thấy vai mình hơi lệch 1 bên. Học phí công khai rõ ràng nên rất yên tâm.",
      author: "Bạn Thảo Vy • 27 tuổi, Học viên gói 30 buổi"
    }
  ],

  bookingServices: [
    "Buổi tập thử 1:1 + Đánh giá tư thế (390k)",
    "Buổi trải nghiệm nhóm 1:4 (249k)",
    "Gói 12 buổi Làm Quen & Cải Thiện Tư Thế (4.800.000đ)",
    "Gói 30 buổi Rèn Luyện Cơ Lõi & Dáng Thon (9.900.000đ)",
    "Tư vấn lớp Pilates vận động nhẹ cho mẹ sau sinh",
    "Đánh giá tư thế trực tiếp tại Studio"
  ],

  aiTraining: {
    consultantName: "HLV Hà My",
    toneRule: "Năng lượng tích cực, ấm áp, xưng em gọi chị; mỗi tin nhắn chỉ 1–2 câu cực ngắn (25–45 chữ) và kết thúc bằng đúng 1 câu hỏi mở dễ trả lời. Không cam kết chữa bệnh hay hứa thời hạn hiệu quả.",
    extraKnowledge:
      "- Tập thử 1:1 chỉ 390k (giá gốc 850k), tập thử nhóm 1:4 chỉ 249k — đã bao gồm đánh giá tư thế trực quan.\n- Người mới tinh chưa từng tập hoặc người ít vận động vẫn tập Pilates dễ dàng vì máy Reformer có lò xo hỗ trợ.\n- Có lịch sáng sớm từ 7h00, trưa 12h00 và tối 19h30 cho dân văn phòng.",
    customFaqs: [
      {
        keywords: "cứng người, chưa tập, người mới, mới tinh",
        answer: "Dạ Pilates trên máy Reformer có hệ lò xo hỗ trợ nên người mới tinh hay ít vận động vẫn tập rất êm và dễ theo chị nhé! Chị muốn tập để cải thiện tư thế hay tăng độ dẻo dai ạ?"
      },
      {
        keywords: "sau sinh, mổ, sinh mổ",
        answer: "Dạ mẹ sau sinh nên tham khảo ý kiến bác sĩ sản khoa trước khi vận động lại, sau đó bên em sẽ xếp lớp 1:1 nhẹ nhàng vừa sức theo thể trạng ạ. Bé nhà chị nay được mấy tháng rồi ạ?"
      },
      {
        keywords: "đau lưng, cổ rùa, vai gáy, mỏi",
        answer: "Dạ bên em có lớp 1:1 & nhóm nhỏ tập trung kéo giãn nhẹ nhàng và hỗ trợ cải thiện tư thế ngồi – đứng ạ (nếu có bệnh lý cột sống nặng chị nhớ hỏi thêm bác sĩ trước khi tập nhé). Chị tiện ghé tập thử khung giờ nào ạ?"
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
