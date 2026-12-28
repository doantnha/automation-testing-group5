import { env } from '../config/env';

export interface User {
  taiKhoan: string;
  matKhau: string;
  hoTen: string;
  email: string;
}

/** Sinh thông tin user không trùng để test chạy lại nhiều lần và chạy song song được. */
export function newUser(): User {
  const id = `${Date.now().toString().slice(-8)}${Math.floor(Math.random() * 900 + 100)}`;
  return {
    taiKhoan: `bao${id}`,
    matKhau: env.testPassword,
    hoTen: 'Tester Bao',
    email: `bao${id}@example.com`,
  };
}
