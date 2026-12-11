import {useState} from 'react'
import './visual-practice.css'

type Task={tab:string;ask:string;choices:string[];key:number;why:string;hint:string}
type Lab={title:string;intro:string;tasks:Task[]}
const roles=['Cơ sở','Động lực','Mục đích','Tiêu chuẩn kiểm tra chân lý']
const labs:Record<string,Lab>={
 'mau-thuan':{title:'Một xưởng, bốn cách xét mâu thuẫn',intro:'Một xưởng muốn mở rộng sản xuất nhưng cơ chế phân công cũ cản trở phối hợp. Trong giai đoạn chạy thử, đây là trở ngại lớn nhất. Chưa có thông tin về lợi ích giai cấp hay toàn bộ lịch sử của xưởng.',tasks:[
 {tab:'Phạm vi',ask:'Lấy chính xưởng làm phạm vi xét. Hai mặt đối lập nằm ở đâu?',choices:['Bên trong','Bên ngoài'],key:0,why:'Cả nhu cầu mở rộng và cơ chế phân công đều thuộc xưởng.',hint:'Đừng lấy quan hệ giữa xưởng và thị trường để thay cho hai mặt đang xét.'},
 {tab:'Bản chất',ask:'Dữ kiện có đủ để gọi đây là mâu thuẫn cơ bản của xưởng không?',choices:['Chắc chắn cơ bản','Chắc chắn không cơ bản','Chưa đủ dữ kiện'],key:2,why:'Cần biết nó có quy định bản chất và chi phối toàn bộ quá trình tồn tại của sự vật không.',hint:'Nổi bật lúc chạy thử chưa có nghĩa quyết định bản chất suốt quá trình.'},
 {tab:'Giai đoạn',ask:'Trong giai đoạn chạy thử, mâu thuẫn này giữ vai trò nào?',choices:['Thứ yếu','Chủ yếu'],key:1,why:'Tình huống xác định đây là trở ngại chi phối giai đoạn đang xét.',hint:'Hãy xét vai trò trong giai đoạn, không phải nguồn gốc bên trong hay bên ngoài.'},
 {tab:'Lợi ích xã hội',ask:'Có thể kết luận đây là một mâu thuẫn đối kháng không?',choices:['Có, vì cản trở rất lớn','Chưa có căn cứ'],key:1,why:'Đối kháng xét sự đối lập về lợi ích cơ bản giữa các lực lượng xã hội.',hint:'Mức độ căng thẳng hay mức thiệt hại không tự cho biết tính chất lợi ích.'}]},
 'thuc-tien':{title:'Xưởng quá nhiệt: việc nào, vai trò nào?',intro:'Một nhóm kỹ thuật điều tra vì sao máy quá nhiệt. Chọn một sự kiện, rồi ghép với vai trò của thực tiễn được nhấn mạnh trong sự kiện đó.',tasks:[
 {tab:'Đo máy',ask:'Các lần đo cung cấp số liệu để nhóm hình thành giả thuyết.',choices:roles,key:0,why:'Số liệu từ hoạt động thực tế là chất liệu để hình thành nhận thức.',hint:'Ở bước này nhóm chưa dùng phép đo để kiểm tra một dự đoán đã có.'},
 {tab:'Đặt vấn đề',ask:'Máy dừng liên tục buộc nhóm phải tìm ra nguyên nhân mới.',choices:roles,key:1,why:'Nhu cầu giải quyết trở ngại thúc đẩy quá trình tìm hiểu.',hint:'Câu hỏi là điều gì thôi thúc nghiên cứu, chưa phải tri thức dùng vào đâu.'},
 {tab:'Ứng dụng',ask:'Nhóm dùng hiểu biết thu được để thiết kế lại lịch vận hành.',choices:roles,key:2,why:'Tri thức quay lại phục vụ việc cải thiện vận hành.',hint:'Ứng dụng để sửa máy khác với chạy thử nhằm xác định giả thuyết đúng hay sai.'},
 {tab:'Chạy thử',ask:'Nhóm thay đổi tải theo giả thuyết, so sánh nhiệt độ đo được với dự đoán.',choices:roles,key:3,why:'Đối chiếu dự đoán với kết quả thực tế giúp kiểm nghiệm tri thức.',hint:'Đây vẫn là phép đo, nhưng chức năng lần này là kiểm chứng, không chỉ thu dữ liệu ban đầu.'}]},
 'nha-nuoc':{title:'Giải mã một nhà nước phong kiến',intro:'Trong một vương quốc phong kiến, lãnh chúa nắm quyền ở từng vùng. Chính quyền tổ chức bảo vệ đê, cử sứ đoàn và thu thuế để duy trì bộ máy. Chạm từng chi tiết để phân loại.',tasks:[
 {tab:'Phong kiến',ask:'“Phong kiến” cho biết điều gì?',choices:['Kiểu nhà nước','Hình thức tổ chức','Chức năng'],key:0,why:'Kiểu gắn với cơ sở kinh tế và bản chất giai cấp.',hint:'Từ “phong kiến” chưa cho biết quyền lực tập trung hay phân tán.'},
 {tab:'Cát cứ',ask:'Các lãnh chúa chia nhau quyền lực ở địa phương cho thấy điều gì?',choices:['Kiểu nhà nước khác','Hình thức phân quyền','Chức năng đối ngoại'],key:1,why:'Phân quyền mô tả cách tổ chức và phân bố quyền lực trong cùng kiểu phong kiến.',hint:'Thay cách tổ chức quyền lực không mặc nhiên thay kiểu nhà nước.'},
 {tab:'Bảo vệ đê',ask:'Xét theo nội dung, việc tổ chức bảo vệ đê phục vụ dân cư thể hiện chức năng nào?',choices:['Chức năng xã hội','Chức năng đối ngoại','Hình thức tập quyền'],key:0,why:'Tổ chức công việc chung thuộc chức năng xã hội; xét theo phạm vi, đây còn là đối nội.',hint:'Nội dung hoạt động và phạm vi hoạt động là hai tiêu chí khác nhau.'},
 {tab:'Cử sứ đoàn',ask:'Xét theo phạm vi, việc cử sứ đoàn sang nước láng giềng thuộc chức năng nào?',choices:['Đối nội','Đối ngoại'],key:1,why:'Đối tượng quan hệ nằm ngoài quốc gia.',hint:'Đối nội là quản lý, tổ chức hoạt động trong nước.'},
 {tab:'Thu thuế',ask:'Thuế khóa trong tình huống này là gì?',choices:['Một kiểu nhà nước','Một hình thức chính thể','Công cụ duy trì bộ máy'],key:2,why:'Thuế cung cấp nguồn lực vật chất cho chính quyền.',hint:'Nguồn thu không tự xác định kiểu nhà nước hay cách tổ chức quyền lực.'}]}}

