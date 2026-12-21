import fs from 'node:fs'
import path from 'node:path'
import {pathToFileURL} from 'node:url'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import {chromium} from 'playwright'

const theory=process.argv.includes('--theory')
const data=JSON.parse(fs.readFileSync(theory?'src/theory40.json':'src/practice40.json','utf8'))
const qs=data.questions,key=theory?'sp1031.practice.theory40.v1':'sp1031.practice.pdf40.v1'
assert.equal(qs.length,40)
assert.deepEqual(qs.map(q=>q.n),Array.from({length:40},(_,i)=>i+1))
const ids=['lessons','additional'].flatMap(f=>fs.readFileSync('src/'+f+'.tsv','utf8').trim().split(/\r?\n/).map(x=>x.split('|')[0]))
for(const q of qs){assert.equal(q.choices.length,4);assert.equal(new Set(q.choices).size,4);assert.ok([0,1,2,3].includes(q.correct));assert.ok(q.why.length>50);assert.ok(ids.includes(q.lesson))}
if(theory)assert.equal(qs.map(q=>'ABCD'[q.correct]).join(''),'BDDCAADBBABDCDBDBCCBDCBABCAAADBCBDDCBDDA')
else assert.equal(createHash('sha256').update(fs.readFileSync('public/exams/'+data.sourceFile)).digest('hex'),data.sha256)
console.log('PASS content: 40 questions, 160 choices, 40 answer explanations, stable lesson IDs and source check')
const cache=path.join(process.env.LOCALAPPDATA||'.','ms-playwright')
const exe=process.env.CHROME_PATH||(fs.existsSync(cache)?fs.readdirSync(cache).filter(s=>/^chromium-\d+$/.test(s)).sort().reverse().map(s=>path.join(cache,s,'chrome-win64','chrome.exe')).find(f=>fs.existsSync(f)):undefined)
const browser=await chromium.launch({executablePath:exe})
const root=(process.argv.slice(2).find(x=>!x.startsWith('--'))||pathToFileURL(path.resolve('dist/index.html')).href).split('#')[0]
const evidence=path.resolve('evidence/exam40');fs.mkdirSync(evidence,{recursive:true})
try{
 const context=await browser.newContext({viewport:{width:1365,height:940},reducedMotion:'reduce'})
 const p=await context.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message))
 await p.goto(root+'#practice')
 if(process.argv.includes('--absent')){
  await p.getByRole('heading',{name:'Luyện trắc nghiệm',exact:true}).waitFor()
  assert.equal(await p.getByRole('link',{name:theory?'Làm đề lý thuyết →':'Mở đề 40 câu →',exact:true}).count(),0)
  console.log('BASELINE PASS: existing website has no imported 40-question exam')
 }else{
  await p.getByRole('link',{name:theory?'Làm đề lý thuyết →':'Mở đề 40 câu →',exact:true}).click()
  await p.getByRole('heading',{name:data.title,exact:true}).waitFor()
  await p.locator('fieldset').first().waitFor()
  assert.equal(await p.locator('fieldset').count(),40)
  assert.equal(await p.locator('input[type=radio]').count(),160)
  const other={progress:{'luong-chat':3},version:1,marker:'unrelated-data'}
  await p.evaluate(x=>localStorage.setItem('sp1031.desk.test',JSON.stringify(x)),other)
  const stored=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)||'null'),key)
  await p.getByRole('button',{name:'Đáp án & giải thích',exact:true}).click()
  assert.equal(await p.locator('[aria-label="Lời giải đề 40 câu"] article').count(),40)
  for(const q of qs){
   const article=p.locator('[aria-label="Lời giải đề 40 câu"] article').nth(q.n-1)
   assert.ok((await article.innerText()).includes(q.why))
   assert.ok((await article.innerText()).includes('Đáp án đúng: '+'ABCD'[q.correct]+'. '+q.choices[q.correct]))
   assert.deepEqual(await article.locator('li').allTextContents(),q.choices)
  }
  assert.equal(await stored(),null)
  console.log('PASS answer reference: exact original answers, options and explanations; viewing does not submit')
  await p.getByRole('button',{name:'Làm đề',exact:true}).click()
  await p.locator('input[name$=-q1]').nth(qs[0].correct).check()
  await p.reload()
  assert.equal(await p.locator('input:checked').count(),1)
  assert.equal((await stored()).answers['1'],qs[0].correct)
  for(const q of qs.slice(1,-1))await p.locator('input[name$=-q'+q.n+']').nth(q.n===2?(q.correct+1)%4:q.correct).check()
  await p.getByRole('button',{name:'Nộp bài',exact:true}).click()
  await p.getByText('Còn 1 câu chưa trả lời. Bạn vẫn muốn nộp?',{exact:true}).waitFor()
  await p.getByRole('button',{name:'Tiếp tục làm',exact:true}).click()
  assert.equal(await p.locator('fieldset').count(),40)
  await p.getByRole('button',{name:'Nộp bài',exact:true}).click()
  await p.getByRole('button',{name:'Xác nhận nộp',exact:true}).click()
  assert.ok((await p.getByLabel('Kết quả đề 40 câu',{exact:true}).innerText()).includes('38/40 điểm'))
  await p.getByRole('button',{name:'Chỉ câu sai và bỏ trống',exact:true}).click()
  assert.equal(await p.locator('[aria-label="Lời giải đề 40 câu"] article').count(),2)
  await p.reload()
  assert.ok((await p.getByLabel('Kết quả đề 40 câu',{exact:true}).innerText()).includes('38/40 điểm'))
  await p.screenshot({path:path.join(evidence,'result.png')})
  assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.getItem('sp1031.desk.test'))),other)
  console.log('PASS attempt: choices and score persist, skip confirmation and 38/40 grading; isolated from existing progress')
  p.once('dialog',d=>d.accept());await p.getByRole('button',{name:'Làm lại đề 40 câu',exact:true}).click()
  assert.equal(await p.locator('input:checked').count(),0)
  for(const q of qs)await p.locator('input[name$=-q'+q.n+']').nth(q.correct).check()
  await p.getByRole('button',{name:'Nộp bài',exact:true}).click()
  assert.ok((await p.getByLabel('Kết quả đề 40 câu',{exact:true}).innerText()).includes('40/40 điểm'))
  await p.getByRole('button',{name:'Chỉ câu sai và bỏ trống',exact:true}).click()
  await p.getByText('Bạn đã trả lời đúng cả 40 câu.',{exact:true}).waitFor()
  p.once('dialog',d=>d.accept());await p.getByRole('button',{name:'Làm lại đề 40 câu',exact:true}).click()
  await p.getByRole('button',{name:'Nộp bài',exact:true}).click()
  await p.getByRole('button',{name:'Xác nhận nộp',exact:true}).click()
  assert.ok((await p.getByLabel('Kết quả đề 40 câu',{exact:true}).innerText()).includes('0/40 điểm'))
  await p.getByRole('button',{name:'Đáp án & giải thích',exact:true}).click()
  await p.screenshot({path:path.join(evidence,'answers-desktop.png')})
  await p.setViewportSize({width:390,height:844});await p.screenshot({path:path.join(evidence,'answers-mobile.png')})
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  if(!theory){
  const link=p.getByRole('link',{name:'Tải PDF gốc (kèm đáp án)',exact:true})
  assert.equal(await link.getAttribute('href'),data.pdf)
  if(root.startsWith('http')){
   const response=await context.request.get(new URL(data.pdf,root).href)
   assert.equal(response.status(),200)
   assert.equal(createHash('sha256').update(await response.body()).digest('hex'),data.sha256)
   console.log('PASS public PDF: HTTP 200 and byte-for-byte SHA256 match')
  }
  }else{assert.equal(await p.evaluate(()=>localStorage.getItem('sp1031.practice.pdf40.v1')),null)}
  assert.deepEqual(errors,[])
  console.log('PASS perfect and empty submissions, restart, mobile layout, independent attempt; no browser errors')
 }
}finally{await browser.close()}
