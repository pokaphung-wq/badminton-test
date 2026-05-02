# Ghi chú tiếp quản dự án

## Tình trạng hiện tại

- Đây là app Next.js quản lý chi phí cầu lông.
- Dữ liệu hiện đang lưu trong trình duyệt của từng thiết bị bằng `localStorage`.
- Chưa thấy code kết nối Supabase trong bản ZIP này.
- Nút đăng nhập trước đó chỉ bật trạng thái đăng nhập trong máy, chưa phải Google/Supabase Auth thật.

## Đã cải thiện trong lượt đầu

- Đăng xuất không còn xóa sạch tủ đồ, lịch sử giao lưu và hồ sơ.
- Màn đăng nhập đã đổi wording để không gây hiểu nhầm là Google Auth thật.
- ID của món đồ/buổi giao lưu ổn định hơn bằng `crypto.randomUUID`.
- Thêm sao lưu và khôi phục dữ liệu trong phần Cài đặt.
- Sửa lỗi ngày mặc định có thể bị lệch sang hôm qua do dùng giờ UTC.
- Khi hủy/sửa form, dữ liệu nháp được reset sạch hơn.
- Đăng nhập lại sau khi đã onboarding sẽ vào thẳng app, không nhảy qua onboarding.

## Đã cải thiện trong vòng Ralph loop 02

- Dashboard có thêm chi phí giao lưu trong tháng hiện tại.
- Dashboard có thêm chi phí trung bình mỗi buổi và số món đang dùng.
- Thêm mục gợi ý nhanh dựa trên tủ đồ, lịch sử giao lưu và phong độ.
- Sort lịch sử chi tiêu dùng cách đọc ngày ổn định hơn với input `YYYY-MM-DD`.
- Chuẩn bị dọn `.DS_Store` khỏi repo trong lần sync tiếp theo.

## Việc nên làm tiếp theo

1. Chạy build trên máy hoặc Vercel để kiểm tra lại toàn bộ TypeScript/Next.js.
2. Kết nối Supabase Auth thật nếu muốn đăng nhập Google/email đa thiết bị.
3. Chuyển dữ liệu tủ đồ và buổi giao lưu từ `localStorage` sang Supabase database.
4. Cải thiện responsive UI trên màn hình nhỏ sau khi xem app thật trong browser.

## Lưu ý cho deploy

Nếu bạn deploy bản hiện tại lên Vercel, mỗi người dùng vẫn chỉ thấy dữ liệu trên thiết bị/trình duyệt của họ. Muốn đồng bộ qua nhiều máy cần thêm Supabase Auth và bảng dữ liệu.
