import fs from 'node:fs'
import path from 'node:path'
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const cache=path.join(process.env.LOCALAPPDATA||'.','ms-playwright')
const executablePath=process.env.CHROME_PATH||(fs.existsSync(cache)?fs.readdirSync(cache).filter(n=>/^chromium-\d+$/.test(n)).sort().reverse().map(n=>path.join(cache,n,'chrome-win64','chrome.exe')).find(f=>fs.existsSync(f)):undefined)
const browser=await chromium.launch({executablePath})
const {items,sections}=JSON.parse(fs.readFileSync('src/bank261.json','utf8'))
assert.equal(items.length,642)
assert.equal(new Set(items.map(q=>q.id)).size,642)
assert.ok(items.every(q=>!q.g.includes('d243')&&q.o.length===4&&q.o[q.a]&&q.e))
const groups=['lms','qz','red','cnm']
try{
 const p=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'})
 p.setDefaultTimeout(7000)
 const errors=[];p.on('pageerror',e=>errors.push(e.message))
 await p.goto((process.argv[2]||pathToFileURL(path.resolve('dist/index.html')).href)+'#practice')
 await p.getByText('Luyện theo chương →',{exact:true}).click()
 await p.locator('.bankQuestion').first().waitFor()
 const bank=p.locator('.bank261'),btn=name=>bank.getByRole('button',{name,exact:true})
 const counts=[456,40,88,381,56,642]
 for(const [i,name] of ['Bốn nguồn trọng tâm','Bài kiểm tra LMS','Quiz C1–C3','Chữ đỏ trên slide phạm vi','Cô nhấn mạnh','Tất cả'].entries()){
   await btn(name+' · '+counts[i]).click()
   const pool=items.filter(q=>i===5||(!i?groups.some(g=>q.g.includes(g)):q.g.includes(groups[i-1])))
   assert.equal(pool.length,counts[i])
   for(const c of [1,2,3]){
     const total=pool.filter(q=>sections[q.s].ch===c).length
     await btn('Chương '+c+' · '+total).click()
     assert.ok((await bank.getByRole('status').innerText()).startsWith(total+' câu'))
     assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
   }
 }
 await btn('Bốn nguồn trọng tâm · 456').click()
 const first=items.find(q=>groups.some(g=>q.g.includes(g)))
 await bank.locator('.bankOption').nth((first.a+1)%4).click()
 await btn('Câu sai').click()
 assert.equal(await bank.locator('.bankQuestion').count(),1)
 await p.reload()
 await bank.locator('.bankAnswer').first().waitFor()
 await bank.getByText('Thử lại câu này').first().click()
 await bank.locator('.bankOption').nth(first.a).click()
 assert.ok((await bank.getByRole('status').innerText()).includes('1 đúng'))
 await btn('Đáp án & giải thích').click()
 assert.equal(await bank.locator('.bankAnswer').count(),10)
 await bank.getByRole('searchbox').fill('mau thuan')
 assert.ok(await bank.locator('.bankQuestion').count())
 await bank.getByRole('searchbox').fill('')
 await bank.getByLabel('Trang câu hỏi').first().selectOption('45')
 assert.equal(await bank.locator('.bankQuestion').count(),6)
 assert.deepEqual(errors,[])
 console.log('PASS: all 6 filters across 3 chapters, 642 IDs, no d243, mobile, grading, persistence, retry, review, search, pagination')
}finally{await browser.close()}
