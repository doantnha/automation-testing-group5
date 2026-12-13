const fs = require('fs');
const path = require('path');
const ExcelJS = require('exceljs');

async function generateTestCasesWorkbook() {
  const outDir = path.resolve(__dirname, '../docs');
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'CyberSoft Testing Capstone - APP 1';
  workbook.created = new Date();

  const sheetsData = [
    {
      sheetName: '01_Home_QuickBooking',
      featureTitle: 'Trang chủ, Danh sách Phim, Cụm Rạp & Đặt vé nhanh',
      cases: [
        {
          id: 'HDR-01',
          title: 'Kiểm tra giao diện Trang chủ, thanh Header, Danh sách Phim và Cụm Rạp hiển thị đầy đủ',
          preCondition: 'Đã truy cập trang chủ https://demo1.cybersoft.edu.vn/ ở trạng thái chưa đăng nhập.',
          testData: 'URL: https://demo1.cybersoft.edu.vn/',
          steps:
            '1. Truy cập trang chủ https://demo1.cybersoft.edu.vn/.\n2. Cuộn kiểm tra khu vực Danh sách Phim.\n3. Cuộn kiểm tra khu vực Hệ thống Cụm Rạp.',
          expected:
            'Giao diện Trang chủ hiển thị đầy đủ các khu vực cốt lõi:\n+ Thanh Header: Logo CyberSoft, 4 mục điều hướng ("Lịch Chiếu", "Cụm Rạp", "Tin Tức", "Ứng Dụng"), nút "Đăng Nhập" và "Đăng Ký" đều Enable.\n+ Khu vực Danh sách Phim: Hiển thị lưới các thẻ phim kèm liên kết chi tiết.\n+ Khu vực Cụm Rạp: Hiển thị cột Logo các hệ thống rạp đối tác.',
          actual:
            'Thanh Header, lưới Danh sách Phim và Hệ thống Cụm Rạp hiển thị đầy đủ và cho phép tương tác bình thường.',
          status: 'PASS',
          priority: 'High',
          type: 'Smoke / UI',
          autoScript: 'tests/01_home_quick_booking.spec.js (HDR-01)',
          jiraLink: '',
        },
        {
          id: 'QBK-01',
          title: 'Kiểm tra luồng Đặt vé nhanh khi chọn đủ Phim, Rạp, Ngày giờ chiếu và nhấn "MUA VÉ NGAY"',
          preCondition: 'Đã truy cập trang chủ https://demo1.cybersoft.edu.vn/.',
          testData: 'Phim: Lựa chọn #1\nRạp: Lựa chọn #1\nNgày giờ chiếu: Lựa chọn #1',
          steps:
            '1. Truy cập trang chủ https://demo1.cybersoft.edu.vn/.\n2. Chọn 1 bộ phim tại dropdown "Phim" trên thanh Đặt vé nhanh.\n3. Chọn 1 cụm rạp tại dropdown "Rạp".\n4. Chọn 1 suất chiếu tại dropdown "Ngày giờ chiếu".\n5. Nhấn nút "MUA VÉ NGAY".',
          expected:
            'Các dropdown tải đúng dữ liệu phụ thuộc nhau và hệ thống điều hướng thành công sang trang Sơ đồ ghế (/purchase/:id).',
          actual:
            'Các dropdown tải dữ liệu chính xác và hệ thống chuyển hướng sang trang Sơ đồ ghế (/purchase/:id) thành công.',
          status: 'PASS',
          priority: 'Critical',
          type: 'Functional (Happy)',
          autoScript: 'tests/01_home_quick_booking.spec.js (QBK-01)',
          jiraLink: '',
        },
      ],
    },
    {
      sheetName: '02_Register',
      featureTitle: 'Đăng ký tài khoản (Register - JSON DDT)',
      cases: [
        {
          id: 'REG-01',
          title: 'Kiểm tra hệ thống đăng ký tài khoản mới thành công khi nhập hợp lệ tất cả các trường',
          preCondition: 'Đã truy cập trang Đăng ký tại https://demo1.cybersoft.edu.vn/sign-up.',
          testData:
            'Tài khoản: cybreg<unique>\nMật khẩu: <TEST_PASSWORD trong .env>\nNhập lại mật khẩu: <TEST_PASSWORD>\nHọ tên: Tester<Letters>\nEmail: cybreg<unique>@gmail.com',
          steps:
            '1. Truy cập trang https://demo1.cybersoft.edu.vn/sign-up.\n2. Nhập dữ liệu hợp lệ chưa tồn tại vào tất cả các trường: Tài khoản, Mật khẩu, Nhập lại mật khẩu, Họ tên, Email.\n3. Nhấn nút "ĐĂNG KÝ".',
          expected:
            'Hệ thống tạo tài khoản mới thành công và hiển thị hộp thoại thông báo "Đăng ký thành công".',
          actual: 'Hệ thống tạo tài khoản thành công và hiển thị popup "Đăng ký thành công".',
          status: 'PASS',
          priority: 'Critical',
          type: 'Functional (Happy)',
          autoScript: 'tests/02_register.spec.js (REG-01)',
          jiraLink: '',
        },
        {
          id: 'REG-02',
          title: 'Kiểm tra hệ thống báo lỗi bắt buộc nhập khi bỏ trống các trường trên form Đăng ký',
          preCondition: 'Đã truy cập trang Đăng ký tại https://demo1.cybersoft.edu.vn/sign-up.',
          testData: 'Đọc từ data/registerData.json:\nTất cả các trường bắt buộc: (Để trống)',
          steps:
            '1. Truy cập trang https://demo1.cybersoft.edu.vn/sign-up.\n2. Để trống toàn bộ các trường bắt buộc trên form.\n3. Nhấn nút "ĐĂNG KÝ".',
          expected:
            'Hệ thống hiển thị cảnh báo bắt buộc nhập dưới các trường bắt buộc (Client-side Validation) và chặn gửi form.',
          actual: 'Hệ thống hiển thị đầy đủ cảnh báo bắt buộc nhập và không gửi yêu cầu tạo tài khoản.',
          status: 'PASS',
          priority: 'High',
          type: 'Validation (Client - JSON DDT)',
          autoScript: 'tests/02_register.spec.js (REG-02)',
          jiraLink: '',
        },
        {
          id: 'REG-03',
          title: 'Kiểm tra hệ thống báo lỗi khi nhập Email sai định dạng thiếu ký tự "@"',
          preCondition: 'Đã truy cập trang Đăng ký tại https://demo1.cybersoft.edu.vn/sign-up.',
          testData: 'Đọc từ data/registerData.json:\nEmail: email.sai.dinh.dang.khong.a.cong.<id>\nCác trường khác: Hợp lệ',
          steps:
            '1. Truy cập trang https://demo1.cybersoft.edu.vn/sign-up.\n2. Nhập hợp lệ Tài khoản, Mật khẩu, Họ tên.\n3. Nhập chuỗi không có ký tự "@" vào ô Email.\n4. Nhấn nút "ĐĂNG KÝ".',
          expected: 'Hệ thống hiển thị thông báo lỗi "Email không đúng định dạng" và chặn tạo tài khoản.',
          actual:
            'Hệ thống KHÔNG báo lỗi định dạng Email thiếu "@" mà vẫn cho đăng ký thành công (Đã tự động chụp Screenshot lỗi vào Report).',
          status: 'FAIL',
          priority: 'High',
          type: 'Validation (Format - JSON DDT)',
          autoScript: 'tests/02_register.spec.js (REG-03)',
          jiraLink: 'https://truongan.atlassian.net/browse/CYB-6',
        },
        {
          id: 'REG-04',
          title: 'Kiểm tra hệ thống báo lỗi khi đăng ký bằng địa chỉ Email đã tồn tại trong hệ thống',
          preCondition: 'Đã truy cập https://demo1.cybersoft.edu.vn/sign-up và có sẵn 1 Email đã đăng ký.',
          testData: 'Email: <email_da_ton_tai>\nTài khoản: cybdupnew<unique>',
          steps:
            '1. Truy cập trang https://demo1.cybersoft.edu.vn/sign-up.\n2. Nhập Tài khoản mới nhưng nhập lại địa chỉ Email đã tồn tại trên hệ thống.\n3. Nhấn nút "ĐĂNG KÝ".',
          expected:
            'Server từ chối tạo tài khoản trùng và hiển thị cảnh báo "Email đã tồn tại!" (Server-side Validation).',
          actual: 'Hệ thống hiển thị cảnh báo "Email đã tồn tại!" và chặn tạo tài khoản trùng lặp.',
          status: 'PASS',
          priority: 'High',
          type: 'Validation (Server - Duplicate)',
          autoScript: 'tests/02_register.spec.js (REG-04)',
          jiraLink: '',
        },
      ],
    },
    {
      sheetName: '03_Login_Logout',
      featureTitle: 'Đăng nhập & Đăng xuất (Login & Logout - CSV DDT)',
      cases: [
        {
          id: 'LOG-01',
          title: 'Kiểm tra hệ thống đăng nhập thành công với tài khoản hợp lệ và đăng xuất về trạng thái Khách',
          preCondition: 'Đã truy cập https://demo1.cybersoft.edu.vn/sign-in và có tài khoản hợp lệ.',
          testData: 'Tài khoản: cyblogin<unique> (tạo sẵn trong beforeAll)\nMật khẩu: <TEST_PASSWORD trong .env>',
          steps:
            '1. Truy cập trang https://demo1.cybersoft.edu.vn/sign-in.\n2. Nhập đúng Tài khoản và Mật khẩu hợp lệ rồi nhấn "ĐĂNG NHẬP".\n3. Kiểm tra trạng thái Header sau khi đăng nhập.\n4. Nhấn nút "Đăng xuất" trên Header và xác nhận.',
          expected:
            '- Sau khi đăng nhập: Điều hướng khỏi /sign-in, Header hiển thị Họ tên người dùng và nút "Đăng xuất".\n- Sau khi đăng xuất: Header trở về trạng thái Khách với nút "Đăng Nhập" và "Đăng Ký".',
          actual:
            'Đăng nhập và Đăng xuất hoạt động chính xác, Header cập nhật đúng trạng thái người dùng.',
          status: 'PASS',
          priority: 'Critical',
          type: 'Smoke / Happy Path',
          autoScript: 'tests/03_login_logout.spec.js (LOG-01)',
          jiraLink: '',
        },
        {
          id: 'LOG-02',
          title: 'Kiểm tra hệ thống báo lỗi bắt buộc nhập khi bỏ trống Tài khoản và Mật khẩu trên form Đăng nhập',
          preCondition: 'Đã truy cập trang Đăng nhập tại https://demo1.cybersoft.edu.vn/sign-in.',
          testData: 'Đọc từ data/loginData.csv:\nTài khoản: (Để trống)\nMật khẩu: (Để trống)',
          steps:
            '1. Truy cập trang https://demo1.cybersoft.edu.vn/sign-in.\n2. Để trống cả 2 ô "Tài Khoản" và "Mật Khẩu".\n3. Nhấn nút "ĐĂNG NHẬP".',
          expected: 'Hệ thống hiển thị thông báo lỗi bắt buộc nhập dưới các trường rỗng và không gửi form.',
          actual: 'Hệ thống hiển thị cảnh báo bắt buộc nhập trên cả 2 trường Tài khoản và Mật khẩu.',
          status: 'PASS',
          priority: 'High',
          type: 'Validation (Client - CSV DDT)',
          autoScript: 'tests/03_login_logout.spec.js (LOG-02)',
          jiraLink: '',
        },
        {
          id: 'LOG-03',
          title: 'Kiểm tra hệ thống báo lỗi đăng nhập thất bại khi nhập đúng Tài khoản nhưng sai Mật khẩu',
          preCondition: 'Đã truy cập trang Đăng nhập tại https://demo1.cybersoft.edu.vn/sign-in.',
          testData: 'Đọc từ data/loginData.csv:\nTài khoản: <valid_user>\nMật khẩu: SaiMatKhau_999!',
          steps:
            '1. Truy cập trang https://demo1.cybersoft.edu.vn/sign-in.\n2. Nhập Tài khoản hợp lệ và nhập sai Mật khẩu "SaiMatKhau_999!".\n3. Nhấn nút "ĐĂNG NHẬP".',
          expected:
            'Server từ chối xác thực và hiển thị cảnh báo "Tài khoản hoặc mật khẩu không đúng!" (Server-side Validation).',
          actual: 'Hệ thống hiển thị thông báo "Tài khoản hoặc mật khẩu không đúng!" và giữ nguyên tại trang Đăng nhập.',
          status: 'PASS',
          priority: 'High',
          type: 'Validation (Server - CSV DDT)',
          autoScript: 'tests/03_login_logout.spec.js (LOG-03)',
          jiraLink: '',
        },
      ],
    },
    {
      sheetName: '04_Booking_SeatMap',
      featureTitle: 'Sơ đồ ghế & Đặt vé (Seat Map & Ticket Booking)',
      cases: [
        {
          id: 'BKG-01',
          title: 'Kiểm tra luồng chọn ghế trống, cập nhật thông tin vé và Đặt vé thành công khi đã đăng nhập',
          preCondition: 'Người dùng đã đăng nhập thành công tại https://demo1.cybersoft.edu.vn/.',
          testData: 'Suất chiếu: Suất đầu tiên còn tối thiểu 2 ghế trống\nGhế chọn: 1 ghế trống hợp lệ',
          steps:
            '1. Đăng nhập tài khoản hợp lệ.\n2. Tại Trang chủ, mở suất chiếu còn tối thiểu 2 ghế trống (/purchase/:id).\n3. Nhấn chọn 1 ghế trống trên sơ đồ.\n4. Kiểm tra danh sách ghế chọn bên phải và nhấn nút "ĐẶT VÉ".',
          expected:
            'Mã ghế được cập nhật ngay vào mục "Chọn:", tổng tiền tăng tương ứng và hệ thống hiển thị hộp thoại "Đặt vé thành công" sau khi nhấn ĐẶT VÉ.',
          actual: 'Mã ghế hiển thị đúng trong bảng thông tin vé và hệ thống thông báo Đặt vé thành công.',
          status: 'PASS',
          priority: 'Critical',
          type: 'Smoke / Happy Path',
          autoScript: 'tests/04_booking_seatmap.spec.js (BKG-01)',
          jiraLink: '',
        },
        {
          id: 'BKG-02',
          title: 'Kiểm tra hệ thống chặn chọn quá số lượng vé tối đa cho phép trong 1 lần đặt (11 ghế liên tiếp)',
          preCondition: 'Đã đăng nhập; framework tự tìm suất chiếu còn tối thiểu 12 ghế trống (/purchase/:id).',
          testData: 'Số lượng ghế nhấn chọn liên tiếp: 11 ghế (vượt biên tối đa 10)',
          steps:
            '1. Đăng nhập và mở suất chiếu còn tối thiểu 12 ghế trống.\n2. Nhấn chọn liên tiếp 10 ghế trống.\n3. Nhấn chọn tiếp ghế thứ 11.',
          expected: 'Hệ thống chặn thao tác ở ghế thứ 11 và hiển thị hộp thoại cảnh báo giới hạn tối đa 10 vé/lần đặt.',
          actual:
            'Hệ thống vẫn cho phép chọn ghế thứ 11 mà không hiển thị bất kỳ cảnh báo giới hạn nào (Đã tự động chụp Screenshot lỗi vào Report).',
          status: 'FAIL',
          priority: 'High',
          type: 'Validation (Boundary)',
          autoScript: 'tests/04_booking_seatmap.spec.js (BKG-02)',
          jiraLink: 'https://truongan.atlassian.net/browse/CYB-5',
        },
      ],
    },
    {
      sheetName: '05_Account_Profile',
      featureTitle: 'Quản lý Tài khoản cá nhân (Account Profile)',
      cases: [
        {
          id: 'ACC-01',
          title: 'Kiểm tra giao diện hồ sơ (khóa sửa Tài khoản) và cập nhật thông tin cá nhân thành công',
          preCondition: 'Người dùng đã đăng nhập thành công tại https://demo1.cybersoft.edu.vn/.',
          testData: 'Họ tên mới: TesterUpdated\nSố điện thoại mới: 0909888777',
          steps:
            '1. Đăng nhập tài khoản hợp lệ.\n2. Nhấn vào tên người dùng trên thanh Header để mở trang Tài khoản (/account).\n3. Kiểm tra khóa chỉnh sửa tại ô "Tài Khoản" và mục "Lịch sử đặt vé".\n4. Nhập Họ tên mới, Số điện thoại hợp lệ và nhấn nút "CẬP NHẬT".',
          expected:
            'Ô Tài khoản giữ nguyên ID không cho phép sửa đổi; sau khi nhấn CẬP NHẬT hệ thống lưu thông tin mới và hiển thị popup "Cập nhật thành công".',
          actual:
            'Ô Tài khoản khóa sửa đổi ID chính xác; hệ thống lưu dữ liệu mới và hiển thị thông báo "Cập nhật thành công".',
          status: 'PASS',
          priority: 'Critical',
          type: 'Smoke / Happy Path',
          autoScript: 'tests/05_account_profile.spec.js (ACC-01)',
          jiraLink: '',
        },
      ],
    },
  ];

  // 1. Tạo Sheet Tổng hợp Dashboard (00_Summary)
  const summarySheet = workbook.addWorksheet('00_Summary', {
    views: [{ showGridLines: true }],
  });

  summarySheet.mergeCells('A1:G1');
  const bannerCell = summarySheet.getCell('A1');
  bannerCell.value = 'CYBERSOFT TESTING CAPSTONE PROJECT - APP 1 (12 CORE AUTOMATION TEST CASES)';
  bannerCell.font = { name: 'Arial', size: 13, bold: true, color: { argb: 'FFFFFFFF' } };
  bannerCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF1E3A8A' } };
  bannerCell.alignment = { vertical: 'middle', horizontal: 'center' };
  summarySheet.getRow(1).height = 32;

  summarySheet.mergeCells('A2:G2');
  const subBanner = summarySheet.getCell('A2');
  subBanner.value =
    'SUT: https://demo1.cybersoft.edu.vn/ | Playwright + JavaScript (POM + JSON/CSV DDT + Winston + HTML/Allure Report)';
  subBanner.font = { name: 'Arial', size: 10, italic: true, color: { argb: 'FF1F2937' } };
  subBanner.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFDBEAFE' } };
  subBanner.alignment = { vertical: 'middle', horizontal: 'center' };
  summarySheet.getRow(2).height = 22;

  const summaryHeaders = [
    'No.',
    'Sheet Name',
    'Feature / Module Description',
    'Total TCs',
    'PASS',
    'FAIL (Real Bugs)',
    'Pass Rate (%)',
  ];
  const headerRowSummary = summarySheet.getRow(4);
  headerRowSummary.values = summaryHeaders;
  headerRowSummary.height = 24;
  headerRowSummary.eachCell((cell) => {
    cell.font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FFFFFFFF' } };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF2563EB' } };
    cell.alignment = { vertical: 'middle', horizontal: 'center' };
    cell.border = {
      top: { style: 'thin' },
      left: { style: 'thin' },
      bottom: { style: 'thin' },
      right: { style: 'thin' },
    };
  });

  sheetsData.forEach((s, idx) => {
    const rowIdx = 5 + idx;
    const total = s.cases.length;
    const passCount = s.cases.filter((c) => c.status === 'PASS').length;
    const failCount = s.cases.filter((c) => c.status === 'FAIL').length;
    const rate = ((passCount / total) * 100).toFixed(1) + '%';

    const row = summarySheet.getRow(rowIdx);
    row.values = [idx + 1, s.sheetName, s.featureTitle, total, passCount, failCount, rate];
    row.height = 22;
    row.eachCell((cell, colNum) => {
      cell.font = { name: 'Arial', size: 10 };
      cell.alignment = {
        vertical: 'middle',
        horizontal: colNum === 3 ? 'left' : 'center',
      };
      cell.border = {
        top: { style: 'thin' },
        left: { style: 'thin' },
        bottom: { style: 'thin' },
        right: { style: 'thin' },
      };
    });
  });

  const totalCasesAll = sheetsData.reduce((acc, s) => acc + s.cases.length, 0);
  const totalPassAll = sheetsData.reduce(
    (acc, s) => acc + s.cases.filter((c) => c.status === 'PASS').length,
    0
  );
  const totalFailAll = sheetsData.reduce(
    (acc, s) => acc + s.cases.filter((c) => c.status === 'FAIL').length,
    0
  );
  const totalRow = summarySheet.getRow(5 + sheetsData.length);
  totalRow.values = [
    '',
    'TOTAL',
    'Tổng cộng toàn bộ kịch bản Automation trọng tâm',
    totalCasesAll,
    totalPassAll,
    totalFailAll,
    ((totalPassAll / totalCasesAll) * 100).toFixed(1) + '%',
  ];
  totalRow.height = 25;
  totalRow.eachCell((cell) => {
    cell.font = { name: 'Arial', size: 10, bold: true };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF3F4F6' } };
    cell.alignment = { vertical: 'middle', horizontal: 'center' };
    cell.border = {
      top: { style: 'medium' },
      left: { style: 'thin' },
      bottom: { style: 'medium' },
      right: { style: 'thin' },
    };
  });

  summarySheet.columns = [
    { width: 8 },
    { width: 24 },
    { width: 50 },
    { width: 14 },
    { width: 14 },
    { width: 18 },
    { width: 16 },
  ];

  // 2. Tạo từng Sheet riêng cho mỗi Feature
  const columnsConfig = [
    { header: 'ID', key: 'id', width: 12 },
    { header: 'Title', key: 'title', width: 42 },
    { header: 'Pre-condition', key: 'preCondition', width: 34 },
    { header: 'Test Data', key: 'testData', width: 32 },
    { header: 'Steps', key: 'steps', width: 44 },
    { header: 'Expected Result', key: 'expected', width: 46 },
    { header: 'Actual Result', key: 'actual', width: 42 },
    { header: 'Status', key: 'status', width: 12 },
    { header: 'Priority', key: 'priority', width: 12 },
    { header: 'Test Type', key: 'type', width: 24 },
    { header: 'Automation Script', key: 'autoScript', width: 36 },
    { header: 'Jira Bug Link', key: 'jiraLink', width: 36 },
  ];

  for (const feature of sheetsData) {
    const ws = workbook.addWorksheet(feature.sheetName, {
      views: [{ state: 'frozen', ySplit: 1, showGridLines: true }],
    });

    ws.columns = columnsConfig;

    const headerRow = ws.getRow(1);
    headerRow.height = 28;
    headerRow.eachCell((cell) => {
      cell.font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FFFFFFFF' } };
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF1E40AF' } };
      cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
      cell.border = {
        top: { style: 'thin' },
        left: { style: 'thin' },
        bottom: { style: 'thin' },
        right: { style: 'thin' },
      };
    });

    feature.cases.forEach((tc) => {
      const addedRow = ws.addRow(tc);
      const lineCount = Math.max(
        tc.steps.split('\n').length,
        tc.expected.split('\n').length,
        tc.testData.split('\n').length,
        2
      );
      addedRow.height = Math.max(38, lineCount * 16 + 10);

      addedRow.eachCell({ includeEmpty: true }, (cell, colNumber) => {
        cell.font = { name: 'Arial', size: 10 };
        const isCenteredCol = [1, 8, 9, 10].includes(colNumber);
        cell.alignment = {
          vertical: 'top',
          horizontal: isCenteredCol ? 'center' : 'left',
          wrapText: true,
        };
        cell.border = {
          top: { style: 'thin', color: { argb: 'FFD1D5DB' } },
          left: { style: 'thin', color: { argb: 'FFD1D5DB' } },
          bottom: { style: 'thin', color: { argb: 'FFD1D5DB' } },
          right: { style: 'thin', color: { argb: 'FFD1D5DB' } },
        };

        if (colNumber === 8) {
          cell.font = {
            name: 'Arial',
            size: 10,
            bold: true,
            color: { argb: tc.status === 'PASS' ? 'FF065F46' : 'FF991B1B' },
          };
          cell.fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: tc.status === 'PASS' ? 'FFD1FAE5' : 'FFFEE2E2' },
          };
        }
      });
    });
  }

  const outputPath = path.join(outDir, 'CyberSoft_APP1_TestCases_Automation.xlsx');
  await workbook.xlsx.writeFile(outputPath);
  console.log(`Đã xuất thành công file Excel 12 Test Cases chuẩn hóa tại: ${outputPath}`);
}

generateTestCasesWorkbook().catch((err) => {
  console.error('Lỗi khi xuất file Excel:', err);
  process.exit(1);
});
