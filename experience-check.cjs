const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const {webcrypto}=require('node:crypto'),{JSDOM}=require('jsdom');
const html=fs.readFileSync('index.html','utf8'),dom=new JSDOM(html,{url:'http://localhost:3000',runScripts:'outside-only',pretendToBeVisual:true}),w=dom.window,d=w.document;
w.scrollTo=()=>{};Object.defineProperty(w,'crypto',{value:webcrypto});w.TextEncoder=TextEncoder;
for(const file of [...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]))new vm.Script(fs.readFileSync(file,'utf8'),{filename:file}).runInContext(dom.getInternalVMContext());
const run=s=>w.eval(s),click=s=>{assert.ok(d.querySelector(s),s);d.querySelector(s).click()},submit=s=>d.querySelector(s).dispatchEvent(new w.Event('submit',{cancelable:true,bubbles:true}));
async function main(){
 assert.match(d.querySelector('.profile').textContent,/Guest mode/);
 assert.equal(d.querySelector('#navigation-drawer').hidden,true);
 click('#menu-toggle');assert.equal(d.querySelector('#navigation-drawer').hidden,false);assert.equal(d.querySelector('#menu-toggle').getAttribute('aria-expanded'),'true');assert.equal(d.activeElement.id,'menu-close');
 assert.equal(d.querySelector('[data-tool-view="admin"]'),null);assert.equal(run('typeof verifyAdmin'),'undefined');
 d.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Escape',bubbles:true}));assert.equal(d.querySelector('#navigation-drawer').hidden,true);assert.equal(d.activeElement.id,'menu-toggle');
 click('#menu-toggle');click('[data-tool-view="glossary"]');assert.equal(w.location.hash,'#/glossary');assert.equal(d.querySelector('#navigation-drawer').hidden,true);
 for(const view of ['roadmap','glossary','settings','challenges']){run(`go('${view}')`);assert.equal(w.location.hash,'#/'+view);assert.ok(!d.querySelector('#page').textContent.includes('undefined'));assert.equal(d.querySelectorAll('[data-tool-view]').length,4);}
 run("go('glossary')");const search=d.querySelector('#glossary-search');search.value='amortized cost';search.dispatchEvent(new w.Event('input'));assert.equal(d.querySelectorAll('.glossary-entry:not([hidden])').length,1);
 search.value='unfindable';search.dispatchEvent(new w.Event('input'));assert.equal(d.querySelector('#glossary-empty').hidden,false);
 run("go('settings')");d.querySelector('[name=theme]').value='dark';d.querySelector('[name=size]').value='21';submit('#reader-form');assert.equal(d.documentElement.dataset.theme,'dark');assert.equal(d.documentElement.style.getPropertyValue('--reader-size'),'21px');
 run("go('roadmap')");d.querySelector('[name=track]').value='dsa';submit('#roadmap-form');assert.equal(JSON.parse(w.localStorage.getItem('forma-roadmap')).track,'dsa');assert.match(d.querySelector('#page').textContent,/Prerequisites/);
 run("openLesson('system',0)");click('[data-tab="Code & analysis"]');assert.match(d.querySelector('#lesson-article').textContent,/Illustrative/);
 d.querySelector('#chapter-feedback [name=message]').value='<script>alert(1)</script> reproducible error';submit('#chapter-feedback');assert.equal(JSON.parse(w.localStorage.getItem('forma-feedback')).length,1);assert.match(d.querySelector('#feedback-issue').href,/%3Cscript%3E/);
 run("go('challenges')");assert.equal(d.querySelectorAll('.debug-form').length,6);d.querySelector('[data-challenge="0"] [value="0"]').checked=true;submit('[data-challenge="0"]');assert.match(d.querySelector('.debug-result').textContent,/Correct/);assert.ok(JSON.parse(w.localStorage.getItem('forma-challenges'))[0].correct);
 const sw=fs.readFileSync('sw.js','utf8');assert.match(sw,/url.origin!==scope.origin/);assert.match(sw,/url.search/);assert.ok(!sw.includes('labs/server'));
 const files=[...html.matchAll(/(?:src|href)="([^"#:]+\.(?:js|css))"/g)].map(m=>m[1]);for(const f of files)assert.ok(fs.existsSync(f),'Local asset exists: '+f);
 const snippets=run('Object.values(COURSE).flat().filter(m=>/javascript/i.test(m.code.language)).map(m=>m.code.text)');for(const snippet of snippets)new Function(snippet);assert.equal(snippets.length,44);
 assert.throws(()=>run("validateToolRecords({version:1,records:{'forma-feedback':[null]}})"));
 assert.throws(()=>run("validateToolRecords({version:1,records:{'forma-challenges':{oops:{correct:true,date:1}}}})"));
 assert.throws(()=>run("validateToolRecords({version:1,records:{'forma-reader':{size:999}}})"));
 let seed=91;const random=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
 const solution=id=>new Function(run(`problems['${id}'].solution`)+`;return ${id};`)();
 const maximum=solution('maxSubarray'),searchRotated=solution('rotatedSearch'),gridCost=solution('minGridCost');
 for(let n=0;n<100;n++){
  const a=Array.from({length:random(9)},()=>random(15)-7);let expected=null;
  for(let l=0;l<a.length;l++)for(let r=l+1;r<=a.length;r++){const sum=a.slice(l,r).reduce((a,b)=>a+b,0);expected=expected===null?sum:Math.max(expected,sum)}
  assert.equal(maximum(a),expected,'Kadane vs enumerated subarrays');
  const sorted=Array.from({length:random(12)},(_,i)=>i*3-6),pivot=random(sorted.length+1),rotated=sorted.slice(pivot).concat(sorted.slice(0,pivot)),target=random(40)-9;
  assert.equal(searchRotated(rotated,target),rotated.indexOf(target),'Rotated search vs linear oracle');
  const grid=Array.from({length:1+random(4)},()=>Array.from({length:1+random(4)},()=>random(9)-4));const width=grid[0].length;for(const row of grid)row.length=width; // regenerate rectangular rows
  for(const row of grid)for(let c=0;c<width;c++)if(row[c]===undefined)row[c]=random(9)-4;
  const brute=(r,c)=>grid[r][c]+(r===grid.length-1&&c===width-1?0:Math.min(r+1<grid.length?brute(r+1,c):Infinity,c+1<width?brute(r,c+1):Infinity));
  assert.equal(gridCost(grid),brute(0,0),'Grid DP vs exhaustive paths');
 }
 console.log('PASS: 300 deterministic independent algorithm-oracle comparisons and malformed tools-backup rejection');
 console.log('PASS: guest access, safe feedback, roadmap, glossary, reading preferences, debugging, offline scope, local asset links');dom.window.close();
}
main().catch(e=>{console.error(e);dom.window.close();process.exitCode=1});
