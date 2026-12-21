import {useState} from 'react'
import {fold} from './data'
import {groups,titles,descriptions,records,scans,where,letter} from './archiveData'
import './mock.css'
import './archive.css'

export default function Archive({source}:{source?:string}){
  if(!source||!Object.hasOwn(titles,source))return <div className="library">
    <div className="pagehead"><small>SP1031 · Luyện trắc nghiệm</small><h1>Kho đề & ngân hàng</h1>
    <p>Chọn bộ để luyện từng câu hoặc <a href="#mock">thi thử 40 câu có bấm giờ →</a></p></div>
    {groups.map(([name,...tags])=><section key={name}><h2>{name}</h2><div className="panel">
      {tags.map(t=><a key={t} className="libRow" href={'#practice/library/'+t}><span><b>{titles[t]}</b><small>{descriptions[t]}</small></span>
        <strong>{t==='hk242'?scans.length+' trang':records.filter(x=>x.t===t).length+' câu'} →</strong></a>)}
    </div></section>)}
  </div>
  return <SetView key={source} t={source}/>
}
function SetView({t}:{t:string}){
  const [ch,chapter]=useState(-1),[term,search]=useState(''),[page,go]=useState(0)
  const key='sp1031.archive.1.'+t
  const [choices,set]=useState<Record<string,number>>(()=>{
    try{return JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{return {}}
  })
  const [unsaved,flag]=useState(false)
  function save(next:Record<string,number>){
    set(next)
    try{localStorage.setItem(key,JSON.stringify(next))}catch{flag(true)}
  }
  const images=t==='hk242'
  const all=records.filter(x=>x.t===t)
  const list=all.filter(x=>(ch===-1||x.ch===ch)&&fold(x.q).includes(fold(term.trim())))
  const pages=scans.filter(x=>ch===-1||x.ch===ch)
  const count=images?pages.length:list.length
  const size=images?1:10
  const max=Math.ceil(count/size)
  const answered=list.filter(x=>choices[x.id]!==undefined)
  function jump(n:number){go(n);window.scrollTo(0,0)}
  const pager=max>1&&<div className="mockBar"><button disabled={!page} onClick={()=>jump(page-1)}>Trang trước</button>
    <select aria-label="Chuyển trang" value={page} onChange={e=>jump(+e.target.value)}>{Array.from({length:max},(_,i)=><option value={i} key={i}>{i+1} / {max}</option>)}</select>
    <button disabled={page>=max-1} onClick={()=>jump(page+1)}>Trang sau</button></div>
  return <div className="library mock">
    <a href="#practice/library">← Kho đề & ngân hàng</a>
    <h1>{titles[t]}</h1><p>{descriptions[t]}</p>
    <section className="panel">
      <div className="tabs">{[-1,1,2,3,0].map(n=>{
        const total=(images?scans:all).filter(x=>n===-1||x.ch===n).length
        return total>0&&<button key={n} aria-pressed={n===ch} className={ch===n?'on':''} onClick={()=>{chapter(n);go(0)}}>{n===-1?'Tất cả':n===0?'Tổng hợp':'Chương '+n} · {total}</button>
      })}</div>
      {!images&&<><label>Tìm trong câu hỏi<input type="search" value={term} placeholder="Nhập từ khóa, có dấu hoặc không dấu" onChange={e=>{search(e.target.value);go(0)}}/></label>
        <div className="mockBar"><b>{count} câu{answered.length>0?' · Đã làm '+answered.length+' · Đúng '+answered.filter(x=>choices[x.id]===x.a).length:''}</b>
        {answered.length>0&&<button onClick={()=>{if(window.confirm('Xóa lựa chọn cho các câu đang lọc?')){const next={...choices};answered.forEach(x=>delete next[x.id]);save(next);go(0)}}}>Làm lại phần này</button>}
        {all.some(x=>x.a>=0)&&<a href={'#mock/'+t}>Thi thử từ bộ này →</a>}</div></>}
      {unsaved&&<p role="alert">Trình duyệt không lưu được tiến độ.</p>}
    </section>
    {pager}
    {images?<article className="panel"><small>HK242 · Trang gốc {pages[page].p}</small><a target="_blank" rel="noreferrer" href={'./hk242/'+pages[page].p+'.jpg'}><img className="sourcePage" src={'./hk242/'+pages[page].p+'.jpg'} alt={'Tài liệu HK242 trang '+pages[page].p}/></a></article>:
      list.slice(page*size,(page+1)*size).map(x=>{
        const picked=choices[x.id]
        return <article key={x.id} className="panel libQ">
          <small>{where(x)}</small><h3>{x.q}</h3>
          {x.o.map((v,k)=><button key={k} className="mockOption" disabled={picked!==undefined} aria-pressed={picked===k} onClick={()=>save({...choices,[x.id]:k})}><b>{letter(k)}.</b>{v}</button>)}
          {x.a<0?<details><summary>Xem đáp án gợi ý</summary><p>{x.e}</p></details>:picked!==undefined&&<div role="status" className="libAns"><b>{picked===x.a?'Đúng':'Chưa đúng'} · Đáp án {letter(x.a)}. {x.o[x.a]}</b>{x.e&&<p>{x.e}</p>}</div>}
        </article>
      })}
    {!count&&<p>Không tìm thấy câu phù hợp. Thử đổi từ khóa hoặc chương.</p>}
    {pager}
  </div>
}
