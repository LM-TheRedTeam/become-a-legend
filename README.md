# Become a Legend — V5.2 | LM

Game web mô phỏng sự nghiệp cầu thủ tự tạo bằng tiếng Việt. Dữ liệu đội bóng và cầu thủ thật là snapshot 2025/26: 20 giải, 364 CLB, 12.721 cầu thủ. Chạy tĩnh trên GitHub Pages, không cần backend.

## V5.2
- Thay biểu tượng áo bằng chấm tròn có số theo màu chủ đạo của bộ áo đấu đã chọn, giữ viền nhận diện cầu thủ và người giữ bóng.

## V5.1
- Nút Tiếp tục luôn hiện ngay cạnh Tập nhanh và Nghỉ nhanh trên báo cáo trận; không cần cuộn xuống.
- Sân chiến thuật 2D vẽ mới: vạch sân, cầu môn, áo cầu thủ, số lưng, bóng, chỉ báo cầu thủ điều khiển và người giữ bóng. Bảng tỷ lệ kiểm soát bóng dùng màu áo cùng thanh thể lực.
- Mỗi CLB trong cơ sở dữ liệu có bảng màu sân nhà và sân khách mô phỏng; tự chọn áo thứ ba/áo dự phòng tránh trùng màu. Áo thủ môn khác hai đội. Thiết kế minh họa, không phải mẫu áo đấu chính thức từng mùa; số lưng đồng đội là số vị trí giả lập. Giữ nguyên định dạng lưu V5.
 
## V5
- Trận chiến thuật 2D: cầu thủ di chuyển theo vị trí, bọc lót và áp sát; bóng lăn giữa cầu thủ, 90 phút, x1–x4, tạm dừng, mô phỏng nhanh. Chuyền quyết định tìm người tiến lên hoặc hỗ trợ trong khu vực tấn công, hiện tên người nhận; đường chuyền ngược hợp lý khi bí đường.
- Biểu ngữ GOAL, bỏ lỡ, cản phá, nghỉ giữa hiệp. Web Audio tổng hợp tiếng cổ động, tiếng reo/hụt hẫng và còi. Nút bật/tắt và chỉnh âm lượng; trình duyệt cần tương tác trước khi phát âm thanh.
- Sức mạnh CLB: nới chênh lệch từ dữ liệu đội hình, vị thế CLB và biến động mùa nhẹ. Giải đấu vẫn dùng lịch mô phỏng, không dự đoán kết quả bóng đá thật.
- OVR tính trực tiếp từ thuộc tính có trọng số riêng cho từng vị trí. Phòng ngự chỉ chiếm 2,5% ở ST/LW/RW/CAM, nhưng có vai trò lớn ở CB/CDM. Giá trị và lương có tính tuổi, cấp độ giải, suất đá chính, danh tiếng, hiệu suất, ngân sách CLB. Mức lương ký trước đó giữ nguyên cho đến khi đàm phán.
- Đàm phán tăng lương bất kể kỳ chuyển nhượng, phản hồi từ ban lãnh đạo; yêu cầu/rút yêu cầu rao bán. Ký với CLB khác trong kỳ chuyển nhượng.
- Tập nhanh/nghỉ nhanh ngay trên báo cáo trận; logo CLB không còn khung nền trắng; 42 thành tựu có tiến độ và mở khóa vĩnh viễn. Bản tin cộng đồng với tác giả, phản ứng và bình luận mô phỏng, cho phép thích và tự bình luận; tất cả lưu cục bộ, không đăng lên mạng xã hội thật.
- Kế thừa V4: chỉ còn một giao diện, lịch sử, hợp đồng và tiến trình cũ tự chuyển sang V5. Bảng xếp hạng hiện tại không sửa hồi tố kết quả đã chơi. 
- Giữ danh hiệu theo mùa, bảng thống kê các giải, 36 thuộc tính, 16 kỹ năng ẩn, sự kiện, MVP và báo cáo trận.

## Chạy và kiểm thử
Mở bằng máy chủ HTTP hoặc GitHub Pages. Tự động lưu qua localStorage; có xuất/nhập JSON. Logo tải từ CDN, có dự phòng chữ viết tắt.
```sh
node test.cjs
```
