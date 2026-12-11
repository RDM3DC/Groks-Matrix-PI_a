function benchmark(){
const sizes=[];
for(const n of [16,32,64]){
const N=n*n,h=2*Math.PI/n,ih=1/(h*h),patch=n/4,cap=64*N,w=new Float64Array(N),ev=new Float64Array(N),X=new Float64Array(N),Y=new Float64Array(N),cs=[],sn=[],rev=[];
for(let j=0;j<n;j++){cs[j]=Math.cos(2*Math.PI*j/n);sn[j]=Math.sin(2*Math.PI*j/n);let v=j,r=0;for(let k=1;k<n;k*=2){r=2*r+(v&1);v>>=1}rev[j]=r}
for(let y=0;y<n;y++)for(let x=0;x<n;x++){let i=y*n+x;X[i]=2*Math.PI*x/n;Y[i]=2*Math.PI*y/n;w[i]=Math.exp(2*(.35*Math.cos(X[i])+.2*Math.sin(Y[i])+.1*Math.cos(X[i]+Y[i])));ev[i]=1+4*ih*(Math.sin(Math.PI*x/n)**2+Math.sin(Math.PI*y/n)**2)}
const tally=()=>({stencils:0,preconditioners:0,passes:0,denseOps:0,iterations:0,probes:0,misses:0,rejects:0,hits:0,specSuccess:0,admissions:0,evictions:0,fallbacks:0,peakBytes:0,maxExtraPrec:0,maxExtraStencil:0,maxExtraPass:0,maxRank:0,predictionHits:0,rollbackError:0,ms:0,work:0});
const dot=(a,b,t)=>{t.passes++;let s=0;for(let i=0;i<N;i++)s+=a[i]*b[i];return s},norm=(a,t)=>Math.sqrt(dot(a,a,t)),copy=(a,t)=>{t.passes++;return a.slice()},sub=(a,b,t)=>{t.passes++;return Float64Array.from(a,(x,i)=>x-b[i])},axpy=(x,a,y,t)=>{t.passes++;for(let i=0;i<N;i++)x[i]+=a*y[i]};
function fft(re,im,off,str,inv){for(let j=0;j<n;j++){let k=rev[j];if(k>j){let a=off+j*str,c=off+k*str,t=re[a];re[a]=re[c];re[c]=t;t=im[a];im[a]=im[c];im[c]=t}}for(let len=2;len<=n;len*=2){let half=len/2,step=n/len;for(let j=0;j<n;j+=len)for(let k=0;k<half;k++){let a=off+(j+k)*str,c=a+half*str,co=cs[k*step],si=(inv?1:-1)*sn[k*step],tr=co*re[c]-si*im[c],ti=co*im[c]+si*re[c];re[c]=re[a]-tr;im[c]=im[a]-ti;re[a]+=tr;im[a]+=ti}}}
function prec(r,t){t.preconditioners++;let re=copy(r,t),im=new Float64Array(N);for(let j=0;j<n;j++)fft(re,im,j*n,1,false);for(let j=0;j<n;j++)fft(re,im,j,n,false);t.passes++;for(let i=0;i<N;i++){re[i]/=ev[i];im[i]/=ev[i]}for(let j=0;j<n;j++)fft(re,im,j*n,1,true);for(let j=0;j<n;j++)fft(re,im,j,n,true);t.passes++;for(let i=0;i<N;i++)re[i]/=N;return re}
function apply(x,d,t){t.stencils++;let y=new Float64Array(N);for(let j=0;j<n;j++)for(let i=0;i<n;i++){let k=j*n+i;y[k]=(4*ih+w[k]+d[k])*x[k]-ih*(x[j*n+(i+1)%n]+x[j*n+(i+n-1)%n]+x[((j+1)%n)*n+i]+x[((j+n-1)%n)*n+i])}return y}
const residual=(x,b,d,t)=>sub(b,apply(x,d,t),t);
function inverse(G,t){let k=G.length,a=G.map((r,i)=>[...r,...Array.from({length:k},(_,j)=>+(i===j))]);for(let i=0;i<k;i++){let p=i;for(let j=i+1;j<k;j++)if(Math.abs(a[j][i])>Math.abs(a[p][i]))p=j;[a[i],a[p]]=[a[p],a[i]];let v=a[i][i];if(Math.abs(v)<1e-14)throw Error("singular gram");for(let j=i;j<2*k;j++){a[i][j]/=v;t.denseOps++}for(let j=0;j<k;j++)if(j!==i){let z=a[j][i];for(let l=i;l<2*k;l++){a[j][l]-=z*a[i][l];t.denseOps+=2}}}return a.map(r=>r.slice(k))}
function coarse(Z,d,t){let AZ=Z.map(z=>apply(z,d,t)),G=Z.map(z=>AZ.map(a=>dot(z,a,t))),I=inverse(G,t);return {Z,AZ,I}}
function coeff(C,v,t){return C.I.map(row=>row.reduce((s,x,i)=>{t.denseOps+=2;return s+x*v[i]},0))}
function adjust(x,vecs,a,sign,t){let y=copy(x,t);vecs.forEach((z,i)=>axpy(y,sign*a[i],z,t));return y}
function project(x,r,C,t){return adjust(x,C.Z,coeff(C,C.Z.map(z=>dot(z,r,t)),t),1,t)}
function pfun(r,C,t){if(!C)return prec(r,t);let rt=adjust(r,C.AZ,coeff(C,C.Z.map(z=>dot(z,r,t)),t),-1,t),z=prec(rt,t);return adjust(z,C.Z,coeff(C,C.AZ.map(a=>dot(a,z,t)),t),-1,t)}
function solve(b,d,start,t,bn,limit=100,C=null){let x=copy(start,t),r=residual(x,b,d,t),i=0;while(i<limit){if(norm(r,t)<=1e-9*bn)return {x,ok:true};let z=pfun(r,C,t),p=copy(z,t),rz=dot(r,z,t);while(i<limit){i++;t.iterations++;let ap=apply(p,d,t),a=rz/dot(p,ap,t);axpy(x,a,p,t);axpy(r,-a,ap,t);if(norm(r,t)<=1e-9*bn||i===limit)break;z=pfun(r,C,t);let q=dot(r,z,t),beta=q/rz;t.passes++;for(let k=0;k<N;k++)p[k]=z[k]+beta*p[k];rz=q}r=residual(x,b,d,t);if(norm(r,t)<=1e-9*bn)return {x,ok:true}}return {x,ok:false}}
for(const family of ["smooth","perturbed"]){
const inputs=Array.from({length:36},(_,j)=>{let key=[0,0,36,0,36,36][j%6],param=j/50+.004*Math.sin(.7*j),s=param+.07*key,epoch=.02*Math.sin(param)+(family==="perturbed"?.007*Math.sin(2.3*j):0);let d=Float64Array.from(w,(v,i)=>epoch*v*Math.cos(X[i]-Y[i])),ox=(key%8)*(n/8),oy=Math.floor(key/8)*(n/8);
let patchIds=new Set();for(let y=0;y<patch;y++)for(let x=0;x<patch;x++){let i=((oy+y)%n)*n+(ox+x)%n;patchIds.add(i);d[i]+=(w[i]+d[i])*.45*(.6*Math.sin(s)+.25*Math.cos(s*.7)*Math.cos(Math.PI*(x+.5)/patch)+.15*Math.sin(s*.8)*Math.cos(Math.PI*(y+.5)/patch))}
if(patchIds.size!==patch*patch||[...patchIds].some(i=>i<0||i>=N))throw Error("invalid patch");let b=Float64Array.from(X,(x,i)=>(1+.1*Math.sin(s))*Math.sin(x)+(.3+.08*Math.cos(.71*s))*Math.cos(2*Y[i])+.2+.02*Math.sin(.81*s)*Math.cos(x+Y[i])+1e-5*j+(family==="perturbed"?.001*Math.sin(1.71*j)*Math.sin(2*x+Y[i]):0));return {key,b,d,param}});
const stats={},outs={},rows={};let maxres=0,maxdiff=0;const unique=inputs.every((v,i)=>inputs.slice(0,i).every(u=>v.b.some((x,k)=>x!==u.b[k])));
for(const arm of ["W","D","P","L"]){let t=tally(),snap=[],cache=new Map(),seen=new Map(),start=new Float64Array(N),out=[],row=[],begin=Date.now();
for(const {key,b,d,param} of inputs){let bn=norm(b,t),checkpoint=start,candidate=start,C=null,done=false,extraP=0,extraA=0;
if((arm==="S"||arm==="D")&&snap.length){C=coarse(snap,d,t);let r=residual(start,b,d,t);let projected=project(start,r,C,t);if(arm==="D"||norm(residual(projected,b,d,t),t)<=norm(r,t))candidate=projected;else t.rejects++}
if(arm==="H"){seen.set(key,(seen.get(key)||0)+1);if(cache.has(key)){let a0=t.stencils,p0=t.preconditioners;let cached=cache.get(key);t.probes++;let rn=norm(residual(cached,b,d,t),t);if(rn<=1e-9*bn){candidate=copy(cached,t);done=true;t.hits++}else if(rn<=.1*norm(residual(start,b,d,t),t)){let trial=solve(b,d,cached,t,bn,2);if(trial.ok){candidate=trial.x;done=true;t.specSuccess++}else t.rejects++}else t.rejects++;extraP=t.preconditioners-p0;extraA=t.stencils-a0;t.maxExtraPrec=Math.max(t.maxExtraPrec,extraP);t.maxExtraStencil=Math.max(t.maxExtraStencil,extraA);if(!done){t.rollbackError=Math.max(t.rollbackError,norm(sub(start,checkpoint,t),t));t.fallbacks++}}else{t.misses++;t.fallbacks++}}
if(arm==="P"||arm==="L"){
let a0=t.stencils,p0=t.preconditioners,v0=t.passes;seen.set(key,(seen.get(key)||0)+1);let history=cache.get(key);
if(history){t.probes++;let anchor=history[history.length-1].x,r=residual(anchor,b,d,t),rn=norm(r,t),wn=norm(residual(start,b,d,t),t),best=anchor;
if(rn<=1e-9*bn){candidate=copy(anchor,t);done=true;t.hits++}
else if(rn<=wn){
 if(arm==="L"&&history.length>1){let pred=new Float64Array(N);for(let i=0;i<history.length;i++){let c=1;for(let j=0;j<history.length;j++)if(i!==j){c*=(param-history[j].param)/(history[i].param-history[j].param);t.denseOps+=4}axpy(pred,c,history[i].x,t)}let pr=norm(residual(pred,b,d,t),t);if(pr<rn){rn=pr;best=pred}if(rn<=1e-9*bn){candidate=best;done=true;t.predictionHits++}} else if(arm==="P"){let Q=[],V=[];for(let k=0;k<history.length-1;k++){let v=sub(history[k].x,anchor,t),q=apply(v,d,t);for(let pass=0;pass<2;pass++)for(let l=0;l<Q.length;l++){let z=dot(q,Q[l],t);axpy(q,-z,Q[l],t);axpy(v,-z,V[l],t)}let qn=norm(q,t);if(qn>1e-12){t.passes+=2;for(let i=0;i<N;i++){q[i]/=qn;v[i]/=qn}Q.push(q);V.push(v)}}t.maxRank=Math.max(t.maxRank,Q.length);
 if(Q.length){let pred=copy(anchor,t);Q.forEach((q,i)=>axpy(pred,dot(q,r,t),V[i],t));let pr=norm(residual(pred,b,d,t),t);if(pr<rn){rn=pr;best=pred}if(rn<=1e-9*bn){candidate=best;done=true;t.predictionHits++}}
 } if(!done&&rn<=.1*wn){let trial=solve(b,d,best,t,bn,2);if(trial.ok){candidate=trial.x;done=true;t.specSuccess++}}
}
if(!done){t.rejects++;t.fallbacks++;t.rollbackError=Math.max(t.rollbackError,norm(sub(start,checkpoint,t),t))}
}else{t.misses++;t.fallbacks++}
extraP=t.preconditioners-p0;extraA=t.stencils-a0;t.maxExtraPrec=Math.max(t.maxExtraPrec,extraP);t.maxExtraStencil=Math.max(t.maxExtraStencil,extraA);t.maxExtraPass=Math.max(t.maxExtraPass,t.passes-v0+1);
}
let solved=done?{x:candidate,ok:true}:solve(b,d,candidate,t,bn,100,arm==="D"?C:null);if(!solved.ok)throw Error("solve failed "+n+family+arm);let x=solved.x,rr=norm(residual(x,b,d,t),t)/bn;if(rr>1e-9)throw Error("true residual failure");maxres=Math.max(maxres,rr);
if(arm==="S"||arm==="D"){let v=sub(x,checkpoint,t);for(let k=0;k<2;k++)for(let z of snap)axpy(v,-dot(v,z,t),z,t);let l=norm(v,t);if(l>1e-10){if(snap.length===8){snap.shift();t.evictions++}t.passes++;for(let i=0;i<N;i++)v[i]/=l;snap.push(v);t.peakBytes=Math.max(t.peakBytes,snap.length*N*8)}}
if(arm==="H"&&seen.get(key)>=2){if(cache.has(key))cache.delete(key);else{if(cache.size===8){cache.delete(cache.keys().next().value);t.evictions++}t.admissions++}cache.set(key,copy(x,t));t.peakBytes=Math.max(t.peakBytes,cache.size*N*8)}
if((arm==="P"||arm==="L")&&seen.get(key)>=2){let hist=cache.get(key)||[];if(!hist.length)t.admissions++;cache.delete(key);if(hist.length===4)hist.shift();let count=()=>[...cache.values()].reduce((s,h)=>s+h.length,0)+hist.length;while(count()>=8){let oldest=cache.keys().next().value;if(oldest===undefined)throw Error("cache");cache.delete(oldest);t.evictions++}hist.push({x:copy(x,t),param});cache.set(key,hist);t.peakBytes=Math.max(t.peakBytes,[...cache.values()].reduce((s,h)=>s+h.length*N*8,0))}
start=x;out.push(x);row.push({key,rr,extraP,extraA})}
t.ms=Date.now()-begin;t.work=t.stencils+4*Math.log2(n)*t.preconditioners+t.passes+t.denseOps/N;stats[arm]=t;outs[arm]=out;rows[arm]=row}
const audit=tally();for(const arm of ["D","P","L"])for(let j=0;j<36;j++)maxdiff=Math.max(maxdiff,norm(sub(outs.W[j],outs[arm][j],audit),audit)/norm(outs.W[j],audit));sizes.push({n,N,family,cap,stats,maxres,maxdiff,unique,rows})
}
}
let checks={unique:sizes.every(s=>s.unique),residual:sizes.every(s=>s.maxres<=1e-9),discrepancy:sizes.every(s=>s.maxdiff<=1e-7),cap:sizes.every(s=>Object.values(s.stats).every(t=>t.peakBytes<=s.cap)),overhead:sizes.every(s=>["P","L"].every(a=>s.stats[a].maxExtraPrec<=2&&s.stats[a].maxExtraStencil<=10&&s.stats[a].maxExtraPass<=120)),rollback:sizes.every(s=>["P","L"].every(a=>s.stats[a].rollbackError===0)),smoothEfficiency:sizes.filter(s=>s.family==="smooth").every(s=>["W","D","L"].every(a=>s.stats.P.preconditioners<=.9*s.stats[a].preconditioners&&s.stats.P.work<=.9*s.stats[a].work)),generalization:sizes.filter(s=>s.family==="smooth").every(s=>s.stats.P.predictionHits+s.stats.P.specSuccess>0),perturbedOverhead:sizes.filter(s=>s.family==="perturbed").every(s=>s.stats.P.work<=1.1*s.stats.W.work)};return {sizes,checks}
}


console.log(JSON.stringify(benchmark(),null,2));
