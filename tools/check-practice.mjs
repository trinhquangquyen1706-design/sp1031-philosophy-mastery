import fs from 'node:fs'
import path from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import {chromium} from 'playwright'
const bank=JSON.parse(fs.readFileSync('src/practice-bank.json','utf8'))
const cache=path.join(process.env.LOCALAPPDATA||'.','ms-playwright')
const exe=process.env.CHROME_PATH||(fs.existsSync(cache)?fs.readdirSync(cache).filter(s=>/^chromium-\d+$/.test(s)).sort().reverse().map(s=>path.join(cache,s,'chrome-win64','chrome.exe')).find(f=>fs.existsSync(f)):undefined)
const b=await chromium.launch({executablePath:exe})
try{
 const p=await b.newPage({reducedMotion:'reduce'}), url=process.argv[2]||pathToFileURL(path.resolve('dist/index.html')).href
 for(const set of [1,2,3]){
  await p.goto(url+'#practice/'+set)
  await p.locator('fieldset').first().waitFor()
  assert.equal(await p.locator('fieldset').count(),30)
  const qs=bank.filter(q=>q.set===set)
  assert.deepEqual(qs.map(q=>q.n),Array.from({length:30},(_,i)=>i+1))
  for(const q of qs){
    assert.equal(new Set(q.choices).size,4)
    if(set===2&&q.n===30)continue
    const i=set===3||(set===2&&q.n===1)?(q.correct+1)%4:q.correct
    await p.locator('input[name=q'+q.n+']').nth(i).evaluate(el=>el.click())
  }
  await p.reload()
  await p.getByRole('button',{name:'Nộp bài',exact:true}).click()
  if(set===2)await p.getByRole('button',{name:'Xác nhận nộp'}).click()
  const count=[0,30,28,0][set]
  assert.ok((await p.getByLabel('Kết quả').innerText()).includes(count+'/30 câu đúng'))
  assert.equal(await p.locator('main article').count(),30-count)
  if(set===2)assert.ok((await p.locator('main article').last().innerText()).includes('Chưa trả lời'))
  for(const a of await p.locator('main article').all()){
    assert.ok((await a.innerText()).includes('Đáp án đúng:'))
    assert.ok((await a.locator('p').last().innerText()).length>35)
  }
  await p.reload()
  await p.getByRole('button',{name:'Làm lại bộ này'}).click()
  assert.equal(await p.locator('input:checked').count(),0)
  console.log('PASS set',set,'score',count+'/30; review and restart')
 }
}finally{await b.close()}
