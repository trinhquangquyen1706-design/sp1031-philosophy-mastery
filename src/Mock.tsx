import {useEffect,useState} from 'react'
import {byId,chapters,draw,poolFor,sources} from './mockBank'
import './mock.css'

const key='sp1031.mock.v1'
type Attempt={ids:string[],answers:(number|null)[],index:number,start:number,end:number,submitted:number}
function restore():Attempt|null {
  try{
    const a:Attempt=JSON.parse(localStorage.getItem(key)||'null')
    if(a.ids.length===40&&a.ids.every(id=>byId.has(id))&&a.answers.length===40)return a
  }catch{ /* No saved test */ }
  return null
}
function toggle<T>(arr:T[],val:T){
  return arr.includes(val)?arr.filter(x=>x!==val):[...arr,val]
}
const clock=(s:number)=>[Math.floor(s/60),s%60].map(x=>String(x).padStart(2,'0')).join(':')
const all=Object.keys(sources)
export default function Mock({source}:{source?:string}){
  const [a,set]=useState(restore)
  const [balanced,mode]=useState(!source)
  const [selected,select]=useState(chapters)
  const [tags,filter]=useState(source&&all.includes(source)?[source]:all)
  const [minutes,duration]=useState(45)
  const [now,tick]=useState(Date.now)
  const [confirm,ask]=useState(false)
  const [failed,warn]=useState(false)
  const [onlyWrong,missed]=useState(false)
  const end=a&&!a.submitted?a.end:0
  useEffect(()=>{
    if(!end)return
    function update(){
      const time=Date.now()
      tick(time)
      if(time>=end)set(prev=>prev&&!prev.submitted?{...prev,submitted:end}:prev)
    }
    update()
    const timer=setInterval(update,500)
    document.addEventListener('visibilitychange',update)
    return ()=>{clearInterval(timer);document.removeEventListener('visibilitychange',update)}
  },[end])
  useEffect(()=>{
    try{
      if(a)localStorage.setItem(key,JSON.stringify(a))
      else localStorage.removeItem(key)
    }catch{warn(true)}
  },[a])
  function begin(){
    const ids=draw(poolFor(balanced?chapters:selected,tags),balanced).map(x=>x.id)
    if(ids.length!==40)return
    const start=Date.now()
    tick(start);ask(false);missed(false)
    set({ids,answers:Array(40).fill(null),index:0,start,end:start+minutes*60000,submitted:0})
    window.scrollTo(0,0)
  }
  const warning=failed&&<p role="alert">Trình duyệt chặn lưu bài. Hãy giữ trang này mở trong lúc thi.</p>
  if(!a){
    const pool=poolFor(balanced?chapters:selected,tags)
    const counts=chapters.map(c=>pool.filter(x=>x.ch===c).length)
    const short=counts.flatMap((n,i)=>n<13?[i+1]:[])
    const problem=pool.length<40?'Cần ít nhất 40 câu khác nhau. Hãy chọn thêm chương hoặc nguồn.':
      balanced&&short.length?'Chương '+short.join(', ')+' chưa đủ 13 câu. Hãy thêm nguồn hoặc chuyển sang tự chọn.':''
    return <div className="mock">
      <div className="pagehead"><small>SP1031 · 40 câu ngẫu nhiên</small><h1>Thi thử</h1></div>
      <section className="panel">
        <h2>Phạm vi thi</h2>
        <div className="tabs">{['Mô phỏng đề thi thật','Tự chọn chương'].map((s,i)=><button key={s} aria-pressed={balanced===(i===0)} className={balanced===(i===0)?'on':''} onClick={()=>mode(i===0)}>{s}</button>)}</div>
        <p>{balanced?'Mỗi chương có 13 câu. Câu thứ 40 được rút ngẫu nhiên từ một chương còn đủ câu.':'Đề được rút từ các chương bạn chọn, không ấn định số câu mỗi chương.'}</p>
        <div className="mockList">{chapters.map((n,i)=><label key={n}><input type="checkbox" checked={balanced||selected.includes(n)} disabled={balanced} onChange={()=>select(toggle(selected,n))}/>Chương {n}<small>{counts[i]} câu</small></label>)}</div>
      </section>
      <section className="panel">
        <div className="mockBar"><h2>Nguồn câu hỏi</h2><button onClick={()=>filter(tags.length===all.length?[]:all)}>{tags.length===all.length?'Bỏ chọn tất cả':'Chọn tất cả'}</button></div>
        <div className="mockList">{all.map(t=><label key={t}><input type="checkbox" checked={tags.includes(t)} onChange={()=>filter(toggle(tags,t))}/>{sources[t]}</label>)}</div>
      </section>
      <section className="panel">
        <div className="mockBar"><label>Thời gian làm bài<select value={minutes} onChange={e=>duration(+e.target.value)}>{[30,40,45,50,60,90].map(m=><option key={m} value={m}>{m} phút</option>)}</select></label>
        <strong aria-live="polite">{pool.length} câu không trùng</strong>
        <button className="cta" disabled={!!problem} onClick={begin}>Bắt đầu thi</button></div>
        {problem&&<p role="alert">{problem}</p>}
        {warning}<p>Đồng hồ vẫn chạy khi bạn rời trang. Bài tự nộp khi hết giờ. Đáp án và giải thích chỉ hiện sau khi nộp.</p>
      </section>
    </div>
  }
  const qs=a.ids.map(id=>byId.get(id)!)
  const done=a.answers.filter(n=>n!==null).length
  const right=(i:number)=>qs[i].a===a.answers[i]
  const score=qs.filter((_,i)=>right(i)).length
  const i=a.index,x=qs[i]
  function update(change:Partial<Attempt>){
    if(!a||a.submitted)return
    const expired=Date.now()>=a.end
    set(expired?{...a,submitted:a.end}:{...a,...change})
  }
  if(a.submitted)return <div className="mock">
    <section className="panel">
      <small>{a.submitted===a.end?'Hết giờ · Đã tự nộp':'Đã nộp bài'} · {clock(Math.floor((a.submitted-a.start)/1000))}</small>
      <h1>{score/4}/10 điểm</h1>
      <p>{score}/40 đúng · {done-score} sai · {40-done} bỏ trống</p>
      <div className="mockBar">{chapters.map(c=>{
        const total=qs.filter(q=>q.ch===c).length
        return total>0&&<span key={c}>Chương {c}: {qs.filter((q,j)=>q.ch===c&&right(j)).length}/{total} đúng</span>
      })}<button className="cta" onClick={()=>{set(null);window.scrollTo(0,0)}}>Tạo đề mới</button></div>
    </section>
    <div className="mockBar"><h2>Đáp án và giải thích</h2><button onClick={()=>missed(!onlyWrong)}>{onlyWrong?'Xem tất cả':'Chỉ xem câu sai và bỏ trống ('+(40-score)+')'}</button></div>
    {onlyWrong&&score===40&&<p>Bạn đã trả lời đúng cả 40 câu.</p>}
    {qs.map((q,j)=>onlyWrong&&right(j)?null:<article className="panel mockReview" key={q.id}>
      <small>Câu {j+1} · Chương {q.ch} · {q.tags.map(t=>sources[t]).join(' / ')}</small>
      <h3>{q.q}</h3>
      <p>{a.answers[j]===null?'Bỏ trống':(right(j)?'Đúng':'Sai')+' · Bạn chọn: '+q.o[a.answers[j]!]}</p>
      <strong>Đáp án đúng: {'ABCDEF'[q.a]}. {q.o[q.a]}</strong>
      <p>{q.e?'Giải thích: '+q.e:'Nguồn đối chiếu: '+q.tags.map(t=>sources[t]).join(', ')+' · '+q.ref+' (tài liệu chỉ có đáp án)'}</p>
    </article>)}
  </div>
  const left=Math.max(0,Math.ceil((a.end-now)/1000))
  return <div className="mock">
    <div className="mockBar mockClock"><strong role="timer">{clock(left)}</strong><span>Đã làm {done}/40</span><button className="cta" onClick={()=>ask(true)}>Nộp bài</button></div>
    {warning}
    {confirm&&<section className="panel" role="alert"><h3>{done===40?'Bạn đã làm đủ 40 câu.':'Bạn còn '+(40-done)+' câu chưa làm.'}</h3><p>Sau khi nộp, bạn sẽ không thể sửa bài.</p><div className="mockBar"><button onClick={()=>ask(false)}>Làm tiếp</button><button className="cta" onClick={()=>{update({submitted:Date.now()});window.scrollTo(0,0)}}>Xác nhận nộp</button></div></section>}
    <article className="panel" key={i}>
      <small>Câu {i+1} / 40 · Chương {x.ch}</small><h2>{x.q}</h2>
      {x.o.map((o,k)=><button key={k} className="mockOption" aria-pressed={a.answers[i]===k} onClick={()=>{
        const answers=a.answers.slice()
        answers[i]=k;update({answers})
      }}><b>{'ABCDEF'[k]}.</b> {o}</button>)}
      <div className="mockBar"><button disabled={!i} onClick={()=>update({index:i-1})}>Câu trước</button>
      <button disabled={done===40} onClick={()=>update({index:a.answers.indexOf(null)})}>Câu chưa làm</button>
      <button disabled={i===39} onClick={()=>update({index:i+1})}>Câu sau</button></div>
    </article>
    <div className="mockGrid">{qs.map((q,j)=><button key={q.id} aria-current={i===j?'step':undefined} aria-label={'Câu '+(j+1)+(a.answers[j]===null?' chưa làm':' đã làm')} className={a.answers[j]!==null?'answered':''} onClick={()=>update({index:j})}>{j+1}</button>)}</div>
  </div>
}
