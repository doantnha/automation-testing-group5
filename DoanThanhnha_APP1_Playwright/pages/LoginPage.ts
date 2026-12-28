import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { User } from '../utils/userFactory';

export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('input[name="taiKhoan"]');
    this.passwordInput = page.locator('input[name="matKhau"]');
    this.submitButton = page.getByRole('button', { name: 'Đăng nhập' });
    this.logoutLink = page.locator('header').getByText('Đăng xuất');
  }

  async loginAs(user: User) {
    await this.goto('/sign-in');
    await this.fill(this.usernameInput, user.taiKhoan, 'tài khoản');
    await this.fill(this.passwordInput, user.matKhau, 'mật khẩu', true);
    await this.click(this.submitButton, 'nút Đăng nhập');
    await this.logoutLink.waitFor();
  }
}
