function benchmark(){
const norm=v=>Math.hypot(...v),same=(a,b)=>a.every((v,i)=>Object.is(v,b[i])),sub=(a,b)=>a.map((v,i)=>v-b[i]);
const A={pairs:0,acceptedFull:0,acceptedReachable:0,acceptedDeficient:0,rejectedDeficient:0,halvingViolations:0,outerChanges:0,restoreErrors:0,maxFloorError:0,maxProjectedError:0,minMetricEigenvalue:Infinity,maxMetricEigenvalue:0,rows:[]};
function spd(m){for(let i of [0,3]){let mid=(m[i]+m[i+1])/2,r=Math.hypot((m[i]-m[i+1])/2,m[i+2]);A.minMetricEigenvalue=Math.min(A.minMetricEigenvalue,Math.exp(2*(mid-r)));A.maxMetricEigenvalue=Math.max(A.maxMetricEigenvalue,Math.exp(2*(mid+r)))}}
for(let seed=0;seed<64;seed++)for(let deficient of [false,true]){
let d=[1,2,deficient?0:3],initial=Array.from({length:6},(_,i)=>.3*Math.sin((seed+1)*.71+i*1.37)),obs=m=>d.map((x,i)=>m[i]+x*m[i+3]),b=Array.from({length:3},(_,i)=>.6*Math.cos(seed*.37+i*1.19));if(deficient)b[2]=obs(initial)[2]+.5+.2*Math.abs(Math.sin(seed));
let e0=sub(b,obs(initial)),floor=deficient?Math.abs(e0[2]):0;A.pairs++;
function step(m,full){let e=sub(b,obs(m)),out=m.slice();for(let i=0;i<3;i++)if(full)out[i]+=.5*e[i];else if(d[i])out[i+3]+=.5*e[i]/d[i];return out}
for(let mode of ["full","frozen"]){let m=initial.slice(),accepted=0,rejected=0,diag=initial.slice();
for(let k=1;k<=24;k++){let saved=m.slice(),candidate=step(m,mode==="full"),r=norm(sub(b,obs(m))),rn=norm(sub(b,obs(candidate)));if(rn<=.5*r+1e-12){m=candidate;accepted++;if(norm(sub(b,obs(m)))>norm(e0)*2**(-accepted)+2e-12)A.halvingViolations++}else{m=saved.slice();rejected++;if(!same(m,saved))A.restoreErrors++}diag=step(diag,mode==="full");spd(m);spd(diag);
if(mode==="frozen"){if(!same(m.slice(0,3),initial.slice(0,3)))A.outerChanges++;let e=sub(b,obs(diag)),projected=deficient?e.slice(0,2):e;let base=deficient?e0.slice(0,2):e0;A.maxProjectedError=Math.max(A.maxProjectedError,Math.abs(norm(projected)-norm(base)*2**(-k)));if(deficient)A.maxFloorError=Math.max(A.maxFloorError,Math.abs(norm(e)-Math.hypot(floor,norm(base)*2**(-k))))}}
if(mode==="full")A.acceptedFull+=accepted;else if(deficient){A.acceptedDeficient+=accepted;A.rejectedDeficient+=rejected}else A.acceptedReachable+=accepted;
A.rows.push({seed,deficient,mode,accepted,rejected,floor,initialResidual:norm(e0),finalResidual:norm(sub(b,obs(m))),diagnosticResidual:norm(sub(b,obs(diag)))})
}}
const B=[];
for(const T of [32,256,1024]){let z={T,seeds:16,fullBytes:0,ringBytes:0,replayBytes:0,fullCopies:0,ringCopies:0,checkpointCopies:0,eventWords:0,replayEvents:0,maxReplayEvents:0,fullChecks:0,ringChecks:0,refusals:0,replayChecks:0,errors:0,terminalErrors:0,payloadErrors:0};
for(let seed=0;seed<16;seed++){
let cur=Float64Array.from({length:192},(_,i)=>.02*Math.sin(seed+i*.29)),initial=cur.slice(),full=[cur.slice()],ring=[{t:0,x:cur.slice()}],checkpoints=new Map([[0,cur.slice()]]),events=[];
function apply(x,e){let k=3*e[0];for(let i=0;i<3;i++)x[k+i]+=e[i+1]}
for(let t=1;t<=T;t++){let e=new Float64Array([(seed*19+t*37)%64,.001*Math.sin(t*.47+seed),.001*Math.cos(t*.91+seed),.0005*Math.sin(t*.31-seed)]);events.push(e);apply(cur,e);full.push(cur.slice());ring.push({t,x:cur.slice()});if(ring.length>9)ring.shift();if(t%32===0)checkpoints.set(t,cur.slice())}
let terminal=cur.slice(),fb=full.reduce((s,x)=>s+x.byteLength,0),rb=initial.byteLength+ring.reduce((s,x)=>s+x.x.byteLength,0),lb=cur.byteLength+[...checkpoints.values()].reduce((s,x)=>s+x.byteLength,0)+events.reduce((s,x)=>s+x.byteLength,0);z.fullBytes=fb;z.ringBytes=rb;z.replayBytes=lb;
if(fb!==(T+1)*1536||rb!==10*1536||lb!==(Math.floor(T/32)+2)*1536+T*32)z.payloadErrors++;
z.fullCopies+=T+1;z.ringCopies+=T+2;z.checkpointCopies+=Math.floor(T/32)+1;z.eventWords+=4*T;
for(let t=0;t<=T;t++){const f=full[t].slice();z.fullChecks++;if(!same(f,full[t]))z.errors++;const item=t===0?initial:ring.find(r=>r.t===t)?.x;const expected=t===0||t>=T-8;if(!!item!==expected)z.errors++;if(item){z.ringChecks++;if(!same(item,full[t]))z.errors++}else z.refusals++;
let base=Math.floor(t/32)*32,restore=checkpoints.get(base).slice();for(let j=base;j<t;j++)apply(restore,events[j]);z.replayEvents+=t-base;z.maxReplayEvents=Math.max(z.maxReplayEvents,t-base);z.replayChecks++;if(!same(restore,full[t]))z.errors++;if(!same(cur,terminal))z.terminalErrors++}
}B.push(z)}
let largest=B.at(-1);const checks={fullHalving:A.acceptedFull===128*24&&A.halvingViolations===0,reachableHalving:A.acceptedReachable===64*24,frozenOuter:A.outerChanges===0,projectedFloor:A.maxFloorError<=1e-12&&A.maxProjectedError<=1e-12,deficientReject:A.rejectedDeficient===64*24&&A.acceptedDeficient===0&&A.restoreErrors===0,spd:Number.isFinite(A.maxMetricEigenvalue)&&A.minMetricEigenvalue>0,fullReplayExact:B.every(z=>z.errors===0&&z.replayChecks===z.fullChecks),boundedRing:B.every(z=>z.ringChecks===160&&z.refusals===16*(z.T-9)),terminal:B.every(z=>z.terminalErrors===0),payload:B.every(z=>z.payloadErrors===0),ringStorage:largest.ringBytes<=.02*largest.fullBytes,replayStorage:largest.replayBytes<=.1*largest.fullBytes};return {A,B,checks}
}
console.log(JSON.stringify(benchmark(),null,2));
