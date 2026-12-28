import { APIRequestContext, APIResponse } from '@playwright/test';
import { env } from '../config/env';
import { newUser, User } from './userFactory';
import { step } from './logger';

export interface Seat {
  tenGhe: string;
  giaVe: number;
  daDat: boolean;
}

/** Gọi API của web để chuẩn bị dữ liệu, nhanh và ổn định hơn làm qua giao diện. */
export class MovieApi {
  constructor(private readonly request: APIRequestContext) {}

  async createUser(): Promise<User> {
    const user = newUser();
    await step(`[API] Tạo tài khoản test ${user.taiKhoan}`, async () => {
      const response = await this.request.post(`${env.apiUrl}/api/QuanLyNguoiDung/DangKy`, {
        data: { ...user, soDt: '', maNhom: env.maNhom, maLoaiNguoiDung: 'KhachHang' },
      });
      await this.assertOk(response, 'DangKy');
    });
    return user;
  }

  async getSeats(showtimeId: string): Promise<Seat[]> {
    const response = await this.request.get(`${env.apiUrl}/api/QuanLyDatVe/LayDanhSachPhongVe`, {
      params: { MaLichChieu: showtimeId },
    });
    await this.assertOk(response, 'LayDanhSachPhongVe');
    return (await response.json()).danhSachGhe;
  }

  /** Tìm suất chiếu đầu tiên còn đủ ghế trống trong danh sách mã lịch chiếu. */
  async findShowtime(showtimeIds: string[], minFreeSeats: number) {
    return step(`[API] Tìm suất chiếu còn ít nhất ${minFreeSeats} ghế trống`, async () => {
      for (const id of showtimeIds) {
        const freeSeats = (await this.getSeats(id)).filter((seat) => !seat.daDat);
        if (freeSeats.length >= minFreeSeats) return { id, freeSeats };
      }
      throw new Error(`Không có suất chiếu nào còn ${minFreeSeats} ghế trống (đã xem ${showtimeIds.length} suất)`);
    });
  }

  private async assertOk(response: APIResponse, name: string) {
    if (!response.ok()) {
      throw new Error(`API ${name} trả về ${response.status()}: ${(await response.text()).slice(0, 200)}`);
    }
  }
}
