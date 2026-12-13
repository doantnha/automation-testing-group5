const RegisterPage = require('../pages/RegisterPage');
const DataReader = require('../utils/dataReader');
const EnvConfig = require('../config/env.config');
const { logStep } = require('../utils/logger');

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
