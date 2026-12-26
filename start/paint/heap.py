# the rockfall, second pass: a power diagram (stones and empty places), then every stone gets an outline of its own: which side lies over its neighbour, where a thin gap stays, how round each corner has been worn
import math,random,json,sys
SEED=int(sys.argv[1]) if len(sys.argv)>1 else 1
R=random.Random(SEED)
X0,X1,Y0,Y1=3.5,16.0,-9.2,-.05
AN=1.30
V=[[4.84,-.37,.35],[6.06,-1.04,.30],[6.80,-.40,.19],[7.98,-.86,.43],[9.36,-1.42,.17],[9.90,-.55,.34],[11.32,-1.02,.37],[12.28,-.36,.19],[13.0,-1.30,.24],
   [5.5,-2.5,.11],[6.9,-2.08,.21],[8.65,-2.5,.11],[10.55,-2.2,.23],[10.98,-3.02,.10],[12.5,-2.3,.10],[7.45,-3.4,.12],[9.55,-3.75,.16],[11.95,-4.3,.09],[8.75,-5.0,.09]]
GH=[[2.72,.0,.5],[2.95,-1.05,.46],[2.62,-2.1,.55],[3.08,-3.0,.45],[2.9,-3.9,.5],[3.25,-4.9,.5],[3.0,-6.0,.6],[3.2,-7.3,.6],[3.0,-8.6,.6]]+[[3.3+i*.62+.1*((i*7)%3-1),.58+.05*((i*5)%4-1.5),.40] for i in range(21)]
def clip(P,a,b,c,j):
    out=[];n=len(P)
    for i in range(n):
        p,q=P[i],P[(i+1)%n];dp=a*p[0]+b*p[1]-c;dq=a*q[0]+b*q[1]-c
        if dp<=0:
            out.append(p)
            if dq>0:t=dp/(dp-dq);out.append((p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,j))
        elif dq<0:
            t=dp/(dp-dq);out.append((p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,p[2]))
    return out  # each vertex carries the neighbour behind the edge that starts there
def area(P):return .5*sum(P[i][0]*P[(i+1)%len(P)][1]-P[(i+1)%len(P)][0]*P[i][1] for i in range(len(P)))
def cen(P):
    A=area(P);x=y=0
    for i in range(len(P)):
        p,q=P[i],P[(i+1)%len(P)];c=p[0]*q[1]-q[0]*p[1];x+=(p[0]+q[0])*c;y+=(p[1]+q[1])*c
    return x/(6*A),y/(6*A)
S=[];big=[[5.72,-.3,.5],[7.2,-1.55,.62],[8.9,-.42,.55],[10.6,-.62,.45],[9.9,-2.9,.95],[6.2,-4.2,1.0],[12.6,-3.3,.95],[8.2,-6.1,1.1],[11.0,-5.6,1.15],[4.9,-5.7,.9],[13.7,-6.0,1.1],[4.35,-3.0,.65],[14.0,-.55,.62],[12.0,-1.75,.5],[4.05,-.45,.42],[14.9,-3.3,.8],[9.4,-8.0,1.2],[12.6,-8.1,1.15],[6.3,-7.9,1.1]]
S=[b[:] for b in big];tries=0
while tries<14000:
    tries+=1;x=R.uniform(X0,X1);y=R.uniform(Y0,Y1);r=R.choice([.36,.44,.5,.58,.66,.74] if y>-3 else [.5,.6,.72,.86,.98])
    if all(math.hypot(x-a[0],(y-a[1])*AN)>(r+a[2])*.97 for a in S) and all(math.hypot(x-v[0],(y-v[1])*AN)>r*.62+v[2]*1.05 for v in V) and all(math.hypot(x-v[0],(y-v[1])*AN)>(r+v[2])*.9 for v in GH):S.append([x,y,r])
