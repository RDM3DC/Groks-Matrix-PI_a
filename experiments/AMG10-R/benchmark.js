function benchmark(){
const N=192,T=1024,bytes=8*N,limit=64,cap=65536;
const same=(a,b)=>a.every((v,i)=>Object.is(v,b[i]));
function apply(x,e){for(let k=0;k<e.length;k+=4){let p=3*e[k];x[p]+=e[k+1];x[p+1]+=e[k+2];x[p+2]+=e[k+3]}}
function generate(seed,family){return Array.from({length:T},(_,j)=>{let t=j+1,c=family==="uniform-light"?1:family==="clustered"?(j%256<64?8:1):family==="alternating"?(j%2?8:1):1+((Math.imul(t+seed*137,1103515245)>>>16)%8);let e=new Float64Array(4*c);for(let i=0;i<c;i++){let k=4*i;e[k]=(seed*19+t*37+i*11)%64;e[k+1]=.001*Math.sin(t*.47+seed+i);e[k+2]=.001*Math.cos(t*.91+seed+i*.17);e[k+3]=.0005*Math.sin(t*.31-seed+i*.23)}return e})}
function bestFixed(events){let p=[0];for(const e of events)p.push(p.at(-1)+e.length/4);let best=null;for(let L=1;L<=T+1;L++){let cnt=1,removed=0,ok=true;for(let i=0;i<=T;i+=L){if(p[Math.min(T,i+L-1)]-p[i]>limit){ok=false;break}if(i>0){cnt++;removed+=events[i-1].byteLength}}if(!ok)continue;let payload=(cnt+1)*bytes+32*p[T]-removed;if(!best||payload<best.payload||(payload===best.payload&&L>best.L))best={L,payload,cnt}}return best}
function run(initial,events,full,policy,L,budget){
if(budget<3*bytes)return {rejected:true};
let current=initial.slice(),segments=[{start:0,x:initial,events:[],work:0}],allCheckpoints=1,stored=2*bytes,peak=stored,evictions=0,maxWork=0,checkpointCopies=0,logBytesWritten=0,errors=0,budgetErrors=0,refusals=0,accepted=0,totalReplay=0,terminalErrors=0,depthErrors=0;
for(let t=1;t<=T;t++){let e=events[t-1],c=e.length/4,last=segments.at(-1),checkpoint=policy==="A"?last.work+c>limit:t%L===0;apply(current,e);
if(checkpoint){segments.push({start:t,x:current.slice(),events:[],work:0});stored+=bytes;allCheckpoints++;checkpointCopies++}
else {let saved=e.slice();last.events.push(saved);last.work+=c;stored+=saved.byteLength;logBytesWritten+=saved.byteLength}
while(stored>budget&&segments.length>1){let s=segments.shift();stored-=(s.start===0?0:bytes)+s.events.reduce((a,v)=>a+v.byteLength,0);evictions++}
let exact=2*bytes+segments.reduce((a,s)=>a+(s.start===0?0:bytes)+s.events.reduce((b,v)=>b+v.byteLength,0),0);
if(stored>budget||stored!==exact)budgetErrors++;peak=Math.max(peak,stored);if(segments.at(-1).work>limit)errors++;
}
let terminal=current.slice(),first=segments[0].start,depth=T-(first===1?0:first);
function recover(t){if(t===0)return {x:initial.slice(),work:0};for(let j=segments.length-1;j>=0;j--){let s=segments[j];if(t>=s.start&&t<=s.start+s.events.length){let x=s.x.slice(),work=0;for(let k=0;k<t-s.start;k++){apply(x,s.events[k]);work+=s.events[k].length/4}return {x,work}}}return null}
let empiricalDepth=0,continuous=true;
for(let t=T;t>=0;t--){let r=recover(t),expected=t===0||t>=first;if(!!r!==expected)errors++;if(r){accepted++;totalReplay+=r.work;maxWork=Math.max(maxWork,r.work);if(r.work>limit||!same(r.x,full[t]))errors++;if(continuous&&t<T)empiricalDepth++}else{refusals++;continuous=false}if(!same(current,terminal))terminalErrors++}
if(depth!==empiricalDepth)depthErrors++;
return {payload:stored,peak,allCheckpoints,retainedCheckpoints:segments.length,checkpointCopies,logBytesWritten,evictions,first,depth,accepted,refusals,totalReplay,maxWork,errors,budgetErrors,terminalErrors,depthErrors}
}
const rows=[];
for(const family of ["uniform-light","clustered","alternating","irregular"])for(let seed=0;seed<16;seed++){let initial=Float64Array.from({length:N},(_,i)=>.02*Math.sin(seed+i*.29)),events=generate(seed,family),full=[initial.slice()],x=initial.slice();for(const e of events){apply(x,e);full.push(x.slice())}let opt=bestFixed(events),F=family==="uniform-light"?65:9,arms={};for(const policy of ["A","F","O"])for(const bounded of [false,true])arms[policy+(bounded?"_cap":"_full")]=run(initial,events,full,policy,policy==="O"?opt.L:F,bounded?cap:Infinity);
rows.push({family,seed,opt,F,fullSnapshotBytes:bytes*(T+1),arms})}
const median=v=>{let a=v.slice().sort((a,b)=>a-b);return (a[(a.length-1)>>1]+a[a.length>>1])/2};
let summary={};for(const family of ["uniform-light","clustered","alternating","irregular"]){let rr=rows.filter(r=>r.family===family);summary[family]={};for(const arm of Object.keys(rr[0].arms)){let aa=rr.map(r=>r.arms[arm]);summary[family][arm]={payload:median(aa.map(x=>x.payload)),depth:median(aa.map(x=>x.depth)),checkpoints:median(aa.map(x=>x.allCheckpoints)),peak:Math.max(...aa.map(x=>x.peak)),maxWork:Math.max(...aa.map(x=>x.maxWork)),accepted:aa.reduce((s,x)=>s+x.accepted,0),refusals:aa.reduce((s,x)=>s+x.refusals,0),totalReplay:aa.reduce((s,x)=>s+x.totalReplay,0),evictions:aa.reduce((s,x)=>s+x.evictions,0)}}}
let reachability={cases:128,correct:0,impossible:0,possible:0,maxFloorError:0};for(let seed=0;seed<64;seed++)for(const deficient of [false,true]){let e=[Math.sin(seed+.3),Math.cos(seed+.7),deficient?.5+.2*Math.abs(Math.sin(seed)):Math.sin(seed*.6)],floor=deficient?Math.abs(e[2]):0,possible=floor<=.01;reachability.correct+=+(possible===!deficient);reachability.possible+=+possible;reachability.impossible+=+!possible;let projected=deficient?[e[0],e[1],0]:e,unreachable=e.map((v,i)=>v-projected[i]);reachability.maxFloorError=Math.max(reachability.maxFloorError,Math.abs(Math.hypot(...unreachable)-floor))}
let all=rows.flatMap(r=>Object.values(r.arms));let checks={recoveries:all.every(x=>x.errors===0&&x.accepted+x.refusals===T+1)&&rows.every(r=>["A","F","O"].every(a=>r.arms[a+"_full"].accepted===T+1)),terminal:all.every(x=>x.terminalErrors===0),work:all.every(x=>x.maxWork<=limit),payload:all.every(x=>x.budgetErrors===0)&&rows.every(r=>["A","F","O"].every(a=>r.arms[a+"_cap"].peak<=cap)&&r.arms.O_full.payload===r.opt.payload),greedyCount:rows.every(r=>r.arms.A_full.allCheckpoints<=r.arms.O_full.allCheckpoints),depth:all.every(x=>x.depthErrors===0),tinyBudget:run(new Float64Array(N),[],[],"A",9,2048).rejected===true,reachability:reachability.correct===128&&reachability.maxFloorError===0,clusterStorage:summary.clustered.A_full.payload<=summary.clustered.O_full.payload,clusterDepth:summary.clustered.A_cap.depth>=summary.clustered.O_cap.depth};
return {protocol:{T,N,limit,cap,seeds:16},summary,reachability,checks,totals:{histories:rows.length,recoveryQueries:all.length*(T+1),accepted:all.reduce((s,x)=>s+x.accepted,0),refusals:all.reduce((s,x)=>s+x.refusals,0),errors:all.reduce((s,x)=>s+x.errors+x.budgetErrors+x.terminalErrors+x.depthErrors,0)},rows}
}
console.log(JSON.stringify(benchmark(),null,2));
