// Use concept reminders only where the original provides a letter rather than a rationale.
const hints:[RegExp,string][]=[
  [/chất và lượng|lượng và chất|điểm nút|bước nhảy|lượng.*chất|chất.*lượng/i,'Trong giới hạn của độ, thay đổi về lượng chưa làm biến đổi căn bản chất. Đạt điểm nút, sự chuyển hóa về chất diễn ra qua bước nhảy.'],
  [/phủ định biện chứng|phủ định của phủ định/i,'Phủ định biện chứng nảy sinh từ mâu thuẫn bên trong và kế thừa những yếu tố tích cực của cái cũ.'],
  [/kiến trúc thượng tầng|cơ sở hạ tầng/i,'Cơ sở hạ tầng là toàn bộ quan hệ sản xuất. Kiến trúc thượng tầng gồm các quan điểm xã hội và thiết chế tương ứng, do cơ sở hạ tầng quy định và tác động trở lại nó.'],
  [/lực lượng sản xuất|quan hệ sản xuất/i,'Lực lượng sản xuất thể hiện năng lực cải biến tự nhiên. Quan hệ sản xuất là quan hệ giữa người với người về sở hữu, quản lý và phân phối.'],
  [/tồn tại xã hội|ý thức xã hội/i,'Tồn tại xã hội là đời sống vật chất, còn ý thức xã hội phản ánh đời sống ấy, có tính độc lập tương đối và tác động trở lại qua hoạt động của con người.'],
  [/mâu thuẫn|mặt đối lập/i,'Hai mặt đối lập vừa nương tựa vừa bài trừ nhau. Đấu tranh giữa chúng là nguồn gốc của vận động, phát triển.'],
  [/thực tiễn/i,'Thực tiễn là hoạt động vật chất có mục đích, mang tính lịch sử – xã hội. Nó là cơ sở, động lực, mục đích của nhận thức và tiêu chuẩn kiểm tra chân lý.'],
  [/vấn đề cơ bản của triết học/i,'Mặt thứ nhất hỏi vật chất hay ý thức có trước. Mặt thứ hai hỏi con người có khả năng nhận thức thế giới hay không.'],
  [/vật chất.*ý thức|ý thức.*vật chất/i,'Theo duy vật biện chứng, vật chất quyết định ý thức. Ý thức tác động trở lại vật chất thông qua hoạt động thực tiễn.'],
  [/nguyên lý.*mối liên hệ|quan điểm toàn diện/i,'Quan điểm toàn diện đòi hỏi xét nhiều mối liên hệ và phân biệt vai trò từng mối, không đánh đồng chúng.'],
  [/vận động|đứng im/i,'Vận động theo nghĩa triết học là mọi sự biến đổi. Đứng im chỉ là sự ổn định tương đối trong những điều kiện nhất định.'],
  [/bản chất con người/i,'Mác xét con người trong những điều kiện lịch sử cụ thể, nơi bản chất con người là tổng hòa các quan hệ xã hội.'],
  [/giai cấp/i,'Khi phân tích giai cấp, cần xét vị trí trong hệ thống sản xuất, đặc biệt là quan hệ đối với tư liệu sản xuất.'],
  [/nhận thức cảm tính|nhận thức lý tính/i,'Cảm tính gồm cảm giác, tri giác và biểu tượng. Lý tính gồm khái niệm, phán đoán và suy luận.'],
  [/chủ nghĩa duy tâm|chủ nghĩa duy vật/i,'Phân biệt hai lập trường bằng cái được coi là có trước và quyết định: vật chất đối với duy vật, tinh thần đối với duy tâm.']
]
export const hint=(q:string)=>hints.find(([test])=>test.test(q))?.[1]
