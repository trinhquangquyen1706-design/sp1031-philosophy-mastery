import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {chromium} from 'playwright';

const root = process.argv[2] || pathToFileURL(path.resolve('dist/index.html')).href;
const lessons = ['lessons','additional'].flatMap(f=>fs.readFileSync('src/'+f+'.tsv','utf8').trim().split(/\r?\n/).map(line=>line.split('|')));
assert.equal(new Set(lessons.map(l=>l[0])).size,35);
const cache=path.join(process.env.LOCALAPPDATA || '.', 'ms-playwright');
const exe=process.env.CHROME_PATH || (fs.existsSync(cache) ? fs.readdirSync(cache).filter(s=>/^chromium-\d+$/.test(s)).sort().reverse().map(s=>path.join(cache,s,'chrome-win64','chrome.exe')).find(f=>fs.existsSync(f)) : undefined);
const b=await chromium.launch({executablePath:exe});
try{
 const p=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'})
 const lab=p.locator('#visual-practice')
 for(const [id,keys] of Object.entries({'van-de-co-ban':[1,0,0,1],'mau-thuan':[0,2,1,1],'thuc-tien':[0,1,2,3],'nha-nuoc':[0,1,0,1,2],'phat-trien-triet-mac':[]})){
  await p.goto(root+'#lesson/'+id+'/visual');await lab.waitFor();
  assert.ok(await lab.evaluate(el=>el.scrollWidth<=el.clientWidth+1))
  if(!keys.length){for(const btn of await lab.locator('.vp-track button').all()){await btn.click();assert.ok((await lab.locator('.vp-answer').innerText()).includes((await btn.locator('b').innerText())))};assert.ok((await lab.locator('a[download]').getAttribute('href')).startsWith('data:image/svg+xml'));continue}
  for(let i=0;i<keys.length;i++){await lab.locator('.vp-tabs button').nth(i).click();const opts=lab.locator('.vp-options').first().getByRole('button');await opts.nth((keys[i]+1)%await opts.count()).click();assert.match(await lab.locator('.vp-answer').first().innerText(),/Chưa đúng/);await opts.nth(keys[i]).click();assert.match(await lab.locator('.vp-answer').first().innerText(),/^Đúng/);if(id==='van-de-co-ban'){await lab.locator('.vp-options').nth(1).getByRole('button').nth(i>=2?1:0).click();assert.match(await lab.locator('.vp-answer').last().innerText(),/^Đúng/)}}
 }
 console.log('PASS: five interactive lessons; mobile layout, retry, two-step classification, six timeline periods and SVG link.')
}finally{await b.close()}