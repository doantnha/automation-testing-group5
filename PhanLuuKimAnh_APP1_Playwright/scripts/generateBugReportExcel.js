const fs = require('fs');
const path = require('path');
const ExcelJS = require('exceljs');

const bugs = [
  {
    id: 'BUG-01',
    module: 'Account (/account)',
    title: 'Biến mất hoàn toàn form "Cài đặt tài khoản chung" khi Họ tên người dùng có khoảng trắng (tên nhiều từ)',
    severity: 'Critical',
    priority: 'High',
    steps:
      '1. Đăng ký tài khoản hợp lệ với Họ tên có khoảng trắng (VD: "Nguyen Van Tester").\n2. Đăng nhập tài khoản vừa tạo tại /sign-in.\n3. Nhấn vào tên người dùng trên Header để vào /account.',
    expected: 'Hiển thị đầy đủ form "Cài đặt tài khoản chung" gồm 6 trường thông tin cá nhân và mục "Lịch sử đặt vé".',
    actual:
      'API TimKiemNguoiDung?MaNhom=GP09&tuKhoa=Nguyen+Van+Tester trả về mảng rỗng [], khiến toàn bộ form "Cài đặt tài khoản chung" biến mất hoàn toàn, chỉ còn khung "Lịch sử đặt vé".',
    evidence: 'docs/bug-screenshots/10_account_multiword_missing_form_bug.png',
    jiraRef: 'New Critical Bug',
  },
  {
    id: 'BUG-02',
    module: 'Account (/account)',
    title: 'Dropdown "Mã Loại Người Dùng" không bị khóa quyền với Khách hàng và báo "Cập nhật thành công" giả khi chọn "Quản Trị"',
    severity: 'High',
    priority: 'High',
    steps:
      '1. Đăng nhập tài khoản Khách hàng thường và mở trang /account.\n2. Nhấn vào dropdown "Mã Loại Người Dùng", chọn "Quản Trị".\n3. Nhập đủ Số điện thoại và nhấn nút "CẬP NHẬT".\n4. Tải lại trang (F5) và kiểm tra lại.',
    expected:
      'Trường "Mã Loại Người Dùng" phải bị vô hiệu hóa (Disabled/Read-only) đối với Khách hàng, hoặc hệ thống phải báo lỗi từ chối phân quyền.',
    actual:
      'Dropdown vẫn cho phép chọn "Quản Trị" và hiển thị popup xanh "Cập nhật thành công" sai sự thật (sau khi F5 giá trị thực tế vẫn là Khách Hàng).',
    evidence: 'docs/bug-screenshots/12_account_privilege_escalation_result.png',
    jiraRef: 'New High Bug (ACC-08)',
  },
  {
    id: 'BUG-03',
    module: 'Register (/sign-up)',
    title: 'Form Đăng ký không kiểm tra định dạng Email thiếu ký tự "@" và lưu thẳng dữ liệu bẩn vào Database',
    severity: 'High',
    priority: 'High',
    steps:
      '1. Truy cập https://demo1.cybersoft.edu.vn/sign-up.\n2. Nhập hợp lệ Tài khoản, Mật khẩu, Họ tên.\n3. Nhập "abc.123.khong.co.a.cong" (không có @) vào ô Email.\n4. Nhấn nút "ĐĂNG KÝ".',
    expected: 'Hiển thị thông báo lỗi "Email không đúng định dạng" và chặn gửi dữ liệu lên Server.',
    actual:
      'Không báo lỗi định dạng Email, cho phép tạo tài khoản và lưu chuỗi thiếu "@" vào Database (lần đăng ký sau với chuỗi này báo "Email đã tồn tại!").',
    evidence: 'docs/bug-screenshots/08_register_invalid_email_bug.png',
    jiraRef: 'CYB-6',
  },
  {
    id: 'BUG-04',
    module: 'Account (/account)',
    title: 'Cập nhật tài khoản cho phép lưu địa chỉ Email sai định dạng (thiếu ký tự "@") vào hồ sơ',
    severity: 'High',
    priority: 'High',
    steps:
      '1. Đăng nhập và mở trang /account.\n2. Sửa ô Email thành "email_khong_hop_le".\n3. Nhập Số điện thoại hợp lệ và nhấn "CẬP NHẬT".\n4. Tải lại trang kiểm tra.',
    expected: 'Hệ thống báo lỗi "Email không hợp lệ" và không lưu dữ liệu sai.',
    actual: 'Hệ thống báo "Cập nhật thành công" và lưu luôn chuỗi "email_khong_hop_le" vào Database.',
    evidence: 'docs/bug-screenshots/11_account_privilege_escalation_select.png',
    jiraRef: 'CYB-12',
  },
  {
    id: 'BUG-05',
    module: 'Register (/sign-up)',
    title: 'Cho phép đăng ký thành công khi "Họ Tên" chỉ toàn khoảng trắng ("     ") và API trả mã lỗi 500 khi trùng dữ liệu',
    severity: 'High',
    priority: 'Medium',
    steps:
      '1. Truy cập /sign-up.\n2. Nhập Tài khoản có khoảng trắng đầu/cuối, nhập "     " (5 dấu cách) vào ô Họ Tên.\n3. Điền Mật khẩu, Email hợp lệ và nhấn "ĐĂNG KÝ".',
    expected: 'Tự động cắt khoảng trắng (trim) và báo lỗi bắt buộc nhập đối với trường Họ Tên chỉ chứa dấu cách.',
    actual:
      'Hệ thống không trim dữ liệu và hiển thị popup "Đăng ký thành công" với Họ Tên rỗng toàn dấu cách. Ngoài ra khi lỗi đăng ký, API trả HTTP 500 Internal Server Error.',
    evidence: 'docs/bug-screenshots/07_register_whitespace_name_bug.png',
    jiraRef: 'New Validation Bug',
  },
  {
    id: 'BUG-06',
    module: 'Register & Account',
    title: 'Form Đăng ký (/sign-up) thiếu trường "Số điện thoại", gây rỗng trường bắt buộc ở trang Cài đặt tài khoản',
    severity: 'High',
    priority: 'Medium',
    steps:
      '1. Mở trang /sign-up và kiểm tra các trường nhập liệu.\n2. Đăng ký mới 1 tài khoản rồi đăng nhập vào /account.',
    expected: 'Form Đăng ký phải có trường Số điện thoại (kiểm tra chuẩn 10 số bắt đầu bằng 0) đồng bộ với trang Tài khoản.',
    actual:
      'Form /sign-up chỉ có 5 trường (thiếu Số điện thoại) làm API lưu soDT = null; khi sang /account thì Số điện thoại lại đánh dấu bắt buộc (*) bị bỏ trống.',
    evidence: 'docs/bug-screenshots/11_account_privilege_escalation_select.png',
    jiraRef: 'CYB-15 / CYB-16 / CYB-17',
  },
  {
    id: 'BUG-07',
    module: 'Booking (/purchase/:id)',
    title: 'Không giới hạn số lượng ghế tối đa trong 1 lần đặt vé (chọn 12 ghế liên tiếp không có cảnh báo)',
    severity: 'High',
    priority: 'High',
    steps:
      '1. Đăng nhập và vào trang Sơ đồ ghế (/purchase/16531).\n2. Nhấn chọn liên tiếp từ ghế thứ 1 đến ghế thứ 12.',
    expected: 'Chặn thao tác và hiển thị cảnh báo "Không được chọn quá 10 ghế" khi nhấn ghế thứ 11.',
    actual: 'Hệ thống vẫn cho phép chọn thoải mái 11, 12+ ghế (930000VND) mà không có bất kỳ cảnh báo nào.',
    evidence: 'docs/bug-screenshots/13_seatmap_12_seats_no_limit_bug.png',
    jiraRef: 'CYB-5',
  },
  {
    id: 'BUG-08',
    module: 'Auth & Routing Guard',
    title: 'Thiếu Route Guard: Đã đăng nhập vẫn vào lại được /sign-in; Chưa đăng nhập vẫn vào được Sơ đồ ghế chọn ghế',
    severity: 'Medium',
    priority: 'Medium',
    steps:
      '1. Đăng nhập thành công rồi gõ trực tiếp URL /sign-in.\n2. Mở trình duyệt ẩn danh (chưa đăng nhập), nhấn vào 1 suất chiếu để mở /purchase/:id và chọn ghế.',
    expected:
      '- Khi đã đăng nhập, truy cập /sign-in phải tự chuyển về Trang chủ.\n- Khi chưa đăng nhập, vào /purchase/:id phải yêu cầu đăng nhập ngay từ đầu.',
    actual:
      '- Đã đăng nhập vẫn hiển thị form Đăng nhập.\n- Khách chưa đăng nhập vẫn chọn được ghế trên Sơ đồ ghế, đến khi bấm ĐẶT VÉ mới báo "Bạn chưa đăng nhập".',
    evidence: 'tests/06_booking_seatmap.spec.js (BKG-01)',
    jiraRef: 'New Auth Flow Bug',
  },
  {
    id: 'BUG-09',
    module: 'Header (Nested Routes)',
    title: 'Gãy ảnh Logo CyberSoft trên thanh Header ở tất cả các trang con (/detail/:id và /purchase/:id)',
    severity: 'Medium',
    priority: 'High',
    steps:
      '1. Từ Trang chủ nhấn vào chi tiết 1 bộ phim (/detail/8898) hoặc vào trang đặt vé (/purchase/16531).\n2. Quan sát góc trên bên trái thanh Header.',
    expected: 'Logo CyberSoft hiển thị rõ nét giống như ở Trang chủ.',
    actual:
      'Thẻ <img src="./logo.png" alt="Logo"> dùng đường dẫn tương đối nên bị lỗi 404 (naturalWidth = 0), hiện icon ảnh hỏng ở mọi trang con.',
    evidence: 'docs/bug-screenshots/05_movie_detail.png',
    jiraRef: 'New UI Routing Bug',
  },
  {
    id: 'BUG-10',
    module: 'Home Banner & News',
    title: 'Hàng loạt ảnh Banner và bài viết Tin tức bị lỗi hiển thị (Broken Image) do tên miền s3img.vcdn.vn không phân giải được',
    severity: 'Medium',
    priority: 'Medium',
    steps:
      '1. Truy cập https://demo1.cybersoft.edu.vn/.\n2. Kiểm tra khu vực ngay dưới Header và cuộn xuống mục Tin Tức -> bấm XEM THÊM.\n3. Mở Console (F12).',
    expected: 'Tất cả hình ảnh quảng cáo và thumbnail tin tức tải thành công, không có lỗi mạng.',
    actual:
      'Xuất hiện icon ảnh gãy "Img alt" trên trang chủ và khu vực Tin tức; Console báo 16 lỗi net::ERR_NAME_NOT_RESOLVED tại domain s3img.vcdn.vn.',
    evidence: 'docs/bug-screenshots/01_home_banner_broken_img.png',
    jiraRef: 'CYB-8 / CYB-14',
  },
  {
    id: 'BUG-11',
    module: 'News (Tin Tức)',
    title: 'Tab "Review" và "Khuyến mãi" trống rỗng nội dung và giữ nguyên trạng thái nút "RÚT GỌN" của tab trước',
    severity: 'Medium',
    priority: 'Medium',
    steps:
      '1. Cuộn xuống khu vực Tin Tức trên Trang chủ.\n2. Nhấn nút "XEM THÊM" tại tab Điện Ảnh 24h.\n3. Chuyển sang tab "Review" và "Khuyến mãi".',
    expected: 'Hiển thị danh sách bài viết Review / Khuyến mãi tương ứng và đặt lại trạng thái nút Xem thêm độc lập cho từng tab.',
    actual: 'Vùng bài viết dưới tab Review và Khuyến mãi trống trơn, chỉ hiển thị duy nhất nút "RÚT GỌN".',
    evidence: 'docs/bug-screenshots/02_news_review_tab.png',
    jiraRef: 'New Functional Bug',
  },
  {
    id: 'BUG-12',
    module: 'Responsive Mobile (Seat Map)',
    title: 'Vỡ bố cục và tràn chiều ngang (457px > 375px) trên màn hình Mobile tại trang Sơ đồ ghế (/purchase/:id)',
    severity: 'Medium',
    priority: 'Medium',
    steps:
      '1. Chuyển kích thước màn hình về Mobile iPhone (375x812).\n2. Mở trang Sơ đồ ghế /purchase/16531.',
    expected: 'Sơ đồ ghế cho phép cuộn ngang gọn trong khung, bảng thông tin vé xuống dưới để không cắt chữ.',
    actual:
      'Trang ép cứng 2 cột hẹp làm dãy ghế gãy thành 3 ghế/hàng sai sơ đồ rạp; tổng tiền "930000VND" và ngày chiếu bị tràn cắt mất chữ ở mép phải (scrollWidth = 457px).',
    evidence: 'docs/bug-screenshots/14_mobile_seatmap_layout.png',
    jiraRef: 'New Responsive Bug',
  },
  {
    id: 'BUG-13',
    module: 'Responsive Mobile (Home)',
    title: 'Mất ảnh Poster phim và cắt mất chữ lề trái tại danh sách Phim khi xem trên màn hình Mobile (375x812)',
    severity: 'Medium',
    priority: 'Medium',
    steps:
      '1. Thiết lập kích thước màn hình trình duyệt 375x812.\n2. Truy cập Trang chủ và cuộn xuống danh sách Phim.',
    expected: 'Thẻ phim hiển thị đầy đủ ảnh Poster và phần chữ căn lề nằm gọn trong khung nhìn.',
    actual: 'Không hiển thị ảnh Poster phim và toàn bộ dòng chữ mô tả bị lẹm mất ký tự đầu ở sát mép trái màn hình.',
    evidence: 'docs/bug-screenshots/15_mobile_home_layout.png',
    jiraRef: 'New Responsive Bug',
  },
  {
    id: 'BUG-14',
    module: 'Movie Detail & App Section',
    title: 'Khung điện thoại mục Ứng Dụng trắng rỗng đè lên Header; cột Logo rạp ở /detail/:id bị cắt nửa hình và nút "Mua vé" rỗng href',
    severity: 'Medium',
    priority: 'Low',
    steps:
      '1. Cuộn xuống mục Ứng Dụng ở cuối Trang chủ.\n2. Mở trang Chi tiết phim /detail/8898, quan sát logo rạp bên trái và bấm nút "Mua vé".',
    expected: 'Ảnh slider nằm gọn trong khung điện thoại (z-index thấp hơn Header); logo rạp hiển thị trọn vẹn; nút Mua vé cuộn xuống lịch chiếu.',
    actual:
      'Khung điện thoại trắng trơn và nổi đè lên thanh Header khi cuộn; logo CGV/Galaxy ở trang chi tiết bị cắt khuất nửa trái; thẻ <a> "Mua vé" có href = null.',
    evidence: 'docs/bug-screenshots/04_footer_links.png',
    jiraRef: 'New UI Bug',
  },
  {
    id: 'BUG-15',
    module: 'Footer & Cinema Links',
    title: 'Liên kết "[chi tiết]" cụm rạp trỏ về "/"; link tĩnh Footer rỗng href; icon Facebook/Zalo và Agribank gắn sai URL đích',
    severity: 'Medium',
    priority: 'Low',
    steps:
      '1. Nhấn "[chi tiết]" dưới tên rạp ở Cụm Rạp.\n2. Nhấn FAQ, Thỏa thuận sử dụng, Brand Guidelines, Chính sách bảo mật ở Footer.\n3. Kiểm tra URL của icon Facebook, Zalo (cột SOCIAL) và logo Agribank (cột ĐỐI TÁC).',
    expected: 'Mỗi liên kết điều hướng đến đúng trang thông tin chi tiết, trang chính sách và đúng mạng xã hội / ngân hàng tương ứng.',
    actual:
      '- "[chi tiết]" gắn href="/" (nhảy về đầu trang chủ).\n- 4 link cột TIX có href=null (bấm không phản hồi).\n- Icon Facebook & Zalo lại trỏ sang Apple App Store & Google Play.\n- Logo Agribank lại trỏ sang https://www.payoo.vn/.',
    evidence: 'docs/bug-screenshots/04_footer_links.png',
    jiraRef: 'CYB-7 / CYB-9 / CYB-11',
  },
  {
    id: 'BUG-16',
    module: 'Account (/account)',
    title: 'Khu vực "Lịch sử đặt vé" không có thông báo trạng thái trống (Empty State) khi người dùng chưa đặt vé',
    severity: 'Low',
    priority: 'Low',
    steps: '1. Đăng nhập tài khoản mới chưa từng đặt vé và mở trang /account.\n2. Quan sát phần "Lịch sử đặt vé".',
    expected: 'Hiển thị thông báo rõ ràng "Bạn chưa có lịch sử đặt vé nào".',
    actual: 'Chỉ hiện tiêu đề "Lịch sử đặt vé" và khoảng trắng trống trơn bên dưới.',
    evidence: 'docs/bug-screenshots/10_account_multiword_missing_form_bug.png',
    jiraRef: 'New UX Bug',
  },
  {
    id: 'BUG-17',
    module: 'Home & Showtimes Data',
    title: 'Hiển thị dữ liệu phim rác ("####...3333") trên dropdown Đặt vé nhanh và ngày chiếu phim ở quá khứ (năm 2000, 2019)',
    severity: 'Low',
    priority: 'Low',
    steps: '1. Mở dropdown "Phim" trên thanh Đặt vé nhanh.\n2. Xem ngày chiếu các phim tại khu vực Cụm Rạp.',
    expected: 'Chỉ hiển thị các bộ phim hợp lệ đang mở bán và các suất chiếu từ thời điểm hiện tại trở đi.',
    actual: 'Xuất hiện tên phim rác "####...3333", "Aquamannnnnn" và các suất chiếu từ ngày 13-12-2000, 01-01-2019.',
    evidence: 'docs/bug_audit_results.json',
    jiraRef: 'New Data Bug',
  },
  {
    id: 'BUG-18',
    module: 'Typography & Currency Format',
    title: 'Lỗi dính chữ ("phiên bảnIOS&Android", "120phút") và tổng tiền vé ("930000VND") thiếu dấu phân cách hàng nghìn',
    severity: 'Low',
    priority: 'Low',
    steps: '1. Xem dòng chữ dưới nút tải App ở Trang chủ.\n2. Xem thời lượng phim tại /detail/8898 và tổng tiền tại /purchase/16531.',
    expected: 'Hiển thị đúng chính tả "phiên bản iOS & Android", "120 phút" và định dạng tiền tệ "930,000 VND".',
    actual: 'Chữ bị dính sát không khoảng trắng và số tiền lớn viết liền "930000VND" gây khó đọc.',
    evidence: 'docs/bug-screenshots/13_seatmap_12_seats_no_limit_bug.png',
    jiraRef: 'New UI/Typo Bug',
  },
];