def cells(S):
    sites=[(x,y*AN,r*r) for x,y,r in S]+[(x,y*AN,(r*1.3)**2) for x,y,r in V]+[(x,y*AN,r*r) for x,y,r in GH];C=[]
    for i,(x,y,w) in enumerate(sites[:len(S)+len(V)]):
        P=[(X0-.7,(Y0-.7)*AN,-1),(X1+.7,(Y0-.7)*AN,-1),(X1+.7,(Y1+.9)*AN,-1),(X0-.7,(Y1+.9)*AN,-1)]
        for j,(a,b,v) in enumerate(sites):
            if j==i:continue
            P=clip(P,2*(a-x),2*(b-y),(a*a+b*b-v)-(x*x+y*y-w),j)
            if len(P)<3:break
        C.append(P)
    return C
for it in range(4):
    C=cells(S)
    for i,s in enumerate(S):
        if len(C[i])<3:continue
        c=cen(C[i]);q=.25 if i<len(big) else .6;s[0]+=(c[0]-s[0])*q;s[1]+=(c[1]/AN-s[1])*q
C=cells(S);n=len(S);keep=[i for i in range(n) if len(C[i])>2 and abs(area(C[i]))>.16]
# what lies in front: the lower ones carry, the upper ones lean on them; a little chance
Z={i:(S[i][1]*.5+R.uniform(-.55,.55)) for i in keep};order=sorted(keep,key=lambda i:Z[i]);rank={i:k for k,i in enumerate(order)}
SL={} # thin gaps between two stones
def slit(i,j):
    k=(min(i,j),max(i,j))
    if k not in SL:
        y=(S[i][1]+S[j][1])/2;SL[k]=R.random()<(.3 if y>-3.4 else .14)
    return SL[k]
out=[]
for i in order:
    P=[(x,y/AN,j) for x,y,j in C[i]];m=len(P);L=[]
    # every side is moved out or in by itself
    for a in range(m):
        p,q=P[a],P[(a+1)%m];j=p[2];dx,dy=q[0]-p[0],q[1]-p[1];l=math.hypot(dx,dy) or 1
        if j<0:e=.05
        elif j>=n+len(V):e=R.uniform(-.03,.05)
        elif j>=n:e=R.uniform(-.02,.03)
        elif slit(i,j):e=-.012-R.random()*.012
        elif j in rank and rank[j]<rank[i]:e=.045+R.random()*.04
        else:e=.05
        nx,ny=dy/l,-dx/l;L.append((nx,ny,nx*p[0]+ny*p[1]+e))
    Q=[]
    for a in range(m):
        A,B=L[a-1],L[a];D=A[0]*B[1]-A[1]*B[0]
        if abs(D)<.12:p=P[a];Q.append((p[0],p[1]));continue
        Q.append(((A[2]*B[1]-A[1]*B[2])/D,(A[0]*B[2]-A[2]*B[0])/D))
    # drop corners that sit on top of each other
    T=[];G=[]
    for a,q in enumerate(Q):
        gh=P[a][2]>=n+len(V) or P[a-1][2]>=n+len(V)
        if not T or math.hypot(q[0]-T[-1][0],q[1]-T[-1][1])>.07:T.append(q);G.append(gh)
        elif gh:G[-1]=True
    if len(T)>3 and math.hypot(T[0][0]-T[-1][0],T[0][1]-T[-1][1])<.07:T.pop();G.pop()
    m=len(T);sz=math.sqrt(abs(area([(x,y,0) for x,y in T])));pts=[]
    for a in range(m):
        p0,p1,p2=T[a-1],T[a],T[(a+1)%m];l0=math.hypot(p1[0]-p0[0],p1[1]-p0[1]);l2=math.hypot(p2[0]-p1[0],p2[1]-p1[1]);r=min(.46*l0,.46*l2,sz*(.42 if G[a] else R.choice([.1,.16,.24,.3])))
        a0=(p1[0]+(p0[0]-p1[0])*r/l0,p1[1]+(p0[1]-p1[1])*r/l0);a2=(p1[0]+(p2[0]-p1[0])*r/l2,p1[1]+(p2[1]-p1[1])*r/l2)
        for u in (0,.25,.5,.75,1):pts.append(((1-u)**2*a0[0]+2*u*(1-u)*p1[0]+u*u*a2[0],(1-u)**2*a0[1]+2*u*(1-u)*p1[1]+u*u*a2[1]))
        # the side itself: never quite straight, now and then a chip
        b0=a2;p3=T[(a+2)%m];l3=math.hypot(p3[0]-p2[0],p3[1]-p2[1]);
        k=max(1,int(l2/.28));nx,ny=(p2[1]-p1[1])/l2,-(p2[0]-p1[0])/l2;b=R.uniform(-.006,.03)*l2
        for u in range(1,k):
            t=u/k;f=r/l2+(1-2*r/l2)*t if False else t
            if f*l2<r+.05 or (1-f)*l2<r+.05:continue
            h=b*4*f*(1-f)+R.uniform(-.012,.012);pts.append((p1[0]+(p2[0]-p1[0])*f+nx*h,p1[1]+(p2[1]-p1[1])*f+ny*h))
    c=cen([(x,y,0) for x,y in T]);out.append({'c':[round(c[0],3),round(c[1],3)],'s':round(sz,3),'p':[round(v,3) for q in pts for v in q]})
