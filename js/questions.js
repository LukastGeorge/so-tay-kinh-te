/* Dữ liệu ngân hàng câu hỏi.
   Thêm câu: Q(mã, chương, sao 1/0, dạng, câu hỏi, [các ý đáp án], gợi ý hoặc null, bẫy).
   Chương: c1–c6. Dạng: dn, ls, pb, lh, tt, tn (xem KINDS). */
const TOPICS = {
  c1:["Chương 1 · Chính sách kinh tế","p1"], c2:["Chương 2 · Xây dựng chính sách","p1"], c3:["Chương 3 · Thực thi và đánh giá","p1"],
  c4:["Chương 4 · Tài chính","p2"], c5:["Chương 5 · Tiền tệ – tín dụng","p2"], c6:["Chương 6 · Kinh tế đối ngoại","p2"]
};
const KINDS = {dn:"Định nghĩa", ls:"Liệt kê, trình bày", pb:"Phân biệt", lh:"Liên hệ, tình huống", tt:"Tính toán", tn:"Trắc nghiệm nhanh"};
const QS = [];
function Q(id,t,star,k,q,a,sg,trap){QS.push({id,t,star,k,q,a,sg,trap});}

/* ---------- Chương 1 ---------- */
Q("A01","c1",1,"dn","Trình bày khái niệm chính sách kinh tế.",
 ["Là tổng thể các quan điểm, các giải pháp và công cụ mà Nhà nước sử dụng để tác động lên các chủ thể kinh tế – xã hội nhằm giải quyết các vấn đề kinh tế lặp đi lặp lại, thực hiện những mục tiêu nhất định theo định hướng mục tiêu tổng thể của đất nước."],
 "Có thể mở bài bằng 1–2 định nghĩa trong slide (Richard C. Remy: phương thức hành động giải quyết vấn đề lặp đi lặp lại; Từ điển Kinh tế học: hành động của chính phủ trong lĩnh vực kinh tế để đạt mục tiêu kinh tế).",
 "Thiếu cụm \"vấn đề lặp đi lặp lại\" hoặc \"theo định hướng mục tiêu tổng thể\".");
Q("A02","c1",1,"ls","Nêu 7 đặc trưng cơ bản của chính sách kinh tế.",
 ["Tư tưởng điển hình về các kiểu can thiệp của Nhà nước vào kinh tế thị trường.","Hành động can thiệp giải quyết vấn đề chính sách chín muồi.","Giải quyết mục tiêu bộ phận (dài, trung, ngắn hạn) nhưng hướng vào mục tiêu chung, tối cao.","Gồm cả kế hoạch và hành vi thực hiện kế hoạch.","Phục vụ lợi ích nhiều người hoặc xã hội.","Là quá trình nhiều người, nhiều tổ chức tham gia.","Phạm vi tác động rộng lớn."]);
Q("A03","c1",0,"ls","Phân loại chính sách theo những tiêu chí nào?",
 ["Lĩnh vực tác động: kinh tế, xã hội, văn hoá, đối ngoại, an ninh – quốc phòng.","Phạm vi ảnh hưởng: vĩ mô, trung mô, vi mô.","Thời gian: dài hạn, trung hạn, ngắn hạn.","Cấp độ: quốc gia (Quốc hội quyết định), Chính phủ, địa phương."]);
Q("A04","c1",1,"ls","Trình bày các yếu tố cơ bản của chính sách kinh tế.",
 ["Căn cứ xây dựng (lý luận, chính trị – pháp lý, thực tiễn).","Mục tiêu (tối cao, chung của nhóm, riêng của từng chính sách).","Chủ thể và đối tượng.","Nguyên tắc thực hiện.","Các chính sách bộ phận (phân hệ của chính sách) – GV bổ sung trong slide ôn tập.","Giải pháp và công cụ (kinh tế; hành chính – tổ chức; tâm lý – giáo dục; kỹ thuật – nghiệp vụ)."]);
Q("A05","c1",1,"ls","Căn cứ ban hành chính sách gồm những cơ sở nào? Mỗi cơ sở trả lời câu hỏi gì?",
 ["Lý luận: có cơ sở khoa học để tin can thiệp giải quyết được vấn đề? (nhận diện vấn đề, nguyên nhân, dự báo tác động, chọn công cụ, đánh giá phương án).","Chính trị – pháp lý: phù hợp định hướng phát triển (đường lối, Nghị quyết Đảng, chiến lược) và khuôn khổ pháp lý, thẩm quyền (Hiến pháp, luật, nghị định, cam kết quốc tế)?","Thực tiễn: vấn đề có thật không, mức độ, ai bị tác động, Nhà nước có khả năng và nguồn lực can thiệp không?"]);
Q("A06","c1",1,"ls","Trình bày 4 chức năng của chính sách kinh tế. Lấy ví dụ.",
 ["Định hướng và tạo khuôn khổ hoạt động: chỉ dẫn chung, giới hạn quyết định, định hướng nguồn lực.","Điều tiết: giải quyết vấn đề bức xúc, điều tiết mất cân đối, phát huy tích cực và hạn chế khiếm khuyết của thị trường.","Tạo tiền đề cho phát triển: Nhà nước đi tiên phong lĩnh vực mới, vốn lớn, rủi ro cao; đầu tư giáo dục, KH-CN.","Khuyến khích phát triển: tạo động lực, nảy sinh nhu cầu phát triển mới, môi trường cạnh tranh công bằng."],
 "Ví dụ lần lượt: danh mục ngành nghề kinh doanh có điều kiện; thuế bảo vệ môi trường; đầu tư cao tốc Bắc – Nam; ưu đãi thuế cho khởi nghiệp sáng tạo.");
Q("A07","c1",0,"ls","Nêu vai trò của chính sách kinh tế.",
 ["Định hướng hoạt động KT-XH.","Khuyến khích, hỗ trợ, tạo lực đẩy phát triển.","Kìm hãm, hạn chế tiêu cực và khuyết tật của kinh tế thị trường.","Tạo lập các cân đối trong phát triển.","Kiểm soát và phân bổ nguồn lực xã hội.","Tạo lập môi trường thuận lợi cho hoạt động KT-XH."],
 null,"Đừng trả lời 4 chức năng khi đề hỏi vai trò.");
Q("A08","c1",0,"pb","Phân biệt chủ thể và đối tượng của chính sách kinh tế.",
 ["Chủ thể: tổ chức, cá nhân tham gia quản lý chính sách (hoạch định, tổ chức thực thi).","Đối tượng: tổ chức, cá nhân tổ chức thực hiện và chịu tác động của chính sách."],
 "Ví dụ chính sách giảm thuế GTGT: chủ thể là Quốc hội, Chính phủ, Bộ Tài chính; đối tượng là doanh nghiệp, người tiêu dùng.");
