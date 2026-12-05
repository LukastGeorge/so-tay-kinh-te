/* Mục "Ôn tập": chép đúng nội dung 7 slide ôn tập của GV.
   Mỗi ý: t = chữ trên slide · ch = chương có nội dung trong sổ (hiện "Có trong Chương N")
          ids = câu hỏi trong ngân hàng chứa đáp án · a = đáp án viết trực tiếp (khi ngân hàng không có câu riêng)
          add = 1 nếu slide bài giảng chưa có, sổ mới bổ sung · html = bảng bổ sung
   Tình huống (th) giữ nguyên lời GV, KHÔNG nằm trong ngân hàng câu hỏi; phần mở ra là dàn ý gợi ý của sổ. */
const ON_TAP_DE = {
  diem: "5 – 5",
  dang: ["Trình bày và cho ví dụ minh họa", "Phân tích và liên hệ thực tiễn", "Câu hỏi vận dụng"]
};
const ON_TAP = [
  {ch:"c1", title:"Chương 1", ly:[
    {t:"Khái niệm về chính sách kinh tế", ch:1, ids:["A01"]},
    {t:"Phân loại chính sách kinh tế", ch:1, ids:["A03"]},
    {group:"Các yếu tố cơ bản của chính sách kinh tế:", items:[
      {t:"Các căn cứ để xây dựng chính sách kinh tế", ch:1, ids:["A05"]},
      {t:"Mục tiêu của chính sách kinh tế", ch:1, ids:["A09"]},
      {t:"Chủ thể và đối tượng của chính sách kinh tế", ch:1, ids:["A08"]},
      {t:"Nguyên tắc thực hiện chính sách kinh tế", ch:1, a:["Là những quan điểm chỉ đạo hành vi của các chủ thể chính sách trong quá trình hoạch định và tổ chức thực thi chính sách.","Được xác định trên cơ sở nhận thức yêu cầu của các quy luật khách quan chi phối quá trình chính sách và các mục tiêu chính sách."]},
      {t:"Các chính sách bộ phận (phân hệ của chính sách)", add:1, ids:["A13"]},
      {t:"Các giải pháp và công cụ của chính sách kinh tế", ch:1, a:["Giải pháp chính sách: những phương thức hành động của Nhà nước để đạt mục tiêu.","Công cụ gồm 4 nhóm: công cụ kinh tế; công cụ hành chính – tổ chức; công cụ tâm lý, giáo dục; công cụ kỹ thuật, nghiệp vụ."]}
    ]},
    {t:"Các chức năng của chính sách kinh tế", ch:1, ids:["A06"]},
    {t:"Vai trò của chính sách kinh tế", ch:1, ids:["A07"]}
  ]},
  {ch:"c2", title:"Chương 2", ly:[
    {t:"Khái niệm về xây dựng chính sách kinh tế", ch:2, ids:["B01"]},
    {t:"Vị trí của xây dựng chính sách kinh tế", ch:2, ids:["B02"]},
    {t:"Yêu cầu của xây dựng chính sách kinh tế", ch:2, ids:["B03"]},
    {t:"Các căn cứ để xây dựng chính sách kinh tế", ch:2, ids:["B04"]},
    {t:"Nội dung của quá trình xây dựng chính sách kinh tế", ch:2, ids:["B05"]}
  ]},
  {ch:"c3", title:"Chương 3", ly:[
    {t:"Khái niệm tổ chức thực thi chính sách kinh tế", ch:3, a:["Là quá trình biến các chính sách thành những kết quả trên thực tế thông qua các hoạt động có tổ chức trong bộ máy nhà nước, nhằm hiện thực hoá những mục tiêu mà chính sách đã đề ra."]},
    {t:"Tầm quan trọng của thực thi chính sách kinh tế", ch:3, a:["Là điều kiện đủ, điều kiện quyết định để đưa chính sách vào cuộc sống, để có chính sách thành công.","Thực thi không tốt dẫn đến thiếu tin tưởng, thậm chí chống đối của nhân dân với Nhà nước.","Hoạt động thực tiễn giúp điều chỉnh, bổ sung, hoàn thiện chính sách cho phù hợp thực tế.","Chỉ sau khi thực hiện trên thực tế thì việc đánh giá chính sách mới đầy đủ, có sức thuyết phục."]},
    {t:"Các yếu tố ảnh hưởng đến thực thi chính sách kinh tế", ch:3, ids:["C02"]},
    {t:"Các điều kiện cần thiết để tổ chức thực thi chính sách kinh tế thành công", ch:3, ids:["C03"]},
    {t:"Các giai đoạn của quá trình tổ chức thực thi chính sách kinh tế", ch:3, ids:["C04"]},
    {t:"Các tiêu chí đánh giá chính sách kinh tế", ch:3, ids:["C07"]}
  ]},
  {ch:"c4", title:"Chương 4", ly:[
    {t:"Khái niệm, mục tiêu, vai trò của chính sách tài chính", ch:4, ids:["D01","D03","D02"]},
    {t:"Các công cụ cơ bản của chính sách tài chính", ch:4, ids:["D05"]},
    {t:"Các nguyên tắc của chính sách tài chính", ch:4, ids:["D04"]},
    {t:"Nội dung của chính sách tài chính", add:1, ids:["D13"]},
    {t:"Tác dụng của chính sách tài khóa thắt chặt? Chính sách tài khóa mở rộng?", add:1, ids:["D14"], html:"<div class=\"scroll\"><table class=\"tbl\"><tr><th></th><th>Tài khóa mở rộng (G &gt; T)</th><th>Tài khóa thắt chặt (G &lt; T)</th></tr><tr><td>Khi dùng</td><td>Suy thoái, thất nghiệp cao</td><td>Lạm phát cao, tăng trưởng nóng</td></tr><tr><td>Công cụ</td><td>Tăng chi đầu tư công, chi chuyển nhượng; giảm, giãn thuế</td><td>Cắt, giãn đầu tư công; tiết kiệm chi; tăng thuế, thu hẹp ưu đãi</td></tr><tr><td>Tác dụng</td><td>Tổng cầu ↑ → sản lượng ↑, việc làm ↑, thu nhập ↑</td><td>Tổng cầu ↓ → giá hạ nhiệt, lạm phát ↓, bội chi ↓</td></tr><tr><td>Mặt trái</td><td>Bội chi, nợ công ↑; nguy cơ lạm phát; chèn lấn đầu tư tư nhân</td><td>Tăng trưởng chậm lại; thất nghiệp có thể ↑</td></tr></table></div>"}
  ], th:[
      {q:"Khi nền kinh tế có lạm phát cao và tăng trưởng nóng thì Chính phủ sử dụng công cụ chính sách tài khóa nào? Phân tích các công cụ chính sách tài khóa đó.",
       a:["Chọn chính sách tài khóa thu hẹp (thắt chặt): G < T.", "Công cụ chi tiêu công: cắt giảm, giãn tiến độ đầu tư công chưa cấp bách, tiết kiệm chi thường xuyên → G giảm, tác động trực tiếp làm tổng cầu giảm.", "Công cụ thuế: tăng thuế hoặc thu hẹp miễn giảm, ưu đãi (thuế TNDN, TNCN, thuế tiêu dùng với hàng không thiết yếu) → thu nhập khả dụng giảm → tiêu dùng, đầu tư tư nhân giảm → tổng cầu giảm.", "Kết quả: tổng cầu giảm → sản lượng về gần mức tiềm năng, giá cả hạ nhiệt, lạm phát giảm; bội chi ngân sách giảm.", "Mặt trái và cách khắc phục: tăng trưởng chậm lại, thất nghiệp tăng → thắt chặt có lộ trình, giữ chi an sinh xã hội, phối hợp với chính sách tiền tệ thắt chặt."],
       sg:"Liên hệ: năm 2011 lạm phát Việt Nam khoảng 18%, Chính phủ ban hành Nghị quyết 11/NQ-CP, cắt giảm đầu tư công, tiết kiệm chi để kiềm chế lạm phát.", trap:null},
      {q:"Khi nền kinh tế rơi vào suy thoái do dịch bệnh hoặc chịu ảnh hưởng từ suy thoái kinh tế thế giới thì Chính phủ sử dụng công cụ chính sách tài khóa nào? Phân tích các công cụ chính sách tài khóa đó.",
       a:["Chọn chính sách tài khóa mở rộng: G > T.", "Công cụ thuế: giảm thuế, gia hạn hoặc hoãn nộp thuế, miễn giảm phí, lệ phí → thu nhập khả dụng tăng, chi phí doanh nghiệp giảm → tiêu dùng và đầu tư tăng.", "Công cụ chi tiêu: tăng đầu tư công vào hạ tầng → tổng cầu tăng trực tiếp, tạo việc làm; tăng chi chuyển nhượng (hỗ trợ lao động mất việc, hộ nghèo) → giữ sức mua.", "Công cụ tín dụng nhà nước: phát hành trái phiếu Chính phủ để bù đắp bội chi, chỉ dùng cho đầu tư phát triển; hỗ trợ lãi suất cho doanh nghiệp.", "Kết quả: tổng cầu tăng → sản lượng, việc làm, thu nhập phục hồi.", "Mặt trái: bội chi, nợ công tăng, nguy cơ lạm phát → cần gói hỗ trợ có thời hạn, đúng đối tượng."],
       sg:"Liên hệ: 2020–2022 Việt Nam gia hạn thuế, tiền thuê đất; hỗ trợ người lao động gặp khó khăn do Covid-19; Nghị quyết 43/2022/QH15 về chương trình phục hồi kinh tế: giảm thuế GTGT từ 10% xuống 8%, hỗ trợ lãi suất 2%, tăng đầu tư hạ tầng.", trap:"Đề hỏi \"công cụ chính sách tài khóa\" thì trả lời thuế và chi tiêu là chính; tín dụng nhà nước là công cụ của chính sách tài chính, chỉ nêu thêm như nguồn bù đắp."}
  ]},
  {ch:"c5", title:"Chương 5", ly:[
    {t:"Khái niệm, vai trò, phân loại chính sách tiền tệ - tín dụng", ch:5, ids:["E01","E02","E05"]},
    {t:"Mục tiêu của chính sách tiền tệ - tín dụng", ch:5, ids:["E03"]},
    {t:"Các nguyên tắc của chính sách tiền tệ - tín dụng", ch:5, ids:["E04"]},
    {t:"Các công cụ của chính sách tiền tệ - tín dụng", ch:5, ids:["E06"]},
    {t:"So sánh sự giống và khác nhau giữa chính sách tiền tệ - tín dụng và chính sách tài chính", add:1, ids:["E14"], html:"<div class=\"scroll\"><table class=\"tbl\"><tr><th>Khác nhau</th><th>Chính sách tài chính</th><th>Chính sách tiền tệ – tín dụng</th></tr><tr><td>Chủ thể</td><td>Quốc hội, Chính phủ, Bộ Tài chính</td><td>Ngân hàng Nhà nước (NHTW)</td></tr><tr><td>Đối tượng tác động</td><td>Thu, chi ngân sách; các nguồn vốn</td><td>Lượng tiền cung ứng, tín dụng, lãi suất, tỷ giá</td></tr><tr><td>Công cụ</td><td>Thuế – phí – lệ phí; chi tiêu Chính phủ; tín dụng nhà nước</td><td>Tái cấp vốn; lãi suất; tỷ giá; dự trữ bắt buộc; thị trường mở; hạn mức tín dụng</td></tr><tr><td>Cách tác động</td><td>Trực tiếp vào tổng cầu qua G và T</td><td>Gián tiếp: lượng tiền, lãi suất → đầu tư, tiêu dùng</td></tr><tr><td>Độ linh hoạt</td><td>Phải lập, thông qua dự toán nên quyết định chậm hơn</td><td>NHNN điều hành nên điều chỉnh nhanh, nhưng có độ trễ tác động</td></tr></table></div>"}
  ], th:[
      {q:"Khi các tổ chức kinh tế cần vốn để phục vụ sản xuất, kinh doanh nhưng lại gặp khó khăn trong việc tiếp cận nguồn vốn. Hãy lý giải nguyên nhân của tình trạng đó và đưa ra các giải pháp.",
       a:["Nguyên nhân từ chính sách và ngân hàng: chính sách tiền tệ thắt chặt, hạn mức tăng trưởng tín dụng bị giới hạn; lãi suất cho vay cao; ngân hàng lo nợ xấu nên đòi tài sản bảo đảm, thủ tục phức tạp.", "Nguyên nhân từ doanh nghiệp: thiếu tài sản bảo đảm (nhất là doanh nghiệp nhỏ và vừa); báo cáo tài chính chưa minh bạch; phương án kinh doanh, năng lực quản trị yếu; đơn hàng giảm nên khả năng hấp thụ vốn thấp.", "Nguyên nhân từ thị trường: thị trường vốn (trái phiếu, cổ phiếu) chưa phát triển, doanh nghiệp phụ thuộc tín dụng ngân hàng; bất cân xứng thông tin, niềm tin thị trường giảm.", "Giải pháp của NHNN: nới lỏng có kiểm soát (hạ lãi suất điều hành, tái cấp vốn; giảm dự trữ bắt buộc; bơm thanh khoản qua thị trường mở; nới hạn mức tín dụng cho lĩnh vực ưu tiên); cho cơ cấu lại thời hạn trả nợ.", "Giải pháp của Chính phủ: quỹ bảo lãnh tín dụng cho doanh nghiệp nhỏ và vừa, hỗ trợ lãi suất, phát triển thị trường vốn, cải cách thủ tục.", "Giải pháp của ngân hàng và doanh nghiệp: đơn giản hoá thủ tục, cho vay theo chuỗi giá trị, dựa trên dòng tiền; doanh nghiệp minh bạch tài chính, nâng năng lực, đa dạng nguồn vốn."],
       sg:"Liên hệ: năm 2023 NHNN giảm lãi suất điều hành 4 lần, cho cơ cấu lại nợ (Thông tư 02/2023/TT-NHNN), triển khai gói tín dụng 120.000 tỷ đồng cho nhà ở xã hội.", trap:null},
      {q:"Khi nền kinh tế có lạm phát cao (do giá nguyên liệu đầu vào như xăng dầu tăng cao). Chính phủ nên sử dụng chính sách tiền tệ - tín dụng nào? Hãy phân tích tác động của chính sách tiền tệ đó đến nền kinh tế (sản xuất, sản lượng, đầu tư, tổng cung, tổng cầu, việc làm).",
       a:["Chọn chính sách tiền tệ thắt chặt, nhưng thận trọng và có chọn lọc.", "Công cụ: tăng lãi suất điều hành, lãi suất tái cấp vốn; tăng dự trữ bắt buộc; bán giấy tờ có giá trên thị trường mở (hút tiền); siết hạn mức tín dụng với lĩnh vực rủi ro; giữ ổn định tỷ giá để không đẩy giá xăng dầu nhập khẩu lên thêm.", "Cơ chế: cung tiền giảm → lãi suất tăng → chi phí vốn tăng → đầu tư, tiêu dùng giảm → tổng cầu giảm → giảm áp lực tăng giá, neo kỳ vọng lạm phát.", "Sản xuất và đầu tư: chi phí vốn tăng cộng chi phí đầu vào cao → doanh nghiệp thu hẹp sản xuất, hoãn đầu tư.", "Sản lượng: giảm trong ngắn hạn.", "Tổng cầu: giảm (đây là mục tiêu chính của thắt chặt).", "Tổng cung: lạm phát chi phí đẩy đã làm tổng cung giảm từ trước; thắt chặt không làm tổng cung tăng lại, ngắn hạn còn làm chi phí vốn tăng; dài hạn giá ổn định giúp sản xuất phục hồi.", "Việc làm: giảm, thất nghiệp tăng (đánh đổi giữa lạm phát và tăng trưởng).", "Kết luận: vì nguyên nhân từ phía cung, chỉ dùng tiền tệ thì dễ rơi vào vừa lạm phát vừa suy giảm; cần phối hợp tài khóa (giảm thuế, phí xăng dầu, quỹ bình ổn giá) và hỗ trợ tín dụng cho sản xuất thiết yếu."],
       sg:"Liên hệ: năm 2022 giá xăng dầu tăng mạnh; Việt Nam giảm thuế bảo vệ môi trường với xăng dầu, NHNN tăng lãi suất điều hành 2 lần (tháng 9 và tháng 10) để giữ ổn định vĩ mô.", trap:"Đừng chỉ viết \"thắt chặt\". Phải nêu được thắt chặt làm giảm tổng cầu nhưng không chữa được nguyên nhân phía cung, nên cần phối hợp."}
  ]},
  {ch:"c6", title:"Chương 6", ly:[
    {t:"Khái niệm, các bộ phận cấu thành, vai trò của chính sách kinh tế đối ngoại", ch:6, ids:["F01","F02","F03"]},
    {t:"Các nguyên tắc của chính sách kinh tế đối ngoại", ch:6, a:["Nguyên tắc có đi có lại.","Nguyên tắc được ưu đãi nhất (tối huệ quốc).","Nguyên tắc hiệu quả kinh tế – xã hội.","Nguyên tắc bình đẳng dân tộc."]},
    {t:"Các công cụ cơ bản của chính sách kinh tế đối ngoại", ch:6, ids:["F06","F08"]},
    {t:"Chức năng của chính sách kinh tế đối ngoại", ch:6, a:["Chức năng khuyến khích.","Chức năng bảo hộ.","Chức năng phối hợp và điều chỉnh."]},
    {t:"Nội dung của chính sách kinh tế đối ngoại", add:1, ids:["F14"]}
  ], th:[
      {q:"Liên hệ thực tiễn (ví dụ dịch covid dẫn đến đứt gãy chuỗi cung ứng → tác động tiêu cực đến kinh tế của nhiều quốc gia) để phân tích nội dung của chính sách kinh tế đối ngoại và phân tích tác động của chính sách đối ngoại đến nền kinh tế (sản lượng, thu nhập của nền kinh tế, đầu tư và sản xuất, việc làm, thất nghiệp, xuất nhập khẩu, tỷ giá hối đoái, cán cân thương mại) → giúp nền kinh tế phục hồi.",
       a:["Bối cảnh: phong toả, đứt gãy chuỗi cung ứng → thiếu nguyên liệu, cước vận tải tăng, xuất nhập khẩu giảm, FDI chững lại, thất nghiệp tăng.", "Mục tiêu đặt ra: giữ và mở rộng thị trường, đa dạng hoá nguồn cung, thu hút nguồn lực bên ngoài, ổn định tỷ giá và cán cân thanh toán, phục hồi tăng trưởng.", "Chính sách ngoại thương: tận dụng các FTA (EVFTA, CPTPP, RCEP có hiệu lực từ 2022) để đa dạng hoá thị trường và nguồn nguyên liệu; giảm thuế nhập khẩu nguyên liệu, vật tư y tế; tạo thuận lợi thông quan; xúc tiến xuất khẩu.", "Chính sách đầu tư nước ngoài: ưu đãi thuế, đất đai, thủ tục để đón dòng FDI dịch chuyển chuỗi cung ứng; ưu tiên FDI công nghệ cao, công nghiệp hỗ trợ để tăng nội địa hoá, giảm phụ thuộc.", "Chính sách tỷ giá: điều hành linh hoạt, giữ ổn định để hỗ trợ xuất khẩu và cán cân thanh toán.", "Hợp tác quốc tế KH-CN: ngoại giao vắc-xin, chuyển giao công nghệ, chuyển đổi số.", "Tác động – sản lượng, thu nhập: chuỗi cung ứng nối lại → sản xuất phục hồi → GDP, thu nhập tăng.", "Tác động – đầu tư, sản xuất: FDI mới vào, công nghiệp hỗ trợ phát triển, năng lực sản xuất tăng.", "Tác động – việc làm, thất nghiệp: doanh nghiệp xuất khẩu và FDI tuyển dụng lại → việc làm tăng, thất nghiệp giảm.", "Tác động – xuất nhập khẩu, cán cân thương mại: kim ngạch tăng, giữ được xuất siêu.", "Tác động – tỷ giá: ngoại tệ từ xuất khẩu, FDI tăng → cung ngoại tệ dồi dào → tỷ giá ổn định.", "Hạn chế cần lưu ý: phụ thuộc vài thị trường lớn, nguyên liệu nhập khẩu, chuyển giá của FDI → tiếp tục đa dạng hoá, nâng nội địa hoá."],
       sg:"Liên hệ: dù chịu tác động Covid-19, tổng kim ngạch xuất nhập khẩu của Việt Nam năm 2022 vượt 730 tỷ USD và vẫn xuất siêu.", trap:"Đề yêu cầu cả hai phần: \"nội dung chính sách\" (mục tiêu, nguyên tắc, công cụ) và \"tác động\". Thiếu một phần sẽ mất điểm."}
  ]}
];