function Pick({task,onRight}:{task:Task;onRight?:()=>void}){
 const [v,V]=useState<number|null>(null)
 return <div><h3>{task.ask}</h3><div className="vp-options">{task.choices.map((s,i)=><button key={s} type="button" aria-pressed={v===i} onClick={()=>{V(i);if(i===task.key)onRight?.()}}>{s}</button>)}</div><div aria-live="polite">{v!==null&&<p className="vp-answer"><b>{v===task.key?'Đúng. ':'Chưa đúng. '}</b>{v===task.key?task.why:task.hint}</p>}</div></div>
}
function Cases({lab}:{lab:Lab}){
 const [i,I]=useState(0)
 return <><h2>{lab.title}</h2><p>{lab.intro}</p><div className="vp-tabs">{lab.tasks.map((t,j)=><button key={t.tab} aria-pressed={i===j} onClick={()=>I(j)}>{t.tab}</button>)}</div><Pick key={i} task={lab.tasks[i]}/></>
}
const claims=[
 ['Con người có thể nhận thức thế giới.','Khả tri','Đây là lời khẳng định về khả năng nhận thức, không nói vật chất hay ý thức có trước.'],
 ['Vật chất có trước và quyết định ý thức.','Duy vật','Phát biểu xác định cái có trước, chưa trực tiếp trả lời câu hỏi về khả năng nhận thức.'],
 ['Tinh thần là cái có trước và quyết định vật chất.','Duy tâm','Lấy tinh thần làm cái có trước là duy tâm; không vì thế kết luận người nói phủ nhận khả năng nhận thức.'],
 ['Con người không thể biết được bản chất của thế giới.','Bất khả tri','Phát biểu phủ nhận khả năng nhận thức bản chất, không đơn thuần là hoài nghi một kết quả cụ thể.']]
