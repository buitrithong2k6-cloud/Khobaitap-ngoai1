window.LESSON_DATA_STORE = window.LESSON_DATA_STORE || {};

const QUESTIONS_DATA = [
  {
    id: 1,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 1",
    isTrap: false,
    errataNote: null,
    question: "Viêm phúc mạc là tình trạng viêm của:",
    options: [
      "Lá thành và lá tạng",
      "Dạ dày",
      "Túi mật",
      "Ruột thừa"
    ],
    correctIndex: 0,
    optionExplanations: [
      "Đúng: Viêm phúc mạc là tiến trình viêm nhiễm ảnh hưởng đến các lá phúc mạc (lá thành và lá tạng).",
      "Sai: Viêm dạ dày chỉ khu trú ở niêm mạc hoặc thành dạ dày, chưa lan ra thanh mạc và ổ bụng.",
      "Sai: Viêm túi mật là tổn thương tại cơ quan đường mật, chỉ gây viêm phúc mạc khi thấm mật hoặc hoại tử thủng.",
      "Sai: Viêm ruột thừa là nguyên nhân hay gặp nhất dẫn đến viêm phúc mạc thứ phát chứ không phải định nghĩa bệnh."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Đại cương, tr. 74): Viêm phúc mạc là một tiến trình viêm nhiễm ảnh hưởng đến các lá phúc mạc (gồm lá thành lót mặt trong thành bụng và lá tạng bao phủ các nội tạng) do nhiều tác nhân gây bệnh khác nhau."
  },
  {
    id: 2,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 2",
    isTrap: false,
    errataNote: null,
    question: "Nguyên nhân thường gặp của viêm phúc mạc sau mổ?",
    options: [
      "Không tuân thủ tuyệt đối khâu vô trùng",
      "Để sót dị vật, mủ, máu, chất bẩn trong xoang bụng",
      "Bục hay xì đường khâu",
      "Dẫn lưu không hiệu quả sau mổ"
    ],
    correctIndex: 2,
    optionExplanations: [
      "Sai: Không tuân thủ vô trùng có thể gây viêm phúc mạc sau mổ nhưng thực tế lâm sàng ít gặp.",
      "Sai: Để sót dị vật, mủ, máu bẩn có thể xảy ra nhưng không phải nguyên nhân thường gặp nhất.",
      "Đúng: Bục hay xì đường khâu (miệng nối ống tiêu hóa) là nguyên nhân hàng đầu đe dọa mọi phẫu thuật viên.",
      "Sai: Dẫn lưu kém là yếu tố làm nặng thêm ổ tụ dịch chứ không phải nguyên nhân nguyên phát thường gặp nhất."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Mục 9.3.5 Phẫu thuật trong xoang bụng, tr. 77–78): Trong các nguyên nhân gây viêm phúc mạc sau mổ, nguyên nhân do không tuân thủ khâu vô trùng thường ít gặp; nguyên nhân thường gặp và là mối đe dọa lớn nhất cho mọi phẫu thuật viên chính là bục hay xì đường khâu."
  },
  {
    id: 3,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 3",
    isTrap: false,
    errataNote: null,
    question: "Nguyên nhân thường gây viêm phúc mạc tiểu khung:",
    options: [
      "Vỡ u trực tràng",
      "Vỡ áp-xe phần phụ",
      "Thủng hồi tràng",
      "Hoại tử túi thừa đại tràng sigma"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Sai: Vỡ u trực tràng ít gặp hơn và thường gây viêm phúc mạc phân toàn thể nặng nề.",
      "Đúng: Viêm phần phụ do áp-xe tai vòi vỡ thường khu trú ở vùng chậu gây viêm phúc mạc tiểu khung.",
      "Sai: Thủng hồi tràng do thương hàn thường đổ dịch ruột non tự do gây viêm phúc mạc toàn thể.",
      "Sai: Hoại tử thủng túi thừa đại tràng sigma thường gây viêm phúc mạc toàn thể do phân."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Mục 9.3.3.2 Từ tử cung và phần phụ, tr. 77): Viêm phần phụ do áp-xe tai vòi vỡ là nguyên nhân điển hình thường chỉ gây viêm phúc mạc khu trú ở vùng chậu (viêm phúc mạc tiểu khung)."
  },
  {
    id: 4,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 4",
    isTrap: true,
    errataNote: "Bẫy kinh điển đề MinMin: Đề gốc gài phương án C ('Giảm đau sớm ngay sau nhập viện') để đánh lừa thí sinh chọn D ('Tất cả đúng'). Thực tế ngoại khoa chống chỉ định dùng thuốc giảm đau sớm khi chưa chẩn đoán xác định vì làm lu mờ triệu chứng co cứng thành bụng và cảm ứng phúc mạc (Mục 9.6, tr. 81). Hồi sức truyền dịch cung cấp năng lượng (A) mới là nguyên tắc cốt lõi ban đầu.",
    question: "Nguyên tắc điều trị ban đầu viêm phúc mạc:",
    options: [
      "Truyền dịch cung cấp năng lượng",
      "Kháng sinh",
      "Giảm đau sớm ngay sau nhập viện",
      "Tất cả đúng"
    ],
    correctIndex: 0,
    optionExplanations: [
      "Đúng: Hồi sức tích cực bằng truyền dịch, bù điện giải và cung cấp năng lượng là bước xử trí ban đầu cốt lõi.",
      "Sai: Kháng sinh cần phối hợp nhưng trong đề thi này mục tiêu ưu tiên hồi sức chống sốc và dinh dưỡng ban đầu.",
      "Sai: Cấm dùng thuốc giảm đau sớm khi chưa xác định chẩn đoán vì làm che lấp triệu chứng thực thể.",
      "Sai: Vì phương án C sai nguyên tắc ngoại khoa nên không thể chọn 'Tất cả đúng'."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Mục 9.6 tr. 81 & Mục 9.7.1 Điều trị nội khoa tr. 82): Nguyên tắc điều trị nội khoa ban đầu nhằm hồi sức đề phòng/chống sốc tuần hoàn, hô hấp, tiết niệu, cung cấp năng lượng và giảm nhiễm trùng. Tuyệt đối tránh dùng thuốc giảm đau sớm trước khi có chẩn đoán xác định vì sẽ che lấp dấu hiệu co cứng thành bụng."
  },
  {
    id: 5,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 5",
    isTrap: false,
    errataNote: null,
    question: "Vi khuẩn gây ra viêm phúc mạc thứ phát thường gặp nhất là:",
    options: [
      "Staphylococcus spp.",
      "Streptococcus spp.",
      "Entamoeba histolytica",
      "Enterobacteriaceae (E. coli)"
    ],
    correctIndex: 3,
    optionExplanations: [
      "Sai: Tụ cầu (Staphylococcus) chủ yếu gây nhiễm trùng ngoài da, mô mềm hoặc liên quan ống thông.",
      "Sai: Liên cầu (Streptococcus) hay gặp trong viêm phúc mạc nguyên phát hoặc viêm tấy lan tỏa hơn.",
      "Sai: Entamoeba histolytica là ký sinh trùng amip gây áp-xe gan vỡ, không phải vi khuẩn thường gặp nhất.",
      "Đúng: Trực khuẩn đường ruột họ Enterobacteriaceae (điển hình là E. coli) là tác nhân phổ biến nhất."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Đại cương tr. 74 & Mục 9.2.3 Các yếu tố ảnh hưởng tr. 75–76): Phần lớn viêm phúc mạc ngoại khoa là viêm phúc mạc thứ phát do ổ nhiễm trùng đường tiêu hóa, với vi trùng sinh mủ thường gặp nhất là E. coli (thuộc họ Enterobacteriaceae)."
  },
  {
    id: 6,
    category: "minmin",
    sourceLabel: "MinMin gốc • Gộp Câu 6 & 50",
    isTrap: false,
    errataNote: "Câu hỏi này đã được gộp chuẩn hóa từ Câu 6 ('Thủng dạ dày') và Câu 50 ('Thủng tạng rỗng') trong bộ đề MinMin gốc vì cùng bản chất bệnh lý.",
    question: "Nguyên nhân gây đau bụng đột ngột, đau liên tục, dữ dội vùng thượng vị là:",
    options: [
      "Viêm ruột thừa cấp",
      "Tắc ruột do dính",
      "Áp xe dưới hoành",
      "Thủng dạ dày - tá tràng (thủng tạng rỗng)"
    ],
    correctIndex: 3,
    optionExplanations: [
      "Sai: Viêm ruột thừa cấp thường khởi phát đau âm ỉ vùng thượng vị/quanh rốn rồi khu trú hố chậu phải.",
      "Sai: Tắc ruột do dính đặc trưng bởi cơn đau quặn bụng từng cơn, không phải đau liên tục dữ dội như dao đâm.",
      "Sai: Áp-xe dưới hoành thường diễn tiến bán cấp sau mổ hoặc sau nhiễm trùng ổ bụng kèm sốt dao động.",
      "Đúng: Thủng ổ loét dạ dày - tá tràng làm dịch vị/dịch mật tràn đột ngột gây đau thượng vị dữ dội như dao đâm."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 6 tr. 51 & Bài 9 Mục 9.3.1.2 tr. 76): Thủng dạ dày - tá tràng (nguyên nhân đứng hàng thứ hai gây viêm phúc mạc thứ phát) khởi phát bằng cơn đau đột ngột, dữ dội như dao đâm vùng thượng vị, liên tục và kèm bụng co cứng như gỗ, không tham gia nhịp thở."
  },
  {
    id: 7,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 7",
    isTrap: false,
    errataNote: null,
    question: "Bệnh lý thường gây biểu hiện \"bụng không thở\" rõ:",
    options: [
      "Viêm ruột thừa cấp",
      "Viêm phúc mạc do thủng dạ dày - tá tràng",
      "Viêm túi mật mạn",
      "Viêm đường mật do sỏi ống mật chủ"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Sai: Viêm ruột thừa cấp giai đoạn đầu khu trú ở hố chậu phải nên thành bụng vẫn di động theo nhịp thở.",
      "Đúng: Thủng dạ dày - tá tràng gây kích thích phúc mạc dữ dội toàn ổ bụng làm bụng không thở rõ nhất.",
      "Sai: Viêm túi mật mạn tính không gây kích thích phúc mạc cấp tính nên thành bụng di động bình thường.",
      "Sai: Viêm đường mật chủ yếu biểu hiện tam chứng Charcot, ít khi gây co cứng làm bụng bất động hoàn toàn."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 6, Mục 6.4.1.1 Bụng không thở, tr. 51): Bụng không thở biểu hiện một tình trạng viêm phúc mạc do phúc mạc bị kích thích tăng cảm giác đau khi thành bụng di động, và dấu hiệu này thể hiện rõ nhất trong thủng dạ dày - tá tràng."
  },
  {
    id: 8,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 8",
    isTrap: false,
    errataNote: null,
    question: "Bệnh nhân nam, 24 tuổi vào viện vì đau hố chậu phải kèm ói, bệnh nhân có sốt 38,5°C và mạch nhanh 120 lần/phút, ấn rất đau vùng hố chậu phải và đề kháng. Triệu chứng cơ năng là:",
    options: [
      "Đau hố chậu phải và ói",
      "Đau hố chậu phải và sốt",
      "Ấn đau hố chậu phải và sốt",
      "Sốt và mạch nhanh"
    ],
    correctIndex: 0,
    optionExplanations: [
      "Đúng: Đau bụng (hố chậu phải) và nôn ói là cảm giác chủ quan người bệnh khai báo (triệu chứng cơ năng).",
      "Sai: Sốt 38,5°C đo được bằng nhiệt kế thuộc nhóm triệu chứng toàn thân, không phải triệu chứng cơ năng.",
      "Sai: Ấn đau hố chậu phải là triệu chứng thực thể khi thầy thuốc khám, còn sốt là triệu chứng toàn thân.",
      "Sai: Sốt và mạch nhanh 120 lần/phút đều là các dấu hiệu sinh tồn thuộc nhóm triệu chứng toàn thân."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 1 & Bài 9 Mục 9.4.1): Triệu chứng cơ năng là những cảm giác chủ quan bệnh nhân tự cảm nhận và kể lại (đau hố chậu phải, buồn nôn/ói); sốt và mạch nhanh thuộc triệu chứng toàn thân; ấn đau và đề kháng thành bụng thuộc triệu chứng thực thể."
  },
  {
    id: 9,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 9",
    isTrap: false,
    errataNote: null,
    question: "Chức năng cơ học của lá phúc mạc là:",
    options: [
      "Cung cấp chất dinh dưỡng cho ổ bụng",
      "Giảm ma sát giữa các tạng trong ổ bụng",
      "Cung cấp oxy máu cho các tạng trong ổ bụng",
      "Bảo vệ các tạng trong ổ bụng"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Sai: Phúc mạc có chức năng trao đổi chất và hấp thu dịch chứ không phải nguồn cung cấp dinh dưỡng cho tạng.",
      "Đúng: Phúc mạc treo giữ các tạng và tiết lớp dịch mỏng giúp các tạng trượt lên nhau dễ dàng, giảm ma sát.",
      "Sai: Oxy máu được cung cấp qua hệ thống động mạch tạng (thân tạng, mạc treo tràng), không phải do lá phúc mạc.",
      "Sai: Bảo vệ và khu trú ổ nhiễm trùng (nhờ mạc nối lớn) được xếp riêng vào nhóm chức năng bảo vệ."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Mục 9.1.1 Chức năng cơ học, tr. 74): Lá phúc mạc treo các tạng vào thành bụng bằng mạc treo, mạc chằng, giữ các tạng với nhau và tiết dịch bôi trơn giúp giảm ma sát khi các tạng nhu động trượt lên nhau."
  },
  {
    id: 10,
    category: "minmin",
    sourceLabel: "MinMin gốc • Gộp Câu 10 & 21",
    isTrap: false,
    errataNote: "Gộp từ Câu 10 ('Schotkin-Blumberg') và Câu 21 ('Tchotkin-Blumberg') trong đề MinMin gốc.",
    question: "Khám bệnh nhân viêm phúc mạc để tìm dấu hiệu Schotkin-Blumberg (Tchotkin-Blumberg) cần để bệnh nhân ở tư thế:",
    options: [
      "Nằm ngửa",
      "Nằm nghiêng về bên không đau",
      "Nằm ngửa co hai chân",
      "Nằm nghiêng co hai chân và gối cao đầu"
    ],
    correctIndex: 2,
    optionExplanations: [
      "Sai: Nằm ngửa duỗi thẳng hai chân làm căng cơ thẳng bụng, dễ gây nhầm lẫn khi sờ tìm phản ứng dội.",
      "Sai: Nằm nghiêng chỉ áp dụng khi cần gõ đục vùng thấp hay khám hậu môn trực tràng, không dùng tìm dấu Blumberg.",
      "Đúng: Tư thế nằm ngửa, đầu gối cao, hai chân co, bàn chân đặt trên giường giúp thành bụng mềm tối đa.",
      "Sai: Tư thế nằm nghiêng co chân thường dùng để giảm đau tạm thời chứ không phải tư thế chuẩn khám bụng."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 6, Mục 6.3.1 Tư thế bệnh nhân, tr. 51): Khi khám bụng ngoại khoa và tìm dấu hiệu phản ứng dội (Schotkin-Blumberg), bệnh nhân cần nằm ngửa trên giường, đầu gối cao, hai chân co, mặt gan bàn chân đặt trên mặt giường để thành bụng mềm tối đa."
  },
  {
    id: 11,
    category: "minmin",
    sourceLabel: "MinMin gốc • Gộp Câu 11, 15 & 36",
    isTrap: false,
    errataNote: "Gộp từ Câu 11, Câu 15 và Câu 36 trong bộ đề MinMin gốc (cùng hỏi triệu chứng thực thể giá trị nhất của viêm phúc mạc).",
    question: "Triệu chứng thực thể quan trọng nhất, có giá trị cao nhất để chẩn đoán viêm phúc mạc là:",
    options: [
      "Bụng chướng",
      "Co cứng thành bụng",
      "Cảm ứng phúc mạc",
      "Gõ đục vùng thấp"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Sai: Bụng chướng gặp trong nhiều bệnh lý khác như tắc ruột cơ học, liệt ruột cơ năng hoặc xơ gan cổ trướng.",
      "Đúng: Co cứng thành bụng là triệu chứng quan trọng nhất, đặc hiệu nhất để quyết định chẩn đoán viêm phúc mạc.",
      "Sai: Cảm ứng phúc mạc rất có giá trị nhưng chủ yếu thay thế khi thành bụng yếu (người già, trẻ em, đến trễ).",
      "Sai: Gõ đục vùng thấp chỉ xuất hiện khi lượng dịch tự do ổ bụng nhiều và không phân biệt được dịch báng hay mủ."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Mục 9.4.1.4 Co cứng thành bụng và cảm ứng PM, tr. 78): 'Co cứng thành bụng: Là triệu chứng quan trọng nhất, đặc hiệu nhất của viêm phúc mạc, là triệu chứng để quyết định chẩn đoán.'"
  },
  {
    id: 12,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 12",
    isTrap: false,
    errataNote: null,
    question: "Người bị viêm phúc mạc có triệu chứng toàn thân là:",
    options: [
      "Sốt nhẹ, môi khô, mạch chậm",
      "Sốt cao, môi khô, mạch chậm",
      "Sốt nhẹ, lừ đừ, mạch nhanh",
      "Sốt cao, lừ đừ, mạch nhanh"
    ],
    correctIndex: 3,
    optionExplanations: [
      "Sai: Viêm phúc mạc gây nhiễm trùng nhiễm độc nặng nên sốt cao và mạch nhanh chứ không sốt nhẹ, mạch chậm.",
      "Sai: Triệu chứng đi kèm sốt cao là mạch nhanh (nhịp tim tăng theo thân nhiệt và tình trạng giảm thể tích), không mạch chậm.",
      "Sai: Sốt trong viêm phúc mạc thường sốt cao 39–40°C kèm rét run, không phải sốt nhẹ.",
      "Đúng: Biểu hiện hội chứng nhiễm trùng - nhiễm độc toàn thân rõ với sốt cao (39–40°C), vẻ mặt lừ đừ, môi khô, mạch nhanh."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Mục 9.4.1.7 Nhiễm trùng, tr. 79): Tình trạng nhiễm trùng bao giờ cũng có, biểu hiện bằng sốt cao thường 39–40°C, mạch nhanh, vẻ mặt lừ đừ nhiễm độc, môi khô, lưỡi bẩn, thở nhanh nông, hơi thở hôi."
  },
  {
    id: 13,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 13",
    isTrap: false,
    errataNote: null,
    question: "Xoang phúc mạc được chia ra:",
    options: [
      "Túi lớn ở trên mạc treo đại tràng ngang",
      "Túi nhỏ ở dưới gan",
      "Túi lớn được chia thành nhiều vùng: dưới hoành, rãnh đại tràng, giữa các quai ruột, tiểu khung",
      "Không câu nào đúng"
    ],
    correctIndex: 2,
    optionExplanations: [
      "Sai: Túi lớn trải rộng toàn bộ khoang bụng từ dưới cơ hoành xuống tận tiểu khung, không chỉ nằm trên mạc treo đại tràng ngang.",
      "Sai: Túi nhỏ (hậu cung mạc nối) nằm ở phía sau dạ dày, không phải nằm ở dưới gan.",
      "Đúng: Xoang phúc mạc gồm túi nhỏ (hậu cung mạc nối) và túi lớn chia thành các khoang dưới hoành, rãnh đại tràng, giữa các quai ruột, tiểu khung.",
      "Sai: Vì phương án C mô tả chính xác phân khu giải phẫu của xoang phúc mạc."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9 tr. 74 & Bài 11 tr. 95): Xoang phúc mạc chia làm hai phần thông nhau qua lỗ Winslow là túi nhỏ (hậu cung mạc nối) và túi lớn. Túi lớn được chia thành các khoang: vùng dưới hoành (trái/phải), rãnh thành - đại tràng hai bên, vùng giữa các quai ruột và vùng tiểu khung (túi cùng Douglas)."
  },
  {
    id: 14,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 14",
    isTrap: false,
    errataNote: null,
    question: "CHỌN CÂU SAI. Để tránh tình trạng phản ứng thành bụng giả tạo do người khám gây nên thì:",
    options: [
      "Bàn tay người khám bệnh phải được làm ấm trước khi khám",
      "Áp sát toàn bộ bàn tay lên bụng",
      "Khám từ vùng bụng đau đến không đau",
      "So sánh tình trạng thành bụng bên đau và bên đối diện"
    ],
    correctIndex: 2,
    optionExplanations: [
      "Sai (Đúng kỹ thuật): Bàn tay lạnh đột ngột chạm vào da bụng khiến bệnh nhân giật mình gồng cơ tạo phản ứng giả.",
      "Sai (Đúng kỹ thuật): Áp sát lòng bàn tay nhẹ nhàng giúp phân bố lực đều, tránh dùng đầu ngón tay chọc đột ngột gây đau.",
      "Đúng (Câu SAI cần chọn): Phải khám từ vùng không đau trước rồi mới tiến dần đến vùng đau để tránh bệnh nhân gồng cơ phòng vệ.",
      "Sai (Đúng kỹ thuật): Luôn phải so sánh hai bên đối xứng để đánh giá chính xác trương lực cơ thành bụng."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 6, Mục 6.4.2 Sờ nắn, tr. 53–54): Nguyên tắc sờ nắn bụng ngoại khoa là phải làm ấm bàn tay, áp sát lòng bàn tay nhẹ nhàng và luôn khám từ vùng bụng không đau đến vùng đau. Nếu khám ngay vào chỗ đau sẽ kích thích bệnh nhân gồng cơ chủ ý gây phản ứng thành bụng giả tạo."
  },
  {
    id: 15,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 16",
    isTrap: false,
    errataNote: null,
    question: "Chọn phát biểu SAI về viêm phúc mạc thứ phát:",
    options: [
      "Chiếm tỷ lệ cao nhất",
      "Nguyên nhân rất đa dạng",
      "Các tạng trong ổ bụng không có thương tổn",
      "Điều trị phải bằng ngoại khoa"
    ],
    correctIndex: 2,
    optionExplanations: [
      "Sai (Phát biểu đúng): Viêm phúc mạc thứ phát chiếm đại đa số các trường hợp viêm phúc mạc ngoại khoa.",
      "Sai (Phát biểu đúng): Nguyên nhân rất phong phú từ đường tiêu hóa, gan mật, phụ khoa đến chấn thương, sau mổ.",
      "Đúng (Phát biểu SAI cần chọn): Trong VPM thứ phát luôn có ổ thương tổn/thủng/vỡ tại các tạng trong hoặc sau phúc mạc; không có thương tổn tạng là VPM nguyên phát.",
      "Sai (Phát biểu đúng): Nguyên tắc điều trị VPM thứ phát cấp tính bắt buộc phải phẫu thuật loại bỏ nguyên nhân kết hợp hồi sức nội khoa."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Đại cương tr. 74 & Mục 9.3 Nguyên nhân tr. 76): Viêm phúc mạc thứ phát chiếm tỷ lệ cao nhất, bắt nguồn từ một ổ nhiễm trùng hoặc vỡ/thủng các tạng trong ổ bụng. Ngược lại, viêm phúc mạc nguyên phát mới là loại không có tổn thương thực thể các tạng trong ổ bụng."
  },
  {
    id: 16,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 17",
    isTrap: true,
    errataNote: "Bẫy phân loại vi khuẩn: Thí sinh dễ nhầm viêm phúc mạc ruột thừa là do 'vi khuẩn đặc hiệu' (C) vì có tên cơ quan cụ thể. Trong ngoại khoa, vi khuẩn đặc hiệu chỉ các tác nhân chuyên biệt như vi trùng lao (Mycobacterium tuberculosis), lậu cầu; còn viêm phúc mạc ruột thừa do hệ tạp khuẩn đường ruột thông thường (E. coli, Bacteroides fragilis) nên xếp vào nhóm vi khuẩn không đặc hiệu (B).",
    question: "Viêm phúc mạc ruột thừa được xếp vào:",
    options: [
      "Viêm phúc mạc tiên phát",
      "Viêm phúc mạc do vi khuẩn không đặc hiệu",
      "Viêm phúc mạc do vi khuẩn đặc hiệu",
      "Viêm phúc mạc hạt"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Sai: Viêm phúc mạc tiên phát (nguyên phát) thường do vi khuẩn theo đường máu/bạch huyết ở bệnh nhân xơ gan cổ trướng.",
      "Đúng: Viêm phúc mạc ruột thừa là VPM thứ phát do các vi khuẩn sinh mủ đường ruột thông thường (E. coli, B. fragilis).",
      "Sai: Viêm phúc mạc do vi khuẩn đặc hiệu chỉ các tác nhân đặc thù như trực khuẩn lao hoặc lậu cầu.",
      "Sai: Viêm phúc mạc hạt là phản ứng u hạt mạn tính do dị vật (bột talc găng tay, chỉ phẫu thuật), không phải do ruột thừa vỡ."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, tr. 74–76): Xét theo tác nhân vi sinh, viêm phúc mạc ruột thừa thuộc nhóm viêm phúc mạc thứ phát do các vi khuẩn sinh mủ đường ruột không đặc hiệu (như E. coli, Bacteroides fragilis) tràn vào xoang bụng khi ruột thừa viêm hoại tử vỡ."
  },
  {
    id: 17,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 18",
    isTrap: false,
    errataNote: null,
    question: "Trường hợp viêm phúc mạc mà thương tổn bị các cơ quan lân cận bao bọc lại gọi là:",
    options: [
      "Viêm phúc mạc toàn thể",
      "Viêm phúc mạc khu trú",
      "Viêm phúc mạc nguyên phát",
      "Viêm phúc mạc thứ phát"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Sai: Viêm phúc mạc toàn thể là tình trạng dịch bẩn và mủ lan tràn tự do khắp toàn bộ xoang phúc mạc.",
      "Đúng: Nhờ mạc nối lớn và các quai ruột đến khu trú bao bọc ổ mủ tại một vùng tạo thành viêm phúc mạc khu trú (áp-xe).",
      "Sai: Viêm phúc mạc nguyên phát là phân loại theo cơ chế nguồn gốc nhiễm khuẩn (không có thủng tạng).",
      "Sai: Viêm phúc mạc thứ phát chỉ nguồn gốc xuất phát từ tổn thương tạng, có thể diễn tiến thành khu trú hoặc toàn thể."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Mục 9.1.2 & 9.3.1.1, tr. 74–76): Phân loại theo mức độ lan tràn chia thành viêm phúc mạc khu trú và toàn thể. Khi cơ thể khu trú tốt (nhờ mạc nối lớn và các quai ruột lân cận bao bọc lại), mủ chỉ đọng tại một vùng (ví dụ áp-xe ruột thừa ở hố chậu phải) gọi là viêm phúc mạc khu trú."
  },
  {
    id: 18,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 19",
    isTrap: false,
    errataNote: null,
    question: "Tính chất đau của viêm phúc mạc, NGOẠI TRỪ:",
    options: [
      "Đau quặn bụng từng cơn kèm nôn",
      "Đau khắp bụng liên tục, tăng khi cử động",
      "Đau liên tục khiến bệnh nhân nằm im không dám xoay trở",
      "Đau khởi phát tại vùng tổn thương sau đó lan khắp bụng"
    ],
    correctIndex: 0,
    optionExplanations: [
      "Đúng (Triệu chứng NGOẠI TRỪ): Đau quặn từng cơn là tính chất điển hình của tắc ruột cơ học, không phải của viêm phúc mạc.",
      "Sai (Tính chất đúng của VPM): Phúc mạc lá thành bị kích thích gây đau liên tục, tăng lên khi ho, thở sâu hoặc cử động.",
      "Sai (Tính chất đúng của VPM): Bệnh nhân viêm phúc mạc có xu hướng nằm bất động để tránh làm căng phúc mạc gây đau chói.",
      "Sai (Tính chất đúng của VPM): Đau thường bắt đầu tại vị trí tạng tổn thương (thượng vị, hố chậu phải...) rồi lan khắp ổ bụng."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Mục 9.4.1.1 Đau bụng tr. 78 & Bài 14 tr. 120): Đau bụng trong viêm phúc mạc là đau liên tục, tăng khi đi lại, ho hoặc hít thở sâu khiến bệnh nhân nằm im không dám xoay trở. Ngược lại, đau quặn bụng từng cơn là đặc trưng của tắc ruột cơ học."
  },
  {
    id: 19,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 20",
    isTrap: false,
    errataNote: null,
    question: "Nguyên nhân chủ yếu gây viêm phúc mạc thứ phát là:",
    options: [
      "Đường thận niệu",
      "Sản phụ khoa",
      "Đường tiêu hóa",
      "Đường máu"
    ],
    correctIndex: 2,
    optionExplanations: [
      "Sai: Tổn thương hệ tiết niệu (vỡ bàng quang trong phúc mạc) chiếm tỷ lệ rất nhỏ.",
      "Sai: Nguyên nhân sản phụ khoa (áp-xe phần phụ vỡ, thủng tử cung) đứng sau nguyên nhân tiêu hóa.",
      "Đúng: Đại đa số viêm phúc mạc thứ phát xuất phát từ thủng hoặc hoại tử ống tiêu hóa (viêm ruột thừa, thủng dạ dày - tá tràng).",
      "Sai: Nhiễm khuẩn theo đường máu vào ổ bụng là cơ chế của viêm phúc mạc nguyên phát (tiên phát)."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Đại cương tr. 74 & Mục 9.3 Nguyên nhân tr. 76): 'Phần lớn viêm phúc mạc ngoại khoa là loại viêm phúc mạc thứ phát, cấp tính, thường do một ổ nhiễm trùng đường tiêu hóa' (như viêm ruột thừa vỡ, thủng dạ dày - tá tràng, thủng hồi tràng, hoại tử đại tràng)."
  },
  {
    id: 20,
    category: "minmin",
    sourceLabel: "MinMin gốc • Gộp Câu 22 & 42",
    isTrap: false,
    errataNote: "Gộp từ Câu 22 và Câu 42 trong đề MinMin gốc (trùng hoàn toàn nội dung).",
    question: "CHỌN CÂU SAI. Các cận lâm sàng giúp chẩn đoán viêm phúc mạc:",
    options: [
      "Siêu âm bụng",
      "X quang bụng đứng không chuẩn bị",
      "CT bụng",
      "Nội soi dạ dày"
    ],
    correctIndex: 3,
    optionExplanations: [
      "Sai (Có giá trị): Siêu âm bụng giúp phát hiện dịch tự do trong xoang bụng, ổ tụ dịch khu trú và quai ruột giãn.",
      "Sai (Có giá trị): X quang bụng đứng giúp tìm liềm hơi dưới hoành, bụng mờ đều, dấu hiệu Laurell.",
      "Sai (Có giá trị): CT scan bụng có độ nhạy và độ đặc hiệu cao nhất giúp xác định cả dịch tự do lẫn nguyên nhân gây VPM.",
      "Đúng (Câu SAI cần chọn): Nội soi dạ dày bơm hơi vào ống tiêu hóa nên chống chỉ định tuyệt đối khi nghi ngờ thủng tạng rỗng/VPM."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9 Mục 9.4.2 tr. 79–80 & Bài 15 tr. 135): Siêu âm, X quang bụng đứng không chuẩn bị và CT scan bụng là các phương tiện chẩn đoán hình ảnh giá trị. Nội soi đường tiêu hóa chống chỉ định khi có dấu hiệu viêm phúc mạc hoặc nghi ngờ thủng tạng rỗng vì làm hơi và dịch tiêu hóa tràn thêm vào ổ bụng."
  },
  {
    id: 21,
    category: "minmin",
    sourceLabel: "MinMin gốc • Gộp Câu 23, 44 & 66",
    isTrap: false,
    errataNote: "Gộp từ Câu 23, Câu 44 và Câu 66 trong bộ đề MinMin gốc (cùng một câu hỏi lặp lại 3 lần).",
    question: "Nguyên nhân nào KHÔNG gây viêm phúc mạc thứ phát:",
    options: [
      "Viêm phúc mạc do thủng ổ loét dạ dày - tá tràng",
      "Nhiễm trùng dịch báng",
      "Viêm phúc mạc ruột thừa",
      "Hoại tử ruột"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Sai (Là VPM thứ phát): Thủng ổ loét dạ dày - tá tràng đổ dịch vị vào ổ bụng gây viêm phúc mạc thứ phát.",
      "Đúng (Không phải VPM thứ phát): Nhiễm trùng dịch báng tự phát ở bệnh nhân xơ gan là viêm phúc mạc nguyên phát (tiên phát).",
      "Sai (Là VPM thứ phát): Viêm phúc mạc ruột thừa là nguyên nhân hàng đầu gây viêm phúc mạc thứ phát.",
      "Sai (Là VPM thứ phát): Hoại tử ruột do tắc mạch mạc treo hoặc thắt nghẹt làm vi khuẩn xuyên thành gây VPM thứ phát."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, tr. 74–76): Viêm phúc mạc thứ phát có ổ tổn thương nguyên phát tại tạng (thủng dạ dày, vỡ ruột thừa, hoại tử ruột). Nhiễm trùng dịch báng tự phát (SBP) trên nền xơ gan không có thủng tạng tiêu hóa nên được xếp vào viêm phúc mạc nguyên phát (tiên phát)."
  },
  {
    id: 22,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 24 (Lượng giá Câu 4)",
    isTrap: false,
    errataNote: null,
    question: "Triệu chứng SAI trong viêm phúc mạc:",
    options: [
      "Đau quặn từng cơn",
      "Bụng chướng, kém tham gia nhịp thở",
      "Cảm ứng phúc mạc",
      "Co cứng thành bụng"
    ],
    correctIndex: 0,
    optionExplanations: [
      "Đúng (Triệu chứng SAI): Viêm phúc mạc gây đau bụng liên tục, không đau quặn từng cơn như tắc ruột cơ học.",
      "Sai (Triệu chứng đúng): Liệt ruột cơ năng gây bụng chướng và kích thích phúc mạc làm bụng kém/không tham gia nhịp thở.",
      "Sai (Triệu chứng đúng): Ấn nhẹ thành bụng gây đau chói do lá phúc mạc bị viêm kích thích.",
      "Sai (Triệu chứng đúng): Co cứng thành bụng là dấu hiệu thực thể đặc hiệu nhất của viêm phúc mạc."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Câu hỏi lượng giá Câu 4, tr. 83 & Đáp án tr. 174): Đáp án đúng là A. Bệnh nhân viêm phúc mạc đau bụng liên tục và tăng khi cử động, không có tính chất đau quặn từng cơn."
  },
  {
    id: 23,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 25",
    isTrap: false,
    errataNote: null,
    question: "Nguyên nhân dẫn đến viêm phúc mạc sau mổ, NGOẠI TRỪ:",
    options: [
      "Không tuân thủ tuyệt đối khâu vô trùng",
      "Để sót dị vật, mủ, máu bẩn trong xoang bụng",
      "Bục hoặc xì đường khâu",
      "Dẫn lưu không hiệu quả sau mổ"
    ],
    correctIndex: 3,
    optionExplanations: [
      "Sai (Có nêu trong giáo trình): Vi phạm nguyên tắc vô trùng trong mổ có thể gây nhiễm khuẩn xoang bụng sau mổ.",
      "Sai (Có nêu trong giáo trình): Để sót dị vật (gạc), mủ, máu, chất bẩn là nguyên nhân trực tiếp gây viêm phúc mạc sau mổ.",
      "Sai (Có nêu trong giáo trình): Bục hoặc xì đường khâu/miệng nối là nguyên nhân nguy hiểm và phổ biến nhất.",
      "Đúng (Nguyên nhân NGOẠI TRỪ): Giáo trình liệt kê 3 nguyên nhân chính (A, B, C), không xem dẫn lưu kém là nguyên nhân gây VPM sau mổ."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Mục 9.3.5 Phẫu thuật trong xoang bụng, tr. 77–78): Giáo trình nêu rõ 3 nguyên nhân của viêm phúc mạc sau mổ gồm: (1) Không tuân thủ tuyệt đối khâu vô trùng; (2) Để sót dị vật, mủ, máu, chất bẩn trong xoang bụng; (3) Do bục hay xì đường khâu."
  },
  {
    id: 24,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 26",
    isTrap: false,
    errataNote: null,
    question: "Các đối tượng khi thăm khám khó phát hiện dấu co cứng thành bụng, NGOẠI TRỪ:",
    options: [
      "Bệnh nhân viêm phúc mạc đến sớm",
      "Phụ nữ mới sanh",
      "Người lớn tuổi",
      "Trẻ em"
    ],
    correctIndex: 0,
    optionExplanations: [
      "Đúng (Đối tượng NGOẠI TRỪ): Bệnh nhân trẻ/trung niên đến sớm có cơ thành bụng khỏe nên dấu co cứng thể hiện rõ rệt nhất.",
      "Sai (Khó phát hiện co cứng): Phụ nữ mới sanh có thành bụng nhão, yếu nên thường chỉ thấy cảm ứng phúc mạc.",
      "Sai (Khó phát hiện co cứng): Người lớn tuổi cơ thành bụng teo yếu nên phản xạ co cứng rất mờ nhạt.",
      "Sai (Khó phát hiện co cứng): Trẻ em thành bụng mỏng yếu và khó hợp tác khi thăm khám."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Mục 9.4.1.4, tr. 78): 'Ở bệnh nhân có thành bụng mỏng, yếu (trẻ em, người già, phụ nữ mới sanh) hoặc ở bệnh nhân viêm phúc mạc đến trễ, dấu hiệu co cứng thành bụng không rõ rệt, lúc này dấu hiệu cảm ứng PM rõ rệt hơn.' Bệnh nhân đến sớm (thành bụng bình thường) sẽ có co cứng rõ."
  },
  {
    id: 25,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 27",
    isTrap: true,
    errataNote: "Bẫy từ ngữ tuyệt đối hóa: Phương án A khẳng định 'Có co cứng thành bụng đồng nghĩa với có viêm phúc mạc' là SAI. Theo Mục 9.6 (tr. 81–82), các tổn thương ngoài phúc mạc như ổ máu tụ ngoài phúc mạc, gãy xương sườn ở bờ sườn, gãy xương chậu không tổn thương tạng cũng có thể gây đau bụng và co cứng cơ thành bụng phản xạ.",
    question: "Câu nào sau đây là KHÔNG chính xác:",
    options: [
      "Có co cứng thành bụng đồng nghĩa với có viêm phúc mạc",
      "Co cứng thành bụng là triệu chứng đặc hiệu của viêm phúc mạc",
      "Dấu hiệu Tchotkin-Blumberg là cách dùng để tìm cảm ứng phúc mạc",
      "Dấu hiệu Tchotkin-Blumberg còn gặp trong tắc ruột, báng bụng cấp tính không phải viêm phúc mạc"
    ],
    correctIndex: 0,
    optionExplanations: [
      "Đúng (Câu KHÔNG chính xác): Gãy xương sườn thấp, gãy xương chậu hoặc tụ máu sau phúc mạc cũng gây co cứng thành bụng mà không viêm phúc mạc.",
      "Sai (Phát biểu chính xác): Co cứng thành bụng là dấu hiệu thực thể đặc hiệu nhất của viêm phúc mạc (tr. 78).",
      "Sai (Phát biểu chính xác): Dấu hiệu Tchotkin-Blumberg (phản ứng dội) được dùng để đánh giá tình trạng kích thích/cảm ứng phúc mạc.",
      "Sai (Phát biểu chính xác): Căng giãn đột ngột phúc mạc trong tắc ruột hoặc báng bụng căng nhanh cũng có thể gây dương tính giả."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Mục 9.6 Chẩn đoán nguyên nhân và chẩn đoán phân biệt, tr. 81–82): Không phải mọi trường hợp co cứng thành bụng đều là viêm phúc mạc. Ổ máu tụ ngoài phúc mạc, gãy xương sườn ở bờ sườn hoặc gãy xương chậu không có tổn thương tạng cũng gây co cứng cơ thành bụng (nhưng thăm trực tràng không đau túi cùng Douglas)."
  },
  {
    id: 26,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 28",
    isTrap: false,
    errataNote: null,
    question: "Để chẩn đoán xác định viêm phúc mạc, triệu chứng thực thể nào sau đây là quan trọng nhất:",
    options: [
      "Co cứng thành bụng hoặc cảm ứng phúc mạc",
      "Bụng chướng, gõ đục vùng thấp",
      "Sốt cao, môi khô, vẻ mặt lừ đừ",
      "Nôn khan nhiều lần"
    ],
    correctIndex: 0,
    optionExplanations: [
      "Đúng: Sự hiện diện của co cứng thành bụng (hoặc cảm ứng phúc mạc ở người thành bụng yếu/đến trễ) quyết định chẩn đoán.",
      "Sai: Bụng chướng và gõ đục vùng thấp chỉ phản ánh tình trạng liệt ruột và dịch tự do, không đặc hiệu cho VPM.",
      "Sai: Sốt cao, môi khô, lừ đừ là hội chứng nhiễm trùng toàn thân, không phải triệu chứng thực thể tại bụng.",
      "Sai: Nôn khan là triệu chứng cơ năng do kích thích phúc mạc, không dùng để chẩn đoán xác định."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Mục 9.4.1.4 & 9.5.1, tr. 78–80): Co cứng thành bụng (ở người khỏe đến sớm) hoặc cảm ứng phúc mạc (ở người già, trẻ em, phụ nữ mới sanh, đến trễ) là triệu chứng thực thể quan trọng nhất để quyết định chẩn đoán xác định viêm phúc mạc."
  },
  {
    id: 27,
    category: "minmin",
    sourceLabel: "MinMin gốc • Gộp Câu 29, 35, 54 & Lượng giá Câu 5",
    isTrap: true,
    errataNote: "Câu bẫy kinh điển (Lượng giá Câu 5, tr. 83): Nhiều sinh viên chọn nhầm D ('Tất cả đều đúng') vì thấy C ghi 'Bệnh nhân là phụ nữ'. Thực tế trong giáo trình (tr. 78) chỉ ghi 'phụ nữ mới sanh' (thành bụng nhão), còn phụ nữ bình thường hoặc bệnh nhân trẻ đến sớm trước 24h (A) thì cơ thành bụng khỏe nên sẽ có dấu hiệu co cứng thành bụng rõ rệt!",
    question: "Trong viêm phúc mạc, cảm ứng phúc mạc có thể xuất hiện thay vì co cứng thành bụng trong trường hợp nào?",
    options: [
      "Bệnh nhân trẻ đến sớm trước 24h",
      "Bệnh nhân già thành bụng yếu",
      "Bệnh nhân là phụ nữ",
      "Tất cả đều đúng"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Sai: Bệnh nhân trẻ đến sớm trước 24h có trương lực cơ tốt nên dấu hiệu co cứng thành bụng rất rõ rệt.",
      "Đúng: Người già cơ thành bụng teo yếu không đủ sức co cứng nên biểu hiện bằng dấu hiệu cảm ứng phúc mạc.",
      "Sai: Phụ nữ nói chung vẫn có cơ thành bụng bình thường; giáo trình chỉ nêu trường hợp 'phụ nữ mới sanh'.",
      "Sai: Vì cả phương án A và C đều không chính xác nên không thể chọn 'Tất cả đều đúng'."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Mục 9.4.1.4 tr. 78 & Câu hỏi lượng giá Câu 5 tr. 83, Đáp án tr. 174): Cảm ứng phúc mạc xuất hiện thay thế co cứng thành bụng ở các đối tượng có thành bụng mỏng, yếu như trẻ em, người già thành bụng yếu (B), phụ nữ mới sanh hoặc bệnh nhân viêm phúc mạc đến trễ."
  },
  {
    id: 28,
    category: "minmin",
    sourceLabel: "MinMin gốc • Gộp Câu 30 & 57",
    isTrap: false,
    errataNote: "Gộp từ Câu 30 và Câu 57 trong bộ đề MinMin gốc (trùng hoàn toàn nội dung).",
    question: "Cảm giác của phúc mạc là:",
    options: [
      "Phúc mạc tạng chịu trách nhiệm cảm giác đau khu trú, nhạy cảm với cảm giác sờ chạm",
      "Phúc mạc thành chịu trách nhiệm cảm giác đau khu trú, nhạy cảm rõ với cảm giác đau",
      "Mạc treo nhạy cảm đặc biệt với cảm giác nhiệt độ nóng lạnh",
      "Tất cả đều đúng"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Sai: Phúc mạc tạng do thần kinh thực vật chi phối nên đau mơ hồ, không nhạy cảm với sờ chạm hay cắt rạch.",
      "Đúng: Phúc mạc thành do thần kinh sống (thần kinh gian sườn) chi phối nên rất nhạy cảm với cảm giác đau khu trú rõ rệt.",
      "Sai: Phúc mạc và mạc treo không có thụ thể cảm nhận nhiệt độ nóng lạnh thuần túy.",
      "Sai: Vì chỉ có phương án B mô tả chính xác đặc điểm thần kinh cảm giác của phúc mạc thành."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Mục 9.4.1.1 Đau bụng, tr. 78): Phúc mạc tạng nhận chi phối từ hệ thần kinh thực vật (không nhạy cảm với cảm giác chạm/cắt, chỉ nhạy cảm với sự kéo căng hoặc thiếu máu). Phúc mạc thành nhận chi phối từ thần kinh sống (thần kinh gian sườn) nên rất nhạy cảm với cảm giác đau khu trú rõ rệt."
  },
  {
    id: 29,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 31",
    isTrap: false,
    errataNote: null,
    question: "Nguyên nhân viêm phúc mạc toàn thể thường do:",
    options: [
      "Ổ mủ nằm khu trú ở vùng thấp",
      "Viêm phúc mạc ruột thừa đến sớm",
      "Vỡ tạng rỗng không được khu trú lan tràn khắp ổ bụng",
      "Áp-xe gan do amip chưa vỡ"
    ],
    correctIndex: 2,
    optionExplanations: [
      "Sai: Ổ mủ khu trú ở vùng thấp là đặc điểm của viêm phúc mạc khu trú (áp-xe tiểu khung, áp-xe túi cùng Douglas).",
      "Sai: Viêm phúc mạc ruột thừa nếu được cơ thể bao bọc kịp thời sẽ khu trú tại hố chậu phải.",
      "Đúng: Vỡ tạng rỗng (thủng dạ dày, thủng ruột) cấp tính mà cơ thể không kịp khu trú sẽ tràn lan khắp ổ bụng thành VPM toàn thể.",
      "Sai: Áp-xe gan chưa vỡ nằm trong gan, chưa tràn ra xoang phúc mạc nên không gây viêm phúc mạc toàn thể."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Mục 9.3.1.1, tr. 76): Viêm phúc mạc toàn thể là hậu quả của tình trạng dịch tiêu hóa, mủ hoặc phân từ tạng rỗng bị thủng tràn ồ ạt vào xoang bụng mà hệ thống bảo vệ (mạc nối lớn, quai ruột) không kịp khu trú lại."
  },
  {
    id: 30,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 32",
    isTrap: false,
    errataNote: null,
    question: "Triệu chứng cơ năng thường gặp đầu tiên của viêm phúc mạc là:",
    options: [
      "Bí trung đại tiện",
      "Nôn ói",
      "Đau bụng",
      "Sốt cao"
    ],
    correctIndex: 2,
    optionExplanations: [
      "Sai: Bí trung đại tiện xuất hiện sau khi tình trạng liệt ruột cơ năng đã hình thành rõ.",
      "Sai: Nôn ói là triệu chứng cơ năng thường đi kèm nhưng xuất hiện sau hoặc cùng lúc với cơn đau bụng.",
      "Đúng: Đau bụng là triệu chứng cơ năng xuất hiện sớm nhất, bắt buộc phải có trong mọi trường hợp viêm phúc mạc.",
      "Sai: Sốt là triệu chứng toàn thân xuất hiện do nhiễm trùng, không phải triệu chứng cơ năng."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Mục 9.4.1.1 Đau bụng, tr. 78): Đau bụng là triệu chứng cơ năng khởi đầu sớm nhất, luôn luôn phải có trong bệnh cảnh lâm sàng của viêm phúc mạc (bắt đầu tại tạng tổn thương rồi lan khắp bụng)."
  },
  {
    id: 31,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 33",
    isTrap: false,
    errataNote: null,
    question: "Biểu hiện nào sau đây KHÔNG phải là triệu chứng của viêm phúc mạc:",
    options: [
      "Bụng di động theo nhịp thở",
      "Đau bụng liên tục",
      "Co cứng thành bụng",
      "Mạch nhanh, sốt cao"
    ],
    correctIndex: 0,
    optionExplanations: [
      "Đúng (Triệu chứng KHÔNG phải): Bệnh nhân viêm phúc mạc có biểu hiện 'bụng không thở' hoặc kém tham gia nhịp thở, không di động theo nhịp thở.",
      "Sai (Triệu chứng đúng): Đau bụng liên tục là triệu chứng cơ năng điển hình.",
      "Sai (Triệu chứng đúng): Co cứng thành bụng là triệu chứng thực thể đặc hiệu nhất.",
      "Sai (Triệu chứng đúng): Mạch nhanh và sốt cao là biểu hiện hội chứng nhiễm trùng toàn thân."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Mục 9.4.1.2 Bụng không tham gia nhịp thở, tr. 78): Khi phúc mạc bị viêm, động tác thở làm thành bụng di động cọ sát gây đau chói, do đó thành bụng kém hoặc không tham gia nhịp thở. Phương án A 'bụng di động theo nhịp thở' là sai."
  },
  {
    id: 32,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 34",
    isTrap: false,
    errataNote: null,
    question: "Đặc điểm của đau bụng trong viêm phúc mạc, NGOẠI TRỪ:",
    options: [
      "Đau đột ngột",
      "Đau liên tục",
      "Đau quặn từng cơn",
      "Đau tăng khi ho hoặc cử động"
    ],
    correctIndex: 2,
    optionExplanations: [
      "Sai (Đặc điểm đúng): Đau trong thủng tạng rỗng/VPM thường khởi phát đột ngột (như dao đâm).",
      "Sai (Đặc điểm đúng): Đau diễn tiến liên tục không có khoảng tỉnh như cơn đau quặn sỏi thận.",
      "Đúng (Đặc điểm NGOẠI TRỪ): Đau quặn từng cơn là tính chất của tắc ruột cơ học hoặc cơn đau quặn thận, không phải của viêm phúc mạc.",
      "Sai (Đặc điểm đúng): Mọi cử động làm căng phúc mạc (ho, hít thở sâu, xoay trở) đều làm cơn đau tăng vọt."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Mục 9.4.1.1 Đau bụng, tr. 78): Cơn đau trong viêm phúc mạc mang tính chất đau liên tục, tăng dần và tăng khi ho hoặc cử động, không có tính chất đau quặn từng cơn."
  },
  {
    id: 33,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 37",
    isTrap: false,
    errataNote: null,
    question: "Triệu chứng toàn thân của viêm phúc mạc giai đoạn trễ (sốc nhiễm trùng, suy kiệt):",
    options: [
      "Sốt cao 40°C, huyết áp tăng, mạch nhanh nhỏ",
      "Nhiệt độ hạ, huyết áp tụt, mạch nhanh nhẹ khó bắt, vã mồ hôi lạnh",
      "Sốt vừa, huyết áp bình thường, mạch rõ",
      "Không thay đổi so với giai đoạn sớm"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Sai: Sốt cao 40°C và huyết áp tăng thường ở giai đoạn đầu hoặc phản ứng bù trừ, không phải sốc nhiễm trùng trễ.",
      "Đúng: Giai đoạn trễ (sốc nhiễm trùng nặng) bệnh nhân chuyển sang hạ thân nhiệt (hoặc sốt cao dao động), huyết áp tụt kẹp, mạch nhanh nhỏ khó bắt, vã mồ hôi lạnh.",
      "Sai: Huyết áp bình thường và mạch rõ chỉ có ở giai đoạn nhẹ hoặc mới khởi phát.",
      "Sai: Tình trạng toàn thân diễn biến rất nặng, suy sụp nhanh chóng ở giai đoạn muộn."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Mục 9.4.1.7 Nhiễm trùng & Biến chứng sốc nhiễm trùng, tr. 79): Ở giai đoạn trễ, khi đã chuyển sang sốc nhiễm trùng và suy đa cơ quan, bệnh nhân có biểu hiện thân nhiệt hạ hoặc sốt cao, huyết áp tụt, mạch nhanh nhẹ khó bắt, da tái lạnh, vã mồ hôi lạnh, lơ mơ hoặc hôn mê."
  },
  {
    id: 34,
    category: "minmin",
    sourceLabel: "MinMin gốc • Gộp Câu 38 & 59",
    isTrap: false,
    errataNote: "Gộp từ Câu 38 và Câu 59 trong đề MinMin gốc (trùng hoàn toàn nội dung).",
    question: "Ý nghĩa của vị trí đau khởi phát đầu tiên và đau nhiều nhất trong viêm phúc mạc:",
    options: [
      "Chỉ điểm chính xác thời gian bị bệnh",
      "Gợi ý chẩn đoán nguyên nhân gây bệnh",
      "Xác định chính xác loại vi khuẩn gây bệnh",
      "Không có ý nghĩa trên lâm sàng"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Sai: Thời gian bị bệnh xác định dựa vào bệnh sử (tính từ lúc khởi phát đến lúc nhập viện), không dựa vào vị trí đau.",
      "Đúng: Vị trí đau bắt đầu (ví dụ thượng vị trong thủng dạ dày, hố chậu phải trong viêm ruột thừa) là chìa khóa gợi ý nguyên nhân.",
      "Sai: Loại vi khuẩn chỉ xác định qua cấy dịch mủ ổ bụng hoặc máu, không suy ra từ vị trí đau bụng.",
      "Sai: Vị trí khởi đầu cơn đau có giá trị định hướng nguyên nhân hàng đầu trong ngoại khoa tiêu hóa."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Mục 9.4.1.1 Đau bụng, tr. 78): Vị trí đau khởi phát đầu tiên và vùng đau nhiều nhất là dấu hiệu cực kỳ quan trọng giúp thầy thuốc định hướng và gợi ý chẩn đoán nguyên nhân gây viêm phúc mạc (ví dụ đau thượng vị lan tỏa gợi ý thủng dạ dày, đau hố chậu phải gợi ý viêm ruột thừa vỡ)."
  },
  {
    id: 35,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 39",
    isTrap: false,
    errataNote: null,
    question: "Triệu chứng thực thể nào sau đây KHÔNG thuộc hội chứng viêm phúc mạc:",
    options: [
      "Co cứng thành bụng",
      "Cảm ứng phúc mạc",
      "Đau nhói khi thăm trực tràng (túi cùng Douglas đau)",
      "Nhu động ruột tăng mạnh, âm sủi vang"
    ],
    correctIndex: 3,
    optionExplanations: [
      "Sai (Thuộc VPM): Co cứng thành bụng là triệu chứng thực thể đặc hiệu nhất của viêm phúc mạc.",
      "Sai (Thuộc VPM): Cảm ứng phúc mạc là biểu hiện kích thích phúc mạc ở thành bụng yếu.",
      "Sai (Thuộc VPM): Đau chói khi thăm túi cùng Douglas là dấu hiệu kinh điển khi dịch mủ đọng ở vùng thấp.",
      "Đúng (KHÔNG thuộc VPM): Viêm phúc mạc gây liệt ruột cơ năng nên nhu động ruột giảm hoặc mất hoàn toàn (bụng câm), không tăng mạnh."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Mục 9.4.1.5 Nhu động ruột, tr. 78–79): Viêm phúc mạc làm liệt ruột cơ năng, nghe bụng mất hoặc giảm hẳn âm ruột ('bụng câm'). Nhu động ruột tăng mạnh (âm thổi, tiếng óc ách) là đặc trưng của tắc ruột cơ học, không phải viêm phúc mạc."
  },
  {
    id: 36,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 41",
    isTrap: false,
    errataNote: null,
    question: "Dấu hiệu co cứng (đề kháng) thành bụng được hiểu là:",
    options: [
      "Co cơ thành bụng chủ ý và liên tục",
      "Co cơ thành bụng chủ ý khi ấn bụng",
      "Co cơ thành bụng tự động và liên tục",
      "Co cơ thành bụng tự động (ngoài ý muốn) khi ấn bụng"
    ],
    correctIndex: 3,
    optionExplanations: [
      "Sai: Co cơ chủ ý là bệnh nhân tự gồng bụng do sợ đau hoặc lạnh tay khám, sẽ biến mất khi đánh lạc hướng.",
      "Sai: Đề kháng/co cứng thực sự là phản xạ thần kinh tự động ngoài ý muốn của bệnh nhân, không phải chủ ý.",
      "Sai: Co cơ liên tục như tấm ván gặp trong co cứng toàn thể muộn, còn bản chất nghiệm pháp sờ nắn là cơ co tự động tăng lên khi tay ấn.",
      "Đúng: Là phản xạ co thắt tự động (ngoài ý muốn) của cơ thành bụng ngăn cản bàn tay thầy thuốc khi ấn sâu."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 6 tr. 54 & Bài 9 tr. 78): Co cứng/đề kháng thành bụng thực sự là phản xạ co cơ tự động, ngoài ý muốn của bệnh nhân xuất hiện hoặc tăng lên khi bàn tay thầy thuốc ấn xuống vùng phúc mạc đang bị viêm kích thích."
  },
  {
    id: 37,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 43",
    isTrap: false,
    errataNote: null,
    question: "Viêm phúc mạc do nguyên nhân nào mủ thường không có vi khuẩn ở giai đoạn đầu:",
    options: [
      "Thủng hồi tràng do thương hàn",
      "Viêm phúc mạc mật",
      "Áp xe gan do amip vỡ",
      "Không có trường hợp nào"
    ],
    correctIndex: 2,
    optionExplanations: [
      "Sai: Thủng hồi tràng thương hàn đổ dịch ruột non chứa vi khuẩn Salmonella và tạp khuẩn đường ruột gây nhiễm trùng ngay.",
      "Sai: Viêm phúc mạc mật luôn có vi khuẩn Gram âm, kỵ khí độc lực cao gây nhiễm trùng nhiễm độc nặng.",
      "Đúng: Mủ áp-xe gan do amip (màu sô-cô-la) bản chất là mô gan hoại tử vô khuẩn, sau khi vỡ mới bội nhiễm vi khuẩn.",
      "Sai: Vì áp-xe gan do amip vỡ có tính chất mủ vô khuẩn điển hình ở giai đoạn đầu."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Mục 9.3.2.1 Áp xe gan do amip, tr. 77): 'Mủ áp xe gan do amíp thường là vô khuẩn, nhưng sau đó sẽ bị bội nhiễm.'"
  },
  {
    id: 38,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 45",
    isTrap: false,
    errataNote: null,
    question: "Các bước điều trị ngoại khoa viêm phúc mạc là, CHỌN CÂU SAI:",
    options: [
      "Rửa bụng bằng nước muối sinh lý",
      "Đổ kháng sinh vào ổ bụng",
      "Giải quyết nguyên nhân",
      "Dẫn lưu ổ bụng"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Sai (Bước đúng): Làm sạch xoang bụng bằng rửa nước muối sinh lý ấm và hút sạch mủ, giả mạc.",
      "Đúng (Câu SAI cần chọn): Không đổ bột/dung dịch kháng sinh trực tiếp vào ổ bụng vì gây kích ứng hóa học và dính ruột; kháng sinh dùng đường toàn thân.",
      "Sai (Bước đúng): Loại bỏ nguyên nhân gây viêm phúc mạc (cắt ruột thừa, khâu lỗ thủng dạ dày...) là bước quan trọng nhất.",
      "Sai (Bước đúng): Đặt ống dẫn lưu tại các vùng thấp (Douglas, dưới gan, hố chậu) để thoát dịch tồn đọng sau mổ."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Mục 9.7.2 Điều trị ngoại khoa, tr. 82): Điều trị ngoại khoa gồm 3 bước: (1) Loại bỏ nguyên nhân của viêm phúc mạc; (2) Làm sạch xoang bụng (bằng nước muối sinh lý); (3) Dẫn lưu ổ bụng. Kháng sinh phải dùng đường tĩnh mạch toàn thân, không đổ trực tiếp vào ổ bụng."
  },
  {
    id: 39,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 46",
    isTrap: false,
    errataNote: null,
    question: "Nguyên nhân gây viêm phúc mạc sau mổ, CHỌN CÂU SAI:",
    options: [
      "Bóc tách cơ quan trong ổ bụng",
      "Nhiễm khuẩn ngay trong lúc mổ",
      "Không lấy hết chất bẩn trong khi mổ viêm phúc mạc",
      "Rò, xì miệng nối"
    ],
    correctIndex: 0,
    optionExplanations: [
      "Đúng (Câu SAI cần chọn): Thao tác bóc tách cơ quan đúng kỹ thuật, vô trùng là bước phẫu thuật bình thường, không gây viêm phúc mạc.",
      "Sai (Nguyên nhân đúng): Vi phạm vô trùng gây nhiễm khuẩn ngay trong lúc mổ là một trong 3 nguyên nhân được nêu.",
      "Sai (Nguyên nhân đúng): Để sót mủ, máu, chất bẩn trong xoang bụng gây tái phát/tiếp diễn viêm phúc mạc sau mổ.",
      "Sai (Nguyên nhân đúng): Bục, rò hay xì đường khâu miệng nối ống tiêu hóa là nguyên nhân thường gặp và nguy hiểm nhất."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Mục 9.3.5 Phẫu thuật trong xoang bụng, tr. 77–78): Ba nguyên nhân gây viêm phúc mạc sau mổ gồm vi phạm khâu vô trùng lúc mổ, để sót dị vật/mủ/máu/chất bẩn trong xoang bụng và bục hay xì đường khâu (miệng nối)."
  },
  {
    id: 40,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 47",
    isTrap: false,
    errataNote: null,
    question: "Nguyên tắc khi chẩn đoán viêm phúc mạc, CHỌN CÂU SAI:",
    options: [
      "X-quang bụng có hơi dưới hoành chỉ điểm nguyên nhân",
      "Chọc dò không ra dịch ta có thể loại trừ chẩn đoán viêm phúc mạc",
      "Không nên mất quá nhiều thời gian đi tìm nguyên nhân",
      "Vị trí đau khởi đầu và vùng đau nhiều nhất gợi ý cho chẩn đoán nguyên nhân"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Sai (Nguyên tắc đúng): Liềm hơi dưới hoành trên X quang bụng đứng chỉ điểm nguyên nhân thủng tạng rỗng đường tiêu hóa.",
      "Đúng (Câu SAI cần chọn): Chọc dò âm tính (không ra dịch) tuyệt đối không được loại trừ chẩn đoán vì dịch có thể ít hoặc khu trú.",
      "Sai (Nguyên tắc đúng): Khi đã xác định viêm phúc mạc cần mổ cấp cứu sớm, không trì hoãn quá lâu chỉ để tìm bằng được nguyên nhân.",
      "Sai (Nguyên tắc đúng): Nơi đau khởi phát và vùng co cứng nhiều nhất giúp định hướng vị trí mở bụng tiếp cận nguyên nhân."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 6 tr. 58, Bài 9 tr. 80–81 & Bài 11 tr. 99): Chọc dò ổ bụng chỉ có giá trị khi dương tính (hút ra mủ, máu, dịch tiêu hóa); khi chọc dò âm tính (không ra dịch) tuyệt đối không được loại trừ viêm phúc mạc."
  },
  {
    id: 41,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 48",
    isTrap: false,
    errataNote: null,
    question: "Đặc điểm cấu tạo và sinh lý bệnh của phúc mạc:",
    options: [
      "Là một màng có diện tích tương đương diện tích da",
      "Có khả năng trao đổi chất rất hiệu quả",
      "Khi bị viêm phúc mạc, mất nước tương đương với phỏng có diện tích 80%",
      "Tất cả đều đúng"
    ],
    correctIndex: 3,
    optionExplanations: [
      "Sai (Chưa đủ): Phúc mạc là màng thanh mạc rộng lớn với diện tích khoảng 1,7–2 m², tương đương diện tích da cơ thể.",
      "Sai (Chưa đủ): Phúc mạc hoạt động như màng bán thấm trao đổi nước, điện giải và hấp thu dịch rất mạnh.",
      "Sai (Chưa đủ): Khi viêm toàn bộ diện tích phúc mạc, lượng dịch thoát vào khoang thứ ba tương đương bỏng rộng 80% diện tích da.",
      "Đúng: Cả 3 đặc điểm về diện tích giải phẫu, khả năng trao đổi chất và mức độ mất dịch khi viêm đều chính xác."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Mục 9.1 Sinh lý lá phúc mạc, tr. 74): Phúc mạc có diện tích rất rộng (tương đương diện tích da cơ thể), khả năng hấp thu và trao đổi chất mạnh mẽ. Khi bị viêm toàn thể, tình trạng thoát dịch gây mất nước và điện giải nặng nề tương đương một trường hợp bỏng diện tích 80%."
  },
  {
    id: 42,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 49",
    isTrap: false,
    errataNote: null,
    question: "Điều trị ngoại khoa viêm phúc mạc cần phải thực hiện:",
    options: [
      "Giải quyết nguyên nhân, rửa bụng",
      "Rửa bụng, dẫn lưu",
      "Giải quyết nguyên nhân, dẫn lưu",
      "Giải quyết nguyên nhân, rửa bụng, dẫn lưu ổ bụng"
    ],
    correctIndex: 3,
    optionExplanations: [
      "Sai (Thiếu bước): Nếu không dẫn lưu ổ bụng, dịch tiết và vi khuẩn còn sót lại sẽ tạo áp-xe tồn lưu sau mổ.",
      "Sai (Thiếu bước): Nếu không giải quyết nguyên nhân (khâu lỗ thủng, cắt ruột thừa), dịch bẩn tiếp tục tràn vào ổ bụng.",
      "Sai (Thiếu bước): Bỏ qua bước rửa sạch xoang bụng sẽ để lại nhiều giả mạc, máu và mủ gây nhiễm độc kéo dài.",
      "Đúng: Tam giác nguyên tắc mổ viêm phúc mạc đầy đủ gồm 3 bước: Giải quyết nguyên nhân + Rửa sạch xoang bụng + Dẫn lưu ổ bụng."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Mục 9.7.2 Điều trị ngoại khoa, tr. 82): Điều trị ngoại khoa viêm phúc mạc bao gồm đầy đủ 3 bước: (1) Loại bỏ nguyên nhân của viêm phúc mạc; (2) Làm sạch xoang bụng; (3) Dẫn lưu ổ bụng."
  },
  {
    id: 43,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 51",
    isTrap: false,
    errataNote: null,
    question: "Rối loạn điện giải thường gặp trong viêm phúc mạc:",
    options: [
      "Tăng natri huyết, giảm kali huyết",
      "Tăng natri huyết, tăng kali huyết",
      "Giảm natri huyết, tăng kali huyết",
      "Giảm natri huyết, giảm kali huyết"
    ],
    correctIndex: 3,
    optionExplanations: [
      "Sai: Dịch thoát vào lòng ruột (liệt ruột) và xoang phúc mạc kéo theo cả ion Natri nên Natri máu giảm chứ không tăng.",
      "Sai: Bệnh nhân nôn ói, hút sonde dạ dày và ứ đọng dịch ruột làm mất cả Natri và Kali.",
      "Sai: Ở giai đoạn chưa suy thận vô niệu nặng, mất dịch tiêu hóa gây giảm Kali máu chứ không tăng Kali máu.",
      "Đúng: Thoát dịch vào khoang thứ ba, nôn ói và liệt ruột gây mất nước kèm giảm Natri huyết và giảm Kali huyết."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Mục 9.4.2 & 9.7.1, tr. 79–82): Do hiện tượng thoát dịch đẳng trương vào xoang phúc mạc, liệt ruột ứ đọng dịch trong lòng ruột và nôn ói, bệnh nhân viêm phúc mạc thường bị mất nước kèm rối loạn điện giải điển hình là giảm natri huyết và giảm kali huyết."
  },
  {
    id: 44,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 52",
    isTrap: false,
    errataNote: null,
    question: "Đau bụng trong viêm phúc mạc là:",
    options: [
      "Đau quanh rốn",
      "Đau thành từng cơn dữ dội",
      "Đau liên tục, bệnh nhân không dám ho hoặc cử động mạnh",
      "Đau âm ỉ nhè nhẹ"
    ],
    correctIndex: 2,
    optionExplanations: [
      "Sai: Đau quanh rốn mơ hồ là đau tạng thuần túy (giai đoạn đầu viêm ruột thừa hoặc tắc ruột non), chưa phải viêm phúc mạc.",
      "Sai: Đau thành từng cơn dữ dội (đau quặn) là triệu chứng đặc trưng của tắc ruột cơ học.",
      "Đúng: Kích thích lá phúc mạc thành gây đau liên tục, tăng vọt khi ho, thở sâu hoặc xoay trở khiến bệnh nhân nằm im.",
      "Sai: Đau âm ỉ nhè nhẹ thường gặp trong bệnh lý mạn tính, không phù hợp bệnh cảnh cấp cứu của viêm phúc mạc."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9 Mục 9.4.1.1 tr. 78 & Bài 14 Mục 14.1.1 tr. 120): Khi ổ viêm làm tổn thương phúc mạc, cơn đau mang tính chất đau liên tục và tăng lên rõ rệt khi đi lại, ho hoặc hít thở sâu, buộc bệnh nhân phải nằm yên một chỗ."
  },
  {
    id: 45,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 53",
    isTrap: false,
    errataNote: null,
    question: "Nhóm cận lâm sàng nào sau đây giúp chẩn đoán xác định viêm ruột thừa:",
    options: [
      "Xét nghiệm bạch cầu, công thức bạch cầu và đo điện tim",
      "Xét nghiệm bạch cầu, xét nghiệm nước tiểu và siêu âm bụng",
      "Xét nghiệm bạch cầu, công thức bạch cầu và siêu âm bụng",
      "Xét nghiệm bạch cầu, xét nghiệm nước tiểu và X quang phổi"
    ],
    correctIndex: 2,
    optionExplanations: [
      "Sai: Đo điện tim (ECG) chỉ dùng để đánh giá sức khỏe tim mạch trước mổ, không giúp chẩn đoán viêm ruột thừa.",
      "Sai: Xét nghiệm nước tiểu dùng để chẩn đoán phân biệt với sỏi niệu quản/nhiễm trùng tiểu, không chẩn đoán xác định ruột thừa.",
      "Đúng: Giáo trình nêu rõ xét nghiệm số lượng bạch cầu, công thức bạch cầu cùng siêu âm bụng hỗ trợ chẩn đoán viêm ruột thừa.",
      "Sai: X quang phổi thẳng dùng đánh giá hô hấp trước phẫu thuật, không có giá trị chẩn đoán viêm ruột thừa."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 1, Bệnh án ngoại khoa, tr. 3–4): 'Xét nghiệm số lượng bạch cầu và công thức bạch cầu, cùng với siêu âm bụng sẽ hỗ trợ chẩn đoán [viêm ruột thừa]; còn xét nghiệm đông cầm máu hay đo ECG hoặc chụp X quang ngực có giá trị đánh giá sức khỏe của bệnh nhân trước mổ.'"
  },
  {
    id: 46,
    category: "minmin",
    sourceLabel: "MinMin gốc • Gộp Câu 55 & 56",
    isTrap: false,
    errataNote: "Gộp từ Câu 55 và Câu 56 trong bộ đề MinMin gốc (chỉ thay đổi thứ tự phương án).",
    question: "Tính chất sinh lý không phải là tính chất chính của lá phúc mạc:",
    options: [
      "Điều hòa thân nhiệt",
      "Tiết dịch",
      "Bảo vệ (mạc nối chống nhiễm trùng)",
      "Trao đổi chất"
    ],
    correctIndex: 0,
    optionExplanations: [
      "Đúng (Không phải tính chất của phúc mạc): Điều hòa thân nhiệt là chức năng của da, hệ mạch ngoại biên và trung tâm hạ đồi.",
      "Sai (Là tính chất sinh lý): Phúc mạc tiết dịch thanh mạc giúp bôi trơn giảm ma sát giữa các tạng trong ổ bụng.",
      "Sai (Là tính chất sinh lý): Phúc mạc có chức năng bảo vệ, thực bào và khu trú ổ viêm nhờ mạc nối lớn.",
      "Sai (Là tính chất sinh lý): Phúc mạc đóng vai trò màng bán thấm hấp thu và trao đổi chất rất mạnh mẽ."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Mục 9.1 Sinh lý lá phúc mạc, tr. 74): Các chức năng sinh lý chính của phúc mạc gồm chức năng cơ học (treo tạng, tiết dịch giảm ma sát), chức năng bảo vệ (thực bào, khu trú nhiễm trùng) và chức năng hấp thu - trao đổi chất. Phúc mạc không có chức năng điều hòa thân nhiệt."
  },
  {
    id: 47,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 58",
    isTrap: false,
    errataNote: null,
    question: "CHỌN CÂU SAI. Chọc dò ổ phúc mạc khi có chấn thương bụng kín dùng để:",
    options: [
      "Phát hiện máu không đông",
      "Phát hiện hơi tự do ở bụng",
      "Phát hiện dịch tiêu hóa",
      "Phát hiện nước tiểu"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Sai (Phát hiện được): Hút ra máu không đông là bằng chứng vàng của chảy máu trong ổ bụng do vỡ tạng đặc.",
      "Đúng (Câu SAI cần chọn): Hơi tự do trong ổ bụng được phát hiện qua X quang bụng đứng hoặc CT scan, không dùng chọc dò bằng kim.",
      "Sai (Phát hiện được): Chọc dò có thể hút ra dịch tiêu hóa/dịch mật khi có vỡ tạng rỗng trong phúc mạc.",
      "Sai (Phát hiện được): Chọc dò hút ra nước tiểu gợi ý vỡ bàng quang trong phúc mạc."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 6 Mục 6.4.6 tr. 58 & Bài 11 tr. 99): Chọc dò ổ bụng dùng kim hút dịch ở vùng thấp hoặc túi cùng Douglas để phát hiện máu không đông, mủ, dịch tiêu hóa hoặc nước tiểu. Chọc dò không dùng để phát hiện hơi tự do (phải chụp X quang hoặc CT)."
  },
  {
    id: 48,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 60",
    isTrap: false,
    errataNote: null,
    question: "Đặc điểm viêm phúc mạc sau mổ:",
    options: [
      "Thường chẩn đoán sớm do bệnh nhân sau mổ được theo dõi cẩn thận",
      "Chỉ xảy ra khi phẫu thuật có khâu nối ống tiêu hóa",
      "Chẩn đoán trễ do tình trạng đau sau mổ và được dùng thuốc giảm đau liên tục",
      "Chẩn đoán trễ do vi khuẩn cần thời gian để gây bệnh"
    ],
    correctIndex: 2,
    optionExplanations: [
      "Sai: Thực tế lâm sàng viêm phúc mạc sau mổ rất khó chẩn đoán và thường bị phát hiện trễ.",
      "Sai: Có thể xảy ra sau bất kỳ phẫu thuật trong xoang bụng nào (do sót dị vật, máu mủ, vi phạm vô trùng), không chỉ khâu nối ruột.",
      "Đúng: Đau vết mổ sẵn có, thuốc giảm đau sau mổ và tâm lý ngại mổ lại của phẫu thuật viên làm chẩn đoán bị chậm trễ.",
      "Sai: Nguyên nhân chậm trễ là do triệu chứng lâm sàng bị che lấp và tâm lý thầy thuốc, không phải do vi khuẩn ủ bệnh lâu."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Mục 9.3.5 Phẫu thuật trong xoang bụng, tr. 77): 'Viêm phúc mạc sau mổ là loại viêm phúc mạc khó chẩn đoán và thường bị phát hiện trễ do bệnh nhân còn đau sau mổ, thường được dùng thuốc giảm đau liên tục và một phần do tâm lý phẫu thuật viên ngần ngại can thiệp lại.'"
  },
  {
    id: 49,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 61",
    isTrap: false,
    errataNote: null,
    question: "Yếu tố dùng để phân loại viêm phúc mạc:",
    options: [
      "Tác nhân",
      "Diễn biến",
      "Mức độ lan tràn",
      "Tất cả đều đúng"
    ],
    correctIndex: 3,
    optionExplanations: [
      "Sai (Chưa đủ): Theo tác nhân có VPM vi trùng sinh mủ, lao, nấm, ký sinh trùng, hóa chất (mật, dịch vị)...",
      "Sai (Chưa đủ): Theo diễn biến lâm sàng chia thành viêm phúc mạc cấp tính và viêm phúc mạc mạn tính.",
      "Sai (Chưa đủ): Theo mức độ lan tràn chia thành viêm phúc mạc khu trú và viêm phúc mạc toàn thể.",
      "Đúng: Tất cả các tiêu chí về tác nhân, diễn tiến, nguồn gốc (nguyên phát/thứ phát) và mức độ lan tràn đều dùng để phân loại."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Đại cương & Mục tiêu bài học, tr. 74): Viêm phúc mạc được phân loại dựa trên nhiều yếu tố: theo tác nhân gây bệnh (vi trùng, hóa chất, vật lạ), theo diễn tiến (cấp tính hay mạn tính), theo nguồn gốc (nguyên phát hay thứ phát) và theo mức độ lan tràn (khu trú hay lan tỏa/toàn thể)."
  },
  {
    id: 50,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 62",
    isTrap: false,
    errataNote: null,
    question: "Trong các loại viêm phúc mạc sau đây, viêm phúc mạc hóa học là:",
    options: [
      "Viêm phúc mạc mật",
      "Viêm phúc mạc do viêm ruột thừa",
      "Viêm phúc mạc lao",
      "Viêm phúc mạc do thủng đại tràng"
    ],
    correctIndex: 0,
    optionExplanations: [
      "Đúng: Dịch mật (cũng như dịch vị, dịch tụy) là tác nhân hóa chất kích thích mạnh lá phúc mạc gây viêm phúc mạc hóa học.",
      "Sai: Viêm phúc mạc do viêm ruột thừa vỡ là viêm phúc mạc nhiễm khuẩn do vi trùng sinh mủ đường ruột.",
      "Sai: Viêm phúc mạc lao là viêm phúc mạc mạn tính do trực khuẩn lao (Mycobacterium tuberculosis).",
      "Sai: Thủng đại tràng đổ phân và vi khuẩn yếm khí vào ổ bụng gây viêm phúc mạc nhiễm trùng phân rất nặng."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Đại cương, tr. 74): Giáo trình liệt kê rõ các tác nhân hóa chất gây viêm phúc mạc gồm dịch vị, dịch mật (viêm phúc mạc mật, thấm mật phúc mạc) và dịch tụy."
  },
  {
    id: 51,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 63",
    isTrap: false,
    errataNote: null,
    question: "Nguyên nhân thường gặp nhất gây viêm phúc mạc là:",
    options: [
      "Bệnh lý ngoại khoa đường tiêu hóa",
      "Bệnh lý đường mật",
      "Bệnh lý phụ khoa",
      "Bệnh xơ gan"
    ],
    correctIndex: 0,
    optionExplanations: [
      "Đúng: Các bệnh lý ngoại khoa đường tiêu hóa (đứng đầu là viêm ruột thừa vỡ, tiếp đến thủng dạ dày - tá tràng) chiếm đa số.",
      "Sai: Bệnh lý đường mật (thấm mật phúc mạc, viêm phúc mạc mật) ít gặp hơn nhiều so với bệnh lý ống tiêu hóa.",
      "Sai: Bệnh lý phụ khoa (áp-xe phần phụ vỡ, thủng tử cung) chiếm tỷ lệ thấp hơn đường tiêu hóa.",
      "Sai: Bệnh xơ gan gây viêm phúc mạc nguyên phát (nhiễm trùng dịch báng), chiếm tỷ lệ nhỏ trong ngoại khoa."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Đại cương tr. 74 & Mục 9.3.1 tr. 76): Phần lớn viêm phúc mạc ngoại khoa là viêm phúc mạc thứ phát xuất phát từ một ổ nhiễm trùng hoặc thủng của đường tiêu hóa (hay gặp nhất là viêm ruột thừa vỡ và thủng dạ dày - tá tràng)."
  },
  {
    id: 52,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 64",
    isTrap: false,
    errataNote: null,
    question: "Viêm phúc mạc toàn bộ (toàn thể) có đặc điểm là:",
    options: [
      "Có mủ/dịch bẩn lan tràn khắp ổ bụng",
      "Có mủ tập trung ở một hốc",
      "Hay gặp ở bệnh nhân xơ gan",
      "Chỉ có tổn thương ở đại tràng"
    ],
    correctIndex: 0,
    optionExplanations: [
      "Đúng: Khi cơ thể không khu trú được ổ nhiễm trùng, dịch bẩn và mủ lan tràn tự do khắp toàn bộ xoang phúc mạc.",
      "Sai: Mủ tập trung ở một hốc/vùng được cơ quan lân cận bao bọc là đặc điểm của viêm phúc mạc khu trú (áp-xe).",
      "Sai: Viêm phúc mạc ở bệnh nhân xơ gan thường là viêm phúc mạc nguyên phát (nhiễm trùng dịch báng).",
      "Sai: Viêm phúc mạc toàn thể có thể xuất phát từ nhiều tạng (ruột thừa, dạ dày, ruột non, đường mật...), không chỉ đại tràng."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Mục 9.3.1.1, tr. 76): Viêm phúc mạc toàn thể xảy ra khi mủ và dịch nhiễm khuẩn từ ổ tổn thương không được khu trú lại mà lan tràn tự do khắp cả ổ bụng."
  },
  {
    id: 53,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 65",
    isTrap: false,
    errataNote: null,
    question: "Sự hiện diện của yếu tố trong xoang bụng gây nên viêm phúc mạc, NGOẠI TRỪ:",
    options: [
      "Dịch tụy",
      "Dịch vị",
      "Dịch mật",
      "Khí tự do"
    ],
    correctIndex: 3,
    optionExplanations: [
      "Sai (Gây VPM): Dịch tụy chứa các men tiêu đạm/mỡ hoạt hóa gây viêm phúc mạc hóa học và hoại tử mỡ rất nặng.",
      "Sai (Gây VPM): Dịch vị có độ acid cao kích thích bỏng hóa học lá phúc mạc dữ dội ngay khi thủng dạ dày.",
      "Sai (Gây VPM): Dịch mật thấm hoặc tràn vào xoang bụng gây thấm mật phúc mạc và viêm phúc mạc mật.",
      "Đúng (Yếu tố NGOẠI TRỪ): Khí tự do đơn thuần (như bơm hơi CO2 khi mổ nội soi) không gây viêm phúc mạc; chính dịch tiêu hóa và vi khuẩn đi kèm mới gây viêm."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Đại cương, tr. 74): Các tác nhân hóa chất gây viêm phúc mạc gồm dịch vị, dịch mật, dịch tụy... Khí tự do (ví dụ khí bơm ổ bụng trong phẫu thuật nội soi) bản thân nó không gây viêm phúc mạc."
  },
  {
    id: 54,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 67",
    isTrap: false,
    errataNote: null,
    question: "Trên thực tế lâm sàng, cách phân loại viêm phúc mạc nào sau đây được áp dụng thường xuyên nhất:",
    options: [
      "Nguyên phát hay thứ phát",
      "Nhiễm trùng hay không nhiễm trùng",
      "Khu trú hay toàn diện",
      "Cấp tính, bán cấp hay mạn tính"
    ],
    correctIndex: 0,
    optionExplanations: [
      "Đúng: Phân loại nguyên phát hay thứ phát quyết định thái độ điều trị cốt lõi (điều trị nội khoa vs phẫu thuật cấp cứu).",
      "Sai: Ít dùng làm tiêu chí phân loại thực hành chính vì hầu hết VPM hóa học sau đó đều nhanh chóng bội nhiễm.",
      "Sai: Khu trú hay toàn thể chỉ đánh giá phạm vi lan rộng, không quyết định bản chất chỉ định mổ cấp cứu như nguyên phát/thứ phát.",
      "Sai: Phân loại theo diễn tiến thời gian ít có giá trị định hướng xử trí bằng phân loại nguyên phát hay thứ phát."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Đại cương, tr. 74): Trên thực tế lâm sàng, phân loại viêm phúc mạc nguyên phát (điều trị nội khoa) hay viêm phúc mạc thứ phát (bắt buộc can thiệp ngoại khoa loại bỏ nguyên nhân) được áp dụng thường xuyên nhất vì quyết định trực tiếp hướng xử trí."
  },
  {
    id: 55,
    category: "minmin",
    sourceLabel: "MinMin gốc • Câu 68",
    isTrap: false,
    errataNote: null,
    question: "Chẩn đoán viêm phúc mạc khó khăn trong tình huống, NGOẠI TRỪ:",
    options: [
      "Bệnh nhi",
      "Phụ nữ mới sanh",
      "Bệnh nhân mới mổ",
      "Bệnh nhân có cơ thành bụng rắn"
    ],
    correctIndex: 3,
    optionExplanations: [
      "Sai (Khó chẩn đoán): Trẻ em khai thác bệnh sử khó và thành bụng mỏng yếu nên dấu co cứng không điển hình.",
      "Sai (Khó chẩn đoán): Phụ nữ mới sanh thành bụng nhão, giãn yếu làm che mờ dấu hiệu co cứng thành bụng.",
      "Sai (Khó chẩn đoán): Bệnh nhân mới mổ còn đau vết mổ và đang dùng thuốc giảm đau liên tục nên dễ bỏ sót.",
      "Đúng (Tình huống NGOẠI TRỪ): Bệnh nhân trẻ khỏe có cơ thành bụng rắn chắc sẽ bộc lộ dấu hiệu co cứng thành bụng và bụng không thở rất rõ ràng."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Mục 9.3.5 tr. 77, Mục 9.4.1.4 tr. 78 & Mục 9.6 tr. 81): Chẩn đoán viêm phúc mạc khó khăn ở trẻ em, người già, phụ nữ mới sanh (thành bụng yếu) và bệnh nhân sau mổ (do đau vết mổ và dùng giảm đau). Ngược lại, người có cơ thành bụng rắn chắc sẽ bộc lộ triệu chứng co cứng rất rõ."
  },
  {
    id: 56,
    category: "supplement",
    sourceLabel: "Phủ giáo trình • Bổ sung 1",
    isTrap: false,
    errataNote: null,
    question: "Về chức năng bảo vệ của phúc mạc, cơ chế nào làm dịch trong xoang phúc mạc tích tụ tại vùng dưới cơ hoành?",
    options: [
      "Trọng lực tự nhiên",
      "Sức hút của vùng dưới hoành trong mỗi nhịp thở",
      "Nhu động của các quai ruột non",
      "Áp lực tĩnh mạch cửa tăng cao"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Sai: Ở tư thế nằm hoặc đứng, trọng lực kéo dịch xuống vùng thấp (túi cùng Douglas), ngược chiều lên cơ hoành.",
      "Đúng: Cử động của cơ hoành trong quá trình hô hấp tạo chênh lệch áp lực hút dịch và vi khuẩn lên vùng dưới hoành.",
      "Sai: Nhu động ruột chỉ đẩy chất chứa trong lòng ống tiêu hóa, không tạo lực hút dịch tự do lên dưới hoành.",
      "Sai: Tăng áp lực tĩnh mạch cửa gây thoát dịch báng vào ổ bụng chứ không tạo cơ chế hút dịch dưới hoành."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Mục 9.1.2 Chức năng bảo vệ tr. 74 & Mục 9.2.2 tr. 75): Cử động hô hấp của cơ hoành tạo ra sức hút do chênh lệch áp lực, dồn đẩy dịch trong xoang phúc mạc (chứa vi khuẩn) tích tụ lên vùng dưới cơ hoành — nơi có mạng lưới bạch huyết phong phú nhất."
  },
  {
    id: 57,
    category: "supplement",
    sourceLabel: "Phủ giáo trình • Bổ sung 2",
    isTrap: false,
    errataNote: null,
    question: "Khi phúc mạc bị viêm kích thích làm hao tổn tế bào trung mô phủ, thời gian trung bình để các tế bào kề cận di chuyển đến bổ sung lành sẹo (không gây dính) là:",
    options: [
      "12 – 24 giờ",
      "3 – 5 ngày",
      "7 – 10 ngày",
      "2 – 3 tuần"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Sai: 12 – 24 giờ là giai đoạn phản ứng viêm tiết dịch và thâm nhiễm bạch cầu, chưa hoàn tất tái tạo trung mô.",
      "Đúng: Tế bào trung mô ở vùng kề cận di chuyển đến bổ sung bề mặt phúc mạc trong trung bình 3 – 5 ngày mà không gây dính.",
      "Sai: 7 – 10 ngày là thời gian cắt chỉ da thành bụng hoặc thời điểm thủng hồi tràng do thương hàn.",
      "Sai: 2 – 3 tuần là thời gian hình thành bao xơ dày đặc tạo ổ áp-xe khu trú hoặc dính ruột cơ học."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Mục 9.2.1 Lành sẹo và tạo dính, tr. 75): 'Khi bị viêm, kích thích, PM đều bị hao tổn tế bào trung mô phủ, nhưng đồng thời, cũng được bổ sung ngay trong vài ngày (trung bình 3–5 ngày), bằng cách di chuyển các tế bào ở kề cận đến, quá trình này không gây dính trong ổ bụng.'"
  },
  {
    id: 58,
    category: "supplement",
    sourceLabel: "Phủ giáo trình • Bổ sung 3",
    isTrap: false,
    errataNote: null,
    question: "Trong cơ chế làm sạch vi khuẩn cơ học ở vùng dưới hoành, các lỗ mở của lớp tế bào trung mô lá phúc mạc giãn rộng đến kích thước bao nhiêu để vi khuẩn (1 – 3 µm) đi vào hệ bạch huyết?",
    options: [
      "2 – 4 µm",
      "4 – 6 µm",
      "8 – 12 µm",
      "15 – 20 µm"
    ],
    correctIndex: 2,
    optionExplanations: [
      "Sai: Kích thước 2 – 4 µm quá nhỏ, không đủ để hồng cầu và vi khuẩn 1 – 3 µm đi qua dễ dàng.",
      "Sai: 4 – 6 µm không đúng thông số giải phẫu sinh lý bệnh được ghi nhận trong giáo trình.",
      "Đúng: Các lỗ mở trung mô lá phúc mạc dưới hoành giãn rộng đến 8 – 12 µm giúp vi khuẩn và hồng cầu vào hệ bạch huyết.",
      "Sai: 15 – 20 µm vượt quá kích thước giãn mở sinh lý của các khe gian bào trung mô phúc mạc."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Mục 9.2.2 Phản ứng của cơ thể trong viêm phúc mạc, tr. 75): Vi khuẩn (1–3 µm) và hồng cầu đi qua các lỗ mở của lớp tế bào trung mô lá phúc mạc đã bị mở rộng (8–12 µm) ở vùng dưới hoành để vào hệ bạch huyết rồi đổ về tĩnh mạch dưới đòn qua ống ngực, giải thích vì sao bệnh nhân nhanh chóng bị nhiễm trùng huyết nặng."
  },
  {
    id: 59,
    category: "supplement",
    sourceLabel: "Phủ giáo trình • Bổ sung 4",
    isTrap: false,
    errataNote: null,
    question: "Rối loạn chức năng gan đi kèm trong viêm phúc mạc (đôi khi gây viêm gan cấp nặng) chủ yếu do nguyên nhân nào sau đây?",
    options: [
      "Tắc nghẽn cơ học ống mật chủ",
      "Sự phóng thích các cytokinin (IL-I, IL-II...) trong quá trình thực bào gây độc cho gan",
      "Giảm áp lực tĩnh mạch cửa đột ngột",
      "Thiếu hụt vitamin K và các yếu tố đông máu"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Sai: Viêm phúc mạc không gây tắc nghẽn cơ học ống mật chủ trừ khi nguyên nhân gốc là sỏi hoặc u đường mật.",
      "Đúng: Đại thực bào phóng thích các cytokinin (IL-I, IL-II...) vào tuần hoàn cửa gây độc trực tiếp tế bào gan.",
      "Sai: Áp lực tĩnh mạch cửa không giảm đột ngột gây viêm gan cấp trong cơ chế bệnh sinh của viêm phúc mạc.",
      "Sai: Giảm yếu tố đông máu là hậu quả của suy chức năng gan chứ không phải nguyên nhân khởi phát tổn thương gan."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Mục 9.2.2 Phản ứng của cơ thể trong viêm phúc mạc, tr. 75): 'Rối loạn chức năng gan thường đi kèm theo với tình trạng viêm phúc mạc, gây ra bởi sự phóng thích cytokinin (IL-I, IL-II...) trong quá trình thực bào, các chất này có tác dụng độc cho gan, đôi khi có thể gây viêm gan cấp, nặng.'"
  },
  {
    id: 60,
    category: "supplement",
    sourceLabel: "Phủ giáo trình • Bổ sung 5",
    isTrap: false,
    errataNote: null,
    question: "Trong viêm phúc mạc thứ phát từ đường tiêu hóa, vi khuẩn nào thường gây viêm phúc mạc toàn thể nặng và vi khuẩn nào thường gây áp-xe trong xoang bụng?",
    options: [
      "E. coli gây viêm phúc mạc toàn thể nặng; Bacteroides fragilis gây áp-xe",
      "Bacteroides fragilis gây viêm phúc mạc toàn thể nặng; E. coli gây áp-xe",
      "Staphylococcus aureus gây viêm phúc mạc toàn thể; Streptococcus gây áp-xe",
      "Clostridium perfringens gây viêm phúc mạc toàn thể; Klebsiella gây áp-xe"
    ],
    correctIndex: 0,
    optionExplanations: [
      "Đúng: E. coli (hiếu khí) thường gây VPM toàn thể nặng; Bacteroides fragilis (kỵ khí) thường tạo các ổ áp-xe xoang bụng.",
      "Sai: Bị đảo ngược vai trò bệnh sinh giữa E. coli và Bacteroides fragilis so với giáo trình.",
      "Sai: Tụ cầu vàng và liên cầu không phải hai tác nhân đại diện cho cơ chế này của ống tiêu hóa.",
      "Sai: Clostridium perfringens gây hoại thư sinh hơi, không phải cặp vi khuẩn đặc trưng nêu trong mục 9.2.3."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Mục 9.2.3 Các yếu tố ảnh hưởng, tr. 76): Vi khuẩn Gram âm hiếu khí chiếm ưu thế ở đoạn trên và Gram âm yếm khí chiếm ưu thế ở đoạn thấp ống tiêu hóa; trong đó 'E. coli thường gây ra viêm phúc mạc toàn thể, nặng; trong khi Bacteroides fragilis thường gây ra áp xe trong xoang bụng.'"
  },
  {
    id: 61,
    category: "supplement",
    sourceLabel: "Phủ giáo trình • Bổ sung 6",
    isTrap: false,
    errataNote: null,
    question: "Thủng hồi tràng do bệnh thương hàn gây viêm phúc mạc thường xảy ra vào thời điểm và vị trí giải phẫu nào?",
    options: [
      "Ngày thứ 2 – thứ 3 của bệnh, tại góc hồi manh tràng",
      "Ngày thứ 7 – thứ 10 của bệnh, tại các mảng Peyer của hồi tràng",
      "Tuần thứ 3 của bệnh, tại túi thừa Meckel",
      "Ngày thứ 5 – thứ 6 của bệnh, tại bờ mạc treo hỗng tràng"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Sai: Ngày thứ 2 – 3 thương hàn mới ở giai đoạn khởi phát sốt tăng dần, mảng Peyer chưa hoại tử loét sâu.",
      "Đúng: Biến chứng thủng ruột thương hàn xảy ra điển hình vào ngày thứ 7 – 10 tại vị trí các mảng Peyer bờ tự do hồi tràng.",
      "Sai: Túi thừa Meckel là dị tật bẩm sinh, không phải vị trí tổn thương đặc hiệu của vi khuẩn thương hàn.",
      "Sai: Tổn thương thương hàn khu trú ở mô lympho mảng Peyer thuộc đoạn cuối hồi tràng, không phải hỗng tràng."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Mục 9.3.1.3 Thủng hồi tràng, tr. 76): 'Do bệnh thương hàn thường xảy ra vào ngày thứ 7 – thứ 10 của bệnh. Nơi thủng là các mảng Peyer của hồi tràng.'"
  },
  {
    id: 62,
    category: "supplement",
    sourceLabel: "Phủ giáo trình • Bổ sung 7",
    isTrap: false,
    errataNote: null,
    question: "Sự khác biệt cơ bản giữa \"thấm mật phúc mạc\" và \"viêm phúc mạc mật\" theo giáo trình là:",
    options: [
      "Thấm mật phúc mạc do thủng ống mật chủ; viêm phúc mạc mật do sỏi túi mật",
      "Thấm mật phúc mạc do mật và vi khuẩn thấm qua vách đường mật căng giãn (chưa thủng); viêm phúc mạc mật do hệ mật ngoài gan viêm hoại tử thủng",
      "Thấm mật phúc mạc chỉ gặp ở người già; viêm phúc mạc mật chỉ gặp ở trẻ em",
      "Thấm mật phúc mạc gây sốc nhiễm trùng ngay; viêm phúc mạc mật luôn vô khuẩn"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Sai: Thấm mật phúc mạc chưa có lỗ thủng đại thể trên đường mật hay túi mật.",
      "Đúng: Thấm mật PM xảy ra khi đường mật căng giãn làm mật thấm qua vách còn nguyên vẹn; VPM mật do hoại tử thủng hệ mật.",
      "Sai: Cả hai biến chứng đều gặp ở bệnh nhân sỏi/giun đường mật mọi lứa tuổi trưởng thành, không phân biệt tuổi tác.",
      "Sai: Bị đảo ngược mức độ nặng; viêm phúc mạc mật mới có mức độ nhiễm trùng nhiễm độc rất cao do mật lẫn mủ tràn ổ bụng."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Mục 9.3.2.3 & 9.3.2.4, tr. 77): Trong thấm mật phúc mạc, đường mật/túi mật căng giãn do tắc nghẽn khiến vi khuẩn và dịch mật thấm qua vách vào xoang PM (chưa vỡ thủng). Trong viêm phúc mạc mật, hệ mật ngoài gan viêm hoại tử thủng làm mật lẫn mủ tràn ồ ạt vào ổ bụng, gây nhiễm trùng nhiễm độc rất nặng."
  },
  {
    id: 63,
    category: "supplement",
    sourceLabel: "Phủ giáo trình • Bổ sung 8",
    isTrap: false,
    errataNote: null,
    question: "Đặc điểm triệu chứng trung tiện giúp phân biệt viêm phúc mạc với tắc ruột cơ học là:",
    options: [
      "Trong viêm phúc mạc bệnh nhân trung tiện rất nhiều và hết hẳn đau bụng",
      "Trong viêm phúc mạc nếu có trung tiện thì chỉ nhè nhẹ, sau trung tiện vẫn còn đau hoặc chỉ giảm bớt đôi chút",
      "Trong viêm phúc mạc bệnh nhân không bao giờ có hiện tượng bí trung đại tiện",
      "Trong viêm phúc mạc trung tiện kèm tiêu chảy ồ ạt ngay từ giờ đầu"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Sai: Hết đau bụng sau trung tiện là dấu hiệu giải áp của bán tắc ruột, không xảy ra trong viêm phúc mạc.",
      "Đúng: Trong VPM do liệt ruột cơ năng, nếu bệnh nhân có trung tiện được thì chỉ nhẹ và bụng vẫn còn đau do lá phúc mạc đang viêm.",
      "Sai: Bệnh nhân viêm phúc mạc vẫn có bí trung đại tiện do liệt ruột cơ năng đi kèm.",
      "Sai: Viêm phúc mạc gây liệt ruột giảm nhu động chứ không gây tiêu chảy ồ ạt ngay từ giờ đầu."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Mục 9.4.1.3 Bí trung và đại tiện, tr. 78): 'Khác với tắc ruột, trong viêm phúc mạc nếu có trung tiện thì cũng chỉ nhè nhẹ, sau trung tiện vẫn còn đau hoặc chỉ giảm bớt đôi chút.'"
  },
  {
    id: 64,
    category: "supplement",
    sourceLabel: "Phủ giáo trình • Bổ sung 9",
    isTrap: false,
    errataNote: null,
    question: "Trong xét nghiệm công thức máu của bệnh nhân viêm phúc mạc, ngưỡng số lượng bạch cầu nào được xem là yếu tố tiên lượng xấu, nguy cơ tử vong cao?",
    options: [
      "10.000 – 12.000/mm³",
      "15.000 – 20.000/mm³",
      "> 25.000/mm³ hoặc < 4.000/mm³",
      "8.000 – 10.000/mm³"
    ],
    correctIndex: 2,
    optionExplanations: [
      "Sai: Bạch cầu 10.000 – 12.000/mm³ chỉ là mức tăng phản ứng viêm nhẹ, chưa phải ngưỡng tiên lượng tử vong cao.",
      "Sai: 15.000 – 20.000/mm³ là mức tăng bạch cầu thường gặp trong viêm phúc mạc thông thường.",
      "Đúng: Bạch cầu tăng quá cao (> 25.000/mm³) hoặc giảm thấp (< 4.000/mm³ do suy kiệt miễn dịch) tiên lượng rất xấu.",
      "Sai: 8.000 – 10.000/mm³ nằm trong giới hạn sinh lý bình thường của người trưởng thành."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Mục 9.5.2.1 Xét nghiệm máu, tr. 80): Tình trạng nhiễm trùng thường làm bạch cầu tăng 15.000–20.000/mm³ (đa nhân trung tính chiếm đa số). 'Số lượng bạch cầu > 25.000/mm³ hoặc < 4.000/mm³ là yếu tố tiên lượng xấu, nguy cơ tử vong cao.'"
  },
  {
    id: 65,
    category: "supplement",
    sourceLabel: "Phủ giáo trình • Bổ sung 10",
    isTrap: false,
    errataNote: null,
    question: "Nghiệm pháp thăm khám nào giúp phân biệt đau bụng do viêm phổi phân thùy dưới (giai đoạn viêm màng phổi cấp) với viêm phúc mạc?",
    options: [
      "Ấn điểm McBurney và tìm dấu hiệu Murphy",
      "Giữ chặt thành ngực và cho vận động mạnh thành bụng (hoặc giữ chặt bụng và bảo hít thở sâu)",
      "Gõ tìm dấu hiệu sóng vỗ vùng hạ vị",
      "Cho bệnh nhân nằm đầu thấp Trendelenburg tìm dấu Kehr"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Sai: Điểm McBurney và dấu Murphy dùng tìm viêm ruột thừa và viêm túi mật, không phân biệt với viêm màng phổi đáy.",
      "Đúng: Giữ cố định thành ngực làm giảm đau do viêm màng phổi khi bệnh nhân cử động bụng; ngược lại giữ bụng bảo thở sâu vẫn đau ngực.",
      "Sai: Dấu hiệu sóng vỗ dùng để phát hiện dịch cổ trướng lượng nhiều, không giúp phân biệt đau do viêm phổi đáy.",
      "Sai: Dấu hiệu Kehr (đau vai trái khi nằm đầu thấp) dùng tìm máu tụ dưới hoành trái trong vỡ lách."
    ],
    mainExplanation: "Theo Giáo trình Ngoại cơ sở Tập 1 (Bài 9, Mục 9.6 Chẩn đoán nguyên nhân & phân biệt bệnh nội khoa ngoài bụng, tr. 81): Trong viêm phổi phân thùy dưới (giai đoạn viêm màng phổi cấp) gây đau phản xạ xuống bụng, có thể phân biệt với viêm phúc mạc bằng cách giữ chặt thành ngực và cho bệnh nhân vận động mạnh thành bụng (bệnh nhân hết/giảm đau), hoặc giữ chặt thành bụng và bảo bệnh nhân hít thở sâu (bệnh nhân đau tăng ở ngực)."
  }
];

