import {useState} from 'react'
import file from './practice40.json'
import theory from './theory40.json'

type Attempt={answers:Record<string,number>;done:boolean}

const fresh=():Attempt=>({answers:{},done:false})
const option=(i:number,text:string)=>'ABCD'[i]+'. '+text

export default function ImportedExam({isTheory=false}:{isTheory?:boolean}){
  const storageKey=isTheory?'sp1031.practice.theory40.v1':'sp1031.practice.pdf40.v1'
  const {title,questions:qs}=isTheory?theory:file
  const [attempt,setAttempt]=useState<Attempt>(()=>{
    try{
      const data=JSON.parse(localStorage.getItem(storageKey)||'null')
      if(data&&typeof data.done==='boolean'&&data.answers&&typeof data.answers==='object'&&!Array.isArray(data.answers)&&Object.entries(data.answers).every(([n,a])=>qs.some(q=>String(q.n)===n)&&typeof a==='number'&&Number.isInteger(a)&&a>=0&&a<4))return data
    }catch{/* Keep the exam usable when local storage is unavailable. */}
    return fresh()
  })
  const [reference,setReference]=useState(false)
  const [confirmSubmit,setConfirmSubmit]=useState(false)
  const [warning,setWarning]=useState(false)
  const [onlyMissed,setOnlyMissed]=useState(false)
  const total=qs.length,answered=Object.keys(attempt.answers).length
  const score=qs.filter(q=>attempt.answers[q.n]===q.correct).length
  function save(next:Attempt){
    setAttempt(next)
    try{localStorage.setItem(storageKey,JSON.stringify(next));setWarning(false)}catch{setWarning(true)}
  }
  function submit(){save({...attempt,done:true});setConfirmSubmit(false);setOnlyMissed(false);window.scrollTo(0,0)}
  const solution=reference||attempt.done
  return <>
    <a href="#practice">← Chọn bộ đề</a>
    <header className="pagehead"><h1>{title}</h1>{isTheory?<p>Chọn một phương án đúng nhất cho mỗi câu. Mỗi câu đúng được 1 điểm.</p>:<p>Ba chương · {total} câu · Thời gian gợi ý {file.suggestedMinutes} phút. Mỗi câu đúng được 1 điểm, theo PDF.</p>}</header>
    <div className="tabs">
      <button className={!reference?'on':''} aria-pressed={!reference} onClick={()=>setReference(false)}>{attempt.done?'Kết quả bài làm':'Làm đề'}</button>
      <button className={reference?'on':''} aria-pressed={reference} onClick={()=>setReference(true)}>Đáp án & giải thích</button>
      {!isTheory&&<><a href={file.pdf} download={file.sourceFile}>Tải PDF gốc (kèm đáp án)</a>
      <a href={file.pdf+'#page=7'} target="_blank" rel="noreferrer">Mở trang đáp án PDF ↗</a></>}
    </div>
    {isTheory?<p className="source">Câu hỏi và đáp án đúng theo tài liệu ôn tập. Ba phương án còn lại và lời giải từng câu do website biên soạn.</p>:<p className="source">Câu hỏi, thứ tự phương án, đáp án và lời giải được nhập từ tệp bạn cung cấp. Đề luyện tham khảo, không phải đề thi chính thức. Liên kết ôn bài là gợi ý thêm của website.</p>}
    {warning&&<p className="call" role="alert">Trình duyệt chưa lưu được bài làm. Hãy giữ trang mở đến khi xem kết quả.</p>}
    {attempt.done&&!reference&&<section className="panel" aria-label="Kết quả đề 40 câu">
      <h2>Kết quả: {score}/{total} điểm</h2><p>{score} câu đúng · {answered-score} câu sai · {total-answered} câu bỏ trống.</p>
      <button onClick={()=>{if(window.confirm('Làm lại đề sẽ xóa lựa chọn và kết quả lần này. Tiếp tục?')){save(fresh());setConfirmSubmit(false);setOnlyMissed(false)}}}>Làm lại đề 40 câu</button>
      <div className="tabs"><button className={!onlyMissed?'on':''} onClick={()=>setOnlyMissed(false)}>Xem tất cả {total} câu</button><button className={onlyMissed?'on':''} onClick={()=>setOnlyMissed(true)}>Chỉ câu sai và bỏ trống</button></div>
    </section>}
    {reference&&<p className="call">Chế độ tra cứu hiển thị sẵn đáp án và lời giải, không nộp bài hay thay đổi kết quả đã lưu. Để tự kiểm tra, hãy chọn “{attempt.done?'Kết quả bài làm':'Làm đề'}”.</p>}
    {solution?<section aria-label="Lời giải đề 40 câu">
      {!reference&&onlyMissed&&score===total&&<p>Bạn đã trả lời đúng cả {total} câu.</p>}
      {qs.filter(q=>reference||!onlyMissed||attempt.answers[q.n]!==q.correct).map(q=><article className="panel" key={q.n}>
        <h3>Câu {q.n}. {q.prompt}</h3>
        <ol className="examOptions" type="A">{q.choices.map((text,i)=><li key={i}>{text}</li>)}</ol>
        {!reference&&<p>Bạn chọn: {attempt.answers[q.n]===undefined?'Chưa trả lời':option(attempt.answers[q.n],q.choices[attempt.answers[q.n]])}</p>}
        <p><strong>Đáp án đúng: {option(q.correct,q.choices[q.correct])}</strong></p>
        <p>{q.why}</p>
        {isTheory?<p className="source">Câu hỏi và đáp án gốc: trang {q.page} · Giải thích bổ sung</p>:<p className="source">Nguồn PDF: câu hỏi trang {q.page} · đáp án và giải thích trang {q.answerPage}.</p>}
        <a href={'#lesson/'+q.lesson}>Ôn lại bài liên quan →</a>
      </article>)}
      {!isTheory&&<details className="panel"><summary>Hai cách hỏi dễ nhầm · ghi chú trong PDF</summary><p><b>Sinh viên 5 tốt:</b> Hỏi “nguyên lý nào?” → mối liên hệ phổ biến. Hỏi “quan điểm phương pháp luận nào?” → quan điểm toàn diện.</p><p><b>Chị Dậu trong Tắt đèn:</b> Hỏi “mâu thuẫn gì?” → mâu thuẫn giai cấp. Hỏi “hành động cho thấy điều gì?” → sự phản kháng của người nông dân bị áp bức.</p></details>}
    </section>:<>
      <p role="status">Đã trả lời {answered}/{total} câu. Bạn có thể đổi lựa chọn trước khi nộp. Câu bỏ trống không được điểm.</p>
      {qs.map(q=><fieldset className="panel" key={q.n}>
        <legend><b>Câu {q.n}.</b> {q.prompt}</legend>
        {q.choices.map((text,i)=><label className="examChoice" key={i}>
          <input type="radio" name={(isTheory?'theory40-q':'pdf40-q')+q.n} checked={attempt.answers[q.n]===i} onChange={()=>{setConfirmSubmit(false);save({...attempt,answers:{...attempt.answers,[q.n]:i}})}}/>
          <span>{option(i,text)}</span>
        </label>)}
      </fieldset>)}
      {confirmSubmit?<section className="panel"><p>Còn {total-answered} câu chưa trả lời. Bạn vẫn muốn nộp?</p><div className="tabs"><button onClick={submit}>Xác nhận nộp</button><button onClick={()=>setConfirmSubmit(false)}>Tiếp tục làm</button></div></section>:<button className="cta" onClick={()=>answered===total?submit():setConfirmSubmit(true)}>Nộp bài</button>}
    </>}
  </>
}
