# IN4203 - Kiểm tra thực hành - Đề số 01

- Họ và tên: Thái Thị Hồng Trang
- MSSV: 0024419352
- Lớp: ĐHCNTT24E- IT

## Phần 1. Chức năng đã làm

Ghi "xong", "một phần" hoặc "chưa làm".


| TT  | Chức năng    | Kết quả |
| --- | ------------ | ------- |
| 1   | Mở ứng dụng  | xong    |
| 2   | Thẻ homestay | xong    |
| 3   | Danh sách    | xong    |
| 4   | Tìm kiếm     | xong    |
| 5   | Chi tiết     | xong    |
| 6   | Đặt phòng    | xong    |
| 7   | Xác nhận     | xong    |
| 8   | Cử chỉ       | xong    |


## Phần 2. Ý tưởng của em

- Tên chức năng: Chọn số đêm ở và tự động tính tổng tiền đặt phòng (kèm phụ phí ăn sáng).

- Giúp ai, trong việc gì: Giúp khách đặt homestay chủ động chọn số đêm lưu trú (1–30 đêm) và xem ngay tổng chi phí dự kiến (tiền phòng × số đêm + phụ phí ăn sáng 50.000 đ/đêm nếu chọn) trước khi xác nhận, tránh phải tự tính nhẩm hoặc nhầm giá.

- Dùng kiến thức của bài nào:

- Bài 2 – Ứng dụng React Native cơ bản: `useState`, `Core components` (lưu state `nights`, `hasBreakfast` và tự render lại giao diện).
- Bài 3 – Flexbox và bố cục: `flexDirection`, `justifyContent, alignItems`, `gap`, `Theme chung` (xếp hàng ngang cụm nút `−` / số đêm / `+`, khung tạm tính và dùng biến trong `theme.ts`).
-  Bài 4 – Điều hướng giữa các màn hình: `route.params` (nhận đối tượng `homestay` để lấy giá phòng mỗi đêm).
- Bài 8 – Thu thập đầu vào: `Switch và chip chọn` (dùng công tắc `Switch` *Có ăn sáng* để cộng/trừ phụ phí).
- Bài 9 – Màn hình Modal: `Modal`, `Alert` (hiển thị số đêm và tổng tiền trong hộp thoại xác nhận và thông báo thành công).
- Bài 10 – Cử chỉ người dùng: `Pressable` (nút `−` / `+` tăng giảm số đêm).

- Cách dùng thử (mở màn hình nào, chạm vào đâu): Từ màn hình `Home`, chạm vào một homestay (ví dụ `Nhà Sen`) → ở màn hình `Detail`, chạm nút `Đặt phòng` → tại màn hình `Booking`, chạm nút `+` / `−` ở mục `Số đêm` và bật/tắt công tắc `Có ăn sáng` để xem mục `Tổng cộng` tự cập nhật → nhập họ tên và số điện thoại hợp lệ rồi chạm `Xác nhận đặt phòng` để kiểm tra số đêm và tổng tiền trong `Modal` (và `Alert` sau khi chạm `Đồng ý`).