Q("A09","c1",0,"ls","Mục tiêu của chính sách kinh tế gồm mấy tầng?",
 ["Mục tiêu tối cao: Điều 3 Hiến pháp 2013 (dân giàu, nước mạnh, dân chủ, công bằng, văn minh).","Mục tiêu chung của mỗi nhóm chính sách.","Mục tiêu riêng của từng chính sách."]);
Q("A10","c1",1,"lh","Chọn một chính sách cụ thể của Nhà nước và chỉ ra quan điểm, mục tiêu, giải pháp.",
 ["Ví dụ: chính sách giảm thuế GTGT từ 10% xuống 8%.","Quan điểm: cần kích cầu tiêu dùng, hỗ trợ doanh nghiệp phục hồi.","Mục tiêu: tăng tiêu dùng, thúc đẩy sản xuất, góp phần tăng trưởng.","Giải pháp và công cụ: giảm thuế suất cho nhóm hàng hoá, dịch vụ nhất định trong thời gian xác định (công cụ kinh tế)."],
 "Đây là đúng bài tập mở đầu trong slide Ch.1.");
Q("A11","c1",0,"tn","Công cụ \"tuyên truyền, vận động\" thuộc nhóm công cụ nào?",
 ["Tâm lý – giáo dục."]);
Q("A12","c1",0,"tn","Nhà nước đầu tư hạ tầng ở vùng khó khăn để kéo doanh nghiệp vào thể hiện chức năng nào?",
 ["Tạo tiền đề cho sự phát triển (đi tiên phong, làm đầu tàu)."]);

/* ---------- Chương 2 ---------- */
Q("B01","c2",1,"dn","Xây dựng chính sách kinh tế là gì?",
 ["Là một quá trình bao gồm việc xác định các mục tiêu, các giải pháp và công cụ để thực hiện mục tiêu, được cơ quan nhà nước có thẩm quyền thông qua và ban hành dưới hình thức một văn bản quy phạm pháp luật."]);
Q("B02","c2",1,"ls","Vị trí (vai trò) của xây dựng chính sách kinh tế?",
 ["Cơ sở, tiền đề để tiến hành các giai đoạn sau.","Sản phẩm hoạch định là căn cứ đánh giá toàn bộ quá trình chính sách.","Chính sách phù hợp thực tiễn quyết định phần lớn kết quả tích cực."]);
Q("B03","c2",1,"ls","Trình bày các yêu cầu của xây dựng chính sách kinh tế.",
 ["Tính khoa học: hoạch định trên cơ sở khoa học.","Tính tối ưu: chọn phương án tốt nhất trong điều kiện nhất định.","Tính ổn định và linh hoạt: thay đổi theo môi trường nhưng theo định hướng thống nhất, lường trước được.","Tính hệ thống và hội nhập: gắn kết các chính sách, góp phần mục tiêu chung, phù hợp điều ước quốc tế và thông lệ quốc tế."]);
Q("B04","c2",1,"ls","Nêu các căn cứ để xây dựng chính sách kinh tế.",
 ["Chính trị: thể chế, mục đích chính trị.","Pháp lý: tuân thủ pháp luật hiện hành.","Kinh tế: không vượt quá xa điều kiện kinh tế hiện có.","Xã hội: cơ cấu, mức sống, thất nghiệp, công bằng, dân trí.","Khoa học, công nghệ và môi trường: tận dụng KH-CN, phát triển bền vững."],
 null,"Đây là cách chia 5 căn cứ của Ch.2, khác cách chia 3 cơ sở ở Ch.1.");
Q("B05","c2",1,"ls","Trình bày quy trình xây dựng chính sách kinh tế.",
 ["Phân tích (xác định, lựa chọn) vấn đề: bảo đảm thông tin cho xác định mục tiêu, giải pháp, công cụ.","Xác định mục tiêu: kết hợp đòi hỏi môi trường với nguồn lực, tiềm năng; không duy ý chí.","Xây dựng các phương án chính sách.","Đánh giá, lựa chọn phương án tối ưu hoặc hợp lý nhất, phân tích khả năng thực thi.","Thông qua và quyết định: trình cơ quan có thẩm quyền xem xét, thông qua, ban hành."]);
Q("B06","c2",1,"lh","Với mục tiêu phát triển bền vững, Nhà nước quyết định phát triển kinh tế xanh. Là nhà hoạch định, hãy xác định các bước và nhiệm vụ cụ thể.",
 ["B1 Phân tích vấn đề: ô nhiễm, phát thải, cạn kiệt tài nguyên, cam kết quốc tế, số liệu hiện trạng.","B2 Mục tiêu: giảm cường độ phát thải, tăng tỷ trọng năng lượng tái tạo, việc làm xanh, có lộ trình đo được.","B3 Phương án: thuế, phí môi trường; tín dụng xanh, trái phiếu xanh; quy chuẩn kỹ thuật bắt buộc; kết hợp.","B4 Đánh giá: so chi phí – lợi ích, khả thi, tác động tới doanh nghiệp, người dân; chọn phương án kết hợp.","B5 Thông qua: trình Chính phủ / Quốc hội, lấy ý kiến, ban hành văn bản quy phạm pháp luật."],
 "Đây là câu tình huống có sẵn trong slide Ch.2.");
Q("B07","c2",0,"lh","Một chính sách thay đổi liên tục mỗi quý khiến doanh nghiệp không kịp thích nghi. Vi phạm yêu cầu nào?",
 ["Yêu cầu tính ổn định và linh hoạt: được thay đổi nhưng phải theo định hướng thống nhất và lường trước được."]);
Q("B08","c2",0,"tn","Ở bước nào của quy trình, mục tiêu không được \"áp đặt chủ quan duy ý chí\"?",
 ["Bước 2: xác định mục tiêu."]);
Q("B09","c2",0,"tn","Chính sách kinh tế được ban hành dưới hình thức nào?",
 ["Văn bản quy phạm pháp luật."]);

/* ---------- Chương 3 ---------- */
Q("C01","c3",1,"dn","Tổ chức thực thi chính sách kinh tế là gì? Tầm quan trọng?",
 ["Là quá trình biến chính sách thành kết quả thực tế thông qua các hoạt động có tổ chức trong bộ máy nhà nước, nhằm hiện thực hoá mục tiêu chính sách.","Là điều kiện đủ, điều kiện quyết định để chính sách thành công.","Thực thi kém → mất niềm tin, thậm chí chống đối.","Giúp điều chỉnh, hoàn thiện chính sách.","Sau thực thi, đánh giá mới đầy đủ, thuyết phục."]);
Q("C02","c3",1,"ls","Các yếu tố ảnh hưởng đến thực thi chính sách kinh tế?",
 ["Khách quan: bản chất vấn đề (độ phức tạp, đối tượng); bối cảnh thực tế; tiềm lực chính trị, kinh tế của đối tượng và dân chúng.","Chủ quan: bộ máy thực thi; thể chế hành chính; kinh phí; giao tiếp, truyền đạt; năng lực tác động lên thái độ, hành động của dân."]);
