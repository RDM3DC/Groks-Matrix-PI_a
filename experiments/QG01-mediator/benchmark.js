function benchmark(){
const pi=Math.PI,qs=[2,0,0,-2],gs=[.1,.25,.4],times=[pi/2,pi,2*pi],rows=[];
const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],abs=a=>Math.hypot(...a),exp=(r,p)=>[r*Math.cos(p),r*Math.sin(p)];
function exact(q,r,g,c,t,nbar=0){let phase=(g*g*(t-Math.sin(t))-c*t)*(q*q-r*r),decay=g*g*(1-Math.cos(t))*(2*nbar+1)*(q-r)**2;return exp(Math.exp(-decay)/4,phase)}
function integrate(N,steps,q,g,c){
const dt=2*pi/steps,y=new Float64Array(2*N);y[0]=1;
const hq=g*q,diag=Float64Array.from({length:N},(_,n)=>n+c*q*q),off=Float64Array.from({length:N},(_,n)=>hq*Math.sqrt(n));
const k1=new Float64Array(2*N),k2=k1.slice(),k3=k1.slice(),k4=k1.slice(),z=k1.slice();
function deriv(v,k){for(let n=0;n<N;n++){let j=2*n,r=diag[n]*v[j],im=diag[n]*v[j+1];if(n){r+=off[n]*v[j-2];im+=off[n]*v[j-1]}if(n+1<N){r+=off[n+1]*v[j+2];im+=off[n+1]*v[j+3]}k[j]=im;k[j+1]=-r}}
let out=[];for(let i=1;i<=steps;i++){deriv(y,k1);for(let j=0;j<y.length;j++)z[j]=y[j]+dt*k1[j]/2;deriv(z,k2);for(let j=0;j<y.length;j++)z[j]=y[j]+dt*k2[j]/2;deriv(z,k3);for(let j=0;j<y.length;j++)z[j]=y[j]+dt*k3[j];deriv(z,k4);for(let j=0;j<y.length;j++)y[j]+=dt*(k1[j]+2*k2[j]+2*k3[j]+k4[j])/6;if(i===steps/4||i===steps/2||i===steps)out.push(y.slice())}return out}
function overlap(a,b){let re=0,im=0;for(let j=0;j<a.length;j+=2){re+=a[j]*b[j]+a[j+1]*b[j+1];im+=a[j+1]*b[j]-a[j]*b[j+1]}return [re/4,im/4]}
function run(N,steps,g,c){let vecs=qs.map(q=>integrate(N,steps,q,g,c)),entries=[],normError=0,maxError=0,returnLeak=0;for(let t=0;t<3;t++){let mat=[];for(let i=0;i<4;i++){let norm=overlap(vecs[i][t],vecs[i][t])[0]*4;normError=Math.max(normError,Math.abs(norm-1));for(let j=0;j<4;j++){let v=overlap(vecs[i][t],vecs[j][t]);mat.push(v);maxError=Math.max(maxError,abs(sub(v,exact(qs[i],qs[j],g,c,times[t]))))}if(t===2){let a=vecs[i][t],leak=0;for(let j=2;j<a.length;j++)leak+=a[j]*a[j];returnLeak=Math.max(returnLeak,leak)}}entries.push(...mat)}return {entries,normError,maxError,returnLeak}}
let maxError=0,maxNorm=0,maxCutoff=0,maxStep=0,maxReturnLeak=0,maxThermalClosure=0,maxClassicalPlusDirect=0,concurrenceErrors=0;
for(const g of gs)for(const c of [0,g*g]){let a=run(16,8192,g,c),b=run(32,8192,g,c),d=run(32,16384,g,c);const diff=(a,b)=>Math.max(...a.entries.map((v,i)=>abs(sub(v,b.entries[i]))));let cutoff=diff(a,b),step=diff(b,d),theta=2*pi*(g*g-c),amps=qs.map(q=>exp(.5,theta*q*q)),concurrence=2*abs(sub(mul(amps[0],amps[3]),mul(amps[1],amps[2])));if(g===.25)concurrenceErrors=Math.max(concurrenceErrors,Math.abs(concurrence-(c===0?1:0)));
maxError=Math.max(maxError,a.maxError,b.maxError,d.maxError);maxNorm=Math.max(maxNorm,a.normError,b.normError,d.normError);maxCutoff=Math.max(maxCutoff,cutoff);maxStep=Math.max(maxStep,step);maxReturnLeak=Math.max(maxReturnLeak,a.returnLeak,b.returnLeak,d.returnLeak);
for(const nb of [0,.5,2])for(let k=0;k<=100;k++){let t=2*pi*k/100;let variance=2*g*g*(1-Math.cos(t))*(2*nb+1),phi=g*g*(t-Math.sin(t))-c*t;for(const q of qs)for(const r of qs){let v=mul(exp(.25,phi*q*q),exp(Math.exp(-.5*variance*(q-r)**2),-phi*r*r));maxClassicalPlusDirect=Math.max(maxClassicalPlusDirect,abs(sub(v,exact(q,r,g,c,t,nb))));if(k===100)maxThermalClosure=Math.max(maxThermalClosure,abs(sub(exact(q,r,g,c,t,nb),exact(q,r,g,c,t,0))))}}
rows.push({g,c,concurrence,cutoffDifference:cutoff,stepDifference:step,finestEntryError:d.maxError,finestNormError:d.normError,finestReturnLeak:d.returnLeak})}
let squareError=0;for(let i=0;i<100;i++){let g=.1+.003*i,q=3*Math.sin(i*.4),x=Math.cos(i*.3),y=Math.sin(i*.7);for(let c of [0,g*g,2*g*g]){let H=x*x+y*y+2*g*q*x+c*q*q,C=(x+g*q)**2+y*y+(c-g*g)*q*q;squareError=Math.max(squareError,Math.abs(H-C))}}
let negativeEnergies=[1,2,4,8,16].map(p=>({p,energy:-(.25**2)*p**4}));
return {rows,maxError,maxNorm,maxCutoff,maxStep,maxReturnLeak,maxThermalClosure,maxClassicalPlusDirect,squareError,negativeEnergies,checks:{entry:maxError<=1e-7,norm:maxNorm<=1e-7,cutoff:maxCutoff<=1e-7,step:maxStep<=1e-7,closure:maxReturnLeak<=1e-7,concurrence:concurrenceErrors<=1e-12,thermalClosure:maxThermalClosure<=1e-12,matchedReduced:maxClassicalPlusDirect<=1e-12,energy:squareError<=1e-12,negativeScaling:negativeEnergies.every((v,i)=>i===0||v.energy<negativeEnergies[i-1].energy)}}
}
console.log(JSON.stringify(benchmark(),null,2));
