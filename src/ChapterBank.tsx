import {useRef,useState} from 'react'
import {chapters,fold} from './data'
import {items,sections} from './bank261.json'
import './bank261.css'

const sources=[['lms','Bài kiểm tra LMS'],['qz','Quiz C1–C3'],['red','Chữ đỏ trên slide phạm vi'],['cnm','Cô nhấn mạnh']]
const filters=[['focus','Bốn nguồn trọng tâm'],...sources,['all','Tất cả']]
type Question=typeof items[number]
const match=(q:Question,k:string)=>k==='all'||(k==='focus'?sources.some(([id])=>q.g.includes(id)):q.g.includes(k))
const key='sp1031.bank261.answers.v1'
type Answers=Record<string,number>
function read():Answers{
  try{
    const obj=JSON.parse(localStorage.getItem(key)||'{}')
    return Object.fromEntries(items.filter(q=>[0,1,2,3].includes(obj[q.id])).map(q=>[q.id,obj[q.id]]))
  }catch{return {}}
}
const size=10
export default function ChapterBank(){
  const [src,source]=useState('focus'),[ch,chapter]=useState(0),[sec,section]=useState(-1)
  const [query,search]=useState(''),[page,turn]=useState(0),[mode,view]=useState('practice')
  const [answers,update]=useState(read),[warning,warn]=useState(false)
  const top=useRef<HTMLDivElement>(null)
  function save(next:Answers){
    update(next)
    try{localStorage.setItem(key,JSON.stringify(next));warn(false)}catch{warn(true)}
  }
  const scoped=items.filter(q=>match(q,src))
  const byChapter=(n:number)=>scoped.filter(q=>!n||sections[q.s].ch===n)
  const term=fold(query.trim())
  const pool=byChapter(ch).filter(q=>(sec===-1||q.s===sec)&&(!term||fold([q.q,...q.o].join(' ')).includes(term)))
  const right=pool.filter(q=>answers[q.id]===q.a).length
  const wrong=pool.filter(q=>answers[q.id]!=null&&answers[q.id]!==q.a)
  const list=mode==='wrong'?wrong:pool
  const pages=Math.ceil(list.length/size)
  const current=Math.max(0,Math.min(page,pages-1))
  const start=current*size
  function go(n:number){turn(n);top.current?.scrollIntoView({block:'start'})}
  const pager=pages>1&&<div className="bankPager"><button disabled={!current} onClick={()=>go(current-1)}>Trang trước</button>
    <select aria-label="Trang câu hỏi" value={current} onChange={e=>go(+e.target.value)}>{Array.from({length:pages},(_,i)=><option key={i} value={i}>Trang {i+1}/{pages}</option>)}</select>
    <button disabled={current+1>=pages} onClick={()=>go(current+1)}>Trang sau</button></div>
  return <div className="bank261">
    <a href="#practice">← Chọn bộ đề</a>
    <header className="pagehead"><h1>Kho câu hỏi theo chương</h1><p>Chọn một đáp án để xem kết quả ngay. Những câu thuộc nhiều nguồn chỉ tính một lần. Đã loại các câu thuộc đề 243.</p></header>
    <section className="panel">
      <h3>Nguồn câu hỏi</h3>
      <div className="tabs">{filters.map(([k,t])=><button key={k} aria-pressed={src===k} className={src===k?'on':''} onClick={()=>{source(k);chapter(0);section(-1);search('');turn(0);view('practice')}}>{t} · {items.filter(q=>match(q,k)).length}</button>)}</div>
      <h3>Chọn chương</h3>
      <div className="tabs">{[0,1,2,3].map(n=><button key={n} aria-pressed={ch===n} className={ch===n?'on':''} onClick={()=>{chapter(n);section(-1);turn(0)}}>{n?'Chương '+n:'Cả ba chương'} · {byChapter(n).length}</button>)}</div>
      {ch>0&&<strong>{chapters[ch-1]}</strong>}
      <div className="bankFields"><label>Chủ đề<select value={sec} onChange={e=>{section(+e.target.value);turn(0)}}><option value="-1">Tất cả chủ đề</option>{sections.map((s,i)=>{const count=scoped.filter(q=>q.s===i).length;return (!ch||s.ch===ch)&&count>0&&<option value={i} key={i}>{s.title} ({count})</option>})}</select></label>
      <label>Tìm câu hỏi hoặc lựa chọn<input type="search" value={query} placeholder="Ví dụ: mau thuan" onChange={e=>{search(e.target.value);turn(0)}}/></label></div>
      <small>Nguồn: Ontriet261.html. “Tất cả” bao gồm cả câu không thuộc bốn nhóm trọng tâm. Đáp án và ghi chú giữ theo tài liệu.</small>
    </section>
    <div ref={top} className="bankTop">
      <div className="tabs">{[['practice','Làm bài'],['review','Đáp án & giải thích'],['wrong','Câu sai']].map(([k,t])=><button key={k} aria-pressed={mode===k} className={mode===k?'on':''} onClick={()=>{view(k);turn(0)}}>{t}</button>)}</div>
      <p role="status">{pool.length} câu · {right} đúng · {wrong.length} sai · {pool.length-right-wrong.length} chưa làm</p>
      {warning&&<p role="alert">Trình duyệt chưa lưu được câu trả lời. Hãy giữ trang mở.</p>}
      {pager}
    </div>
    {!list.length&&<p className="panel">{mode==='wrong'?'Chưa có câu sai trong nhóm này.':'Không có câu khớp. Thử bỏ từ khóa hoặc chọn chương khác.'}</p>}
    {list.slice(start,start+size).map((q,i)=>{
      const picked=answers[q.id],show=mode!=='practice'||picked!=null
      const tags=sources.filter(([k])=>q.g.includes(k)).map(([,label])=>label)
      return <article key={q.id} className="panel bankQuestion">
        <small>Chương {sections[q.s].ch} · {sections[q.s].title}</small>
        <h3>Câu {start+i+1}. {q.q}</h3>
        <div className="bankTags">{tags.concat(q.g.includes('mr')?['Mở rộng']:[],q.g.includes('mh')?['Nguồn lưu ý: câu mơ hồ']:[]).join(' · ')}</div>
        {q.o.map((o,j)=><button key={j} className={'bankOption '+(show&&j===q.a?'good':picked===j?'bad':'')} disabled={show} onClick={()=>save({...answers,[q.id]:j})}><b>{'ABCD'[j]}.</b><span>{o}{show&&j===q.a&&<strong> · Đáp án đúng</strong>}{picked===j&&<small> · Bạn chọn</small>}</span></button>)}
        {show&&<div className="bankAnswer" aria-live="polite"><b>{picked==null?'Đáp án':picked===q.a?'Chính xác':'Chưa đúng. Đáp án'}: {'ABCD'[q.a]}</b><p>{q.e}</p></div>}
        {picked!=null&&mode==='practice'&&<button onClick={()=>{const next={...answers};delete next[q.id];save(next)}}>Thử lại câu này</button>}
      </article>
    })}
    {pager}
    {right+wrong.length>0&&<button onClick={()=>{if(confirm('Xóa lựa chọn của '+(right+wrong.length)+' câu đã làm trong bộ lọc hiện tại? Các nhóm có chung câu cũng sẽ được cập nhật.')){const next={...answers};pool.forEach(q=>delete next[q.id]);save(next);view('practice');go(0)}}}>Làm lại nhóm đang lọc</button>}
  </div>
}