Q("C03","c3",1,"ls","Trình bày các điều kiện cần thiết để tổ chức thực thi chính sách thành công.",
 ["Có chính sách hợp lý: tuân thủ quy luật khách quan; đúng vấn đề, đúng đối tượng, đúng mục tiêu ưu tiên, đúng giải pháp và công cụ.","Có nền hành chính công đủ mạnh: cải cách thể chế; bộ máy gọn, nhẹ, thống nhất, thông suốt; đội ngũ công chức đủ năng lực, phẩm chất.","Quyết tâm của lãnh đạo cấp cao.","Tạo niềm tin, sự ủng hộ của đa số nhân dân: tuyên truyền; \"dân biết, dân bàn, dân làm, dân kiểm tra\"; khuyến khích vật chất, tinh thần; phối hợp các chủ thể."]);
Q("C04","c3",1,"ls","Trình bày quá trình tổ chức thực thi chính sách kinh tế.",
 ["GĐ1 Chuẩn bị: bộ máy thực thi, kế hoạch triển khai, văn bản hướng dẫn, tập huấn.","GĐ2 Chỉ đạo: truyền thông, tư vấn; chương trình, dự án; vận hành quỹ; phối hợp; dịch vụ hỗ trợ.","GĐ3 Kiểm tra: thông tin phản hồi; đánh giá; điều chỉnh; sáng kiến hoàn thiện, đổi mới."]);
Q("C05","c3",0,"ls","Điều chỉnh chính sách: lý do, nguyên tắc và các loại.",
 ["Lý do: môi trường thay đổi; hạn chế năng lực thông tin của nhà phân tích; sai sót trong thực thi.","Nguyên tắc: chỉ khi thật sự cần thiết; chỉ đúng mức độ.","Loại: mục tiêu; giải pháp, công cụ; tổ chức thực thi; ngân sách; xoá bỏ thực thi."]);
Q("C06","c3",1,"dn","Đánh giá chính sách kinh tế là gì? Nêu các bước.",
 ["Là quá trình phân tích, xem xét chính sách để xác định hiệu quả, tác động và tính hợp lý, từ đó đề xuất cải thiện hoặc thay đổi nhằm đạt mục tiêu KT-XH tốt hơn.","4 bước: thu thập thông tin phản hồi → đánh giá sự thực hiện → điều chỉnh → sáng kiến hoàn thiện, đổi mới."]);
Q("C07","c3",1,"ls","Trình bày các tiêu chí đánh giá chính sách kinh tế.",
 ["Tính phù hợp: giải quyết tận gốc vấn đề? góp phần mục tiêu chung?","Hiệu lực = kết quả / mục tiêu.","Hiệu quả: quan hệ kết quả và chi phí (tuyệt đối, tương đối).","Tính công bằng: đối xử như nhau với đối tượng trong điều kiện như nhau.","Tính bền vững: ảnh hưởng tích cực lâu dài, cân bằng lợi ích; xét cái được, cái mất, tiềm năng chưa huy động."]);
Q("C08","c3",1,"pb","Phân biệt hiệu lực và hiệu quả của chính sách.",
 ["Hiệu lực so kết quả với mục tiêu: chính sách có đạt điều đã đặt ra không.","Hiệu quả so lợi ích với chi phí: đạt được thì tốn bao nhiêu.","Có thể hiệu lực cao mà hiệu quả thấp (đạt mục tiêu nhưng quá tốn kém)."]);
Q("C09","c3",1,"tt","Mục tiêu tạo 10.000 việc làm, thực tế 8.000. Lợi ích 150 tỷ, chi phí 100 tỷ. Tính hiệu lực và hiệu quả.",
 ["Hiệu lực = 8.000 / 10.000 = 80%.","Hiệu quả tuyệt đối = 150 − 100 = 50 tỷ đồng.","Hiệu quả tương đối = 50 / 100 = 0,5 (50%).","Nhận xét: chưa đạt mục tiêu nhưng có hiệu quả kinh tế."]);
Q("C10","c3",1,"tt","Mục tiêu hỗ trợ 50.000 hộ, thực tế 45.000. Lợi ích 900 tỷ, chi phí 600 tỷ. Tính và nhận xét.",
 ["Hiệu lực = 45.000 / 50.000 = 90%.","Hiệu quả tuyệt đối = 900 − 600 = 300 tỷ.","Hiệu quả tương đối = 300 / 600 = 0,5.","Nhận xét: gần đạt mục tiêu, mỗi đồng chi phí tạo 0,5 đồng lợi ích ròng."]);
Q("C11","c3",0,"tt","Lợi ích 120 tỷ, chi phí 150 tỷ. Hiệu quả tuyệt đối và tương đối?",
 ["Tuyệt đối = 120 − 150 = −30 tỷ.","Tương đối = −30 / 150 = −0,2 (−20%).","Chính sách không hiệu quả, cần xem xét điều chỉnh giải pháp, công cụ hoặc ngân sách."],
 null,"Chia cho chi phí, không chia cho lợi ích.");
Q("C12","c3",0,"tn","Kinh phí thực thi là yếu tố khách quan hay chủ quan?",
 ["Chủ quan."]);
Q("C13","c3",0,"tn","\"Chính sách có đối xử như nhau với các đối tượng trong điều kiện như nhau?\" là tiêu chí nào?",
 ["Tính công bằng."]);
Q("C14","c3",0,"lh","Vì sao nói tổ chức thực thi là \"điều kiện đủ\" còn xây dựng chính sách là tiền đề?",
 ["Xây dựng chính sách tạo ra bản thiết kế (điều kiện cần).","Không thực thi tốt thì chính sách chỉ nằm trên giấy; thực thi mới biến mục tiêu thành kết quả (điều kiện đủ, quyết định)."]);

/* ---------- Chương 4 ---------- */
Q("D01","c4",1,"dn","Khái niệm chính sách tài chính quốc gia.",
 ["Là tổng thể các mục tiêu, các giải pháp và các công cụ mà Nhà nước sử dụng để tạo vốn, phân phối và sử dụng các nguồn vốn có hiệu quả để ổn định và phát triển kinh tế xã hội."]);
Q("D02","c4",0,"ls","Vai trò của chính sách tài chính?",
 ["Công cụ giúp Chính phủ điều tiết nền kinh tế qua chi tiêu và thuế.","Tác động vào kinh tế và thị trường, phân bổ hiệu quả nguồn lực qua chi tiêu và thu ngân sách.","Hướng tới tăng trưởng và phát triển bền vững."]);
Q("D03","c4",1,"ls","Mục tiêu của chính sách tài chính?",
 ["Động viên mọi nguồn vốn và tiềm năng phát triển KT-XH.","Nâng cao hiệu quả sử dụng vốn và của cải vật chất.","Bảo đảm mức lạm phát hợp lý.","Cân bằng cán cân thanh toán."]);
