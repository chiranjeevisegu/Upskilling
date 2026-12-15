const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const storage = new Map();
const elements = new Map();
const element = selector => {
  if (!elements.has(selector)) elements.set(selector, {innerHTML:'', value:'', textContent:'', style:{}, classList:{add(){},remove(){}}});
  return elements.get(selector);
};
const context = {console, setTimeout, clearTimeout, setInterval, clearInterval,
  document:{querySelector:s=>['#app','#search','#page'].includes(s)?element(s):null,querySelectorAll:()=>[],addEventListener(){},activeElement:{tagName:'BODY'}},
  window:{scrollTo(){}},localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)},assert};
vm.createContext(context);
for (const file of [...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1])) {
  vm.runInContext(fs.readFileSync(file,'utf8'),context,{filename:file});
}
vm.runInContext(`
let sections=0, words=0, views=0, exercises=0, questions=0;
for (const t of Object.keys(tracks)) {
  assert.equal(COURSE[t].length,tracks[t].chapters.length,'content aligns with chapters');
  state.track=t;
  for (let i=0;i<COURSE[t].length;i++) {
    state.chapter=i;const m=COURSE[t][i];
    assert.equal(m.sections.length,6);
    assert.ok(courseWordCount(m)>400,'chapter must contain substantive teaching material: '+t+' '+i);
    assert.ok(m.objectives.length>=3);
    assert.ok(m.exercises.length>=2);
    assert.ok(m.code.text.length>100);
    assert.ok(m.refs.every(id=>REF[id]&&REF[id][1].startsWith('https://')));
    for(const tab of tabs){state.tab=tab;const html=lesson();assert.ok(html.includes(esc(tracks[t].chapters[i][0])));assert.ok(!html.includes('>undefined<'));views++}
    sections+=m.sections.length;words+=courseWordCount(m);exercises+=m.exercises.length;questions+=chapterQuestions().length;
  }
}
let testCases=0;
for(const name of problemOrder){
  const p=problems[name];
  const fn=(new Function(p.solution+'\\nreturn '+name+';'))();
  assert.equal(typeof fn,'function','reference must define '+name);
  for(const [args,expected]of p.tests.concat(p.hidden||[])){
    const input=JSON.parse(JSON.stringify(args));
    const actual=fn(...input);
    assert.equal(JSON.stringify(actual),JSON.stringify(expected),'reference solution: '+name);
    testCases++;
  }
}
const inputs={binary:[[1,3,3,5,8],3],window:[[2,1,5,1,3,2],3],hash:[[4,3,3],6],sort:[[5,1,3,2],0],list:[[10,20,30],0],heap:[[8,5,9,2,1],0],stack:[[],0,undefined,'([{}])'],tree:[[],0,'balanced'],bfs:[[],0,'diamond'],backtrack:[[],2],dp:[[1,3,4],6],interval:[[],0,'meetings'],dijkstra:[[],0,'normal'],dsu:[[0,1,1,2,0,2],4],trie:[[],0,undefined,'car,cart,cat','car'],fenwick:[[2,1,3,4,5,6,7,8],6],kmp:[[],0,undefined,'ababa','aba']};
for(const [kind,args]of Object.entries(inputs)){
 const steps=generateTrace(kind,...args);assert.ok(steps.length>1,'trace '+kind);
 assert.ok(steps.every(s=>s.title&&s.description));
}
assert.equal(generateTrace('dp',[1,3,4],6).at(-1).values[6],2);
assert.equal(generateTrace('dp',[2],3).at(-1).values[3],'∞');
assert.equal(generateTrace('binary',[1,3,3,5],3).at(-1).lo,1);
assert.equal(generateTrace('binary',[1,3],9).at(-1).lo,2);
assert.deepEqual(generateTrace('sort',[5,-1,3,3],0).at(-1).values,[-1,3,3,5]);
assert.equal(generateTrace('stack',[],0,undefined,'([)]').at(-1).invalid,true);
assert.equal(generateTrace('bfs',[],0,'disconnected').at(-1).sequence.includes('E'),false);
assert.equal(generateTrace('dijkstra',[],0,'normal').at(-1).distances.D,4);
assert.equal(generateTrace('backtrack',[],3).at(-1).sequence.length,5);
assert.equal(generateTrace('dsu',[0,1,1,2,0,2],4).at(-1).facts.components,2);
assert.equal(generateTrace('fenwick',[2,1,3,4,5,6,7,8],6).at(-1).facts.sum,21);
assert.equal(generateTrace('kmp',[],0,undefined,'ababa','aba').at(-1).facts.matches,'0, 2');
const heapResult=generateTrace('heap',[8,5,9,2,1],0).at(-1).values;
assert.ok(heapResult.every((v,i)=>!i||heapResult[Math.floor((i-1)/2)]<=v));
assert.throws(()=>generateTrace('binary',[3,1],2));
assert.throws(()=>generateTrace('window',[1,2],3));
assert.throws(()=>generateTrace('dp',[0,1],3));
assert.throws(()=>generateTrace('stack',[],0,undefined,'hello'));
for(const t of Object.keys(COURSE))for(const m of COURSE[t]){
 if(m.visual.kind==='flow'){
  assert.ok(m.visual.steps.length>=5);
  assert.ok(m.visual.edges.every(([a,b])=>m.visual.nodes[a]&&m.visual.nodes[b]));
 }
}
for(const view of ['dashboard','curriculum','labs','practice','bookmarks','progress']){state.view=view;state.query='';assert.ok(page());}
state.query='fencing';assert.ok(searchResults().includes('Replication'));
console.log(JSON.stringify({chapters:Object.values(COURSE).reduce((n,c)=>n+c.length,0),teachingSections:sections,teachingWords:words,readerViews:views,solvedExercises:exercises,knowledgeQuestions:questions,codingProblems:problemOrder.length,referenceTestCases:testCases,visualTraceFamilies:Object.keys(inputs).length,status:'PASS'},null,2));
`,context);
