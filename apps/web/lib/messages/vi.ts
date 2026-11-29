/** Vietnamese strings. The English file must have the same shape (see `Messages`). */
export const vi = {
  meta: {
    title: "Numero · Thần số học Pitago",
    description:
      "Nhập họ tên và ngày sinh để xem các con số thần số học của bạn, kèm cách tính từng số. Tính ngay trên máy, không lưu gì lên máy chủ.",
  },
  header: {
    home: "Numero, về trang chủ",
    skipToContent: "Bỏ qua, tới nội dung chính",
    otherLanguage: "English",
    otherLanguageLabel: "Read in English",
    theme: "Giao diện",
    themes: { system: "Theo máy", light: "Sáng", dark: "Tối" },
  },
  home: {
    title: "Thần số học Pitago",
    lead: "Nhập họ tên và ngày sinh để xem Đường đời, Sứ mệnh, Linh hồn và các con số khác của bạn, kèm cách tính từng số.",
    privacy:
      "Mọi phép tính chạy ngay trên trình duyệt. Họ tên và ngày sinh không được gửi đi hay lưu trên máy chủ.",
    disclaimer: "Nội dung mang tính tham khảo và giải trí.",
  },
  notFound: {
    title: "Không tìm thấy trang",
    body: "Trang này không tồn tại hoặc đã được chuyển đi.",
    back: "Về trang chủ",
  },
};

export type Messages = typeof vi;
