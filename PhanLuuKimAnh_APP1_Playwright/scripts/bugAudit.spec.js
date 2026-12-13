const fs = require('fs');
const path = require('path');
const { test } = require('@playwright/test');

const screenshotDir = path.resolve(__dirname, '../docs/bug-screenshots');
if (!fs.existsSync(screenshotDir)) {
  fs.mkdirSync(screenshotDir, { recursive: true });
}

const reportJsonPath = path.resolve(__dirname, '../docs/bug_audit_results.json');

test.describe('Deep QA Bug Audit - CyberSoft APP 1', () => {
  test.setTimeout(240000);

  test('Scan all modules for UI, Functional, Validation, Data, Security & Responsive bugs', async ({
    browser,
  }) => {
    const findings = {
      consoleErrors: [],
      pageErrors: [],
      failedRequests: [],
      brokenImages: [],
      linksAudit: {},
      homeAudit: {},
      registerAudit: {},
      loginAudit: {},
      quickBookingAudit: {},
      movieDetailAudit: {},
      bookingSeatAudit: {},
      accountAudit: {},
      newsAudit: {},
      responsiveAudit: {},
    };

    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        findings.consoleErrors.push({ url: page.url(), text: msg.text().slice(0, 300) });
      }
    });
    page.on('pageerror', (err) => {
      findings.pageErrors.push({ url: page.url(), message: err.message.slice(0, 300) });
    });
    page.on('response', (res) => {
      if (res.status() >= 400) {
        findings.failedRequests.push({
          pageUrl: page.url(),
          status: res.status(),
          apiUrl: res.url(),
        });
      }
    });

    // Helper: Quét toàn bộ ảnh hỏng đang có trong DOM
    async function scanBrokenImages(sectionName) {
      const imgs = await page.evaluate(() => {
        return Array.from(document.querySelectorAll('img')).map((img) => ({
          src: img.getAttribute('src') || '',
          alt: img.getAttribute('alt') || '',
          complete: img.complete,
          naturalWidth: img.naturalWidth,
          visible: img.offsetWidth > 0 || img.offsetHeight > 0,
        }));
      });
      const broken = imgs.filter((i) => !i.complete || i.naturalWidth === 0 || !i.src);
      broken.forEach((b) => findings.brokenImages.push({ section: sectionName, ...b }));
      return broken;
    }

    // =========================================================================
    // 1. HOME PAGE, BANNER, QUICK BOOKING, CINEMA CLUSTER, NEWS, FOOTER
    // =========================================================================
    await page.goto('https://demo1.cybersoft.edu.vn/', { waitUntil: 'networkidle', timeout: 45000 }).catch(() => {});
    await page.waitForTimeout(1500);

    await scanBrokenImages('Home_Initial');
    await page.screenshot({ path: path.join(screenshotDir, '01_home_banner_broken_img.png') });

    // Kiểm tra dữ liệu rác trong dropdown Phim của Thanh Đặt vé nhanh
    const filmOptions = await page.locator('select').first().locator('option').allInnerTexts();
    findings.homeAudit.filmDropdownOptions = filmOptions;
    findings.homeAudit.suspiciousFilmTitles = filmOptions.filter(
      (t) => /#{3,}|[a-zA-Z]\1{4,}/.test(t)
    );

    // Kiểm tra liên kết [chi tiết] ở Cụm Rạp
    const chiTietLinks = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('a'))
        .filter((a) => a.textContent && a.textContent.includes('[chi tiết]'))
        .map((a) => ({ text: a.textContent.trim(), href: a.getAttribute('href') }));
    });
    findings.linksAudit.cinemaChiTietLinks = chiTietLinks;

    // Kiểm tra Tin tức: 3 tabs (Điện Ảnh 24h, Review, Khuyến mãi) + nút XEM THÊM + link bài viết
    const newsTabDienAnh = page.getByRole('tab', { name: /điện ảnh 24h/i });
    if ((await newsTabDienAnh.count()) > 0) {
      await newsTabDienAnh.scrollIntoViewIfNeeded();
      const xemThemBtn = page.getByRole('button', { name: /xem thêm/i });
      if (await xemThemBtn.isVisible().catch(() => false)) {
        await xemThemBtn.click();
        await page.waitForTimeout(800);
      }
      findings.newsAudit.dienAnhBrokenImgs = await scanBrokenImages('News_DienAnh24h');

      const tabReview = page.getByRole('tab', { name: /review/i });
      await tabReview.click();
      await page.waitForTimeout(800);
      findings.newsAudit.reviewBrokenImgs = await scanBrokenImages('News_Review');
      await page.screenshot({ path: path.join(screenshotDir, '02_news_review_tab.png') });

      const tabKhuyenMai = page.getByRole('tab', { name: /khuyến mãi/i });
      await tabKhuyenMai.click();
      await page.waitForTimeout(800);
      findings.newsAudit.khuyenMaiBrokenImgs = await scanBrokenImages('News_KhuyenMai');
      await page.screenshot({ path: path.join(screenshotDir, '03_news_khuyenmai_tab.png') });

      // Kiểm tra các link trong khu vực Tin tức trỏ đi đâu
      findings.newsAudit.articleLinks = await page.evaluate(() => {
        const panel = document.querySelector('[role="tabpanel"]:not([hidden])');
        if (!panel) return [];
        return Array.from(panel.querySelectorAll('a')).map((a) => ({
          text: (a.textContent || '').trim().slice(0, 60),
          href: a.getAttribute('href'),
        }));
      });
    }

    // Kiểm tra Footer: TIX links (FAQ, Chính sách...), Đối tác logos, Social icons
    const footerAudit = await page.evaluate(() => {
      const footer = document.querySelector('footer') || document.body;
      const allLinks = Array.from(footer.querySelectorAll('a')).map((a) => ({
        text: (a.textContent || '').trim(),
        imgAlt: a.querySelector('img')?.getAttribute('alt') || '',
        href: a.getAttribute('href') || '',
        target: a.getAttribute('target') || '',
      }));

      // Kiểm tra FAQ, Thỏa thuận sử dụng, Brand Guidelines, Chính sách bảo mật có phải thẻ <a> không
      const staticTexts = ['FAQ', 'Thỏa thuận sử dụng', 'Brand Guidelines', 'Chính sách bảo mật'].map(
        (label) => {
          const el = Array.from(document.querySelectorAll('*')).find(
            (n) => n.children.length === 0 && (n.textContent || '').trim() === label
          );
          return {
            label,
            tagName: el ? el.tagName : 'NOT_FOUND',
            hasLinkParent: el ? !!el.closest('a') : false,
            href: el?.closest('a')?.getAttribute('href') || null,
          };
        }
      );
      return { footerLinks: allLinks.slice(-30), staticTexts };
    });
    findings.linksAudit.footer = footerAudit;

    const footerEl = page.getByText('TIX – SẢN PHẨM CỦA CÔNG TY CỔ PHẦN ZION').first();
    if ((await footerEl.count()) > 0) {
      await footerEl.scrollIntoViewIfNeeded();
      await page.screenshot({ path: path.join(screenshotDir, '04_footer_links.png') });
    }

    // =========================================================================
    // 2. MOVIE DETAIL PAGE (/detail/:id)
    // =========================================================================
    await page.goto('https://demo1.cybersoft.edu.vn/', { waitUntil: 'domcontentloaded' });
    const firstMovieHref = await page.locator('a[href^="/detail/"]').first().getAttribute('href');
    if (firstMovieHref) {
      await page.goto(`https://demo1.cybersoft.edu.vn${firstMovieHref}`, { waitUntil: 'networkidle' }).catch(() => {});
      await page.waitForTimeout(1000);
      findings.movieDetailAudit.url = page.url();
      findings.movieDetailAudit.brokenImgs = await scanBrokenImages('MovieDetail');
      findings.movieDetailAudit.buttonsAndLinks = await page.evaluate(() => {
        return Array.from(document.querySelectorAll('button, a')).map((el) => ({
          tag: el.tagName,
          text: (el.textContent || '').trim().slice(0, 50),
          href: el.getAttribute('href'),
        }));
      });
      await page.screenshot({ path: path.join(screenshotDir, '05_movie_detail.png') });
    }

    // =========================================================================
    // 3. REGISTER PAGE (/sign-up) DEEP VALIDATION AUDIT
    // =========================================================================
    await page.goto('https://demo1.cybersoft.edu.vn/sign-up', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(500);

    // 3.1 Liệt kê các trường input có trên form Đăng ký (kiểm tra thiếu trường Số ĐT)
    findings.registerAudit.fieldsPresent = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('form input')).map((inp) => ({
        name: inp.getAttribute('name'),
        type: inp.getAttribute('type'),
        placeholder: inp.getAttribute('placeholder'),
      }));
    });

    // 3.2 Kiểm tra nhập Họ tên Tiếng Việt có dấu ("Nguyễn Văn An") xem có bị chặn nhầm không!
    const ts1 = Date.now().toString().slice(-6);
    await page.locator('input[name="taiKhoan"]').fill(`cybvn${ts1}`);
    await page.locator('input[name="matKhau"]').fill('Cybersoft123');
    await page.locator('input[name="confirmPassWord"]').fill('Cybersoft123');
    await page.locator('input[name="hoTen"]').fill('Nguyễn Văn An');
    await page.locator('input[name="email"]').fill(`cybvn${ts1}@gmail.com`);
    await page.getByRole('button', { name: /đăng ký/i }).click();
    await page.waitForTimeout(1200);

    const vnNameErrors = await page.locator('.MuiFormHelperText-root.Mui-error, p.Mui-error').allInnerTexts();
    const vnNameSwal = await page.locator('.swal2-title').innerText().catch(() => '');
    findings.registerAudit.vietnameseAccentedNameTest = {
      input: 'Nguyễn Văn An',
      inlineErrors: vnNameErrors,
      swalTitle: vnNameSwal,
    };
    if (vnNameErrors.length > 0) {
      await page.screenshot({ path: path.join(screenshotDir, '06_register_vietnamese_name_bug.png') });
    }

    // 3.3 Kiểm tra nhập khoảng trắng toàn bộ ("     ") vào Tài khoản & Họ tên
    await page.goto('https://demo1.cybersoft.edu.vn/sign-up', { waitUntil: 'domcontentloaded' });
    const ts2 = (Date.now() + 1).toString().slice(-6);
    await page.locator('input[name="taiKhoan"]').fill(`   ${ts2}   `);
    await page.locator('input[name="matKhau"]').fill('Cybersoft123');
    await page.locator('input[name="confirmPassWord"]').fill('Cybersoft123');
    await page.locator('input[name="hoTen"]').fill('     ');
    await page.locator('input[name="email"]').fill(`cybspace${ts2}@gmail.com`);
    await page.getByRole('button', { name: /đăng ký/i }).click();
    await page.waitForTimeout(1500);
    findings.registerAudit.whitespaceOnlyHoTenTest = {
      inlineErrors: await page.locator('.MuiFormHelperText-root.Mui-error, p.Mui-error').allInnerTexts(),
      swalTitle: await page.locator('.swal2-title').innerText().catch(() => ''),
    };
    if (findings.registerAudit.whitespaceOnlyHoTenTest.swalTitle.includes('thành công')) {
      await page.screenshot({ path: path.join(screenshotDir, '07_register_whitespace_name_bug.png') });
    }

    // 3.4 Kiểm tra Email sai định dạng thiếu @ ("abc.123.khong.co.a.cong")
    await page.goto('https://demo1.cybersoft.edu.vn/sign-up', { waitUntil: 'domcontentloaded' });
    const ts3 = (Date.now() + 2).toString().slice(-6);
    await page.locator('input[name="taiKhoan"]').fill(`cybbademail${ts3}`);
    await page.locator('input[name="matKhau"]').fill('Cybersoft123');
    await page.locator('input[name="confirmPassWord"]').fill('Cybersoft123');
    await page.locator('input[name="hoTen"]').fill('Nguyen Van Tester');
    await page.locator('input[name="email"]').fill('abc.123.khong.co.a.cong');
    await page.getByRole('button', { name: /đăng ký/i }).click();
    await page.waitForTimeout(1500);
    findings.registerAudit.invalidEmailMissingAt = {
      inlineErrors: await page.locator('.MuiFormHelperText-root.Mui-error, p.Mui-error').allInnerTexts(),
      alertText: await page.locator('.MuiAlert-message').allInnerTexts(),
      swalTitle: await page.locator('.swal2-title').innerText().catch(() => ''),
      currentUrl: page.url(),
    };
    await page.screenshot({ path: path.join(screenshotDir, '08_register_invalid_email_bug.png') });

    // =========================================================================
    // 4. UNAUTHENTICATED ACCESS TO /account (GUEST ACCESS GUARD BUG)
    // =========================================================================
    const guestCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const guestPage = await guestCtx.newPage();
    await guestPage.goto('https://demo1.cybersoft.edu.vn/account', { waitUntil: 'networkidle' }).catch(() => {});
    await guestPage.waitForTimeout(1000);
    findings.accountAudit.guestAccessToAccount = {
      finalUrl: guestPage.url(),
      redirectedToLogin: guestPage.url().includes('/sign-in'),
      bodyText: (await guestPage.locator('main, body').first().innerText()).slice(0, 300),
    };
    await guestPage.screenshot({ path: path.join(screenshotDir, '09_guest_access_account_bug.png') });
    await guestCtx.close();

    // =========================================================================
    // 5. ACCOUNT BUGS: MULTI-WORD NAME DISAPPEARING FORM & ADMIN PRIVILEGE ESCALATION!
    // =========================================================================
    // 5.1 User có Họ tên nhiều từ có khoảng trắng ("Nguyen Van Tester") -> mất form Cài đặt tài khoản!
    await page.goto('https://demo1.cybersoft.edu.vn/sign-up', { waitUntil: 'domcontentloaded' });
    const tsSpaceName = `${Date.now().toString().slice(-6)}91`;
    const lettersSpace = tsSpaceName.split('').map((d) => String.fromCharCode(65 + Number(d))).join('');
    const multiWordUser = {
      taiKhoan: `cybmword${tsSpaceName}`,
      matKhau: 'Cybersoft123',
      hoTen: `Nguyen Van ${lettersSpace}`,
      email: `cybmword${tsSpaceName}@gmail.com`,
    };
    await page.locator('input[name="taiKhoan"]').fill(multiWordUser.taiKhoan);
    await page.locator('input[name="matKhau"]').fill(multiWordUser.matKhau);
    await page.locator('input[name="confirmPassWord"]').fill(multiWordUser.matKhau);
    await page.locator('input[name="hoTen"]').fill(multiWordUser.hoTen);
    await page.locator('input[name="email"]').fill(multiWordUser.email);
    await page.getByRole('button', { name: /đăng ký/i }).click();
    await page.locator('.swal2-popup').waitFor({ state: 'visible', timeout: 10000 }).catch(() => {});

    await page.goto('https://demo1.cybersoft.edu.vn/sign-in', { waitUntil: 'domcontentloaded' });
    await page.locator('input[name="taiKhoan"]').fill(multiWordUser.taiKhoan);
    await page.locator('input[name="matKhau"]').fill(multiWordUser.matKhau);
    await page.getByRole('button', { name: /đăng nhập/i }).click();
    await page.waitForTimeout(2500);

    await page.goto('https://demo1.cybersoft.edu.vn/account', { waitUntil: 'networkidle' }).catch(() => {});
    await page.waitForTimeout(1500);
    findings.accountAudit.multiWordNameFormVisible = await page
      .locator('input[name="taiKhoan"]')
      .isVisible()
      .catch(() => false);
    await page.screenshot({ path: path.join(screenshotDir, '10_account_multiword_missing_form_bug.png') });

    // 5.2 User có Họ tên 1 từ -> kiểm tra:
    //   a) Lịch sử đặt vé trống có thông báo không hay trắng trơn?
    //   b) User thường có tự đổi "Mã Loại Người Dùng" thành "Quản Trị" (Admin) được không?!
    //   c) Cập nhật Email sai định dạng & SĐT chữ/ngắn trên /account
    const singleCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const sPage = await singleCtx.newPage();
    const tsSingle = `${Date.now().toString().slice(-6)}42`;
    const lettersSingle = tsSingle.split('').map((d) => String.fromCharCode(65 + Number(d))).join('');
    const singleUser = {
      taiKhoan: `cybsingle${tsSingle}`,
      matKhau: 'Cybersoft123',
      hoTen: `Tester${lettersSingle}`,
      email: `cybsingle${tsSingle}@gmail.com`,
    };
    await sPage.goto('https://demo1.cybersoft.edu.vn/sign-up', { waitUntil: 'domcontentloaded' });
    await sPage.locator('input[name="taiKhoan"]').fill(singleUser.taiKhoan);
    await sPage.locator('input[name="matKhau"]').fill(singleUser.matKhau);
    await sPage.locator('input[name="confirmPassWord"]').fill(singleUser.matKhau);
    await sPage.locator('input[name="hoTen"]').fill(singleUser.hoTen);
    await sPage.locator('input[name="email"]').fill(singleUser.email);
    await sPage.getByRole('button', { name: /đăng ký/i }).click();
    await sPage.locator('.swal2-popup').waitFor({ state: 'visible', timeout: 10000 }).catch(() => {});

    await sPage.goto('https://demo1.cybersoft.edu.vn/sign-in', { waitUntil: 'domcontentloaded' });
    await sPage.locator('input[name="taiKhoan"]').fill(singleUser.taiKhoan);
    await sPage.locator('input[name="matKhau"]').fill(singleUser.matKhau);
    await sPage.getByRole('button', { name: /đăng nhập/i }).click();
    await sPage.waitForTimeout(2500);

    // Kiểm tra khi ĐÃ đăng nhập mà truy cập lại /sign-in và /sign-up có bị chặn/redirect không
    await sPage.goto('https://demo1.cybersoft.edu.vn/sign-in', { waitUntil: 'domcontentloaded' });
    await sPage.waitForTimeout(800);
    findings.loginAudit.loggedInCanStillOpenSignIn = await sPage
      .locator('input[name="taiKhoan"]')
      .isVisible()
      .catch(() => false);

    await sPage.goto('https://demo1.cybersoft.edu.vn/account', { waitUntil: 'networkidle' }).catch(() => {});
    await sPage.waitForTimeout(1500);

    // Kiểm tra Lịch sử đặt vé rỗng
    findings.accountAudit.emptyBookingHistoryText = await sPage.evaluate(() => {
      const h1s = Array.from(document.querySelectorAll('h1'));
      const histH1 = h1s.find((h) => h.textContent.includes('Lịch sử đặt vé'));
      return histH1 ? histH1.parentElement.innerText.trim() : 'NOT_FOUND';
    });

    // Kiểm tra cập nhật Email sai định dạng trên /account
    if (await sPage.locator('input[name="email"]').isVisible().catch(() => false)) {
      await sPage.locator('input[name="soDt"], input[name="soDT"]').first().fill('0901234567');
      await sPage.locator('input[name="email"]').fill('email_khong_hop_le');
      await sPage.getByRole('button', { name: /cập nhật/i }).click();
      await sPage.waitForTimeout(1200);
      findings.accountAudit.invalidEmailUpdate = {
        inlineErrors: await sPage.locator('.MuiFormHelperText-root.Mui-error, p.Mui-error').allInnerTexts(),
        swalTitle: await sPage.locator('.swal2-title').innerText().catch(() => ''),
      };
      if (await sPage.locator('.swal2-confirm').isVisible().catch(() => false)) {
        await sPage.locator('.swal2-confirm').click({ timeout: 2000 }).catch(() => {});
      }

      // Kiểm tra LỖ HỔNG LEO THANG ĐẶC QUYỀN: Đổi Mã Loại Người Dùng -> Quản Trị!
      await sPage.goto('https://demo1.cybersoft.edu.vn/account', { waitUntil: 'networkidle' }).catch(() => {});
      await sPage.waitForTimeout(1500);
      const roleSelect = sPage.locator('select[name="maLoaiNguoiDung"]');
      if (await roleSelect.isVisible().catch(() => false)) {
        const isRoleDisabled = await roleSelect.isDisabled();
        const options = await roleSelect.locator('option').allInnerTexts();
        await sPage.locator('input[name="soDt"], input[name="soDT"]').first().fill('0901234567');
        await roleSelect.selectOption({ index: 1 }); // Chọn Quản Trị
        await sPage.screenshot({ path: path.join(screenshotDir, '11_account_privilege_escalation_select.png') });
        await sPage.getByRole('button', { name: /cập nhật/i }).click();
        await sPage.waitForTimeout(1800);
        const escSwal = await sPage.locator('.swal2-title').innerText().catch(() => '');
        await sPage.screenshot({ path: path.join(screenshotDir, '12_account_privilege_escalation_result.png') });
        if (await sPage.locator('.swal2-confirm').isVisible().catch(() => false)) {
          await sPage.locator('.swal2-confirm').click({ timeout: 2000 }).catch(() => {});
        }
        await sPage.reload({ waitUntil: 'networkidle' }).catch(() => {});
        await sPage.waitForTimeout(1500);
        const persistedRole = await roleSelect.inputValue().catch(() => '');
        findings.accountAudit.privilegeEscalationTest = {
          isRoleDisabled,
          options,
          swalAfterSubmit: escSwal,
          persistedRoleValueAfterReload: persistedRole,
        };
      }
    }

    // =========================================================================
    // 6. SEAT MAP & PRICE CALCULATION AUDIT (/purchase/:id)
    // =========================================================================
    await sPage.goto('https://demo1.cybersoft.edu.vn/', { waitUntil: 'domcontentloaded' });
    await sPage.waitForTimeout(1500);
    const firstPurchaseHref = await sPage.locator('a[href^="/purchase/"]').first().getAttribute('href');
    if (firstPurchaseHref) {
      await sPage.goto(`https://demo1.cybersoft.edu.vn${firstPurchaseHref}`, { waitUntil: 'networkidle' }).catch(() => {});
      await sPage.waitForTimeout(2000);

      // Kiểm tra giá mặc định 0 ghế, giá 1 ghế thường, giá 1 ghế VIP, và chọn 12 ghế liên tiếp
      const seatAudit = await sPage.evaluate(() => {
        const getPriceText = () => {
          const el = Array.from(document.querySelectorAll('p, h1, h2, h3, span')).find((e) =>
            /\d+\s*VND/i.test(e.textContent || '')
          );
          return el ? el.textContent.trim() : '';
        };
        const availableBtns = Array.from(document.querySelectorAll('button:not([disabled])')).filter((b) =>
          /^\d{1,3}$/.test((b.textContent || '').trim())
        );
        const classesSample = availableBtns.slice(0, 20).map((b) => ({
          num: b.textContent.trim(),
          className: b.className,
          bgColor: window.getComputedStyle(b).backgroundColor,
        }));
        return {
          initialPrice: getPriceText(),
          availableCount: availableBtns.length,
          classesSample,
        };
      });

      const availSeats = sPage.locator('button:not([disabled])').filter({ hasText: /^\d{1,3}$/ });
      const countAvail = await availSeats.count();
      const clickLimit = Math.min(12, countAvail);
      const priceHistory = [];
      for (let i = 0; i < clickLimit; i++) {
        const seatText = await availSeats.nth(i).innerText();
        await availSeats.nth(i).click();
        const currentTotal = await sPage.getByText(/VND/i).first().innerText();
        priceHistory.push({ step: i + 1, seat: seatText.trim(), totalAfterClick: currentTotal.trim() });
      }
      const swalAfter12Seats = await sPage.locator('.swal2-title').innerText().catch(() => '');
      await sPage.screenshot({ path: path.join(screenshotDir, '13_seatmap_12_seats_no_limit_bug.png') });

      findings.bookingSeatAudit = {
        showtimeUrl: sPage.url(),
        ...seatAudit,
        priceHistory,
        swalAfter12Seats,
      };

      // =========================================================================
      // 7. RESPONSIVE MOBILE (375x812) OVERFLOW & LAYOUT AUDIT
      // =========================================================================
      await sPage.setViewportSize({ width: 375, height: 812 });
      await sPage.waitForTimeout(800);
      findings.responsiveAudit.seatMapMobile = await sPage.evaluate(() => ({
        innerWidth: window.innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        hasHorizontalOverflow: document.documentElement.scrollWidth > window.innerWidth,
      }));
      await sPage.screenshot({ path: path.join(screenshotDir, '14_mobile_seatmap_layout.png') });

      await sPage.goto('https://demo1.cybersoft.edu.vn/', { waitUntil: 'networkidle' }).catch(() => {});
      await sPage.waitForTimeout(1000);
      findings.responsiveAudit.homeMobile = await sPage.evaluate(() => ({
        innerWidth: window.innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        hasHorizontalOverflow: document.documentElement.scrollWidth > window.innerWidth,
      }));
      await sPage.screenshot({ path: path.join(screenshotDir, '15_mobile_home_layout.png') });
    }

    await singleCtx.close();
    await context.close();

    fs.writeFileSync(reportJsonPath, JSON.stringify(findings, null, 2), 'utf-8');
    console.log('Saved deep bug audit findings to:', reportJsonPath);
  });
});
