/* Fixed loopback target: this harness never load-tests an external service. */
const {performance}=require('node:perf_hooks');
async function benchmark({requests=40,concurrency=4,delay=30,failEvery=0}={}){
 requests=Math.max(1,Math.min(200,requests));concurrency=Math.max(1,Math.min(20,concurrency));const times=[];let next=0,errors=0;const start=performance.now();
 await Promise.all(Array.from({length:concurrency},async()=>{while(next++<requests){const t=performance.now();try{const response=await fetch(`http://127.0.0.1:9000/api/work?delay=${delay}&failEvery=${failEvery}`,{signal:AbortSignal.timeout(3000)});if(!response.ok)errors++;await response.arrayBuffer()}catch{errors++}times.push(performance.now()-t)}}));
 times.sort((a,b)=>a-b);const elapsed=performance.now()-start;return{requests,concurrency,errors,elapsedMs:+elapsed.toFixed(2),throughput:+(requests/(elapsed/1000)).toFixed(2),p50:+times[Math.ceil(times.length*.5)-1].toFixed(2),p95:+times[Math.ceil(times.length*.95)-1].toFixed(2),limits:'Local synthetic workload; not a production capacity claim.'};
}
if(require.main===module)benchmark().then(x=>console.log(JSON.stringify(x,null,2)));
module.exports={benchmark};