Q("D04","c4",1,"ls","Các nguyên tắc của chính sách tài chính?",
 ["Thường xuyên đổi mới, hoàn thiện cơ chế quản lý tài chính.","Tăng nhanh khả năng, tốc độ huy động vốn trong và ngoài nước, mọi thành phần.","Thực hiện, điều chỉnh các cân đối lớn: thu – chi ngân sách, tích lũy – tiêu dùng, tích tụ – tập trung vốn.","Vận dụng lý thuyết hệ thống.","Quản lý tài chính thống nhất bằng pháp luật."]);
Q("D05","c4",1,"ls","Trình bày các công cụ cơ bản của chính sách tài chính.",
 ["Thuế (trực thu, gián thu), phí, lệ phí: khoản thu bắt buộc bổ sung ngân sách.","Chi tiêu Chính phủ: mua sắm hàng hoá dịch vụ (quốc phòng, giáo dục, y tế, hạ tầng, lương) và chuyển nhượng (hỗ trợ người nghèo, khuyết tật, thương binh).","Tín dụng nhà nước: đi vay và cho vay; xuất hiện khi bội chi, mở rộng đầu tư; vay trong và ngoài nước; chỉ cho đầu tư phát triển; cho vay ứng trước, tạm ứng cấp bách."]);
Q("D06","c4",1,"dn","Chính sách tài khóa là gì? Hai công cụ của nó tác động thế nào?",
 ["Là biện pháp can thiệp của Nhà nước vào thuế khóa và chi tiêu nhằm mục tiêu vĩ mô: tăng trưởng, việc làm, ổn định giá cả, lạm phát.","Thuế: giảm thu nhập → giảm chi tiêu tư nhân → tác động tổng cầu, sản lượng; dài hạn tác động đầu tư.","Chi tiêu công: mua hàng hoá, dịch vụ công → tác động trực tiếp tổng cầu, sản lượng."]);
Q("D07","c4",1,"pb","Phân biệt 3 loại chính sách tài khóa.",
 ["Trung lập: cân bằng ngân sách G = T, tác động trung tính.","Mở rộng: G > T, tăng chi và/hoặc giảm thuế, dùng khi suy thoái.","Thu hẹp: G < T, giảm chi và/hoặc tăng thuế, dùng khi lạm phát cao."]);
Q("D08","c4",1,"pb","Phân biệt chính sách tài chính và chính sách tài khóa.",
 ["Tài chính rộng hơn: gồm thuế, chi tiêu và tín dụng nhà nước; mục tiêu tạo vốn, phân phối, sử dụng vốn hiệu quả.","Tài khóa: phần thuế và chi tiêu, dùng để điều tiết tổng cầu, đạt mục tiêu vĩ mô."]);
Q("D09","c4",0,"pb","Thuế trực thu và gián thu khác nhau thế nào? Ví dụ.",
 ["Trực thu: người nộp đồng thời là người chịu thuế (thuế TNCN, TNDN).","Gián thu: thuế cộng vào giá, người tiêu dùng chịu, doanh nghiệp nộp thay (GTGT, tiêu thụ đặc biệt, thuế xuất nhập khẩu)."]);
Q("D10","c4",1,"lh","Lấy ví dụ thực tiễn Việt Nam về chính sách tài khóa mở rộng.",
 ["Giảm thuế GTGT từ 10% xuống 8% cho nhiều nhóm hàng hoá, dịch vụ (giảm T).","Đẩy mạnh giải ngân đầu tư công vào hạ tầng như cao tốc (tăng G).","Mục tiêu: kích cầu, hỗ trợ doanh nghiệp, thúc đẩy tăng trưởng."]);
Q("D11","c4",0,"tn","Tiền Nhà nước đi vay được dùng cho khoản chi nào?",
 ["Chỉ cho chi đầu tư phát triển (không dùng cho chi thường xuyên)."]);
Q("D12","c4",0,"tn","Trợ cấp cho thương binh thuộc loại chi tiêu nào?",
 ["Chuyển nhượng."]);

/* ---------- Chương 5 ---------- */
Q("E01","c5",1,"dn","Khái niệm chính sách tiền tệ – tín dụng.",
 ["Là tổng thể các quan điểm, tư tưởng, các giải pháp và công cụ mà Nhà nước sử dụng để đảm bảo việc cung cấp tiền và tín dụng cho nền kinh tế."]);
Q("E02","c5",1,"ls","Vai trò của chính sách tiền tệ – tín dụng.",
 ["Điều tiết khối lượng tiền lưu thông phù hợp yêu cầu phát triển từng thời kỳ.","Kết hợp với chính sách tài chính để thực hiện mục tiêu KT-XH.","Cải thiện cán cân thanh toán.","Điều tiết SXKD, đẩy mạnh chuyển dịch cơ cấu theo hướng CNH – HĐH."]);
Q("E03","c5",1,"ls","Mục tiêu của chính sách tiền tệ – tín dụng.",
 ["Tăng trưởng kinh tế.","Kiềm chế lạm phát.","Tạo công ăn việc làm.","Ổn định thị trường tài chính.","Điều tiết SXKD, mở rộng sản lượng tiềm năng."]);
Q("E04","c5",0,"ls","Nguyên tắc của chính sách tiền tệ – tín dụng.",
 ["Thực hiện lưu thông tiền tệ thống nhất.","Nhận thức và tôn trọng yêu cầu của các quy luật lưu thông tiền tệ.","Xây dựng đồng bộ hệ thống tài chính trung gian."]);
Q("E05","c5",1,"pb","Phân biệt chính sách tiền tệ mở rộng và thắt chặt.",
 ["Mở rộng (nới lỏng): tăng cung tiền → tạo việc làm, mở rộng đầu tư, SXKD.","Thắt chặt: giảm cung tiền; cung tiền vượt cầu dễ gây lạm phát nên mục tiêu chính là giảm lạm phát."]);
Q("E06","c5",1,"ls","Trình bày các công cụ cơ bản của chính sách tiền tệ – tín dụng.",
 ["Tái cấp vốn: cấp tín dụng có bảo đảm của NHNN, cung ứng vốn ngắn hạn, phương tiện thanh toán cho ngân hàng.","Lãi suất: công cụ gián tiếp, kích thích hoặc kìm hãm sản xuất.","Tỷ giá hối đoái: tương quan sức mua nội tệ – ngoại tệ, đòn bẩy điều tiết cung cầu ngoại tệ, xuất khẩu.","Dự trữ bắt buộc: tỷ lệ NHTM phải giữ, bảo đảm thanh khoản, kiểm soát tín dụng.","Nghiệp vụ thị trường mở: NHTW mua bán giấy tờ có giá ngắn hạn, tác động dự trữ NHTM, lượng tiền.","Hạn mức tín dụng: dư nợ tối đa, công cụ trực tiếp, hành chính."]);
