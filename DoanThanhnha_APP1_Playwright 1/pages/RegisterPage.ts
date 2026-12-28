import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { User } from '../utils/userFactory';

export class RegisterPage extends BasePage {
  readonly fieldNames = ['taiKhoan', 'matKhau', 'confirmPassWord', 'hoTen', 'email'];
  readonly fieldError: Locator;
  readonly serverError: Locator;
  readonly submitButton: Locator;
  readonly loginLink: Locator;

  constructor(page: Page) {
    super(page);
    this.fieldError = page.locator('p.Mui-error');
    this.serverError = page.getByRole('alert');
    this.submitButton = page.getByRole('button', { name: 'Đăng ký' });
    this.loginLink = page.getByRole('link', { name: 'Bạn đã có tài khoản? Đăng nhập' });
  }

  async open() {
    await this.goto('/sign-up');
  }

  async register(user: User) {
    await this.fill(this.input('taiKhoan'), user.taiKhoan, 'tài khoản');
    await this.fill(this.input('matKhau'), user.matKhau, 'mật khẩu', true);
    await this.fill(this.input('confirmPassWord'), user.matKhau, 'nhập lại mật khẩu', true);
    await this.fill(this.input('hoTen'), user.hoTen, 'họ tên');
    await this.fill(this.input('email'), user.email, 'email');
    await this.click(this.submitButton, 'nút Đăng ký');
  }

  input(name: string): Locator {
    return this.page.locator(`input[name="${name}"]`);
  }

  label(text: string): Locator {
    return this.page.locator('form label').filter({ hasText: text }).first();
  }
}
