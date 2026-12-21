import fs from 'node:fs'
import path from 'node:path'
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const cache=path.join(process.env.LOCALAPPDATA||'.','ms-playwright')
const executablePath=process.env.CHROME_PATH||(fs.existsSync(cache)?fs.readdirSync(cache).filter(n=>/^chromium-\d+$/.test(n)).sort().reverse().map(n=>path.join(cache,n,'chrome-win64','chrome.exe')).find(f=>fs.existsSync(f)):undefined)
const browser=await chromium.launch({executablePath})
try{
 const data=JSON.parse(fs.readFileSync('src/archive.json','utf8'))
 assert.equal(data.length,1322)
 assert.equal(new Set(data.map(x=>[x.t,x.ch,x.n].join('-'))).size,data.length)
 assert.equal(data.filter(x=>x.a>=0).length,1230)
 assert.ok(data.every(x=>x.q&&[1,2,3].includes(x.ch)&&new Set(x.o).size===x.o.length&&(x.a<0?x.e&&x.o.length===0:x.o[x.a])))
 const base=process.argv[2]||pathToFileURL(path.resolve('dist/index.html')).href
 const p=await browser.newPage({viewport:{width:375,height:812},reducedMotion:'reduce'})
 p.setDefaultTimeout(6000)
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto(base+'#practice')
 await p.locator('a[href="#practice/library"]').first().click()
 await p.locator('.libRow').first().waitFor()
 assert.equal(await p.locator('.libRow').count(),10)
 const fits=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 await fits()
 for(const t of new Set(data.map(x=>x.t))){
  await p.locator('.libRow[href$="/'+t+'"]').click()
  const q=p.locator('.libQ').first()
  await q.waitFor()
  await fits()
  if(t==='hk201'){
   await q.locator('summary').click()
   assert.ok(await q.locator('p').isVisible())
  }else{
   const x=data.find(v=>v.t===t)
   assert.equal(await q.locator('.libAns').count(),0)
   await q.locator('.mockOption').nth(x.a).click()
   assert.match(await q.locator('.libAns').innerText(),/^Đúng/)
   await p.reload()
   await p.locator('.libAns').first().waitFor()
  }
  await p.locator('.library a').first().click()
 }
 await p.locator('.libRow[href$="/hk242"]').click()
 for(const n of [0,22,23,28]){
  await p.locator('.library select').first().selectOption(String(n))
  await p.locator('.sourcePage').evaluate(img=>img.decode())
  await fits()
 }
 await p.goto(base+'#practice/library/hk243')
 await p.locator('a[href="#mock/hk243"]').click()
 await p.getByRole('button',{name:'Bắt đầu thi'}).click()
 await p.locator('.mockClock').waitFor()
 const a=await p.evaluate(()=>JSON.parse(localStorage.getItem('sp1031.mock.v1')))
 assert.ok(a.ids.every(id=>id.startsWith('hk243-'))&&a.ids.length===40)
 assert.deepEqual(errors,[])
 console.log('PASS 1322 records, 1230 graded, ten sources, persistence, mobile, scans, HK243 mock')
}finally{await browser.close()}
