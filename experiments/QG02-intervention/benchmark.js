function benchmark(){
const T=Math.PI/2,gs=[.1,.25,.4],waits=[0,Math.PI/4,Math.PI/2,Math.PI,3*Math.PI/2];
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],scale=(a,s)=>[a[0]*s,a[1]*s],conj=a=>[a[0],-a[1]],mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],abs=a=>Math.hypot(...a),diff=(a,b)=>abs(add(a,scale(b,-1))),cis=t=>[Math.cos(t),Math.sin(t)],norm2=a=>a[0]**2+a[1]**2;
function overlap(u,v){const z=mul(conj(u),v);return scale(cis(z[1]),Math.exp(-.5*(norm2(u)+norm2(v))+z[0]))}
function disp(u,v,d){const z=mul(d,conj(v));return mul(cis(z[1]),overlap(u,add(v,d)))}
function analytic(g,w){let a=[g*(1-Math.cos(T)),-g*Math.sin(T)],b=mul(a,cis(T+w)),d=scale(b,2),p=overlap(a,scale(a,-1))[0],pp=(1+p)/2,pm=(1-p)/2;
let plus=disp(a,a,d),minus=disp(scale(a,-1),scale(a,-1),d),mix=scale(add(plus,minus),.5),cross=add(disp(a,scale(a,-1),d),disp(scale(a,-1),a,d));
let xp=scale(add(scale(mix,2),cross),1/(4*pp)),xm=scale(add(scale(mix,2),scale(cross,-1)),1/(4*pm));
let varfac=Math.exp(-2*norm2(b)),phase=4*mul(b,conj(a))[1];
return {plus,minus,mix,xp,xm,pp,pm,causalError:Math.max(diff(plus,scale(cis(phase),varfac)),diff(minus,scale(cis(-phase),varfac))),noWrite:[varfac,0]}}
function pulse(input,N,steps,g,s){
const y=input.slice(),dt=T/steps,off=Float64Array.from({length:N},(_,n)=>g*s*Math.sqrt(n)),k1=y.slice(),k2=y.slice(),k3=y.slice(),k4=y.slice(),z=y.slice();
function f(v,k){for(let n=0;n<N;n++){let j=2*n,r=n*v[j],im=n*v[j+1];if(n){r+=off[n]*v[j-2];im+=off[n]*v[j-1]}if(n+1<N){r+=off[n+1]*v[j+2];im+=off[n+1]*v[j+3]}k[j]=im;k[j+1]=-r}}
for(let i=0;i<steps;i++){f(y,k1);for(let j=0;j<y.length;j++)z[j]=y[j]+dt*k1[j]/2;f(z,k2);for(let j=0;j<y.length;j++)z[j]=y[j]+dt*k2[j]/2;f(z,k3);for(let j=0;j<y.length;j++)z[j]=y[j]+dt*k3[j];f(z,k4);for(let j=0;j<y.length;j++)y[j]+=dt*(k1[j]+2*k2[j]+2*k3[j]+k4[j])/6}return y}
function inner(u,v){let re=0,im=0;for(let j=0;j<u.length;j+=2){re+=u[j]*v[j]+u[j+1]*v[j+1];im+=u[j]*v[j+1]-u[j+1]*v[j]}return [re,im]}
function rotate(v,w){const y=v.slice();for(let n=0;n<v.length/2;n++){let z=mul([v[2*n],v[2*n+1]],cis(-n*w));y[2*n]=z[0];y[2*n+1]=z[1]}return y}
const sum=(u,v,s)=>Float64Array.from(u,(x,i)=>x+s*v[i]);
function numerical(g,w,N,steps){
let vac=new Float64Array(2*N);vac[0]=1;let a=rotate(pulse(vac,N,steps,g,1),w),b=rotate(pulse(vac,N,steps,g,-1),w);
let catp=sum(a,b,1),catm=sum(a,b,-1),pp=inner(catp,catp)[0]/4,pm=inner(catm,catm)[0]/4;
let ap=pulse(a,N,steps,g,1),am=pulse(a,N,steps,g,-1),bp=pulse(b,N,steps,g,1),bm=pulse(b,N,steps,g,-1);
let plus=inner(am,ap),minus=inner(bm,bp),mix=scale(add(plus,minus),.5);
let xp1=sum(ap,bp,1),xp0=sum(am,bm,1),xm1=sum(ap,bp,-1),xm0=sum(am,bm,-1);
let xp=scale(inner(xp0,xp1),1/(4*pp)),xm=scale(inner(xm0,xm1),1/(4*pm));
let normError=Math.max(Math.abs(inner(a,a)[0]-1),Math.abs(inner(b,b)[0]-1),Math.abs(pp+pm-1),...[[ap,1],[am,1],[bp,1],[bm,1],[xp1,4*pp],[xp0,4*pp],[xm1,4*pm],[xm0,4*pm]].map(([v,p])=>Math.abs(inner(v,v)[0]/p-1)));
return {plus,minus,mix,xp,xm,pp,pm,normError}
}
let keys=["plus","minus","mix","xp","xm"],compare=(a,b)=>Math.max(...keys.map(k=>diff(a[k],b[k])),Math.abs(a.pp-b.pp),Math.abs(a.pm-b.pm)),rows=[];
let maxEntry=0,maxNorm=0,maxCutoff=0,maxStep=0,maxAverage=0,maxCausal=0,minProb=1;
for(let g of gs)for(let w of waits){let a=analytic(g,w),n=numerical(g,w,16,2048),m=numerical(g,w,32,2048),f=numerical(g,w,32,4096),entry=Math.max(compare(a,n),compare(a,m),compare(a,f)),cutoff=compare(n,m),step=compare(m,f),avg=diff(add(scale(f.xp,f.pp),scale(f.xm,f.pm)),f.mix),norm=Math.max(n.normError,m.normError,f.normError);
maxEntry=Math.max(maxEntry,entry);maxNorm=Math.max(maxNorm,norm);maxCutoff=Math.max(maxCutoff,cutoff);maxStep=Math.max(maxStep,step);maxAverage=Math.max(maxAverage,avg);maxCausal=Math.max(maxCausal,a.causalError);minProb=Math.min(minProb,a.pm,a.pp);
rows.push({g,w,analytic:a,numeric:f,entry,cutoff,step,avg,signContrast:diff(a.plus,a.minus),catContrast:Math.max(diff(a.xp,a.mix),diff(a.xm,a.mix))})}
let e=rows.find(r=>r.g===.25&&r.w===0),zero=rows.find(r=>r.g===.25&&r.w===Math.PI/2),no=analytic(0,0); // odd cat undefined at g=0; only definite writer limit used
let noWriteError=Math.max(diff(no.plus,[1,0]),diff(no.minus,[1,0]),diff(no.noWrite,[1,0]));
return {rows,maxEntry,maxNorm,maxCutoff,maxStep,maxAverage,maxCausal,minProb,noWriteError,checks:{analyticAgreement:maxEntry<=1e-7,norm:maxNorm<=1e-7,cutoff:maxCutoff<=1e-7,step:maxStep<=1e-7,noWrite:noWriteError<=1e-12,writerSignal:e.signContrast>.1,zeroPhase:zero.signContrast<=1e-12,outcomeAverage:maxAverage<=1e-7,conditionedContrast:e.catContrast>=.1,classicalCausal:maxCausal<=1e-12}}
}
console.log(JSON.stringify(benchmark(),null,2));
