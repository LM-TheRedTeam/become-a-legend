# Become a Legend — LM | V2 World Career

Game mô phỏng sự nghiệp một cầu thủ, chạy bằng HTML/CSS/JavaScript trên GitHub Pages. Không cần backend.
- Chọn 12.721 hồ sơ cầu thủ tại 364 CLB, 20 giải quốc gia. Tìm theo tên toàn cầu và lọc theo CLB.
- 20 BXH đồng thời, 22 cúp quốc nội (bao gồm EFL Cup, Taça da Liga, Scottish League Cup, J.League Cup), 5 siêu cúp quốc nội và UEFA Super Cup.
- UEFA Champions League, Europa League và Conference League: 36 đội, league phase 8/8/6 trận, top 8 vào vòng 1/8, hạng 9–24 play-off, vòng knock-out.
- Chơi tương tác hoặc mô phỏng nhanh; cầu thủ và thủ môn có lựa chọn riêng. Tập luyện, XP, thể lực, chấn thương, chuyển nhượng xuyên giải, thống kê theo giải đấu, phòng danh hiệu, đời sống.
- Dữ liệu lưu cục bộ V2: `bal-career-v2`. V1 và bản lưu cũ giữ nguyên tại `classic.html`.

## Dữ liệu và phạm vi
- Snapshot mùa 2025/26, hoặc năm 2025 với giải theo năm; không phải dữ liệu trực tiếp 2026/27. Nguồn hồ sơ: [Statlyx](https://github.com/AmaanJilani1/Statlyx), từ bộ dữ liệu [Football Data from Transfermarkt](https://www.kaggle.com/datasets/davidcariboo/player-scores).
- Họ tên, quốc tịch, ngày sinh, CLB và vị trí dựa trên snapshot; sức mạnh đội, OVR, số áo, giá trị, lương, lịch và kết quả là mô phỏng nguyên bản. Không có logo, ảnh cầu thủ hoặc chỉ số từ các game thương mại.
- Các giải dùng lịch vòng tròn mô phỏng; thể thức chia bảng, playoff, Apertura/Clausura, vòng loại, suất UEFA theo quốc gia, cúp có đội hạng dưới và hai lượt knock-out được đơn giản hóa. Siêu cúp là một trận; không có thăng/xuống hạng, lịch FIFA/ĐTQG, AI chuyển nhượng hoặc cập nhật đội hình tự động.
- Tham khảo [thể thức UEFA](https://www.uefa.com/uefachampionsleague/news/0268-12157d69ce2d-9f011c70f6fa-1000--new-format-for-champions-league-post-2024-everything-you-ne/).

## Chạy và kiểm thử
Mở `index.html` bằng trình duyệt hoặc GitHub Pages. Chạy `node test.cjs` để kiểm tra dữ liệu, các màn hình, lịch và BXH, cúp, UEFA, chuyển nhượng, thủ môn, mùa giải và bản lưu.
