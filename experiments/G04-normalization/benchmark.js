function run(){
 const sq=v=>v.reduce((s,x)=>s+x*x,0), add=(a,b,h)=>a.map((x,i)=>x+h*b[i]);
 function rk(y,t,h,f){const a=f(t,y),b=f(t+h/2,add(y,a,h/2)),c=f(t+h/2,add(y,b,h/2)),d=f(t+h,add(y,c,h));return y.map((x,i)=>x+h*(a[i]+2*b[i]+2*c[i]+d[i])/6)}
 const rows=[];
 for(let seed=0;seed<16;seed++){
  const wg=.8+.11*(seed%5),wf=1.1+.17*(seed%4),w=wg+wf,mu=wg*wf/w,p=.15+.08*seed,m=.4+.17*(seed%6),om=p*p+m*m;
  const init=[.003*Math.cos(seed),.003*Math.sin(seed),0,0,0,0,0,0,0,0];
  const F=t=>t<=0||t>=4?[0,0]:[.015*Math.sin(Math.PI*t/4)**2*Math.cos((.7+.13*seed)*t),.015*Math.sin(Math.PI*t/4)**2*Math.sin((.7+.13*seed)*t)];
  for(const arm of ["conservative","fixed","adaptive"])for(const dt of [.02,.01]){
   function rhs(s){const I=mu/(s*s);return (t,z)=>{const f=F(t),r=z.slice(4,6),v=z.slice(6,8),g=arm==="conservative"?0:arm==="fixed"?.4:.4+120/(s*s)*sq(r);return [z[2],z[3],-p*p*z[0]+f[0]/w,-p*p*z[1]+f[1]/w,...v,...r.map((x,i)=>-om*x-g*v[i]-s*f[i]/wg),I*g*sq(v),f[0]*(z[2]-wf/(w*s)*v[0])+f[1]*(z[3]-wf/(w*s)*v[1])]}}
   function E(z,s){return .5*w*(sq(z.slice(2,4))+p*p*sq(z.slice(0,2)))+.5*mu/(s*s)*(sq(z.slice(6,8))+om*sq(z.slice(4,6)))}
   let a=init.slice(),b=init.slice(),err=0,energyDiff=0,balance=0,work=0;const f=rhs(1),g=rhs(Math.PI),e0=E(a,1);
   for(let i=0;i<Math.round(80/dt);i++){a=rk(a,i*dt,dt,f);b=rk(b,i*dt,dt,g);err=Math.max(err,...a.map((x,j)=>Math.abs(x-b[j]/(j>=4&&j<8?Math.PI:1))));energyDiff=Math.max(energyDiff,Math.abs(E(a,1)-E(b,Math.PI)));work=Math.max(work,Math.abs(a[9]));balance=Math.max(balance,Math.abs(E(a,1)+a[8]-a[9]-e0),Math.abs(E(b,Math.PI)+b[8]-b[9]-e0));}
   rows.push({seed,arm,dt,max_reconstructed_difference:err,max_energy_difference:energyDiff,relative_balance:balance/(e0+work)});
  }
 }
 const mx=(rows,key)=>Math.max(...rows.map(x=>x[key]));const summary={cases:48,runs:192,rk4_updates:48*2*(4000+8000),max_state_difference:mx(rows,"max_reconstructed_difference"),max_energy_difference:mx(rows,"max_energy_difference"),balance_dt02:mx(rows.filter(r=>r.dt===.02),"relative_balance"),balance_dt01:mx(rows.filter(r=>r.dt===.01),"relative_balance")};const checks={normalization:summary.max_state_difference<1e-10&&summary.max_energy_difference<1e-10,energy02:summary.balance_dt02<1e-6,energy01:summary.balance_dt01<1e-6,refinement:rows.filter(r=>r.dt===.02).every(r=>rows.find(s=>s.dt===.01&&s.seed===r.seed&&s.arm===r.arm).relative_balance<r.relative_balance)};return {summary,checks,rows}
}
console.log(JSON.stringify(run(),null,2));
