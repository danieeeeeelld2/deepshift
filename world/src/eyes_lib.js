(()=>{const W=window.W1,X=W.PX={};
// a line through points, finely sampled: [[x,y],…]
X.line=(a,n)=>{n=n||14;const m=a.length/2,o=[[a[0],a[1]]];for(let i=0;i<m-1;i++){const p=k=>{k=Math.max(0,Math.min(m-1,k));return[a[k*2],a[k*2+1]]},[A,B,C,D]=[p(i-1),p(i),p(i+1),p(i+2)];for(let j=1;j<=n;j++){const t=j/n,t2=t*t,t3=t2*t,f=k=>.5*(2*B[k]+(C[k]-A[k])*t+(2*A[k]-5*B[k]+4*C[k]-D[k])*t2+(3*B[k]-A[k]-3*C[k]+D[k])*t3);o.push([f(0),f(1)])}}return o};
X.len=P=>{const L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));return L};
// the point at distance d on a line, and its direction
X.at=(P,L,d)=>{d=Math.max(0,Math.min(L[L.length-1],d));let i=1;while(i<L.length-1&&L[i]<d)i++;const t=(d-L[i-1])/((L[i]-L[i-1])||1),a=P[i-1],b=P[i],q=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,(b[0]-a[0])/q,(b[1]-a[1])/q]};
// tufts of fur on a line. T: [where (0…1), width of one hair at its foot, length, lean, how many]; the fur stands on the side to the right of the way it runs
X.furry=(P,T)=>{const L=X.len(P),N=L[L.length-1],o=[];let d0=0;const upto=d=>{for(let i=0;i<P.length;i++)if(L[i]>d0+1e-6&&L[i]<d-1e-6)o.push(P[i]);d0=d};if(true)o.push(P[0]);
  T.slice().sort((a,b)=>a[0]-b[0]).forEach(([u,w,h,le,n,sd],ti)=>{const R=mulb((sd||0)+ti*17+3);n=n||2;let s=u*N-w*n/2;upto(s);{const a=X.at(P,L,s);o.push([a[0],a[1]])}
    for(let k=0;k<n;k++){const ww=w*(.75+R()*.5),hh=h*(n<2?1:[.72,1,.6,.8][k%4])*(.85+R()*.3),A=X.at(P,L,s),B=X.at(P,L,s+ww),M=X.at(P,L,s+ww*.5),nx=-M[3],ny=M[2],tp=[M[0]+M[2]*le*hh+nx*hh,M[1]+M[3]*le*hh+ny*hh],
        c1=[A[0]*.45+tp[0]*.55+nx*hh*(le>0?.16:-.1)-M[2]*0,A[1]*.45+tp[1]*.55+ny*hh*(le>0?.16:-.1)],c2=[B[0]*.45+tp[0]*.55+nx*hh*(le>0?-.12:.16),B[1]*.45+tp[1]*.55+ny*hh*(le>0?-.12:.16)],Q=(a,c,b)=>{for(let i=1;i<=7;i++){const t=i/7,v=1-t;o.push([a[0]*v*v+2*c[0]*v*t+b[0]*t*t,a[1]*v*v+2*c[1]*v*t+b[1]*t*t])}};
      Q(A,c1,tp);Q(tp,c2,B);s+=ww}d0=s});upto(N);o.push(P[P.length-1]);return o};
X.path=(P,open)=>{const p=new Path2D();P.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));if(!open)p.closePath();p._bb=bbOf(P.flat());return p};
// one stroke of the brush: it comes in fine and runs out fine. a, b: how full its two ends are
X.brush=(a,w,c,s,e)=>{const P=X.line(a,8),L=X.len(P),N=L[L.length-1]||1,A=[],B=[];s=s||0;e=e||0;P.forEach((q,i)=>{const t=L[i]/N,f=Math.min(1,s+(1-s)*Math.sin(Math.min(1,t/.38)*Math.PI/2),e+(1-e)*Math.sin(Math.min(1,(1-t)/.55)*Math.PI/2)),v=X.at(P,L,L[i]),h=w/2*f;A.push([q[0]-v[3]*h,q[1]+v[2]*h]);B.unshift([q[0]+v[3]*h,q[1]-v[2]*h])});fl(X.path(A.concat(B)),c)};
})();1