const MERGED_PAIRS_DATA = [
  { targetId: 6, mergedFrom: "Câu 6 & Câu 50", summary: "Đau đột ngột, liên tục, dữ dội vùng thượng vị → Thủng dạ dày - tá tràng (tạng rỗng)" },
  { targetId: 10, mergedFrom: "Câu 10 & Câu 21", summary: "Tư thế tìm dấu hiệu Schotkin-Blumberg / Tchotkin-Blumberg → Nằm ngửa co hai chân" },
  { targetId: 11, mergedFrom: "Câu 11, 15 & 36", summary: "Triệu chứng thực thể quan trọng, giá trị cao nhất chẩn đoán VPM → Co cứng thành bụng" },
  { targetId: 20, mergedFrom: "Câu 22 & Câu 42", summary: "Cận lâm sàng KHÔNG dùng (chống chỉ định) trong chẩn đoán VPM → Nội soi dạ dày" },
  { targetId: 21, mergedFrom: "Câu 23, 44 & 66", summary: "Nguyên nhân KHÔNG gây VPM thứ phát (là VPM nguyên phát) → Nhiễm trùng dịch báng" },
  { targetId: 22, mergedFrom: "Câu 24 & Lượng giá 4", summary: "Triệu chứng SAI trong viêm phúc mạc → Đau quặn từng cơn" },
  { targetId: 27, mergedFrom: "Câu 29, 35, 54 & LG 5", summary: "Cảm ứng phúc mạc thay thế co cứng thành bụng → Bệnh nhân già thành bụng yếu" },
  { targetId: 28, mergedFrom: "Câu 30 & Câu 57", summary: "Đặc điểm sinh lý cảm giác của phúc mạc lá thành, lá tạng và mạc treo → Cả 3 đều đúng" },
  { targetId: 34, mergedFrom: "Câu 38 & Câu 59", summary: "Ý nghĩa vị trí đau khởi phát đầu tiên trong VPM → Gợi ý chẩn đoán nguyên nhân nhiều nhất" },
  { targetId: 47, mergedFrom: "Câu 55 & Câu 56", summary: "Tính chất sinh lý không phải của lá phúc mạc → Điều hòa thân nhiệt" },
  { targetId: 50, mergedFrom: "Câu 61 (chuẩn hóa)", summary: "Các yếu tố phân loại VPM (tác nhân, diễn biến, mức độ lan tràn) → Tất cả đều đúng" },
  { targetId: 56, mergedFrom: "Câu 68 (chuẩn hóa)", summary: "Tình huống chẩn đoán VPM dễ dàng (ngoại trừ nhóm khó) → Bệnh nhân có cơ thành bụng rắn" }
];

