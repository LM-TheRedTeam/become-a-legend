# Become a Legend — LM
Game mô phỏng sự nghiệp cầu thủ bóng đá nguyên bản, chạy trực tiếp bằng HTML/CSS/JavaScript.

## Chơi
Mở `index.html` bằng trình duyệt, hoặc phục vụ thư mục bằng một máy chủ HTTP tĩnh. Không cần cài đặt thư viện hay máy chủ lưu trữ dữ liệu.

## GitHub Pages
Đẩy nội dung thư mục vào nhánh `main`, sau đó vào repository → Settings → Pages → Build and deployment → Deploy from a branch → `main` / (root) → Save.

## Tính năng V1
- Tạo cầu thủ, chọn vị trí, tuổi, quốc tịch, số áo và CLB khởi đầu.
- 10 câu lạc bộ nguyên bản, mùa giải 18 vòng đấu, bảng xếp hạng cập nhật.
- Mô phỏng nhanh hoặc lựa chọn hành động trong bốn thời khắc mỗi trận.
- Kỹ năng phụ thuộc vị trí, XP, thể lực, tinh thần, chấn thương.
- Kỳ chuyển nhượng giữa/cuối mùa, hợp đồng và lương.
- Danh hiệu, thành tựu, thống kê, lịch sử mùa giải, tài sản và giải nghệ.
- Tự động lưu cục bộ; nhập/xuất JSON.

Tất cả CLB và giải đấu đều hư cấu. Game không sử dụng hình ảnh, logo hay dữ liệu của game bóng đá thương mại.

## Kiểm thử
Chạy `node test.cjs` để kiểm tra logic các màn hình, chuyển nhượng, mùa giải và lưu tiến trình.
