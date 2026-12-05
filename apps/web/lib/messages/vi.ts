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
  form: {
    title: "Nhập thông tin",
    fullName: "Họ và tên",
    fullNameHint: "Họ tên đầy đủ như trong giấy khai sinh, có dấu hay không đều được.",
    birthDate: "Ngày sinh",
    submit: "Xem các con số",
    errors: {
      "no-letters": "Nhập họ tên có ít nhất một chữ cái.",
      invalid: "Nhập ngày sinh đầy đủ, gồm ngày, tháng và năm.",
      "too-early": "Ngày sinh phải từ ngày 01/01/1900 trở đi.",
      "in-future": "Ngày sinh không được sau hôm nay.",
    },
  },
  report: {
    metaTitle: "Các con số của bạn",
    title: "Các con số của bạn",
    loading: "Đang tính…",
    empty: {
      title: "Chưa có thông tin",
      body: "Nhập họ tên và ngày sinh để xem các con số. Thông tin chỉ được giữ trong thẻ trình duyệt này và mất khi bạn đóng thẻ.",
      action: "Nhập thông tin",
    },
    edit: "Sửa thông tin",
    core: "Các con số chính",
    cycles: "Năm và tháng cá nhân",
    cyclesNote: "Năm cá nhân tính theo năm dương lịch, đổi vào ngày 1 tháng 1.",
    working: "Cách tính",
    missing: {
      expression: "Họ tên không có chữ cái nào nên không tính được số này.",
      soulUrge: "Họ tên không có nguyên âm nên không tính được số này.",
      personality: "Họ tên không có phụ âm nên không tính được số này.",
    },
    chart: {
      title: "Biểu đồ ngày sinh",
      intro: "Các chữ số của ngày sinh xếp trên lưới 3 6 9 / 2 5 8 / 1 4 7. Số 0 không được tính.",
      caption: "Lưới ngày sinh",
      cell: "Số {digit}: {count}",
      times: "{count} lần",
      absent: "không có",
      missing: "Các số không có trong ngày sinh: {digits}.",
      noneMissing: "Ngày sinh có đủ các số từ 1 đến 9.",
      full: "Mũi tên đầy",
      fullNone: "Không có mũi tên nào đầy.",
      empty: "Mũi tên trống",
      emptyNone: "Không có mũi tên nào trống.",
    },
    share: {
      title: "Ảnh chia sẻ",
      intro: "Ảnh chỉ có năm con số chính, không có họ tên, ngày sinh hay lưới ngày sinh.",
      heading: "Các con số của tôi",
      footer: "Numero · Thần số học Pitago · tham khảo và giải trí",
      alt: "Ảnh chia sẻ: {list}",
      download: "Tải ảnh",
      share: "Chia sẻ",
      fileName: "numero.png",
    },
    disclaimer:
      "Nội dung mang tính tham khảo và giải trí, không thay cho lời khuyên chuyên môn về sức khoẻ, tiền bạc hay các mối quan hệ.",
    indicators: {
      lifePath: {
        name: "Đường đời",
        intro: "Tính từ mọi chữ số của ngày sinh; nói về hướng đi chung của bạn.",
      },
      expression: {
        name: "Sứ mệnh",
        intro: "Tính từ mọi chữ cái trong họ tên; nói về cách bạn thể hiện năng lực.",
      },
      soulUrge: {
        name: "Linh hồn",
        intro: "Tính từ các nguyên âm trong họ tên; nói về điều bạn mong muốn bên trong.",
      },
      personality: {
        name: "Nhân cách",
        intro: "Tính từ các phụ âm trong họ tên; nói về ấn tượng bạn để lại cho người khác.",
      },
      birthday: {
        name: "Ngày sinh",
        intro: "Tính từ ngày trong tháng bạn sinh; nói về một năng khiếu nổi bật.",
      },
      personalYear: {
        name: "Năm cá nhân",
        intro: "Tính từ ngày, tháng sinh và năm hiện tại; nói về chủ đề của năm nay.",
      },
      personalMonth: {
        name: "Tháng cá nhân",
        intro: "Năm cá nhân cộng với tháng hiện tại; nói về chủ đề của tháng này.",
      },
    },
  },
  numbers: {
    listTitle: "12 con số",
    listIntro: "Mỗi con số có một ý nghĩa chung, dù nó là Đường đời, Sứ mệnh hay chỉ số khác.",
    heading: "Số {n}",
    metaTitle: "Số {n}: {title}",
    keywords: "Từ khoá",
    strengths: "Điểm mạnh",
    cautions: "Điều nên để ý",
    appearsIn: "Số {n} có thể là",
    master:
      "11, 22 và 33 là số bậc thầy: khi tổng bằng một trong ba số này thì không rút gọn tiếp.",
    readMore: "Đọc thêm về số {n}",
    calculate: "Tính các con số của bạn",
    share: "Chia sẻ trang này",
    copied: "Đã chép đường dẫn.",
    previous: "Số trước",
    next: "Số sau",
  },
  about: {
    metaTitle: "Về Numero",
    description:
      "Numero tính các con số thần số học Pitago thế nào, xử lý chữ Y ra sao và dữ liệu của bạn đi đâu.",
    title: "Về Numero",
    lead: "Numero tính các con số thần số học theo trường phái Pitago và cho bạn xem từng bước tính, để bạn tự kiểm tra hoặc so với nguồn khác.",
    method: {
      title: "Cách tính",
      body: [
        "Mỗi chữ cái có một giá trị từ 1 đến 9: A, J, S là 1; B, K, T là 2; C, L, U là 3; D, M, V là 4; E, N, W là 5; F, O, X là 6; G, P, Y là 7; H, Q, Z là 8; I, R là 9. Dấu tiếng Việt được bỏ đi và Đ được tính như D.",
        "Numero cộng tất cả chữ số của ngày sinh (hoặc giá trị của mọi chữ cái trong tên) rồi rút gọn tổng bằng cách cộng các chữ số của nó, đến khi còn một chữ số. Nếu tổng là 11, 22 hoặc 33 thì giữ nguyên: đó là các số bậc thầy.",
        "Một số tài liệu rút gọn riêng ngày, tháng, năm (hoặc từng chữ trong tên) trước rồi mới cộng lại. Hai cách có thể cho kết quả khác nhau: ví dụ ngày 29/04/1985 cho Đường đời 11 khi cộng tất cả và 2 khi rút gọn từng phần. Numero dùng cách cộng tất cả vì đây là cách phổ biến trong tài liệu tiếng Việt.",
      ],
    },
    y: {
      title: "Chữ Y",
      body: "Numero tính Y là nguyên âm, vì trong tên tiếng Việt Y đọc như i (Thủy, Duy, Mỹ). Vì vậy Y được tính vào Linh hồn, không vào Nhân cách. Nếu nguồn khác coi Y là phụ âm, hai số này có thể khác.",
    },
    year: {
      title: "Năm và tháng cá nhân",
      body: "Năm cá nhân tính theo năm dương lịch và đổi vào ngày 1 tháng 1, theo ngày trên thiết bị của bạn. Tháng cá nhân là năm cá nhân cộng với tháng hiện tại.",
    },
    privacy: {
      title: "Dữ liệu của bạn",
      body: [
        "Mọi phép tính chạy ngay trong trình duyệt. Họ tên và ngày sinh không được gửi tới máy chủ nào, không nằm trong đường dẫn và không được ghi lại.",
        "Thông tin bạn nhập chỉ được giữ trong thẻ trình duyệt đang mở để bạn tải lại trang hay đổi ngôn ngữ, và mất khi bạn đóng thẻ. Ảnh chia sẻ chỉ có các con số, không có họ tên hay ngày sinh. Numero không dùng cookie theo dõi hay công cụ thống kê.",
      ],
    },
    disclaimer: {
      title: "Nên xem các con số thế nào",
      body: "Thần số học không phải khoa học. Nội dung ở đây mô tả xu hướng và thói quen để bạn tự suy ngẫm, mang tính tham khảo và giải trí. Đừng dựa vào nó để quyết định về sức khoẻ, tiền bạc, công việc hay các mối quan hệ.",
    },
  },
  footer: {
    about: "Về Numero",
    numbers: "12 con số",
    note: "Tính ngay trên trình duyệt. Tham khảo và giải trí.",
  },
  notFound: {
    title: "Không tìm thấy trang",
    body: "Trang này không tồn tại hoặc đã được chuyển đi.",
    back: "Về trang chủ",
  },
};

export type Messages = typeof vi;
