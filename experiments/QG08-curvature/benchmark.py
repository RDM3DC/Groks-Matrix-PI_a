import json, math, platform
import sympy as S

u,v=S.symbols('u v', real=True)
f=S.symbols('f', positive=True)
x,y=S.symbols('x y', real=True)
H=S.Matrix([[S.exp(u),S.exp(u)*v],[S.exp(u)*v,S.exp(-u)+S.exp(u)*v*v]])
D=[H.inv()*H.diff(q) for q in (u,v)]
G=S.Matrix(2,2,lambda i,j:S.simplify(f*f*S.trace(D[i]*D[j])/2))
expected=S.diag(f*f,f*f*S.exp(2*u))
z=S.Matrix([f*(H[0,0]+H[1,1])/2,f*(H[0,0]-H[1,1])/2,f*H[0,1]])
J=z.jacobian([u,v]); pullback=(J.T*S.diag(-1,1,1)*J).applyfunc(S.simplify)
A=S.exp(x/f); P=1+x/f
K=lambda a:S.simplify(-S.diff(a,x,2)/a)
# The hyperboloid chart z0=sqrt(f²+z1²+z2²) gives this metric.
Z=S.Matrix([S.sqrt(f*f+x*x+y*y),x,y]); J2=Z.jacobian([x,y])
G2=(J2.T*S.diag(-1,1,1)*J2).applyfunc(S.simplify)
phi=S.Matrix([x,y]); E=(S.eye(2)-phi*phi.T/(f*f+x*x+y*y)).applyfunc(S.simplify)
a,b,s,t,w=S.symbols('a b s t w',real=True)
amp=-(a*a+b)*s-a*a*(t+w)
checks={'det_one':S.simplify(H.det()-1)==0,'matrix_metric':G==expected,'hyperboloid_constraint':S.simplify((z.T*S.diag(-1,1,1)*z)[0]+f*f)==0,'embedding_pullback':pullback==G,'embedding_chart':G2==E,'curved_K':K(A)==-1/f**2,'flat_K':K(P)==0,'amplitude_identity':S.simplify(amp.subs(w,-s-t)+b*s)==0}

def dot(p,q):return -p[0]*q[0]+sum(a*b for a,b in zip(p[1:],q[1:]))
def add(p,q):return tuple(a+b for a,b in zip(p,q))
def neg(p):return tuple(-a for a in p)
def amplitude(p,a,b):
    p1,p2,p3,p4=p
    contact=2*(a*a+b)*dot(p3,p4)
    def exchange(q,r):
        k=add(p1,q)
        return (2*a*dot(q,neg(k)))*(2*a*dot(r,k))/dot(k,k)
    return contact+exchange(p3,p4)+exchange(p4,p3)
max_curved=max_flat=max_control=max_scale=max_shell=0.0
minimum_eigenvalue=float('inf'); rows=[]; n=0
for F in [.5,1.,2.,4.]:
    for j in range(64):
        X=F*(-.8+1.6*j/63);Y=F*math.sin(j)
        # eigenvalues of embedding metric are 1 and f²/(f²+X²+Y²).
        minimum_eigenvalue=min(minimum_eigenvalue,1.,math.exp(2*X/F),(1+X/F)**2,F*F/(F*F+X*X+Y*Y))
    for ratio in [.01,.03,.1,.3]:
        sample=[]
        for j in range(64):
            c=-.99+1.98*j/63; h=math.sqrt(1-c*c); e=F*ratio/2
            p=[(e,0,0,e),(e,0,0,-e),(-e,-e*h,0,-e*c),(-e,e*h,0,e*c)]
            ss=-dot(add(p[0],p[1]),add(p[0],p[1]));tt=-dot(add(p[0],p[2]),add(p[0],p[2]));uu=-dot(add(p[0],p[3]),add(p[0],p[3]))
            max_shell=max(max_shell,abs(ss+tt+uu),*(abs(dot(q,q)) for q in p))
            curved=amplitude(p,1/F,1/F**2);flat=amplitude(p,1/F,0)
            embedding=-dot(add(p[0],p[1]),add(p[2],p[3]))/F**2
            target=-ss/F**2
            max_curved=max(max_curved,abs(curved-target));max_flat=max(max_flat,abs(flat));max_control=max(max_control,abs(curved-embedding));max_scale=max(max_scale,abs(curved+ratio**2));sample.append(curved);n+=1
        rows.append({'f':F,'E_over_f':ratio,'min_amplitude':min(sample),'max_amplitude':max(sample)})
checks.update({'on_shell':max_shell<1e-12,'curved_amplitude':max_curved<1e-12,'flat_cancellation':max_flat<1e-12,'ordinary_sigma_match':max_control<1e-12,'energy_scaling':max_scale<1e-12,'sampled_positive_metric':minimum_eigenvalue>0,'count':n==1024})
result={'checks':checks,'kinematics':n,'max_curved_error':max_curved,'max_flat_amplitude':max_flat,'max_sigma_difference':max_control,'max_scaling_error':max_scale,'max_mass_shell_error':max_shell,'minimum_sampled_eigenvalue':minimum_eigenvalue,'rows':rows,'environment':{'python':platform.python_version(),'sympy':S.__version__},'metric':str(G),'K':str(K(A))}
print(json.dumps(result,indent=2))
if not all(checks.values()):raise SystemExit(1)
