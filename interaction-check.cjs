const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const {JSDOM,VirtualConsole}=require('jsdom');
const {Worker:NodeWorker}=require('node:worker_threads');
const html=fs.readFileSync('index.html','utf8');
const errors=[];
const virtualConsole=new VirtualConsole();
virtualConsole.on('jsdomError',error=>errors.push(error));
const dom=new JSDOM(html,{url:'http://localhost:3000',runScripts:'outside-only',pretendToBeVisual:true,virtualConsole});
const w=dom.window,d=w.document;
w.scrollTo=()=>{};
// Exercise the browser worker protocol using known test fixtures in Node workers.
const blobs=new Map();let blobIndex=0;
w.Blob=class{constructor(parts){this.source=parts.join('')}};
w.URL.createObjectURL=blob=>{const id='blob:test-'+blobIndex++;blobs.set(id,blob.source);return id};
w.URL.revokeObjectURL=id=>blobs.delete(id);
w.Worker=class{
 constructor(url){this.worker=new NodeWorker(`const {parentPort}=require('node:worker_threads');const self={postMessage:data=>parentPort.postMessage(data)};\n${blobs.get(url)}\nparentPort.on('message',data=>self.onmessage({data}));`,{eval:true});this.worker.on('message',data=>this.onmessage?.({data}));this.worker.on('error',error=>this.onerror?.({message:error.message}));}
 postMessage(data){this.worker.postMessage(data)}
 terminate(){this.worker.terminate()}
};
for(const file of [...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]))new vm.Script(fs.readFileSync(file,'utf8'),{filename:file}).runInContext(dom.getInternalVMContext());
const click=selector=>{const e=d.querySelector(selector);assert.ok(e,'Missing control '+selector);e.click();return e};
const type=(selector,value)=>{const e=d.querySelector(selector);assert.ok(e,'Missing input '+selector);e.value=String(value);e.dispatchEvent(new w.Event('input',{bubbles:true}));return e};
const waitFor=async(predicate,timeout=4000)=>{const end=Date.now()+timeout;while(!predicate()){if(Date.now()>end)throw Error('Timed out awaiting test result');await new Promise(r=>setTimeout(r,15))}};
async function main(){
 assert.match(d.body.textContent,/Detailed chapters/);
 assert.equal(d.querySelectorAll('.track').length,2);
 click('[data-view="curriculum"][data-track="system"]');assert.equal(d.querySelectorAll('.chapter').length,w.eval('COURSE.system.length'));
 click('[data-open="system:0"]');assert.equal(d.querySelectorAll('.teaching-section').length,6);assert.ok(d.querySelector('svg'));
 const chapterUrl=w.location.hash;click('[data-reading-anchor="2"]');assert.equal(w.location.hash,chapterUrl,'in-lesson scrolling preserves the deep link');
 click('[data-reading="0"]');assert.match(w.localStorage.getItem('forma-reading'),/system-0/);
 click('#bookmark');assert.match(w.localStorage.getItem('forma-v1'),/system-0/);
 click('[data-tab="Practice"]');type('#deep-notes','My original explanation');click('[data-tab="Concept"]');click('[data-tab="Practice"]');assert.equal(d.querySelector('#deep-notes').value,'My original explanation');
 click('[data-view="labs"]');assert.equal(d.querySelectorAll('.lab-card').length,w.eval('Object.values(COURSE).reduce((n,c)=>n+c.length,0)'));click('[data-lab-filter="dsa"]');assert.equal(d.querySelectorAll('.lab-card').length,w.eval('COURSE.dsa.length'));
 let mounts=0,traceSteps=0;
 for(const track of ['system','dsa','foundations']){
  const count=w.eval(`COURSE['${track}'].length`);
  for(let i=0;i<count;i++){
   w.eval(`openLesson('${track}',${i})`);
   assert.ok(d.querySelector('#visual-stage').innerHTML.length>20,'Concept embeds a working visual: '+track+i);
   click('[data-tab="Visual lab"]');assert.ok(d.querySelector('#visual-stage').innerHTML.length>20);
   if(d.querySelector('#v-next')){
    while(!d.querySelector('#v-next').disabled){click('#v-next');traceSteps++;assert.ok(traceSteps<3000,'trace terminates')}
    click('#v-restart');assert.equal(d.querySelector('#v-prev').disabled,true);
    if(d.querySelector('#v-build'))click('#v-build');
   }
   for(const tab of ['Worked example','Code & analysis','Practice','Knowledge check','Resources']){click('[data-tab="'+tab+'"]');assert.ok(d.querySelector('.article').textContent.length>100)}
   mounts++;
  }
 }
 // Verify two interacting stateful models rather than only their initial output.
 w.eval("openLesson('system',3)");click('[data-tab="Visual lab"]');click('#m-read');assert.match(d.querySelector('#visual-caption').textContent,/miss/);click('#m-read');assert.match(d.querySelector('#visual-caption').textContent,/hit/);click('#m-write');click('#m-read');assert.match(d.querySelector('#visual-caption').textContent,/miss/);
 w.eval("openLesson('system',5)");click('[data-tab="Visual lab"]');click('#m-write');click('#m-read');assert.match(d.querySelector('#visual-caption').textContent,/Stale/);click('#m-sync');click('#m-read');assert.match(d.querySelector('#visual-caption').textContent,/matches/);
 w.eval("openLesson('system',13)");click('[data-tab="Visual lab"]');for(let i=0;i<6;i++)click('#m-spend');assert.match(d.querySelector('#visual-caption').textContent,/Rejected/);click('#m-half');click('#m-spend');assert.match(d.querySelector('#visual-caption').textContent,/Accepted/);
 // Inputs are actually applied, including validation errors.
 w.eval("openLesson('dsa',5)");click('[data-tab="Visual lab"]');type('#v-values','9,1');click('#v-build');assert.match(d.querySelector('#v-error').textContent,/sorted/);type('#v-values','1,2,3');type('#v-target',3);click('#v-build');assert.equal(d.querySelector('#v-error').textContent,'');
 // Knowledge-check progress requires all questions, and survives a tab change.
 click('[data-tab="Knowledge check"]');const correct=[0,0,0];
 // Read answer metadata from the authored course in the test fixture.
 const answers=w.eval('chapterQuestions().map(q=>q[2])');answers.forEach((a,q)=>click('[data-question="'+q+'"][data-choice="'+a+'"]'));assert.match(d.querySelector('.quiz-summary').textContent,/3 \/ 3/);
 click('[data-tab="Concept"]');click('[data-tab="Knowledge check"]');assert.match(d.querySelector('.quiz-summary').textContent,/3 \/ 3/);
 click('#complete');click('[data-view="progress"]');assert.match(d.body.textContent,/Binary search/);
 // Deep links retain the active chapter and tab, including newly added chapters.
 w.history.pushState(null,'','#/learn/dsa/17/visual');
 w.dispatchEvent(new w.PopStateEvent('popstate'));
 assert.match(d.querySelector('h1').textContent,/String matching/);
 assert.ok(d.querySelector('#v-pattern'));
 w.history.pushState(null,'','#/path/system');w.dispatchEvent(new w.PopStateEvent('popstate'));
 assert.equal(d.querySelectorAll('.chapter').length,w.eval('COURSE.system.length'));
 click('[data-view="progress"]');
 type('#search','transaction');assert.ok(d.querySelectorAll('.chapter').length>2);type('#search','');assert.match(d.body.textContent,/Your learning journey/);
 // Run every authored solution through the actual UI's generated worker protocol.
 w.eval("go('practice')");let runs=0;
 const names=w.eval('problemOrder.slice()');
 for(const name of names){
  click('[data-problem="'+name+'"]');type('#editor',w.eval(`problems['${name}'].solution`));click('#run-code');
  await waitFor(()=>/tests passed|Error:|Timed out/.test(d.querySelector('#test-output').textContent));
  const out=d.querySelector('#test-output').textContent;assert.ok(!out.includes('FAIL')&&!out.includes('Error:')&&!out.includes('Timed out'),name+': '+out);runs++;
 }
 click('[data-problem="reverseArray"]');type('#editor','function reverseArray(values){return values.reverse()}');click('#run-code');await waitFor(()=>/tests passed|Error:/.test(d.querySelector('#test-output').textContent));assert.match(d.querySelector('#test-output').textContent,/Input was mutated/);
 click('[data-problem="kmp"]');type('#editor','function kmp(){ while(true){} }');click('#run-code');await waitFor(()=>d.querySelector('#test-output').textContent.includes('Timed out'));assert.match(d.querySelector('#test-output').textContent,/2 seconds/);
 // Navigating away terminates an in-progress worker and never writes into a new problem.
 click('#run-code');click('[data-problem="twoSum"]');assert.match(d.querySelector('#test-output').textContent,/Write your implementation/);
 assert.equal(errors.length,0,errors.map(e=>e.message).join('\n'));
 console.log(JSON.stringify({status:'PASS',chapterVisualMounts:mounts,traceSteps,uiCodingRuns:runs,checks:['navigation','all lesson tabs','all chapter concept visuals','bookmarks','reading checks','notes persistence','quiz mastery','completion','full-text search','input validation','cache state','replication state','token bucket','coding workers','worker timeout']},null,2));
 dom.window.close();
}
main().catch(error=>{console.error(error);dom.window.close();process.exitCode=1});
