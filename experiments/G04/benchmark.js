function benchmark(){
 const norm2=v=>v.reduce((s,x)=>s+x*x,0), add=(a,b,h)=>a.map((x,i)=>x+h*b[i]);
 function rk(y,t,h,f){const a=f(t,y),b=f(t+h/2,add(y,a,h/2)),c=f(t+h/2,add(y,b,h/2)),d=f(t+h,add(y,c,h));return y.map((x,i)=>x+h*(a[i]+2*b[i]+2*c[i]+d[i])/6)}
 const rows=[]; let common=0;
 for(let seed=0;seed<16;seed++){
  const wg=.8+.11*(seed%5),wf=1.1+.17*(seed%4),w=wg+wf,mu=wg*wf/w,p=.15+.08*seed,m=.4+.17*(seed%6),om2=p*p+m*m;
  const initial=[.003*Math.cos(seed),.003*Math.sin(seed),0,0,.003*Math.cos(seed),.003*Math.sin(seed),0,0,0,0];
  const force=t=>t<=0||t>=4?[0,0]:[.015*Math.sin(Math.PI*t/4)**2*Math.cos((.7+.13*seed)*t),.015*Math.sin(Math.PI*t/4)**2*Math.sin((.7+.13*seed)*t)];
  function modal(y){return [0,1].map(i=>(wg*y[i]+wf*y[i+4])/w).concat([2,3].map(i=>(wg*y[i]+wf*y[i+4])/w),[0,1,2,3].map(i=>y[i+4]-y[i]),y.slice(8))}
  function direct(z){return z.slice(0,4).map((x,i)=>x-wf/w*z[4+i]).concat(z.slice(0,4).map((x,i)=>x+wg/w*z[4+i]),z.slice(8))}
  for(const arm of ["conservative","fixed","adaptive"]){
   const damp=r=>arm==="conservative"?0:arm==="fixed"?.4:.4+120*norm2(r);
   function fd(t,y,forced=true){const F=forced?force(t):[0,0],r=[y[4]-y[0],y[5]-y[1]],v=[y[6]-y[2],y[7]-y[3]],g=damp(r),couple=r.map((x,i)=>mu*(m*m*x+g*v[i]));return [y[2],y[3],...r.map((_,i)=>-p*p*y[i]+(F[i]+couple[i])/wg),y[6],y[7],...r.map((_,i)=>-p*p*y[4+i]-couple[i]/wf),mu*g*norm2(v),F[0]*y[2]+F[1]*y[3]]}
   function fm(t,z){const F=force(t),r=z.slice(4,6),v=z.slice(6,8),g=damp(r);return [z[2],z[3],...r.map((_,i)=>-p*p*z[i]+F[i]/w),...v,...r.map((x,i)=>-om2*x-g*v[i]-F[i]/wg),mu*g*norm2(v),F[0]*(z[2]-wf/w*v[0])+F[1]*(z[3]-wf/w*v[1])]}
   function energy(z){return .5*w*(norm2(z.slice(2,4))+p*p*norm2(z.slice(0,2)))+.5*mu*(norm2(z.slice(6,8))+om2*norm2(z.slice(4,6)))}
   function amplitude(z){return Math.sqrt(norm2(z.slice(4,6))+norm2(z.slice(6,8))/om2)}
   const e0=energy(modal(initial)); let y=initial.slice(),z=modal(y), peak=0,late=0,err=0,bal=0,maxW=0,amp4=0;
   for(let j=1;j<=2000;j++){const t=(j-1)*.04;y=rk(y,t,.04,fd);z=rk(z,t,.04,fm);const v=modal(y);const a=amplitude(v);peak=Math.max(peak,a);if(j>=1500)late=Math.max(late,a);if(j===100)amp4=a;err=Math.max(err,...y.map((x,i)=>Math.abs(x-direct(z)[i])));maxW=Math.max(maxW,Math.abs(y[9]));bal=Math.max(bal,Math.abs(energy(v)+y[8]-y[9]-e0));}
   let fine=initial.slice();for(let j=0;j<4000;j++)fine=rk(fine,j*.02,.02,fd);
   let no=initial.slice();for(let j=0;j<200;j++)no=rk(no,j*.04,.04,(t,v)=>fd(t,v,false));common=Math.max(common,amplitude(modal(no)));
   rows.push({seed,arm,p,m,max_equiv:err,energy_balance:bal/(e0+maxW),step_error:Math.max(...y.map((x,i)=>Math.abs(x-fine[i]))),late_ratio:late/peak,undamped_amplitude_drift:arm==="conservative"?Math.abs(amplitude(modal(y))/amp4-1):null,peak,heat:y[8]});
  }
 }
 const max=(rs,key)=>Math.max(...rs.map(r=>r[key])),d=rows.filter(r=>r.arm!=="conservative"),u=rows.filter(r=>r.arm==="conservative");
 const summary={trajectories:rows.length,coarse_updates:rows.length*2000*2,fine_updates:rows.length*4000,common_mode_updates:rows.length*200,max_equiv:max(rows,"max_equiv"),max_energy_balance:max(rows,"energy_balance"),max_step_error:max(rows,"step_error"),max_damped_late_ratio:max(d,"late_ratio"),max_undamped_amplitude_drift:max(u,"undamped_amplitude_drift"),common_mode_amplitude:common,arms:["conservative","fixed","adaptive"].map(arm=>{const r=rows.filter(x=>x.arm===arm);return {arm,max_late_ratio:max(r,"late_ratio"),mean_heat:r.reduce((s,x)=>s+x.heat,0)/r.length}})};
 const checks={equivalence:summary.max_equiv<1e-10,energy:summary.max_energy_balance<1e-6,convergence:summary.max_step_error<1e-5,decay:summary.max_damped_late_ratio<.005,undamped:summary.max_undamped_amplitude_drift<1e-5,common:common<1e-12};
 return {summary,checks,rows};
}
console.log(JSON.stringify(benchmark(),null,2));