V2=[[round(v,3) for q in C[n+k] for v in (q[0],q[1]/AN)] for k in range(len(V))]
def mid(P):
    m=len(P)//2;A=x=y=0
    for i in range(m):
        a,b,c,e=P[2*i],P[2*i+1],P[(2*i+2)%(2*m)],P[(2*i+3)%(2*m)];q=a*e-c*b;A+=q;x+=(a+c)*q;y+=(b+e)*q
    return [round(x/(3*A),2),round(y/(3*A),2),round(math.sqrt(abs(A/2)/math.pi),2)]
gaps=[mid(P) for P in V2];M=random.Random(8)
for o in out:
    if o['s']>.5 and M.random()<.34 and o['c'][1]<-.6:
        a=M.uniform(0,.5);o['m']=[round(a,2),round(a+M.uniform(.3,.6),2)]
if len(sys.argv)<3:
    open('start/src/0_heap.js','w').write('/* the heap of stones behind which there is light (made by start/paint/heap.py). S: the stones from the back to the front, c middle, s size, p outline, m where moss grows; v: the gaps between them [x, y, radius] */\nconst HEAP='+json.dumps({'S':out,'v':gaps},separators=(',',':'))+';\n')
print(len(out),'stones',len(V),'gaps',len(json.dumps(out)))
if len(sys.argv)<3:sys.exit()
# a look at it: heap.py <seed> <picture.png>
from PIL import Image,ImageDraw
k=270;W,H=int((X1-X0+1.2)*k),int((Y1-Y0+1.1)*k);im=Image.new('RGB',(W,H))
px=im.load()
top=(96,140,92);mid=(236,170,84);bot=(255,206,120)
for y in range(H):
    Y=(y/k+Y0-.6);u=min(1,max(0,-Y/6));c=[int(bot[i]+(mid[i]-bot[i])*min(1,u*3)) if u<.33 else int(mid[i]+(top[i]-mid[i])*(u-.33)/.67) for i in range(3)]
    ImageDraw.Draw(im).line([(0,y),(W,y)],fill=tuple(c))
d=ImageDraw.Draw(im)
for i,o in enumerate(out):
    P=[((o['p'][a]-X0+.6)*k,(o['p'][a+1]-Y0+.6)*k) for a in range(0,len(o['p']),2)];v=R.uniform(-7,7);d.polygon(P,fill=(int(66+v),int(48+v),int(56+v)));d.line(P+[P[0]],fill=(43,29,22),width=6)
d.line([0,(0-Y0+.6)*k,W,(0-Y0+.6)*k],fill=(255,0,0),width=4);im.resize((W//3,H//3),Image.LANCZOS).save(sys.argv[2])
