export const correctTraps:Record<string,[string,string,string]>={
'van-de-co-ban':['Một nhà triết học duy tâm vẫn có thể thừa nhận con người nhận thức được thế giới.','vẫn có thể','Câu hỏi về khả năng nhận thức không đồng nhất với câu hỏi cái gì có trước.'],
'van-dong':['Theo duy vật biện chứng, vận động là tuyệt đối còn đứng im là tương đối.','tuyệt đối','Đứng im gắn với một quan hệ, một hình thức vận động nhất định. Từ “tuyệt đối” ở đây không làm phát biểu sai.'],
'quan-he-vat-chat':['Ý thức có thể góp phần thay đổi điều kiện vật chất thông qua hoạt động thực tiễn.','thông qua','Vai trò định hướng và tổ chức hoạt động không đảo ngược vai trò quyết định của vật chất.'],
'phu-dinh':['Cái mới có thể giữ lại những yếu tố hợp lý của cái cũ.','giữ lại','Kế thừa có chọn lọc khác cả giữ nguyên lẫn phủ định sạch trơn.'],
'san-xuat':['Công cụ lao động quan trọng nhưng không thay thế vai trò quyết định của người lao động.','quyết định','Lực lượng sản xuất là một sự kết hợp. Người lao động làm chủ và sử dụng tư liệu sản xuất.'],
'co-so-ha-tang':['Một thay đổi trong chính sách có thể thúc đẩy hoặc kìm hãm sự phát triển kinh tế.','có thể','Đây là chiều tác động trở lại, không phải bằng chứng rằng kiến trúc thượng tầng quyết định cơ sở hạ tầng.']}
export const section=(c:number,p:string)=>{const n=parseInt(p);return c===1?(n<24?'I. Triết học và vấn đề cơ bản của triết học':'II. Triết học Mác – Lênin và vai trò trong đời sống xã hội'):c===2?(n<83?'I. Vật chất và ý thức':n<116?'II. Phép biện chứng duy vật':'III. Lý luận nhận thức'):n<148?'I. Học thuyết hình thái kinh tế – xã hội':n<172?'II. Giai cấp và dân tộc':n<188?'III. Nhà nước và cách mạng xã hội':n<200?'IV. Ý thức xã hội':'V. Triết học về con người'}
export const examples=[
['nguon-goc','Kinh nghiệm quan sát thiên văn','Khái quát vị trí của con người trong vũ trụ','Sự khác nhau nằm ở cấp độ khái quát và đối tượng của câu hỏi, không phải ở việc câu hỏi có nhắc đến tự nhiên hay không.'],
['quan-he-san-xuat','Đổi máy tiện cơ sang máy CNC','Đổi quyền quyết định phân công trong xưởng','Một thay đổi làm biến đổi công cụ, thay đổi kia liên quan cách con người tổ chức sản xuất. Hãy xác định đối tượng bị thay đổi trước khi gọi tên phạm trù.'],
['co-so-ha-tang','Xây cầu nối hai khu công nghiệp','Thay đổi quan hệ sở hữu trong sản xuất','Cây cầu là công trình vật chất. Quan hệ sở hữu thuộc quan hệ sản xuất, là thành phần của cơ sở hạ tầng theo nghĩa triết học.']]

