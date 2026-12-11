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
try {
  const p=await b.newPage(), seen=new Set();
  for(const [id,c,,title] of lessons){
    await p.goto(root+'#lesson/'+id);
    await p.getByRole('heading',{name:title,exact:true}).waitFor();
    for(const d of await p.locator('#exam details').all()){
      const m=(await d.locator('summary').innerText()).match(/Bộ (\d+) · Câu (\d+)/);
      assert.ok(m); assert.equal(m[1],c);
      const key=m[1]+'.'+m[2]; assert.ok(!seen.has(key),key); seen.add(key);
      await d.evaluate(el=>{el.open=true});
      assert.ok((await d.locator('p').innerText()).trim().length>35,key);
    }
  }
  for(let s=1;s<=3;s++)for(let n=1;n<=30;n++)assert.ok(seen.has(s+'.'+n),s+'.'+n);
  assert.equal(seen.size,90);
  console.log('PASS: 35 lessons; 3 x 30 unique explanations rendered in matching chapters.');
} finally { await b.close(); }
