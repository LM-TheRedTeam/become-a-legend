# Become a Legend — V4 | LM

Game web mô phỏng sự nghiệp **một cầu thủ tự tạo** với đội hình và giải đấu có thật (dữ liệu tĩnh mùa 2025/26), giao diện tiếng Việt, chơi offline sau khi tải các tệp chính; logo đội/giải cần kết nối mạng. Không yêu cầu backend.

## V4
- Trận đấu 2D liên tục: 22 cầu thủ, bóng di chuyển, AI xử lý, 90 phút, tốc độ x1/x2/x3/x4, tạm dừng và mô phỏng nhanh. Chỉ dừng khi người chơi nhận bóng, có tình huống tranh chấp/cản phá; lựa chọn dựa trên vị trí, đường bóng và áp lực.
- Kết quả, kiến tạo, MVP, thông số cá nhân và đội bóng lấy từ các pha xử lý trong trận. Các trận khác được mô phỏng với danh sách cầu thủ thật.
- Chọn quốc tịch bằng danh sách, 36 thuộc tính, 16 kỹ năng ẩn, sự kiện ngẫu nhiên.
- Hợp đồng: lương cố định theo tuần, thưởng ký, thắng, bàn thắng, kiến tạo, MVP; đàm phán hoặc gia hạn với mức trần ngân sách mô phỏng. Hiệu suất tốt tăng cơ hội và giá trị đề nghị.
- 20 giải quốc nội, 364 CLB, 12.721 cầu thủ cùng cúp quốc nội/UEFA được hỗ trợ theo lịch mô phỏng. Bảng thống kê vua phá lưới, kiến tạo, sạch lưới theo giải/mùa và lịch sử sau mùa giải. Mô hình cúp minh họa riêng, không phải ảnh cúp chính thức.
- Chỉ còn giao diện V4, tự nâng cấp save V3: giữ sự nghiệp và chức vô địch đã có; bảng xếp hạng cá nhân mùa chuyển tiếp chỉ tính các trận sau cập nhật, không trao danh hiệu thiếu dữ liệu. Có thể xuất/nhập save V4 và V3.

## Chạy
Mở `index.html` bằng máy chủ HTTP hoặc GitHub Pages. Tự lưu qua localStorage, có xuất/nhập JSON.

```sh
node test.cjs
```

Các chỉ số, thể thức/các trận và lương là mô phỏng game chứ không phải dữ liệu trực tiếp hay kết quả bóng đá thật.
