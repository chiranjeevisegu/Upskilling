const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const context={console,document:{addEventListener(){}},localStorage:{getItem(){return null}}};vm.createContext(context);
for(const file of [...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1])){if(file==='visual-engine.js')break;vm.runInContext(fs.readFileSync(file,'utf8'),context,{filename:file})}
const source=id=>vm.runInContext(`COURSE.dsa[UNIT_IDS['${id}'].index].code.text`,context);
const AVL=(new Function(source('avlDeep')+'\nreturn AVLTree;'))();
const Lazy=(new Function(source('segmentDeep')+'\nreturn LazyRangeSum;'))();
const Segment=(new Function(source('segmentDeep')+'\nreturn SegmentSum;'))();
let seed=707;const random=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
const tree=new AVL(),reference=new Set();let operations=0;
function inspect(node,lo=-Infinity,hi=Infinity){if(!node)return 0;assert.ok(node.val>lo&&node.val<hi,'BST ancestor bounds');const left=inspect(node.left,lo,node.val),right=inspect(node.right,node.val,hi);assert.equal(node.height,1+Math.max(left,right),'Stored heights match structure');assert.ok(Math.abs(left-right)<=1,'AVL balance invariant');return node.height}
for(let i=0;i<1000;i++){const value=random(101);if(random(3)){tree.insert(value);reference.add(value)}else{tree.delete(value);reference.delete(value)}inspect(tree.root);assert.deepEqual(tree.inorder(),[...reference].sort((a,b)=>a-b));operations++}
let rangeChecks=0;
for(const size of[0,1,2,5,16]){const values=Array.from({length:size},()=>random(21)-10),lazy=new Lazy(values),point=new Segment(values);
 for(let i=0;i<200;i++){let a=random(size+1),b=random(size+1);const left=Math.min(a,b),right=Math.max(a,b);if(random(2)){const delta=random(11)-5;lazy.add(left,right,delta);for(let j=left;j<right;j++){values[j]+=delta;point.set(j,values[j])}}
  assert.equal(lazy.sum(left,right),values.slice(left,right).reduce((s,x)=>s+x,0),'Lazy partial range matches plain array');assert.equal(lazy.sum(0,size),values.reduce((s,x)=>s+x,0),'Root sum after overlapping changes');assert.equal(point.sum(left,right),lazy.sum(left,right),'Point tree and lazy tree agree');rangeChecks++;
 }
 assert.throws(()=>lazy.sum(-1,size));assert.throws(()=>lazy.add(0,size+1,1));
}
console.log(JSON.stringify({status:'PASS',avlMutationSequences:operations,rangeUpdateQuerySequences:rangeChecks,checks:['membership','ancestor bounds','height metadata','all rotation/deletion repairs','overlapping lazy additions','empty ranges','negative deltas','invalid bounds']},null,2));
