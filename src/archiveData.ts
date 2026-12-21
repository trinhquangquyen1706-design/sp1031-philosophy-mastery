import {hint} from './archiveHints'
import raw from './archive.json'

export const groups=[
  ['Đề thi theo học kỳ','hk243','hk211','reserve','hk203'],
  ['Ngân hàng trắc nghiệm','hk251','cw','s500','s300'],
  ['Tự ôn và đối chiếu','hk201','hk242']
]
export const titles:Record<string,string>={
  hk243:'HK243 · Mã đề 4589',hk211:'HK211 · Ca 14h / Đề 1',reserve:'HK211 · Dự trữ 16h',hk203:'HK203 · Cuối kỳ',
  hk251:'HK251 · KHDL K24',cw:'HCMUT · 180 câu',s500:'Studocu · 500 câu 2024',s300:'Studocu · 300 câu',
  hk201:'HK201 · Courseware C1–C3',hk242:'HK242 · Tài liệu theo chương'
}
export const descriptions:Record<string,string>={
  hk243:'Gộp bản đề trắng và hai bản kèm đáp án. Chấm theo đáp án tham khảo của mã 4589.',
  hk211:'Gộp hai bản đảo thứ tự. Dùng thứ tự ca 14h và đáp án tham khảo đã đối chiếu, không chấm theo các nút được chọn sẵn.',
  reserve:'Bản dự trữ không kèm khóa. Đáp án do người biên soạn bổ sung, chỉ dùng để tự ôn.',
  hk203:'Biên soạn lại từ bản scan, đối chiếu với phần ôn tập trong Courseware. Đáp án tham khảo.',
  hk251:'Nguyễn Đình Thái · KHDL K24. Gồm 27 câu dễ, 30 câu trung bình và 25 câu khó, có giải thích.',
  cw:'Đã gộp 1 câu lặp. Chấm theo phần tô sáng. Đánh số theo thứ tự xuất hiện vì tài liệu có hai câu 121.',
  s500:'Bản gốc có 500 câu. Đã gộp 18 câu lặp trong cùng chương. Giữ số câu trong từng chương và dùng bảng gợi ý cuối chương.',
  s300:'298 câu trắc nghiệm và 2 câu tự luận ngắn. Đánh số theo thứ tự xuất hiện.',
  hk201:'Ba bộ Courseware, mỗi chương 30 câu. Tự trả lời trước khi mở đáp án.',
  hk242:'Các trang ôn tập dạng ảnh, có đánh dấu đáp án. Đã bỏ phần đề trùng và các trang lặp. Chọn ảnh để phóng to.'
}
const indexed=raw.map(x=>({...x,e:x.e||hint(x.q)||'',id:[x.t,x.ch,x.n].join('-')}))
// Keep source numbers for review, but show the same question only once per chapter and set.
const seen=new Set<string>()
export const records=indexed.filter(x=>{
  const key=JSON.stringify([x.t,x.ch,x.q,x.o,x.a,x.e])
  if(seen.has(key))return false
  seen.add(key)
  return true
})
export const gradable=records.filter(x=>x.a>=0)
export const mockTitles=Object.fromEntries(Object.entries(titles).filter(([k])=>gradable.some(x=>x.t===k)))
export const scans=Array.from({length:42},(_,i)=>i+1).filter(p=>(p>=2&&p<=24)||p>=37).map(p=>({p,ch:p<=6?1:p<=18?2:p<=24?3:0}))
export function where(x:typeof records[number]){
  const level=x.t==='hk251'?Number(x.n)<=27?'Dễ · ':Number(x.n)<=57?'Trung bình · ':'Khó · ':''
  return level+'Chương '+x.ch+' · Câu '+String(x.n).split('-').pop()
}
export function letter(k:number){return 'ABCDEF'[k]}