function Axes(){
 const [i,I]=useState(0),[next,N]=useState(false);const a=claims[i],being=i===1||i===2
 return <><h2>Hai mặt, hai câu hỏi độc lập</h2><div className="vp-tabs">{claims.map((_,j)=><button key={j} aria-pressed={i===j} onClick={()=>{I(j);N(false)}}>Phát biểu {j+1}</button>)}</div><blockquote>{a[0]}</blockquote><Pick key={i} onRight={()=>N(true)} task={{tab:'',ask:'① Phát biểu đang trả lời câu hỏi nào?',choices:['Vật chất hay ý thức có trước?','Con người có thể nhận thức thế giới không?'],key:being?0:1,why:being?'Đây là mặt bản thể luận.':'Đây là mặt nhận thức luận.',hint:'Tìm xem câu nói về cái quyết định hay về khả năng biết.'}}/>{next&&<Pick key={'next'+i} task={{tab:'',ask:'② Theo tiêu chí vừa chọn, đó là lập trường nào?',choices:being?['Duy vật','Duy tâm']:['Khả tri','Bất khả tri'],key:i===2||i===3?1:0,why:a[2],hint:'Xét đúng vế của vấn đề và chiều khẳng định trong phát biểu.'}}/>}</>
}
const tracks=[
 {who:'Mác và Ăngghen',periods:[
 ['1841–1844','Chuyển lập trường','Từ duy tâm và dân chủ cách mạng sang duy vật và chủ nghĩa cộng sản.'],
 ['1844–1848','Xây dựng nguyên lý','Đề xuất các nguyên lý duy vật biện chứng và duy vật lịch sử.'],
 ['1848–1895','Phát triển hệ thống','Nghiên cứu khoa học và tổng kết thực tiễn để bổ sung, phát triển lý luận.']]},
 {who:'Lênin',periods:[
 ['1893–1907','Bảo vệ lý luận','Bảo vệ chủ nghĩa Mác, góp phần chuẩn bị về chính trị và tổ chức cho cách mạng Nga.'],
 ['1907–1917','Phát triển lý luận','Giải đáp vấn đề triết học do khoa học tự nhiên và thời đại đế quốc chủ nghĩa đặt ra.'],
 ['1917–1924','Tổng kết thực tiễn','Phát triển lý luận qua kinh nghiệm cách mạng và xây dựng xã hội mới.']]}]
function Timeline(){
 const [v,V]=useState('0-0')
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="900" height="340" viewBox="0 0 900 340"><rect width="900" height="340" fill="#faf8f1"/><g font-family="Arial,sans-serif" fill="#183d35"><text x="28" y="36" font-size="24">Các giai đoạn phát triển · SP1031</text>'+tracks.map((t,i)=>'<text x="28" y="'+(78+130*i)+'" font-size="21">'+t.who+'</text><path d="M38 '+(101+i*130)+'h700" stroke="#86a591"/>'+t.periods.map(([s,h],j)=>'<circle cx="'+(40+j*285)+'" cy="'+(101+i*130)+'" r="6" fill="#48745e"/><text x="'+(28+j*285)+'" y="'+(133+i*130)+'" font-size="18">'+s+'</text><text x="'+(28+j*285)+'" y="'+(158+i*130)+'" font-size="16">'+h+'</text>').join('')).join('')+'</g></svg>'
 const [r,c]=v.split('-').map(Number),active=tracks[r].periods[c]
 return <><h2>Dòng thời gian Mác – Ăngghen và Lênin</h2><p>Đọc từng hàng từ trái sang phải. Chạm một giai đoạn để xem đóng góp chính.</p>{tracks.map((t,i)=><div key={t.who}><h3>{t.who}</h3><div className="vp-track">{t.periods.map(([s,h],j)=><button key={s} aria-pressed={v===i+'-'+j} onClick={()=>V(i+'-'+j)}><b>{s}</b><br/>{h}</button>)}</div></div>)}<p className="vp-answer" aria-live="polite"><b>{active[0]}:</b> {active[2]}</p><a download="SP1031-dong-thoi-gian.svg" href={'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)}>Tải ảnh dòng thời gian (SVG)</a></>
}
export default function VisualPractice({id}:{id:string}){
 const lab=labs[id]
 if(!lab&&id!=='van-de-co-ban'&&id!=='phat-trien-triet-mac')return null
 return <section key={id} className="vp" id="visual-practice"><small>GÓC TƯƠNG TÁC · SP1031</small>{lab?<Cases lab={lab}/>:id==='van-de-co-ban'?<Axes/>:<Timeline/>}</section>
}