Q("E07","c5",1,"pb","Công cụ nào trực tiếp, công cụ nào gián tiếp? Vì sao lãi suất là gián tiếp?",
 ["Hạn mức tín dụng: trực tiếp, mang tính hành chính, khống chế mức tăng tín dụng.","Lãi suất: gián tiếp, vì thay đổi lãi suất không trực tiếp tăng hay giảm lượng tiền lưu thông mà thông qua kích thích hay kìm hãm vay, sản xuất."]);
Q("E08","c5",1,"lh","Lạm phát tăng cao. NHNN nên dùng công cụ nào, theo chiều nào?",
 ["Tăng lãi suất điều hành.","Tăng tỷ lệ dự trữ bắt buộc.","Bán giấy tờ có giá trên thị trường mở (hút tiền).","Siết hạn mức tín dụng, giảm tái cấp vốn."],
 null,"Nhớ đúng chiều: bán giấy tờ có giá là hút tiền.");
Q("E09","c5",1,"lh","Liên hệ việc sử dụng công cụ chính sách tiền tệ năm 2026 để đạt mục tiêu tăng trưởng hai con số.",
 ["Nới lỏng có kiểm soát: giữ mặt bằng lãi suất thấp, có thể hạ lãi suất điều hành hoặc tái cấp vốn.","Giao hạn mức tăng trưởng tín dụng cao hơn, ưu tiên sản xuất và lĩnh vực ưu tiên.","Điều hành tỷ giá linh hoạt, hỗ trợ xuất khẩu.","Phối hợp với chính sách tài khóa (đầu tư công).","Rủi ro: lạm phát, áp lực tỷ giá, nợ xấu → cần theo dõi và sẵn sàng điều chỉnh."],
 "Câu hỏi này có sẵn trong slide Ch.5. Trả lời theo mẫu: tên công cụ + chiều tác động + rủi ro.");
Q("E10","c5",0,"tn","NHTW mua giấy tờ có giá trên thị trường mở thì cung tiền thay đổi thế nào?",
 ["Tăng (bơm tiền vào nền kinh tế)."]);
Q("E11","c5",0,"tn","Giảm tỷ lệ dự trữ bắt buộc là chính sách mở rộng hay thắt chặt?",
 ["Mở rộng: NHTM có thêm vốn để cho vay."]);
Q("E12","c5",0,"pb","Phân biệt chính sách tài khóa mở rộng và chính sách tiền tệ mở rộng.",
 ["Tài khóa mở rộng: Chính phủ (Bộ Tài chính) thực hiện qua tăng chi, giảm thuế.","Tiền tệ mở rộng: NHNN thực hiện qua hạ lãi suất, giảm DTBB, mua giấy tờ có giá, nới hạn mức tín dụng.","Cả hai cùng kích thích tổng cầu, cần phối hợp."]);
Q("E13","c5",0,"dn","Tái cấp vốn là gì?",
 ["Là hình thức cấp tín dụng có bảo đảm của ngân hàng nhà nước nhằm cung ứng vốn ngắn hạn và phương tiện thanh toán cho các ngân hàng."]);

/* ---------- Chương 6 ---------- */
Q("F01","c6",1,"dn","Khái niệm chính sách kinh tế đối ngoại.",
 ["Là hệ thống các quan điểm, mục tiêu, nguyên tắc, công cụ và biện pháp do Nhà nước hoạch định và thực hiện để điều chỉnh các hoạt động kinh tế đối ngoại của một quốc gia, vùng lãnh thổ, khối liên kết kinh tế trong một thời gian nhất định nhằm đạt mục tiêu."]);
Q("F02","c6",1,"ls","Các bộ phận cấu thành chính sách kinh tế đối ngoại.",
 ["Chính sách ngoại thương (thuế quan, hạn ngạch).","Chính sách đầu tư nước ngoài (công cụ tài chính và phi tài chính; quản lý cả dòng vốn vào và ra).","Chính sách tỷ giá hối đoái (tỷ giá, phương pháp xác định, quản lý ngoại hối).","Chính sách hợp tác quốc tế về KH-CN (trao đổi kinh nghiệm, chương trình chung, trao đổi chuyên gia, đào tạo)."]);
Q("F03","c6",1,"ls","Vai trò của chính sách kinh tế đối ngoại.",
 ["Phân phối hợp lý nguồn lực trong nước, thu hút nguồn lực ngoài nước.","Phát triển phân công lao động quốc tế, bảo đảm đầu vào, đầu ra.","Xây dựng ngành công nghiệp mới trình độ cao, tăng GDP, tích lũy và tiêu dùng.","Tăng cường quốc phòng – an ninh, quan hệ quốc tế trên cơ sở độc lập, bình đẳng, cùng có lợi."]);
Q("F04","c6",1,"ls","Chức năng và nguyên tắc của chính sách kinh tế đối ngoại.",
 ["3 chức năng: khuyến khích; bảo hộ; phối hợp và điều chỉnh.","4 nguyên tắc: có đi có lại; tối huệ quốc (được ưu đãi nhất); hiệu quả KT-XH; bình đẳng dân tộc."]);
Q("F05","c6",0,"ls","Mục tiêu của chính sách kinh tế đối ngoại.",
 ["Xây dựng ngành công nghiệp mới trình độ cao.","Đóng góp tăng trưởng GDP.","Nâng sức mạnh quốc phòng – an ninh, vị thế chính trị, kinh tế, ngoại giao.","Giữ vững độc lập, chủ quyền.","Mở rộng thị trường.","Thu hút nguồn lực bên ngoài, tăng sức cạnh tranh.","Cơ chế điều chỉnh thích ứng khi tỷ giá thay đổi, tác động cán cân thanh toán."]);
Q("F06","c6",1,"ls","Trình bày các công cụ cơ bản của chính sách kinh tế đối ngoại (ngoại thương).",
 ["Thuế quan: khuyến khích hoặc hạn chế hàng xuất, nhập, quá cảnh.","Hạn ngạch: hạn chế số lượng qua cấp giấy phép.","Hàng rào phi thuế quan: tiêu chuẩn kỹ thuật bảo vệ người tiêu dùng, môi trường.","Tỷ giá hối đoái và quản lý ngoại hối.","Hạn chế xuất khẩu tự nguyện; cấm hẳn xuất / nhập khẩu; trợ cấp xuất khẩu."]);
Q("F07","c6",1,"pb","Phân biệt thuế quan, hạn ngạch và hàng rào phi thuế quan.",
 ["Thuế quan: tác động qua giá hàng xuất nhập khẩu.","Hạn ngạch: giới hạn số lượng, thực hiện bằng giấy phép.","Hàng rào phi thuế quan: tiêu chuẩn kỹ thuật (vệ sinh thực phẩm, đo lường, bao bì, môi trường, tỷ lệ nguyên liệu trong nước)."]);