async function generateBugExcel() {
  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet('APP1_Bug_Report', {
    views: [{ state: 'frozen', ySplit: 1, showGridLines: true }],
  });

  ws.columns = [
    { header: 'Bug ID', key: 'id', width: 11 },
    { header: 'Module', key: 'module', width: 24 },
    { header: 'Bug Title / Summary', key: 'title', width: 46 },
    { header: 'Severity', key: 'severity', width: 13 },
    { header: 'Priority', key: 'priority', width: 13 },
    { header: 'Steps to Reproduce', key: 'steps', width: 44 },
    { header: 'Expected Result', key: 'expected', width: 42 },
    { header: 'Actual Result', key: 'actual', width: 46 },
    { header: 'Screenshot / Evidence', key: 'evidence', width: 40 },
    { header: 'Jira Reference', key: 'jiraRef', width: 22 },
  ];

  const headerRow = ws.getRow(1);
  headerRow.height = 28;
  headerRow.eachCell((cell) => {
    cell.font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FFFFFFFF' } };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF991B1B' } };
    cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
    cell.border = {
      top: { style: 'thin' },
      left: { style: 'thin' },
      bottom: { style: 'thin' },
      right: { style: 'thin' },
    };
  });

  const sevColors = {
    Critical: { bg: 'FFFEE2E2', fg: 'FF991B1B' },
    High: { bg: 'FFFFEDD5', fg: 'FF9A3412' },
    Medium: { bg: 'FFFEF3C7', fg: 'FF92400E' },
    Low: { bg: 'FFE0E7FF', fg: 'FF3730A3' },
  };

  bugs.forEach((b) => {
    const r = ws.addRow(b);
    const lines = Math.max(b.steps.split('\n').length, b.actual.split('\n').length, 3);
    r.height = Math.max(42, lines * 16 + 12);

    r.eachCell({ includeEmpty: true }, (cell, colNum) => {
      cell.font = { name: 'Arial', size: 10 };
      cell.alignment = {
        vertical: 'top',
        horizontal: [1, 4, 5].includes(colNum) ? 'center' : 'left',
        wrapText: true,
      };
      cell.border = {
        top: { style: 'thin', color: { argb: 'FFD1D5DB' } },
        left: { style: 'thin', color: { argb: 'FFD1D5DB' } },
        bottom: { style: 'thin', color: { argb: 'FFD1D5DB' } },
        right: { style: 'thin', color: { argb: 'FFD1D5DB' } },
      };

      if (colNum === 4) {
        const c = sevColors[b.severity] || sevColors.Low;
        cell.font = { name: 'Arial', size: 10, bold: true, color: { argb: c.fg } };
        cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: c.bg } };
      }
    });
  });

  const outFile = path.resolve(__dirname, '../docs/CyberSoft_APP1_Bug_Report.xlsx');
  await wb.xlsx.writeFile(outFile);
  console.log('Exported Bug Report Excel to:', outFile);
}

generateBugExcel().catch((err) => {
  console.error(err);
  process.exit(1);
});
