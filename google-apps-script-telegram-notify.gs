/**
 * =========================================================================
 * GOOGLE APPS SCRIPT BÁO KHÁCH MỚI TỰ ĐỘNG VỀ TELEGRAM & EMAIL (BẢO MẬT 100%)
 * =========================================================================
 * Cách cài đặt cho MỖI STUDIO RIÊNG (mất 2 phút, KHÔNG LỘ TOKEN TRÊN WEB):
 * 1. Mở file Google Sheet riêng của Studio (file liên kết với Google Form riêng của Studio đó).
 * 2. Trên thanh menu chọn: Tiện ích mở rộng (Extensions) → Apps Script.
 * 3. Xóa hết code mẫu, dán toàn bộ file này vào, thay TELEGRAM_BOT_TOKEN & TELEGRAM_CHAT_ID của Studio đó.
 * 4. Bấm Lưu (Ctrl+S), sau đó bấm biểu tượng Đồng hồ (Trình kích hoạt / Triggers) ở cột trái:
 *    - Bấm "+ Thêm trình kích hoạt" (Add Trigger)
 *    - Hàm chạy: onFormSubmitNotify
 *    - Loại sự kiện: Khi gửi biểu mẫu (On form submit)
 *    - Bấm Lưu & cấp quyền 1 lần duy nhất.
 * XONG! Từ giờ cứ có khách gửi Form là 0.5 giây sau Telegram nhóm của Studio nổ *Ting Ting* ngay!
 */

const CONFIG = {
  // Token con Bot tạo từ @BotFather (chỉ lưu trên máy chủ Google, TUYỆT ĐỐI không lộ trên Web)
  TELEGRAM_BOT_TOKEN: "DAN_BOT_TOKEN_CUA_BAN_VAO_DAY",
  // Chat ID nhóm Telegram riêng của Studio này (ví dụ: -1001234567890)
  TELEGRAM_CHAT_ID: "DAN_CHAT_ID_NHOM_STUDIO_VAO_DAY",
  // Email nhận thêm bản sao (bỏ trống "" nếu chỉ cần báo Telegram)
  NOTIFY_EMAIL: ""
};

function onFormSubmitNotify(e) {
  try {
    const vals = e && e.values ? e.values : [];
    const time = vals[0] || new Date().toLocaleString("vi-VN");
    const name = vals[1] || "Chưa rõ tên";
    const phone = vals[2] || "Chưa rõ SĐT";
    const studio = vals[3] || "Pilates Studio";
    const service = vals[4] || "Đo tư thế / Tập thử";
    const note = vals[5] || "";

    const message =
      `🔥 *KHÁCH MỚI TỪ WEB AI — ${studio}*\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `👤 *Khách hàng:* ${name}\n` +
      `📞 *SĐT Zalo:* \`${phone}\`\n` +
      `📌 *Nhu cầu:* ${service}\n` +
      `📝 *Thông số đo / Ghi chú:*\n${note}\n` +
      `🕒 *Thời gian:* ${time}`;

    // 1. Gửi thẳng sang Telegram của Studio
    if (CONFIG.TELEGRAM_BOT_TOKEN && !CONFIG.TELEGRAM_BOT_TOKEN.includes("DAN_BOT")) {
      const url = `https://api.telegram.org/bot${CONFIG.TELEGRAM_BOT_TOKEN}/sendMessage`;
      UrlFetchApp.fetch(url, {
        method: "post",
        contentType: "application/json",
        payload: JSON.stringify({
          chat_id: CONFIG.TELEGRAM_CHAT_ID,
          text: message,
          parse_mode: "Markdown"
        }),
        muteHttpExceptions: true
      });
    }

    // 2. Gửi thêm Email nếu có cấu hình
    if (CONFIG.NOTIFY_EMAIL) {
      MailApp.sendEmail({
        to: CONFIG.NOTIFY_EMAIL,
        subject: `[KHÁCH MỚI ${studio}] ${name} (${phone})`,
        body: message.replace(/\*/g, "").replace(/`/g, "")
      });
    }
  } catch (err) {
    Logger.log("Lỗi gửi thông báo: " + err.toString());
  }
}
