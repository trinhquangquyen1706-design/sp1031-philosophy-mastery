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
 const p=await b.newPage({viewport:{width:390,height:844}});let maps=0,count=0;
 for(const [id,,,title] of lessons){
 await p.goto(root+'#lesson/'+id);
 await p.getByRole('heading',{name:title,exact:true}).waitFor();
 count+=await p.locator('#slide-review h3').count();
 if(await p.locator('#section-map').count()){
 maps++;
 const img=p.locator('#section-map img');
 await img.evaluate(i=>i.decode());
 assert.ok(await img.evaluate(i=>i.naturalWidth>0&&i.getBoundingClientRect().width<=390));
 assert.ok((await p.locator('#section-map a[download]').getAttribute('href')).startsWith('data:image/svg+xml'));
 }}
 assert.equal(maps,10);assert.equal(count,JSON.parse(fs.readFileSync('src/slide-notes.json')).length);
 console.log('PASS',count,'slide summaries and',maps,'downloadable section maps');
}finally{await b.close()}