Q("F08","c6",1,"ls","Công cụ của chính sách đầu tư nước ngoài.",
 ["Tài chính: mức thuế suất; thời gian miễn giảm thuế; hoàn thuế; thuế chuyển lợi nhuận về nước.","Phi tài chính: quyền sở hữu / sử dụng đất; thời gian dự án; hình thức đầu tư; ngành khuyến khích; hình thức, tỷ lệ góp vốn; chuyển vốn ra nước ngoài; lao động; thủ tục thẩm định, hành chính; sở hữu trí tuệ."]);
Q("F09","c6",0,"lh","Liên hệ thực tiễn Việt Nam về chính sách kinh tế đối ngoại.",
 ["Thành viên WTO, áp dụng nguyên tắc tối huệ quốc.","Tham gia các FTA như CPTPP, EVFTA với lộ trình cắt giảm thuế quan.","Ưu đãi thuế TNDN, miễn giảm tiền thuê đất để thu hút FDI vào công nghệ cao.","Dùng hàng rào kỹ thuật (tiêu chuẩn vệ sinh an toàn thực phẩm) với hàng nhập khẩu."]);
Q("F10","c6",0,"tn","Công cụ bảo hộ mậu dịch tuyệt đối là gì?",
 ["Cấm hẳn nhập khẩu hoặc xuất khẩu một số loại hàng hoá."]);
Q("F11","c6",0,"tn","Hạn ngạch được thực hiện thông qua hình thức nào?",
 ["Cấp giấy phép."]);
Q("F12","c6",0,"tn","Tiêu chuẩn vệ sinh thực phẩm áp với hàng nhập khẩu là công cụ gì?",
 ["Hàng rào phi thuế quan."]);
Q("F13","c6",0,"pb","Vì sao tỷ giá hối đoái xuất hiện ở cả Ch.5 và Ch.6?",
 ["Ch.5: là công cụ chính sách tiền tệ, tác động giá trị nội tệ, xuất khẩu, cán cân thanh toán.","Ch.6: là một bộ phận (chính sách tỷ giá) và một công cụ của chính sách kinh tế đối ngoại.","Cùng một công cụ phục vụ hai mục tiêu: ổn định tiền tệ và điều chỉnh quan hệ kinh tế với nước ngoài."]);


/* ---------- Bổ sung theo slide ôn tập của GV ---------- */
Q("A13","c1",1,"ls","Các chính sách bộ phận (phân hệ của chính sách) là gì? Lấy ví dụ.",
 ["Một chính sách lớn thường được cụ thể hoá thành một hệ thống các chính sách bộ phận (phân hệ chính sách), mỗi chính sách bộ phận giải quyết một khía cạnh của vấn đề.","Mỗi chính sách bộ phận có mục tiêu, giải pháp, công cụ riêng nhưng phải phục vụ mục tiêu chung của chính sách lớn.","Các chính sách bộ phận gắn kết, bổ sung cho nhau; thiếu hoặc lệch một bộ phận sẽ làm giảm hiệu quả cả chính sách.","Ví dụ: chính sách tài chính gồm chính sách thuế, chính sách chi ngân sách, chính sách tín dụng nhà nước (vay nợ); chính sách kinh tế đối ngoại gồm chính sách ngoại thương, đầu tư nước ngoài, tỷ giá, hợp tác KH-CN (đúng các \"bộ phận cấu thành\" ở Ch.6)."],
 "GV ghi yếu tố này trong slide ôn tập nhưng slide bài giảng không có nội dung chi tiết. Đối chiếu thêm với vở ghi trên lớp.",
 "Khi đề hỏi \"các yếu tố cơ bản\", trả lời đủ 6 yếu tố theo slide ôn tập (thêm chính sách bộ phận), không chỉ 5.");

Q("D13","c4",1,"ls","Trình bày nội dung của chính sách tài chính.",
 ["Nội dung chính sách tài chính (mục 4.2) gồm 3 phần: mục tiêu, nguyên tắc, công cụ.","Mục tiêu (4): động viên mọi nguồn vốn; nâng cao hiệu quả sử dụng vốn; bảo đảm lạm phát hợp lý; cân bằng cán cân thanh toán.","Nguyên tắc (5): đổi mới cơ chế quản lý tài chính; tăng nhanh huy động vốn; điều chỉnh các cân đối lớn; vận dụng lý thuyết hệ thống; quản lý thống nhất bằng pháp luật.","Công cụ (3): thuế – phí – lệ phí; chi tiêu Chính phủ (mua sắm, chuyển nhượng); tín dụng nhà nước."],
 "Mỗi ý kèm một ví dụ nếu đề là dạng 1 (trình bày và cho ví dụ).");
Q("D14","c4",1,"pb","Tác dụng của chính sách tài khóa thắt chặt và chính sách tài khóa mở rộng?",
 ["Mở rộng (G > T: tăng chi, giảm thuế): tổng cầu tăng → sản lượng, việc làm tăng, kéo nền kinh tế ra khỏi suy thoái.","Mặt trái của mở rộng: bội chi, nợ công tăng; nguy cơ lạm phát; có thể chèn lấn đầu tư tư nhân (lãi suất tăng).","Thắt chặt (G < T: giảm chi, tăng thuế): tổng cầu giảm → giảm áp lực giá, kiềm chế lạm phát, hạ nhiệt tăng trưởng nóng, cải thiện ngân sách.","Mặt trái của thắt chặt: tăng trưởng chậm lại, thất nghiệp có thể tăng."],
 "Vẽ nhanh chuỗi: công cụ → thu nhập khả dụng / chi tiêu → tổng cầu → sản lượng, giá, việc làm.");
Q("D15","c4",1,"lh","Tình huống: nền kinh tế có lạm phát cao và tăng trưởng nóng. Chính phủ sử dụng công cụ chính sách tài khóa nào? Phân tích các công cụ đó.",
 ["Chọn chính sách tài khóa thu hẹp (thắt chặt): G < T.","Công cụ chi tiêu công: cắt giảm, giãn tiến độ đầu tư công chưa cấp bách, tiết kiệm chi thường xuyên → G giảm, tác động trực tiếp làm tổng cầu giảm.","Công cụ thuế: tăng thuế hoặc thu hẹp miễn giảm, ưu đãi (thuế TNDN, TNCN, thuế tiêu dùng với hàng không thiết yếu) → thu nhập khả dụng giảm → tiêu dùng, đầu tư tư nhân giảm → tổng cầu giảm.","Kết quả: tổng cầu giảm → sản lượng về gần mức tiềm năng, giá cả hạ nhiệt, lạm phát giảm; bội chi ngân sách giảm.","Mặt trái và cách khắc phục: tăng trưởng chậm lại, thất nghiệp tăng → thắt chặt có lộ trình, giữ chi an sinh xã hội, phối hợp với chính sách tiền tệ thắt chặt."],
 "Liên hệ: năm 2011 lạm phát Việt Nam khoảng 18%, Chính phủ ban hành Nghị quyết 11/NQ-CP, cắt giảm đầu tư công, tiết kiệm chi để kiềm chế lạm phát.");
