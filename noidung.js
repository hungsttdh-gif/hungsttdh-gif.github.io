// Mỗi chuyên đề: [tên, "link video riêng (có thể để trống)", [ý chính], [[câu hỏi,[4 phương án],vị trí đúng 0-3,giải thích]]]
const D={10:[
["Mở đầu và các cấp độ tổ chức sống","",["Cấp độ tổ chức cơ bản: tế bào, cơ thể, quần thể, quần xã, hệ sinh thái.","Thế giới sống tổ chức theo thứ bậc, là hệ mở, tự điều chỉnh và liên tục tiến hoá."],[["Đơn vị cơ bản của sự sống là",["Tế bào","Mô","Cơ quan","Phân tử"],0,"Mọi cơ thể sống đều được cấu tạo từ tế bào."]]],
["Thành phần hoá học của tế bào","",["Nước là dung môi và môi trường cho các phản ứng.","Bốn nhóm phân tử sinh học: carbohydrate, lipid, protein, nucleic acid."],[["Đơn phân của protein là",["Nucleotide","Amino acid","Glucose","Acid béo"],1,"Các amino acid liên kết bằng liên kết peptide."]]],
["Cấu trúc tế bào","",["Tế bào nhân sơ chưa có màng nhân; tế bào nhân thực có nhân hoàn chỉnh và bào quan có màng.","Ti thể thực hiện hô hấp; lục lạp thực hiện quang hợp."],[["Bào quan nào là nơi tổng hợp protein?",["Lysosome","Bộ máy Golgi","Ribosome","Ti thể"],2,"Ribosome dịch mã tạo chuỗi polypeptide."]]],
["Trao đổi chất và chuyển hoá năng lượng ở tế bào","",["Vận chuyển thụ động theo chiều gradient, không tốn ATP.","Enzyme xúc tác bằng cách làm giảm năng lượng hoạt hoá."],[["Chất được đưa qua màng ngược chiều nồng độ nhờ",["Khuếch tán đơn giản","Khuếch tán tăng cường","Thẩm thấu","Vận chuyển chủ động"],3,"Vận chuyển chủ động tiêu tốn năng lượng."]]],
["Thông tin tế bào, chu kì tế bào và phân bào","",["Truyền tin gồm: tiếp nhận, truyền tin nội bào, đáp ứng.","Nguyên phân tạo 2 tế bào 2n từ tế bào 2n; giảm phân tạo 4 tế bào n."],[["Trong nguyên phân, chromatid tách nhau về hai cực ở",["Kì sau","Kì đầu","Kì giữa","Kì cuối"],0,"Kì sau: mỗi nhiễm sắc thể kép tách thành hai nhiễm sắc thể đơn."]]],
["Vi sinh vật và virus","",["Vi sinh vật có kích thước nhỏ, sinh trưởng và sinh sản nhanh.","Virus chưa có cấu tạo tế bào, gồm lõi nucleic acid và vỏ protein."],[["Đặc điểm đúng với virus là",["Có cấu tạo tế bào","Kí sinh nội bào bắt buộc","Tự nhân lên ngoài tế bào","Có ribosome riêng"],1,"Virus chỉ nhân lên trong tế bào chủ."]]]
],11:[
["Trao đổi chất và năng lượng ở thực vật","",[
"Rễ hấp thụ nước và khoáng chủ yếu qua lông hút. Mạch gỗ vận chuyển chủ yếu nước, khoáng từ rễ lên; mạch rây vận chuyển chất hữu cơ từ nơi tạo ra đến nơi dùng hoặc dự trữ.",
"Thoát hơi nước tạo lực kéo phía trên, giúp làm mát lá và mở đường cho CO₂ đi vào.",
"Pha sáng (màng thylakoid) tạo ATP, NADPH, O₂. Pha tối (chất nền lục lạp) dùng ATP, NADPH để cố định CO₂.",
"Hô hấp hiếu khí gồm đường phân, oxi hoá pyruvic acid và chu trình Krebs, chuỗi truyền electron."],[
["O₂ giải phóng trong quang hợp có nguồn gốc từ chất nào?",["CO₂","H₂O","Glucose","RuBP"],1,"O₂ sinh ra từ quang phân li nước ở pha sáng."],
["Chất nhận CO₂ đầu tiên trong chu trình Calvin là",["PGA","AlPG","RuBP","PEP"],2,"RuBP (5C) nhận CO₂ tạo PGA."]]],
["Trao đổi chất và năng lượng ở động vật","",[
"Tiêu hoá biến thức ăn thành chất đơn giản để hấp thụ; ở người, ruột non là nơi hấp thụ chủ yếu.",
"Các hình thức trao đổi khí: qua bề mặt cơ thể, ống khí, mang, phổi.",
"Hệ tuần hoàn kín có máu chảy liên tục trong mạch; người có tuần hoàn kép.",
"Miễn dịch gồm không đặc hiệu và đặc hiệu. Thận, gan, phổi góp phần giữ cân bằng nội môi."],[
["Ở người, máu từ phổi trở về ngăn tim nào đầu tiên?",["Tâm nhĩ trái","Tâm nhĩ phải","Tâm thất trái","Tâm thất phải"],0,"Tĩnh mạch phổi đổ máu giàu O₂ về tâm nhĩ trái."],
["Hormone nào làm giảm nồng độ glucose máu?",["Glucagon","Adrenaline","Thyroxine","Insulin"],3,"Insulin tăng đưa glucose vào tế bào và tổng hợp glycogen."]]],
["Cảm ứng ở sinh vật","",[
"Cảm ứng là phản ứng của sinh vật với kích thích. Thực vật có hướng động và ứng động.",
"Cung phản xạ: thụ thể, đường cảm giác, trung ương, đường vận động, cơ quan đáp ứng.",
"Phản xạ không điều kiện có tính bẩm sinh; phản xạ có điều kiện hình thành qua học tập."],[
["Ngọn cây uốn về phía ánh sáng chủ yếu do hormone nào phân bố không đều?",["Ethylene","Auxin","Abscisic acid","Cytokinin"],1,"Auxin tập trung nhiều ở phía tối, làm phía này dài nhanh hơn."]]],
["Sinh trưởng và phát triển","",[
"Sinh trưởng là tăng kích thước, khối lượng; phát triển gồm sinh trưởng, phân hoá và phát sinh hình thái.",
"Mô phân sinh đỉnh giúp cây dài ra; mô phân sinh bên giúp cây to ra.",
"Động vật phát triển không qua biến thái, biến thái hoàn toàn hoặc không hoàn toàn."],[
["Loài nào phát triển qua biến thái hoàn toàn?",["Châu chấu","Gián","Bướm","Gà"],2,"Bướm qua trứng, sâu, nhộng, bướm."]]],
["Sinh sản ở sinh vật","",[
"Sinh sản vô tính không có sự kết hợp giao tử, con thường giống mẹ.",
"Sinh sản hữu tính có thụ tinh, tạo biến dị tổ hợp.",
"Thực vật có hoa thụ tinh kép: tạo hợp tử 2n và nhân tam bội 3n."],[
["Trong thụ tinh kép, nội nhũ phát triển từ tế bào có bộ NST",["n","2n","4n","3n"],3,"Một tinh tử (n) kết hợp nhân lưỡng bội (2n)."]]]
],12:[
["Di truyền phân tử","",[
"DNA nhân đôi theo nguyên tắc bổ sung và bán bảo tồn.",
"Phiên mã tạo RNA từ mạch khuôn; dịch mã tạo chuỗi polypeptide tại ribosome.",
"Operon lac: khi có lactose, protein ức chế bị bất hoạt, các gene cấu trúc được phiên mã.",
"Đột biến gene: thay thế, mất, thêm cặp nucleotide."],[
["Codon mở đầu dịch mã trên mRNA là",["AUG","UAA","UAG","UGA"],0,"Ba codon còn lại là codon kết thúc."]]],
["Di truyền nhiễm sắc thể","",[
"Mendel: phân li và phân li độc lập. Các gene trên cùng một NST có xu hướng di truyền liên kết.",
"Tần số hoán vị gene không vượt quá 50%.",
"Đột biến cấu trúc: mất, lặp, đảo, chuyển đoạn. Đột biến số lượng: lệch bội, đa bội."],[
["Loài có 2n = 24, thể ba có số NST trong tế bào sinh dưỡng là",["23","25","36","48"],1,"Thể ba: 2n + 1 = 25."]]],
["Gene ngoài nhân, kiểu gene và môi trường","",[
"Gene ở ti thể, lục lạp thường di truyền theo dòng mẹ.",
"Kiểu hình là kết quả tương tác giữa kiểu gene và môi trường.",
"Mức phản ứng do kiểu gene quy định. Thường biến không di truyền."],[
["Yếu tố quy định mức phản ứng là",["Môi trường","Kiểu hình","Kiểu gene","Chế độ chăm sóc"],2,"Môi trường chỉ ảnh hưởng đến kiểu hình cụ thể trong giới hạn đó."]]],
["Di truyền quần thể và di truyền người","",[
"Quần thể cân bằng Hardy–Weinberg: p² AA + 2pq Aa + q² aa = 1.",
"Tự thụ phấn làm giảm dị hợp, tăng đồng hợp.",
"Phân tích phả hệ giúp xác định quy luật di truyền ở người."],[
["Quần thể cân bằng có tần số allele A = 0,6. Tần số kiểu gene Aa là",["0,24","0,36","0,16","0,48"],3,"2 × 0,6 × 0,4 = 0,48."]]],
["Tiến hoá","",[
"Bằng chứng: hoá thạch, giải phẫu so sánh, tế bào và sinh học phân tử.",
"Nhân tố tiến hoá: đột biến, di – nhập gene, chọn lọc tự nhiên, phiêu bạt di truyền, giao phối không ngẫu nhiên.",
"Cách li sinh sản đánh dấu sự hình thành loài mới."],[
["Nhân tố nào định hướng quá trình tiến hoá?",["Chọn lọc tự nhiên","Đột biến","Di – nhập gene","Phiêu bạt di truyền"],0,"Chọn lọc tự nhiên làm tần số allele thay đổi theo hướng thích nghi."]]],
["Sinh thái học và môi trường","",[
"Các cấp độ: cá thể, quần thể, quần xã, hệ sinh thái, sinh quyển.",
"Năng lượng truyền một chiều, vật chất được tuần hoàn.",
"Qua mỗi bậc dinh dưỡng, trung bình chỉ khoảng 10% năng lượng được chuyển lên bậc trên."],[
["Quan hệ giữa vi khuẩn Rhizobium và cây họ Đậu là",["Hội sinh","Cộng sinh","Kí sinh","Cạnh tranh"],1,"Hai bên cùng có lợi và gắn bó chặt chẽ."]]]
]};
// Chuyên đề học tập (CT 2018): nơi đăng tài liệu
Object.entries({10:["Công nghệ tế bào và ứng dụng","Công nghệ enzyme và ứng dụng","Công nghệ vi sinh vật trong xử lí ô nhiễm môi trường"],11:["Dinh dưỡng khoáng: tăng năng suất cây trồng và nông nghiệp sạch","Một số bệnh dịch ở người và cách phòng chống","Vệ sinh an toàn thực phẩm"],12:["Sinh học phân tử","Kiểm soát sinh học","Sinh thái nhân văn"]}).forEach(([l,a])=>a.forEach(t=>D[l].push(["Chuyên đề học tập: "+t,"",[],[]])));
