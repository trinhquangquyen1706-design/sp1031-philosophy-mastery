import notes from './slide-notes.json'
import {lessons,type Lesson} from './data'
import {section} from './supplement'

const maps=import.meta.glob<string>('./maps/*.svg',{eager:true,query:'?inline',import:'default'})
export function SlideReview({l}:{l:Lesson}) {
  const rows=notes.filter(x=>x.id===l.id)
  return rows.length?<section id="slide-review"><h2>Đọc theo slide</h2>{rows.map(x=><div key={x.title}><h3>{x.title}</h3><p>{x.body}</p><small>Đối chiếu: Chương {l.c}, {l.c===3?'slide':'trang PDF slide'} {x.p} · Giáo trình 2021, mục {section(l.c,l.p)}.</small></div>)}</section>:null
}
export function SectionMap({l}:{l:Lesson}) {
  const part=section(l.c,l.p)
  const siblings=lessons.filter(t=>t.c===l.c&&section(t.c,t.p)===part)
  const last=siblings[siblings.length-1]
  const src=maps['./maps/'+last.id+'.svg']
  if(!src)return null
  return l.id===last.id?<figure className="panel" id="section-map"><figcaption><h2>Sơ đồ cuối phần</h2><p>Chương {l.c} · {part}</p></figcaption><img style={{width:'100%',maxWidth:720,height:'auto'}} src={src} alt={'Sơ đồ tổng kết '+part}/><p><a href={src} download={'SP1031-'+last.id+'.svg'}>Tải ảnh sơ đồ (SVG)</a></p><details><summary>Ôn theo các bài trong phần</summary>{siblings.map(t=><p key={t.id}><a href={'#lesson/'+t.id}>{t.title}</a> — {t.quick}</p>)}</details></figure>:<p><a href={'#lesson/'+last.id+'/mindmap'}>Xem sơ đồ cuối phần: {part}</a></p>
}