const GOLDEN_RULES_DATA = [
  {
    topic: "Tái tạo tế bào trung mô phúc mạc",
    value: "3 – 5 ngày",
    meaning: "Tế bào trung mô kề cận di chuyển đến bổ sung lành sẹo mà không gây dính ổ bụng (Mục 9.2.1, tr. 75)."
  },
  {
    topic: "Lỗ mở trung mô dưới hoành",
    value: "Giãn rộng 8 – 12 µm",
    meaning: "Cho phép vi khuẩn (1 – 3 µm) đi vào hệ bạch huyết → ống ngực → tĩnh mạch dưới đòn gây nhiễm trùng huyết rất nhanh (Mục 9.2.2, tr. 75)."
  },
  {
    topic: "Vi khuẩn đặc trưng VPM tiêu hóa",
    value: "E. coli & B. fragilis",
    meaning: "E. coli (Gram âm hiếu khí) gây VPM toàn thể nặng; Bacteroides fragilis (kỵ khí) gây áp-xe tồn lưu trong xoang bụng (Mục 9.2.3, tr. 76)."
  },
  {
    topic: "Mốc thời gian biến chứng VPM",
    value: "24–48 giờ / Ngày 7–10",
    meaning: "Viêm ruột thừa vỡ & thủng tử cung nạo phá thai gây VPM sau 24–48 giờ; thủng hồi tràng thương hàn tại mảng Peyer xảy ra ngày 7–10 (Tr. 76–77)."
  },
  {
    topic: "Co cứng thành bụng vs Cảm ứng PM",
    value: "Không đồng nghĩa 100%",
    meaning: "Co cứng đặc hiệu nhất nhưng vắng mặt ở người già, trẻ em, phụ nữ mới sanh, đến trễ (thay bằng cảm ứng PM). Gãy xương sườn/chậu cũng có thể gây co cứng giả (Tr. 78, 81)."
  },
  {
    topic: "Ngưỡng Bạch cầu tiên lượng xấu",
    value: "> 25.000 hoặc < 4.000/mm³",
    meaning: "VPM thường tăng BC 15.000–20.000/mm³ (đa nhân trung tính ưu thế). Khi > 25.000 hoặc tụt < 4.000/mm³ là dấu hiệu suy kiệt miễn dịch, nguy cơ tử vong cao (Mục 9.5.2.1, tr. 80)."
  },
  {
    topic: "Nguyên tắc cấp cứu & Phẫu thuật",
    value: "Cấm giảm đau sớm & cấm đổ KS vào bụng",
    meaning: "Chưa có chẩn đoán xác định tuyệt đối không tiêm giảm đau làm lu mờ triệu chứng. Mổ gồm 3 bước: Giải quyết nguyên nhân, rửa sạch xoang bụng (NaCl 0,9% ấm), dẫn lưu ổ bụng (Mục 9.7, tr. 82)."
  }
];

window.LESSON_DATA_STORE['bai-9'] = {
  subtitle: 'Bài 9: Hội Chứng Viêm Phúc Mạc (Tr. 74–83)',
  questions: QUESTIONS_DATA,
  mergedPairs: MERGED_PAIRS_DATA,
  goldenRules: GOLDEN_RULES_DATA
};