Q("D16","c4",1,"lh","Tình huống: nền kinh tế rơi vào suy thoái do dịch bệnh hoặc chịu ảnh hưởng của suy thoái kinh tế thế giới. Chính phủ sử dụng công cụ chính sách tài khóa nào? Phân tích các công cụ đó.",
 ["Chọn chính sách tài khóa mở rộng: G > T.","Công cụ thuế: giảm thuế, gia hạn hoặc hoãn nộp thuế, miễn giảm phí, lệ phí → thu nhập khả dụng tăng, chi phí doanh nghiệp giảm → tiêu dùng và đầu tư tăng.","Công cụ chi tiêu: tăng đầu tư công vào hạ tầng → tổng cầu tăng trực tiếp, tạo việc làm; tăng chi chuyển nhượng (hỗ trợ lao động mất việc, hộ nghèo) → giữ sức mua.","Công cụ tín dụng nhà nước: phát hành trái phiếu Chính phủ để bù đắp bội chi, chỉ dùng cho đầu tư phát triển; hỗ trợ lãi suất cho doanh nghiệp.","Kết quả: tổng cầu tăng → sản lượng, việc làm, thu nhập phục hồi.","Mặt trái: bội chi, nợ công tăng, nguy cơ lạm phát → cần gói hỗ trợ có thời hạn, đúng đối tượng."],
 "Liên hệ: 2020–2022 Việt Nam gia hạn thuế, tiền thuê đất; hỗ trợ người lao động gặp khó khăn do Covid-19; Nghị quyết 43/2022/QH15 về chương trình phục hồi kinh tế: giảm thuế GTGT từ 10% xuống 8%, hỗ trợ lãi suất 2%, tăng đầu tư hạ tầng.",
 "Đề hỏi \"công cụ chính sách tài khóa\" thì trả lời thuế và chi tiêu là chính; tín dụng nhà nước là công cụ của chính sách tài chính, chỉ nêu thêm như nguồn bù đắp.");

Q("E14","c5",1,"pb","So sánh sự giống và khác nhau giữa chính sách tiền tệ – tín dụng và chính sách tài chính.",
 ["Giống: đều là chính sách kinh tế vĩ mô của Nhà nước; đều gồm quan điểm, mục tiêu, nguyên tắc, công cụ; cùng hướng tới tăng trưởng, ổn định giá cả, việc làm, cán cân thanh toán; đều tác động tới tổng cầu; phải phối hợp với nhau.","Khác về chủ thể: tài chính do Quốc hội, Chính phủ, Bộ Tài chính; tiền tệ – tín dụng do Ngân hàng Nhà nước (NHTW).","Khác về đối tượng tác động: tài chính tác động vào thu, chi ngân sách và các nguồn vốn; tiền tệ tác động vào lượng tiền cung ứng, tín dụng, lãi suất, tỷ giá.","Khác về công cụ: tài chính dùng thuế – phí – lệ phí, chi tiêu, tín dụng nhà nước; tiền tệ dùng tái cấp vốn, lãi suất, tỷ giá, dự trữ bắt buộc, nghiệp vụ thị trường mở, hạn mức tín dụng.","Khác về cách tác động: tài khóa tác động trực tiếp vào tổng cầu qua G và T; tiền tệ tác động gián tiếp qua lượng tiền, lãi suất rồi mới tới đầu tư, tiêu dùng.","Khác về độ linh hoạt: tài chính phải qua quy trình lập, thông qua dự toán nên ra quyết định chậm; tiền tệ do NHNN điều hành nên điều chỉnh nhanh, linh hoạt hơn nhưng có độ trễ tác động."],
 "Trình bày phần \"khác\" thành bảng 3 cột (tiêu chí | tài chính | tiền tệ – tín dụng) cho dễ chấm.");
Q("E15","c5",1,"lh","Tình huống: các tổ chức kinh tế cần vốn để phục vụ sản xuất, kinh doanh nhưng khó tiếp cận nguồn vốn. Lý giải nguyên nhân và đưa ra giải pháp.",
 ["Nguyên nhân từ chính sách và ngân hàng: chính sách tiền tệ thắt chặt, hạn mức tăng trưởng tín dụng bị giới hạn; lãi suất cho vay cao; ngân hàng lo nợ xấu nên đòi tài sản bảo đảm, thủ tục phức tạp.","Nguyên nhân từ doanh nghiệp: thiếu tài sản bảo đảm (nhất là doanh nghiệp nhỏ và vừa); báo cáo tài chính chưa minh bạch; phương án kinh doanh, năng lực quản trị yếu; đơn hàng giảm nên khả năng hấp thụ vốn thấp.","Nguyên nhân từ thị trường: thị trường vốn (trái phiếu, cổ phiếu) chưa phát triển, doanh nghiệp phụ thuộc tín dụng ngân hàng; bất cân xứng thông tin, niềm tin thị trường giảm.","Giải pháp của NHNN: nới lỏng có kiểm soát (hạ lãi suất điều hành, tái cấp vốn; giảm dự trữ bắt buộc; bơm thanh khoản qua thị trường mở; nới hạn mức tín dụng cho lĩnh vực ưu tiên); cho cơ cấu lại thời hạn trả nợ.","Giải pháp của Chính phủ: quỹ bảo lãnh tín dụng cho doanh nghiệp nhỏ và vừa, hỗ trợ lãi suất, phát triển thị trường vốn, cải cách thủ tục.","Giải pháp của ngân hàng và doanh nghiệp: đơn giản hoá thủ tục, cho vay theo chuỗi giá trị, dựa trên dòng tiền; doanh nghiệp minh bạch tài chính, nâng năng lực, đa dạng nguồn vốn."],
 "Liên hệ: năm 2023 NHNN giảm lãi suất điều hành 4 lần, cho cơ cấu lại nợ (Thông tư 02/2023/TT-NHNN), triển khai gói tín dụng 120.000 tỷ đồng cho nhà ở xã hội.");
