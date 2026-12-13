const RegisterPage = require('../pages/RegisterPage');
const DataReader = require('../utils/dataReader');
const EnvConfig = require('../config/env.config');
const { logStep } = require('../utils/logger');

/**
 * Tạo sẵn 1 tài khoản kiểm thử mới thông qua Page Object RegisterPage.
 * Dùng trong test.beforeAll để các kịch bản Đăng nhập / Đặt vé / Tài khoản
 * luôn có tài khoản sạch, không hardcode tài khoản và không gọi URL cứng.
 * @param {import('@playwright/test').Browser} browser
 * @param {string} prefix Tiền tố tên tài khoản
 */
async function createRegisteredUser(browser, prefix) {
  const context = await browser.newContext({ baseURL: EnvConfig.baseUrl });
  const page = await context.newPage();
  try {
    const registerPage = new RegisterPage(page);
    const user = DataReader.generateUniqueUser(prefix);
    logStep(`[SETUP] Tạo tài khoản kiểm thử mới: ${user.taiKhoan}`);

    await registerPage.open();
    await registerPage.register(user);
    await registerPage.swalTitle.waitFor({ state: 'visible', timeout: EnvConfig.timeouts.expect });

    const title = (await registerPage.swalTitle.innerText()).trim();
    if (!/thành công/i.test(title)) {
      throw new Error(`[SETUP] Không tạo được tài khoản kiểm thử "${user.taiKhoan}": ${title}`);
    }
    return user;
  } finally {
    await context.close();
  }
}

module.exports = { createRegisteredUser };
