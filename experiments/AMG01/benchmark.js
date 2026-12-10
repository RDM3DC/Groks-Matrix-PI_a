function run(){
 const a=[1,2,4], norm=v=>Math.hypot(...v), sub=(a,b)=>a.map((x,i)=>x-b[i]), rows=[];
 for(let s=0;s<64;s++){
  const initial=[Math.sin(s+.2),Math.cos(s+.4),Math.sin(2*s+.3),Math.cos(3*s),Math.sin(3*s)], target=[Math.cos(s+.8),Math.sin(s+.6),Math.cos(2*s+.9)];
  const obs=x=>a.map((v,i)=>v*x[i]), residual=x=>sub(target,obs(x)), correction=(x,f)=>{const r=residual(x);return x.map((v,i)=>i<3?v+f*r[i]/a[i]:v)};
  let x=initial.slice(),y=initial.slice(),z=initial.slice(),slow=initial.slice(), rejected=0,accepted=0,violations=0,rollbackError=0,controlError=0,hiddenError=0;const e0=norm(residual(initial));
  for(let k=1;k<=24;k++){
   const checkpoint=x.slice(),bad=correction(x,-1);
   if(norm(residual(bad))>.5*norm(residual(x))+1e-12){rejected++;x=checkpoint.slice();rollbackError=Math.max(rollbackError,norm(sub(x,checkpoint)));}
   else throw Error("bad step unexpectedly accepted");
   const good=correction(x,.5);
   if(norm(residual(good))<=.5*norm(residual(x))+1e-12){x=good;accepted++;}else throw Error("good step rejected");
   y=correction(y,.5);z=correction(z,-1);z=initial.slice();slow=correction(slow,.1);
   if(norm(residual(x))>e0*2**(-k)+1e-12)violations++;
   controlError=Math.max(controlError,norm(sub(x,y)));hiddenError=Math.max(hiddenError,norm(sub(x.slice(3),initial.slice(3))));
  }
  rows.push({seed:s,accepted,rejected,violations,rollbackError,controlError,hiddenError,rollbackResidualRatio:norm(residual(z))/e0,certifiedResidualRatio:norm(residual(x))/e0,slowResidualRatio:norm(residual(slow))/e0});
 }
 const max=k=>Math.max(...rows.map(r=>r[k]));const summary={cases:rows.length,accepted:rows.reduce((s,r)=>s+r.accepted,0),rejected:rows.reduce((s,r)=>s+r.rejected,0),violations:rows.reduce((s,r)=>s+r.violations,0),maxRollbackError:max("rollbackError"),maxControlError:max("controlError"),maxHiddenError:max("hiddenError"),maxRollbackResidualRatio:max("rollbackResidualRatio"),maxCertifiedResidualRatio:max("certifiedResidualRatio"),maxSlowResidualRatio:max("slowResidualRatio")};return {summary,checks:{bound:summary.violations===0,rollback:summary.maxRollbackError===0,markov:summary.maxControlError===0,hidden:summary.maxHiddenError===0,unchanged:rows.every(r=>r.rollbackResidualRatio===1)},rows}
}
console.log(JSON.stringify(run(),null,2));
