# Become a Legend — LM | V3 My Player

Game sự nghiệp cầu thủ bóng đá nguyên bản, chạy trực tiếp trên GitHub Pages bằng HTML/CSS/JavaScript, không cần máy chủ riêng.

## V3
- Tạo cầu thủ hư cấu của riêng mình: tên, quốc tịch, tuổi, số áo, chiều cao, cân nặng, chân thuận, vị trí và CLB. Các đồng đội/đối thủ sử dụng hồ sơ thật từ snapshot 2025/26.
- Giữ 20 giải vô địch quốc gia, 364 CLB, 12.721 hồ sơ cầu thủ, 22 cúp quốc nội, 5 siêu cúp quốc nội, UEFA Champions League, Europa League, Conference League và UEFA Super Cup.
- Logo CLB và giải đấu lấy trực tiếp từ CDN Transfermarkt theo ID; có đường dẫn dự phòng và ký hiệu CLB khi mạng/ảnh không tải được. Logo thuộc các chủ sở hữu tương ứng, không phải tài sản sao chép từ trò chơi thương mại. Một số logo giải cúp có thể chưa hiển thị vì mã/nguồn ảnh thay đổi.
- 36 thuộc tính chia 7 nhóm; XP, điểm kỹ năng, tập theo nhóm và 16 kỹ năng ẩn với ngưỡng cụ thể. Ví dụ **Nã đại bác** mở khi Sút xa và Lực sút đều ≥90, cho phép dùng hành động đặc biệt trong trận. Vai trò thủ môn có chỉ số và hành động riêng.
- 6 tình huống quyết định mỗi trận. Các đội hình 11 cầu thủ được chọn từ đội hình thật (10 đồng đội + nhân vật chính). Nhật ký tên người ghi bàn, thống kê cá nhân/đội, điểm cả 22 cầu thủ, MVP dựa trên điểm và đóng góp, báo cáo xem lại.
- 14 sự kiện ngẫu nhiên có hai lựa chọn, tác động đến tinh thần, thể lực, kỹ năng, XP, tiền, danh tiếng. Cutscene nâng cúp và nhận danh hiệu cá nhân với hiệu ứng pháo giấy. Danh hiệu, lịch sử và MVP lưu trong sự nghiệp.
- Báo cáo chi tiết giữ 150 trận gần nhất, kết quả tóm tắt giữ toàn bộ để tránh vượt dung lượng lưu trình duyệt.
- Bản lưu V3 dùng `bal-career-v3`. V2 chọn cầu thủ thật tại `real-player.html`, V1 cổ điển tại `classic.html`; bản lưu cũ không bị xóa.

## Dữ liệu và mô phỏng
Nguồn: [Statlyx](https://github.com/AmaanJilani1/Statlyx), từ [Football Data from Transfermarkt](https://www.kaggle.com/datasets/davidcariboo/player-scores); mã giải tham khảo [transfermarkt-datasets](https://github.com/dcaribou/transfermarkt-datasets/blob/master/data/competitions.json).
Tên, quốc tịch, vị trí và CLB là dữ liệu snapshot 2025/26 (2025 với giải đá theo năm), không phải đội hình cập nhật trực tiếp. OVR, lịch, số liệu, đánh giá, sự kiện, giải thưởng cá nhân và chuyển nhượng là mô phỏng; cúp không có đội từ hạng dưới, suất và thể thức một số giải đơn giản hóa; chưa có AI chuyển nhượng, thăng/xuống hạng, ĐTQG. Game không liên kết với Transfermarkt, các CLB, nhà tổ chức giải hoặc nhà phát hành game thương mại.

## Chạy và kiểm thử
Chạy `node test.cjs` để kiểm tra tạo cầu thủ, 36 thuộc tính, kỹ năng ẩn, đội hình, MVP, báo cáo trận, sự kiện, danh hiệu, chuyển nhượng, nhiều mùa giải và lưu/đọc dữ liệu.
