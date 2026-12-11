function benchmark(){
const dot=(a,b)=>{let s=0;for(let i=0;i<a.length;i++)s+=a[i]*b[i];return s},norm=a=>Math.sqrt(dot(a,a)),minus=(a,b)=>Float64Array.from(a,(x,i)=>x-b[i]);
function dense(A,b){A=A.map((a,i)=>[...a,b[i]]);let n=b.length;for(let i=0;i<n;i++){let p=i;for(let j=i+1;j<n;j++)if(Math.abs(A[j][i])>Math.abs(A[p][i]))p=j;[A[i],A[p]]=[A[p],A[i]];if(Math.abs(A[i][i])<1e-20)throw Error("small pivot");let d=A[i][i];for(let j=i;j<=n;j++)A[i][j]/=d;for(let j=0;j<n;j++)if(j!==i){let v=A[j][i];for(let k=i;k<=n;k++)A[j][k]-=v*A[i][k]}}return A.map(a=>a[n])}
const sizes=[];
for(const n of [16,32,64]){
const N=n*n,h=2*Math.PI/n,ih=1/(h*h),w=new Float64Array(N),ev=new Float64Array(N),cs=[],sn=[],rev=[],X=new Float64Array(N),Y=new Float64Array(N);
for(let j=0;j<n;j++){cs[j]=Math.cos(2*Math.PI*j/n);sn[j]=Math.sin(2*Math.PI*j/n);let v=j,r=0;for(let k=1;k<n;k*=2){r=2*r+(v&1);v>>=1}rev[j]=r}
for(let y=0;y<n;y++)for(let x=0;x<n;x++){let i=y*n+x;X[i]=2*Math.PI*x/n;Y[i]=2*Math.PI*y/n;let u=.35*Math.cos(X[i])+.2*Math.sin(Y[i])+.1*Math.cos(X[i]+Y[i]);w[i]=Math.exp(2*u);ev[i]=1+4*ih*(Math.sin(Math.PI*x/n)**2+Math.sin(Math.PI*y/n)**2)}
const cap=8*N*8,patch=n/8;
const tally=()=>({stencils:0,preconditioners:0,iterations:0,solves:0,setupSolves:0,proposals:0,rejected:0,acceptedStarts:0,exactCertificates:0,admissions:0,evictions:0,peakBytes:0,oneOffAdmissions:0,faultRestored:0,rank1:0,rank4:0,staleHits:0,projectionDotProducts:0,elapsedMs:0});
function fft(re,im,off,str,inv){for(let j=0;j<n;j++){let k=rev[j];if(k>j){let a=off+j*str,c=off+k*str,t=re[a];re[a]=re[c];re[c]=t;t=im[a];im[a]=im[c];im[c]=t}}for(let len=2;len<=n;len*=2){let half=len/2,step=n/len;for(let j=0;j<n;j+=len)for(let k=0;k<half;k++){let a=off+(j+k)*str,c=a+half*str,co=cs[k*step],si=(inv?1:-1)*sn[k*step],tr=co*re[c]-si*im[c],ti=co*im[c]+si*re[c];re[c]=re[a]-tr;im[c]=im[a]-ti;re[a]+=tr;im[a]+=ti}}}
function prec(r,t){t.preconditioners++;let re=Float64Array.from(r),im=new Float64Array(N);for(let j=0;j<n;j++)fft(re,im,j*n,1,false);for(let j=0;j<n;j++)fft(re,im,j,n,false);for(let i=0;i<N;i++){re[i]/=ev[i];im[i]/=ev[i]}for(let j=0;j<n;j++)fft(re,im,j*n,1,true);for(let j=0;j<n;j++)fft(re,im,j,n,true);for(let i=0;i<N;i++)re[i]/=N;return re}
function apply(x,d,t){t.stencils++;let y=new Float64Array(N);for(let j=0;j<n;j++)for(let i=0;i<n;i++){let k=j*n+i;y[k]=(4*ih+w[k]+d[k])*x[k]-ih*(x[j*n+(i+1)%n]+x[j*n+(i+n-1)%n]+x[((j+1)%n)*n+i]+x[((j+n-1)%n)*n+i])}return y}
function solve(rhs,d,start,t,tol){t.solves++;let x=start.slice(),r=minus(rhs,apply(x,d,t)),bn=norm(rhs),it=0;while(it<100){if(norm(r)<=tol*bn)return x;let z=prec(r,t),p=z.slice(),rz=dot(r,z);while(it<100){it++;t.iterations++;let ap=apply(p,d,t),alpha=rz/dot(p,ap);for(let k=0;k<N;k++){x[k]+=alpha*p[k];r[k]-=alpha*ap[k]}if(norm(r)<=tol*bn)break;z=prec(r,t);let next=dot(r,z),beta=next/rz;for(let k=0;k<N;k++)p[k]=z[k]+beta*p[k];rz=next}r=minus(rhs,apply(x,d,t));if(norm(r)<=tol*bn)return x}throw Error("PCG limit")}
function project(start,r,d,Z,t){let AZ=Z.map(z=>apply(z,d,t));let G=Z.map(z=>AZ.map(a=>dot(z,a))),v=Z.map(z=>dot(z,r));t.projectionDotProducts+=Z.length*(Z.length+1);let a=dense(G,v);return Float64Array.from(start,(x,i)=>x+Z.reduce((s,z,k)=>s+z[i]*a[k],0))}
const hot=[0,36],novel=Array.from({length:64},(_,i)=>i).filter(i=>!hot.includes(i)).slice(0,12);
const schedule=Array.from({length:60},(_,j)=>j<32?hot[j%2]:j<44?novel[j-32]:hot[j%2]);
const inputs=schedule.map((key,j)=>{let ox=(key%8)*patch,oy=Math.floor(key/8)*patch,ids=[];for(let y=0;y<patch;y++)for(let x=0;x<patch;x++)ids.push((oy+y)*n+ox+x);let d=Float64Array.from(w,(v,i)=>j>=44?.15*v*Math.cos(X[i]-Y[i]):0);let refD=d.slice();ids.forEach((i,k)=>{let localX=(k%patch+.5)/patch,localY=(Math.floor(k/patch)+.5)/patch;d[i]+=(w[i]+d[i])*.45*(.6*Math.sin(.31*j)+.25*Math.cos(.19*j)*Math.cos(Math.PI*localX)+.15*Math.sin(.27*j)*Math.cos(Math.PI*localY))});let b=Float64Array.from(X,(x,i)=>(1+.1*Math.sin(.17*j))*Math.sin(x)+(.3+.08*Math.cos(.23*j))*Math.cos(2*Y[i])+.2+.02*Math.sin(.21*j)*Math.cos(x+Y[i]));return {key,j,ids,d,b,refD}});
const outputs={},stats={},resids={};let maxdiff=0,maxres=0;
for(const arm of ["W","E","S","H"]){
let t=tally(),cache=new Map(),hits=new Map(),snap=[],start=new Float64Array(N),results=[],rr=[];let begin=Date.now();
const bytes=()=>[...cache.values()].reduce((s,v)=>s+v.Z.reduce((a,z)=>a+z.byteLength,0),0)+snap.reduce((s,z)=>s+z.byteLength,0);
function recordPeak(){t.peakBytes=Math.max(t.peakBytes,bytes());if(bytes()>cap)throw Error("cache cap")}
for(const {key,j,ids,d,b,refD} of inputs){
let checkpoint=start.slice(),candidate=start,baseR=minus(b,apply(start,d,t)),baseNorm=norm(baseR),bn=norm(b),Z=null;
if(arm==="H"||arm==="E"){
hits.set(key,(hits.get(key)||0)+1);let item=cache.get(key);
if(!item&&hits.get(key)>=2){
let rank=arm==="H"?4:ids.length,required=rank*N*(arm==="H"?4:8);
if(required<=cap){while(bytes()+required>cap){cache.delete(cache.keys().next().value);t.evictions++}
let vecs=[];
for(let a=0;a<rank;a++){let rhs=new Float64Array(N);if(arm==="E")rhs[ids[a]]=1;else ids.forEach((i,k)=>{let sx=k%patch<patch/2?1:-1,sy=Math.floor(k/patch)<patch/2?1:-1;rhs[i]=(a===0?1:a===1?sx:a===2?sy:sx*sy)/Math.sqrt(ids.length)});
let z=solve(rhs,refD,new Float64Array(N),t,1e-12);t.setupSolves++;vecs.push(arm==="H"?Float32Array.from(z):z)}
item={Z:vecs,epoch:j>=44?1:0};cache.set(key,item);t.admissions++;if(j>=32&&j<44)t.oneOffAdmissions++;recordPeak()}
}
if(item){cache.delete(key);cache.set(key,item);Z=item.Z;if(j>=44&&item.epoch===0)t.staleHits++}
}else if(arm==="S"&&snap.length)Z=snap;
if(Z){
function trial(z,fault=false){t.proposals++;let cand=project(start,baseR,d,z,t);if(fault)cand[ids[0]]+=1000;let rn=norm(minus(b,apply(cand,d,t)));if(rn<=baseNorm){t.acceptedStarts++;if(rn<=1e-9*bn)t.exactCertificates++;return {cand,rn}}t.rejected++;if(fault&&norm(minus(start,checkpoint))===0)t.faultRestored++;return {cand:start,rn:baseNorm}}
if(arm==="H"&&j===44){candidate=trial(Z,true).cand;t.rank4++}
else if(arm==="H"){let q=trial(Z.slice(0,1));t.rank1++;if(q.rn<=1e-9*bn)candidate=q.cand;else{let v=trial(Z);t.rank4++;candidate=v.rn<q.rn?v.cand:q.cand}}
else candidate=trial(Z).cand;
}
let x=solve(b,d,candidate,t,1e-9);
if(arm==="S"){let v=minus(x,checkpoint);for(let repeat=0;repeat<2;repeat++)for(let z of snap){let a=dot(v,z);for(let i=0;i<N;i++)v[i]-=a*z[i]}let l=norm(v);if(l>1e-10){if(snap.length===8)snap.shift();snap.push(Float64Array.from(v,q=>q/l));recordPeak()}}
start=x;results.push(x);let verify=tally(),r=norm(minus(b,apply(x,d,verify)))/bn;rr.push(r);maxres=Math.max(maxres,r);
}
t.elapsedMs=Date.now()-begin;stats[arm]=t;outputs[arm]=results;resids[arm]=rr;
}
for(const arm of ["E","S","H"])for(let i=0;i<60;i++)maxdiff=Math.max(maxdiff,norm(minus(outputs[arm][i],outputs.W[i]))/norm(outputs.W[i]));
sizes.push({n,N,editRank:patch*patch,cap,stats,maxres,maxdiff,resids});
}
const checks={residual:sizes.every(s=>s.maxres<=1e-9),solution:sizes.every(s=>s.maxdiff<=1e-7),cap:sizes.every(s=>Object.values(s.stats).every(t=>t.peakBytes<=s.cap)),oneOff:sizes.every(s=>s.stats.H.oneOffAdmissions===0&&s.stats.E.oneOffAdmissions===0),fault:sizes.every(s=>s.stats.H.faultRestored===1),workVsWarm:sizes.every(s=>s.stats.H.preconditioners<=s.stats.W.preconditioners),workVsSnapshot:sizes.every(s=>s.stats.H.preconditioners<=s.stats.S.preconditioners)};return {sizes,checks}
}
console.log(JSON.stringify(benchmark(),null,2));
