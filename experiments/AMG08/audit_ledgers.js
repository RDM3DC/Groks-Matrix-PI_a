const fs=require('node:fs');
function audit(v){
const byFamily={},tot={queries:0,solutions:0,success:0,fail:0,deferrals:0,evictions:0,returnSuccess:0,ref:0,charged:0,avoided:0,deployed:0,discarded:0,unprofitable:0,maxres:0,maxdiff:0,maxshadow:0},errors=[];
for(const s of v.sizes){const {B,C,K,W}=s.stats,T=s.rows.B.length;let last={charged:0,discarded:0,shadowWork:0,avoided:0,failedWork:0,successWork:0};
for(let i=0;i<T;i++){const r=s.rows.B[i];if(r.credits<0||r.credits+r.charged+r.discarded!==45*(i+1))errors.push([s.n,s.family,i,"ledger"]);for(const k of Object.keys(last)){if(r[k]<last[k])errors.push([s.n,s.family,i,"monotonic",k]);}if(r.charged>45*(i+1)||r.rr>1e-9||r.extraP>2||r.extraA>11||r.accountingError!==0)errors.push([s.n,s.family,i,"bounds"]);last=Object.fromEntries(Object.keys(last).map(k=>[k,r[k]]));}
if(B.work!==B.shadowWork+B.charged-B.avoided||B.charged!==B.failedWork+B.successWork+B.maintenance||B.peakBytes>s.cap||B.avoided!==last.avoided||B.shadowWork!==last.shadowWork||B.charged!==last.charged)errors.push([s.n,s.family,"aggregate"]);
tot.queries+=T;tot.solutions+=T*Object.keys(s.stats).length;tot.success+=B.hits+B.predictionHits+B.specSuccess;tot.fail+=B.rejects;tot.deferrals+=B.budgetDeferrals;tot.evictions+=B.evictions;tot.returnSuccess+=B.returnSuccess;tot.ref+=B.shadowWork;tot.charged+=B.charged;tot.avoided+=B.avoided;tot.deployed+=B.work;tot.discarded+=B.discarded;tot.unprofitable+=B.unprofitableSuccess;tot.maxres=Math.max(tot.maxres,s.maxres);tot.maxdiff=Math.max(tot.maxdiff,s.maxdiff);tot.maxshadow=Math.max(tot.maxshadow,B.shadowError);
(byFamily[s.family]??=[]).push({n:s.n,vsWarm:1-B.work/W.work,vsCooldown:1-B.work/C.work,vsPolynomial:1-B.work/K.work,retention:(W.work-B.work)/(W.work-C.work),budgetDeferrals:B.budgetDeferrals,success:B.hits+B.predictionHits+B.specSuccess,returnSuccess:B.returnSuccess})
}
return {tot,byFamily,errors,allLedgerChecks:errors.length===0,reportedChecks:v.checks}
}
const v=JSON.parse(fs.readFileSync(process.argv[2]||'experiments/AMG08/results.json','utf8'));const result=audit(v);console.log(JSON.stringify(result,null,2));if(!result.allLedgerChecks)process.exitCode=1;
