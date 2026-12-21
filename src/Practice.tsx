import review from './review261.json'
import {useState} from 'react'
import bank from './practice-bank.json'
import {chapters} from './data'
import {exam} from './exam'
import ChapterBank from './ChapterBank'
import ImportedExam from './ImportedExam'

type Attempt = {answers: Record<number,number>; done:boolean}
const empty = ():Attempt=>({answers:{},done:false})
const label=(i:number,text:string)=>'ABCD'[i]+'. '+text

export default function Practice({arg}:{arg?:string}){
  if(arg==='bank261')return <ChapterBank/>
  if(arg==='theory40'||arg==='pdf40')return <ImportedExam key={arg} isTheory={arg==='theory40'}/>
  const set=Number(arg)
  if(![1,2,3].includes(set))return <><h1>Luyện trắc nghiệm</h1><p>Chọn một bộ. Mỗi câu có một đáp án đúng; bạn có thể đổi lựa chọn trước khi nộp.</p>
    <article className="panel"><small>Đề thi · Ngân hàng · Tự ôn</small><h2>Kho đề & ngân hàng</h2><p>Chọn học kỳ, nguồn và chương. Luyện từng câu, xem đáp án hoặc tạo đề thi thử.</p><a className="cta" href="#practice/library">Mở kho đề →</a></article>
    <article className="panel"><small>40 câu · Có bấm giờ</small><h2>Thi thử ngẫu nhiên</h2><p>Tự chọn chương và nguồn hoặc thi thử đủ ba chương. Xem lời giải sau khi nộp bài.</p><a className="cta" href="#mock">Tạo đề thi thử →</a></article>
    <article className="panel"><small>Ba chương · 12 chủ đề</small><h2>Kho câu hỏi theo chương</h2><p>Lọc theo bài kiểm tra LMS, Quiz C1–C3, chữ đỏ trên slide hoặc câu cô nhấn mạnh. Chọn đáp án để kiểm tra ngay.</p><a className="cta" href="#practice/bank261">Luyện theo chương →</a></article>
    <article className="panel"><small>40 câu · Lý thuyết</small><h2>Đề 40 câu lý thuyết</h2><p>Ôn các trường phái triết học, phép biện chứng và lý luận nhận thức. Làm bài để tự chấm điểm hoặc xem giải thích từng câu.</p><a className="cta" href="#practice/theory40">Làm đề lý thuyết →</a></article>
    <article className="panel"><small>40 câu · Ba chương · 45 phút gợi ý</small><h2>Đề luyện 40 câu vận dụng</h2><p>Nhập từ PDF bạn cung cấp, kèm đầy đủ đáp án và giải thích từng câu.</p><div className="tabs"><a className="cta" href="#practice/pdf40">Mở đề 40 câu →</a><a href="./exams/De_luyen_Triet_hoc_Mac_Lenin_40_cau.pdf" download>Tải PDF kèm đáp án</a></div></article>{chapters.map((c,i)=><article className="panel" key={c}><small>30 câu · Thang điểm 10</small><h2>Bộ {i+1}: {c}</h2><a className="cta" href={'#practice/'+(i+1)}>Vào bộ {i+1} →</a></article>)}</>
  return <Paper key={set} set={set}/>
}
function Paper({set}:{set:number}){
  const qs=bank.filter(q=>q.set===set),key='sp1031.practice.v1.'+set
  const [a,A]=useState<Attempt>(()=>{try{
    const v=JSON.parse(localStorage.getItem(key)||'null')
    if(v&&typeof v.done==='boolean'&&v.answers&&typeof v.answers==='object'&&!Array.isArray(v.answers)&&Object.entries(v.answers).every(([n,i])=>qs.some(q=>String(q.n)===n)&&[0,1,2,3].includes(Number(i))&&typeof i==='number'))return v
  }catch{/* A new attempt also works when storage is unavailable. */}return empty()})
  const [confirm,C]=useState(false),[storageWarning,W]=useState(false)
  const save=(next:Attempt)=>{A(next);try{localStorage.setItem(key,JSON.stringify(next))}catch{W(true)}}
  const wrong=qs.filter(q=>a.answers[q.n]!==q.correct)
  const score=qs.length-wrong.length,answered=Object.keys(a.answers).length
  function finish(){save({...a,done:true});C(false);window.scrollTo(0,0)}
  return <><a href="#practice">← Chọn bộ đề</a><h1>Bộ {set}: {chapters[set-1]}</h1>
    {storageWarning&&<p role="status">Trình duyệt chưa lưu được bài này. Hãy giữ trang mở đến khi xem kết quả.</p>}
    {a.done?<><section className="panel" aria-label="Kết quả"><h2>Kết quả: {(10*score/qs.length).toLocaleString('vi-VN',{maximumFractionDigits:2})}/10</h2><p>{score}/30 câu đúng · {answered-score} câu sai · {30-answered} câu bỏ trống</p><button onClick={()=>{save(empty());C(false)}}>Làm lại bộ này</button></section><h2>Đối chiếu 30 câu và phân tích từng lựa chọn</h2>{!wrong.length&&<p>Bạn đã trả lời đúng cả 30 câu.</p>}{qs.map(q=>{
      const [source,...reasons]=review[(q.set-1)*30+q.n-1]
      const info=exam.find(e=>e.set===set&&e.n===q.n)!
      return <article className="panel" key={q.n}><h3>Câu {q.n}. {q.prompt}</h3><p>Bạn chọn: {a.answers[q.n]===undefined?'Chưa trả lời':label(a.answers[q.n],q.choices[a.answers[q.n]])}</p><p><strong>Đáp án đúng: {label(q.correct,q.choices[q.correct])}</strong></p><p>{info.why}</p><small>{source}</small><details><summary>Vì sao loại ba phương án còn lại?</summary>{reasons.map(v=><p key={v}>{v}</p>)}</details><a href={'#lesson/'+info.lesson}>Ôn lại bài liên quan →</a></article>})}</>:<><p>Đã trả lời {answered}/30 câu. Mỗi câu có trọng số như nhau; câu bỏ trống không được điểm.</p>{qs.map(q=><fieldset className="panel" key={q.n}><legend><b>Câu {q.n}.</b> {q.prompt}</legend>{q.choices.map((op,i)=><label key={i} style={{display:'flex',alignItems:'baseline',gap:10,padding:'8px 0',cursor:'pointer'}}><input style={{width:'auto',flexShrink:0}} type="radio" name={'q'+q.n} checked={a.answers[q.n]===i} onChange={()=>{C(false);save({...a,answers:{...a.answers,[q.n]:i}})}}/>{label(i,op)}</label>)}</fieldset>)}{confirm?<section className="panel"><p>Còn {30-answered} câu chưa trả lời. Bạn vẫn muốn nộp?</p><button onClick={finish}>Xác nhận nộp</button> <button onClick={()=>C(false)}>Tiếp tục làm</button></section>:<button className="cta" onClick={()=>answered===30?finish():C(true)}>Nộp bài</button>}</>}
  </>
}