Q("E16","c5",1,"lh","Tình huống: lạm phát cao do giá nguyên liệu đầu vào (xăng dầu) tăng. Chính phủ nên dùng chính sách tiền tệ – tín dụng nào? Phân tích tác động đến sản xuất, sản lượng, đầu tư, tổng cung, tổng cầu, việc làm.",
 ["Chọn chính sách tiền tệ thắt chặt, nhưng thận trọng và có chọn lọc.","Công cụ: tăng lãi suất điều hành, lãi suất tái cấp vốn; tăng dự trữ bắt buộc; bán giấy tờ có giá trên thị trường mở (hút tiền); siết hạn mức tín dụng với lĩnh vực rủi ro; giữ ổn định tỷ giá để không đẩy giá xăng dầu nhập khẩu lên thêm.","Cơ chế: cung tiền giảm → lãi suất tăng → chi phí vốn tăng → đầu tư, tiêu dùng giảm → tổng cầu giảm → giảm áp lực tăng giá, neo kỳ vọng lạm phát.","Sản xuất và đầu tư: chi phí vốn tăng cộng chi phí đầu vào cao → doanh nghiệp thu hẹp sản xuất, hoãn đầu tư.","Sản lượng: giảm trong ngắn hạn.","Tổng cầu: giảm (đây là mục tiêu chính của thắt chặt).","Tổng cung: lạm phát chi phí đẩy đã làm tổng cung giảm từ trước; thắt chặt không làm tổng cung tăng lại, ngắn hạn còn làm chi phí vốn tăng; dài hạn giá ổn định giúp sản xuất phục hồi.","Việc làm: giảm, thất nghiệp tăng (đánh đổi giữa lạm phát và tăng trưởng).","Kết luận: vì nguyên nhân từ phía cung, chỉ dùng tiền tệ thì dễ rơi vào vừa lạm phát vừa suy giảm; cần phối hợp tài khóa (giảm thuế, phí xăng dầu, quỹ bình ổn giá) và hỗ trợ tín dụng cho sản xuất thiết yếu."],
 "Liên hệ: năm 2022 giá xăng dầu tăng mạnh; Việt Nam giảm thuế bảo vệ môi trường với xăng dầu, NHNN tăng lãi suất điều hành 2 lần (tháng 9 và tháng 10) để giữ ổn định vĩ mô.",
 "Đừng chỉ viết \"thắt chặt\". Phải nêu được thắt chặt làm giảm tổng cầu nhưng không chữa được nguyên nhân phía cung, nên cần phối hợp.");

Q("F14","c6",1,"ls","Trình bày nội dung của chính sách kinh tế đối ngoại.",
 ["Nội dung (mục 6.2) gồm: mục tiêu, nguyên tắc, công cụ cơ bản.","Mục tiêu: ngành công nghiệp mới trình độ cao; đóng góp tăng trưởng GDP; nâng sức mạnh quốc phòng – an ninh, vị thế; giữ vững độc lập, chủ quyền; mở rộng thị trường; thu hút nguồn lực bên ngoài, tăng sức cạnh tranh; cơ chế thích ứng với biến động tỷ giá, cán cân thanh toán.","Nguyên tắc (4): có đi có lại; tối huệ quốc; hiệu quả kinh tế – xã hội; bình đẳng dân tộc.","Công cụ: thuế quan, hạn ngạch, hàng rào phi thuế quan, tỷ giá, quản lý ngoại hối, hạn chế xuất khẩu tự nguyện, cấm xuất / nhập khẩu, trợ cấp xuất khẩu; công cụ tài chính và phi tài chính thu hút đầu tư nước ngoài."]);
Q("F15","c6",1,"lh","Tình huống: dịch Covid-19 làm đứt gãy chuỗi cung ứng, tác động tiêu cực tới kinh tế nhiều nước. Liên hệ thực tiễn để phân tích nội dung chính sách kinh tế đối ngoại và tác động của nó tới nền kinh tế (sản lượng, thu nhập, đầu tư và sản xuất, việc làm, thất nghiệp, xuất nhập khẩu, tỷ giá, cán cân thương mại), giúp nền kinh tế phục hồi.",
 ["Bối cảnh: phong toả, đứt gãy chuỗi cung ứng → thiếu nguyên liệu, cước vận tải tăng, xuất nhập khẩu giảm, FDI chững lại, thất nghiệp tăng.","Mục tiêu đặt ra: giữ và mở rộng thị trường, đa dạng hoá nguồn cung, thu hút nguồn lực bên ngoài, ổn định tỷ giá và cán cân thanh toán, phục hồi tăng trưởng.","Chính sách ngoại thương: tận dụng các FTA (EVFTA, CPTPP, RCEP có hiệu lực từ 2022) để đa dạng hoá thị trường và nguồn nguyên liệu; giảm thuế nhập khẩu nguyên liệu, vật tư y tế; tạo thuận lợi thông quan; xúc tiến xuất khẩu.","Chính sách đầu tư nước ngoài: ưu đãi thuế, đất đai, thủ tục để đón dòng FDI dịch chuyển chuỗi cung ứng; ưu tiên FDI công nghệ cao, công nghiệp hỗ trợ để tăng nội địa hoá, giảm phụ thuộc.","Chính sách tỷ giá: điều hành linh hoạt, giữ ổn định để hỗ trợ xuất khẩu và cán cân thanh toán.","Hợp tác quốc tế KH-CN: ngoại giao vắc-xin, chuyển giao công nghệ, chuyển đổi số.","Tác động – sản lượng, thu nhập: chuỗi cung ứng nối lại → sản xuất phục hồi → GDP, thu nhập tăng.","Tác động – đầu tư, sản xuất: FDI mới vào, công nghiệp hỗ trợ phát triển, năng lực sản xuất tăng.","Tác động – việc làm, thất nghiệp: doanh nghiệp xuất khẩu và FDI tuyển dụng lại → việc làm tăng, thất nghiệp giảm.","Tác động – xuất nhập khẩu, cán cân thương mại: kim ngạch tăng, giữ được xuất siêu.","Tác động – tỷ giá: ngoại tệ từ xuất khẩu, FDI tăng → cung ngoại tệ dồi dào → tỷ giá ổn định.","Hạn chế cần lưu ý: phụ thuộc vài thị trường lớn, nguyên liệu nhập khẩu, chuyển giá của FDI → tiếp tục đa dạng hoá, nâng nội địa hoá."],
 "Liên hệ: dù chịu tác động Covid-19, tổng kim ngạch xuất nhập khẩu của Việt Nam năm 2022 vượt 730 tỷ USD và vẫn xuất siêu.",
 "Đề yêu cầu cả hai phần: \"nội dung chính sách\" (mục tiêu, nguyên tắc, công cụ) và \"tác động\". Thiếu một phần sẽ mất điểm.");

/* Câu thuộc danh sách GV yêu cầu ôn (slide ôn tập) và các câu tình huống của GV */
const GV = new Set(["A01","A03","A04","A05","A06","A07","A08","A09","A13","B01","B02","B03","B04","B05","C01","C02","C03","C04","C07","D01","D02","D03","D04","D05","D13","D14","D15","D16","E01","E02","E03","E04","E05","E06","E14","E15","E16","F01","F02","F03","F04","F14","F06","F08","F15"]);
const GV_TH = ["D15","D16","E15","E16","F15"];
QS.forEach(x => { x.gv = GV.has(x.id); });
