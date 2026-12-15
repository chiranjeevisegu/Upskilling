const assert=require('node:assert/strict');
const {Readable}=require('node:stream');
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {createLab}=require('./server.cjs');
function request(lab,url,method='GET',payload,headers={}){return new Promise((resolve,reject)=>{
 const req=Readable.from(payload===undefined?[]:[JSON.stringify(payload)]);Object.assign(req,{url,method,headers});
 const output={headers:{},status:200};const res={statusCode:200,headersSent:false,setHeader(k,v){output.headers[k.toLowerCase()]=v},writeHead(status,values={}){this.statusCode=status;this.headersSent=true;for(const[k,v]of Object.entries(values))this.setHeader(k,v)},end(text=''){output.status=this.statusCode;try{output.data=JSON.parse(text)}catch{output.data=text}resolve(output)}};
 Promise.resolve(lab.handler(req,res)).catch(reject);
})}
async function main(){
 const filename=path.join(os.tmpdir(),'forma-lab-test-'+process.pid+'-'+Date.now()+'.sqlite');let lab=createLab({database:filename});let assertions=0;const ok=(condition,message)=>{assert.ok(condition,message);assertions++};
 try{
  ok((await request(lab,'/api/health')).data.storage==='SQLite WAL','Health identifies persistent storage');
  ok((await request(lab,'/api/health','GET',undefined,{origin:'https://unrelated.example'})).status===403,'Reject unrelated browser origin');
  const first=await request(lab,'/api/product'),second=await request(lab,'/api/product');ok(first.data.source==='database'&&second.data.source==='cache','Cache miss then hit');
  ok((await request(lab,'/api/product','POST',{price:-1})).status===400,'Reject invalid price');
  ok((await request(lab,'/api/product','POST',null)).status===400,'Reject a non-object JSON body');
  await request(lab,'/api/product','POST',{price:35});const updated=await request(lab,'/api/product');ok(updated.data.source==='database'&&updated.data.price===35,'Write invalidates cached value');
  const statuses=[];for(let i=0;i<6;i++)statuses.push((await request(lab,'/api/limit','POST',undefined,{'x-study-actor':'test'})).status);ok(statuses.slice(0,5).every(x=>x===200)&&statuses[5]===429,'Five-token burst enforced');
  const job={key:'same-job',text:'hello',failUntil:0};const queued=await request(lab,'/api/jobs','POST',job);const replay=await request(lab,'/api/jobs','POST',job);ok(queued.status===202&&queued.data.id===replay.data.id,'Idempotent enqueue returns one logical job');
  ok((await request(lab,'/api/jobs','POST',{...job,text:'different'})).status===409,'Reject changed payload for same key');
  lab.processOne();ok((await request(lab,'/api/jobs')).data[0].result==='HELLO','Worker persists the result');
  await request(lab,'/api/jobs','POST',{key:'poison',text:'bad',failUntil:3});for(let i=0;i<3;i++)lab.processOne();ok((await request(lab,'/api/jobs')).data.find(j=>j.key==='poison').state==='dead','Poison work ends in dead state');
  const pending=await request(lab,'/api/jobs','POST',{key:'restart',text:'resume',failUntil:0});lab.db.prepare("UPDATE jobs SET state='running' WHERE id=?").run(pending.data.id);lab.close();lab=createLab({database:filename});ok((await request(lab,'/api/jobs')).data.find(j=>j.key==='restart').state==='queued','Restart recovers interrupted work');
  ok((await request(lab,'/api/product')).data.price===35,'Product survives restart');
  const link=await request(lab,'/api/links','POST',{destination:'https://example.com/article'});ok(link.status===201,'Create durable short code');
  ok((await request(lab,'/api/links','POST',{destination:'javascript:alert(1)'})).status===400,'Reject script destination');
  const redirect=await request(lab,link.data.path);ok(redirect.status===302&&redirect.headers.location==='https://example.com/article','Resolve mapping with Location');
  for(let i=0;i<5;i++)lab.processOne();ok((await request(lab,'/api/links')).data[0].clicks===1,'Queued click analytics applies once');
  ok((await request(lab,'/api/messages')).status===401,'Chat requires the development session');
  const session=await request(lab,'/api/session','POST',{user:'Alice'}),headers={authorization:'Bearer '+session.data.token};const message={clientId:'m1',text:'hello'};
  const accepted=await request(lab,'/api/messages','POST',message,headers),again=await request(lab,'/api/messages','POST',message,headers);ok(accepted.status===201&&again.status===200&&accepted.data.id===again.data.id,'Retrying a message preserves identity');
  ok((await request(lab,'/api/messages','POST',{...message,text:'changed'},headers)).status===409,'Message content mismatch conflicts');
  ok((await request(lab,'/api/messages?after=0','GET',undefined,headers)).data.length===1,'History contains one logical message');
  ok((await request(lab,'/api/messages?after='+accepted.data.id,'GET',undefined,headers)).data.length===0,'Reconnect cursor excludes previously received history');
  ok((await request(lab,'/api/work?failEvery=1')).status===503,'Controlled failure injection');
  ok((await request(lab,'/missing')).status===404,'Unknown API route is explicit');
  console.log(JSON.stringify({status:'PASS',persistentLabAssertions:assertions,projects:['cache','limiter','durable queue','shortener','chat','failure injection'],restart:'verified with an on-disk SQLite database'},null,2));
 }finally{lab.close();for(const suffix of['','-wal','-shm']){const file=filename+suffix;if(fs.existsSync(file))fs.unlinkSync(file)}}
}
if(require.main===module)main().catch(error=>{console.error(error);process.exitCode=1});
module.exports={request};
