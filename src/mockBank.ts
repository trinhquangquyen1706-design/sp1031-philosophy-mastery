import {items,sections} from './bank261.json'
import bank from './practice-bank.json'
import {exam} from './exam'
import theory from './theory40.json'
import applied from './practice40.json'
import cases from './cases261.json'
import rows from './lessons.tsv?raw'
import extra from './additional.tsv?raw'
import {lessons} from './data'
import {correctTraps} from './supplement'
import {gradable,mockTitles,where} from './archiveData'
import notes from './mockNotes.json'

export const sources: Record<string,string> = {
  lms:'Bài kiểm tra LMS', qz:'Quiz C1–C3', red:'Chữ đỏ trên slide', cnm:'Cô nhấn mạnh',
  other:'HK261 · Câu còn lại', bank:'Ba bộ trắc nghiệm SP1031', theory:'Đề 40 câu lý thuyết',
  applied:'Đề 40 câu vận dụng', cases:'Thực hành HK261', trap:'Bẫy đề thi · Đúng/Sai',...mockTitles
}
export type Question={id:string,ch:number,tags:string[],q:string,o:string[],a:number,e:string,ref?:string}
const caseChapters=(rows.trim()+'\n'+extra.trim()).split(/\r?\n/).map(row=>Number(row.split('|')[1]))
const explanations:Record<string,string>=notes
export const questions:Question[]=[
  ...items.map(x=>{
    const tags=x.g.filter(t=>['lms','qz','red','cnm'].includes(t))
    return {id:x.id,ch:sections[x.s].ch,tags:tags.length?tags:['other'],q:x.q,o:x.o,a:x.a,e:explanations[x.id]||x.e}
  }),
  ...bank.map(x=>({id:'bank-'+x.set+'-'+x.n,ch:x.set,tags:['bank'],q:x.prompt,o:x.choices,a:x.correct,
    e:exam.find(y=>y.set===x.set&&y.n===x.n)!.why})),
  ...[theory,applied].flatMap((set,i)=>set.questions.map(x=>{
    const tag=i?'applied':'theory'
    return {id:tag+x.n,ch:lessons.find(l=>l.id===x.lesson)!.c,tags:[tag],q:x.prompt,o:x.choices,a:x.correct,e:x.why}
  })),
  ...cases.map((x,i)=>{
    const a=[1,2,0,2,1,0,2,0,1,1,2,0][i],o=[x[7],x[9]]
    o.splice(a,0,x[6])
    return {id:'case'+i,ch:caseChapters[+x[0]],tags:['cases'],q:x[2]+' Chọn cách xử lý có căn cứ nhất.',o,a,e:x[5]}
  }),
  ...lessons.map(l=>{
    const t=correctTraps[l.id]
    return {id:'trap-'+l.id,ch:l.c,tags:['trap'],q:t?.[0]||l.trap,o:['Đúng','Sai'],a:t?0:1,e:t?.[2]||l.fix}
  }),
  ...gradable.map(x=>({id:x.id,ch:x.ch,tags:[x.t],q:x.q,o:x.o,a:x.a,e:x.e,ref:where(x)}))
]
export const byId=new Map(questions.map(q=>[q.id,q]))
export const chapters=[1,2,3]
export function poolFor(selected:number[],tags:string[]){
  const unique=new Map<string,Question>()
  for(const x of questions){
    if(selected.includes(x.ch)&&x.tags.some(t=>tags.includes(t))){
      const key=x.q.trim().toLowerCase().replace(/\s+/g,' ')
      if(!unique.has(key)) unique.set(key,x)
    }
  }
  return [...unique.values()]
}
function shuffle<T>(arr:T[]){
  const result=arr.slice()
  for(let i=result.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[result[i],result[j]]=[result[j],result[i]]
  }
  return result
}
export function draw(pool:Question[],balanced:boolean){
  if(pool.length<40)return []
  if(!balanced)return shuffle(pool).slice(0,40)
  const parts=chapters.map(ch=>shuffle(pool.filter(q=>q.ch===ch)))
  if(parts.some(p=>p.length<13))return []
  const bonus=shuffle(parts.filter(p=>p.length>=14))[0]
  return shuffle(parts.flatMap(p=>p.slice(0,p===bonus?14:13)))
}
