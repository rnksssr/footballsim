// gcc -O3 -march=native -ffast-math -shared -fPIC geo.c -o geo.so -lm
#include <math.h>
#include <stdlib.h>
#include <string.h>
#include <float.h>
typedef float F; typedef struct{F x,y,z;}V;
static inline V vs(V a,V b){return (V){a.x-b.x,a.y-b.y,a.z-b.z};} static inline V va(V a,V b){return (V){a.x+b.x,a.y+b.y,a.z+b.z};}
static inline V vm(V a,F k){return (V){a.x*k,a.y*k,a.z*k};} static inline F vd(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}
static inline V vc(V a,V b){return (V){a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};} static inline F vl(V a){return sqrtf(vd(a,a));}
static V closest(V p,V a,V b,V c,F*u,F*v,F*w){ // จุดใกล้สุดบนสามเหลี่ยม
 V ab=vs(b,a),ac=vs(c,a),ap=vs(p,a);F d1=vd(ab,ap),d2=vd(ac,ap);if(d1<=0&&d2<=0){*u=1;*v=*w=0;return a;}
 V bp=vs(p,b);F d3=vd(ab,bp),d4=vd(ac,bp);if(d3>=0&&d4<=d3){*v=1;*u=*w=0;return b;}
 F e=d1*d4-d3*d2;if(e<=0&&d1>=0&&d3<=0){F t=d1/(d1-d3);*u=1-t;*v=t;*w=0;return va(a,vm(ab,t));}
 V cp=vs(p,c);F d5=vd(ab,cp),d6=vd(ac,cp);if(d6>=0&&d5<=d6){*w=1;*u=*v=0;return c;}
 F f=d5*d2-d1*d6;if(f<=0&&d2>=0&&d6<=0){F t=d2/(d2-d6);*u=1-t;*v=0;*w=t;return va(a,vm(ac,t));}
 F g=d3*d6-d5*d4;if(g<=0&&(d4-d3)>=0&&(d5-d6)>=0){F t=(d4-d3)/((d4-d3)+(d5-d6));*u=0;*v=1-t;*w=t;return va(b,vm(vs(c,b),t));}
 F k=1/(g+f+e);*v=f*k;*w=e*k;*u=1-*v-*w;return va(a,va(vm(ab,*v),vm(ac,*w)));}
void sdf(const V*v,const V*n,const int*t,int nt,const F*o,F h,const int*N,F band,F*out,int closed){
 long M=(long)N[0]*N[1]*N[2];F*ab=malloc(M*4);for(long i=0;i<M;i++){ab[i]=1e9;out[i]=band;}
 for(int q=0;q<nt;q++){V a=v[t[q*3]],b=v[t[q*3+1]],c=v[t[q*3+2]];int lo[3],hi[3];const F*A=&a.x,*B=&b.x,*C=&c.x;
  for(int k=0;k<3;k++){F mn=fminf(A[k],fminf(B[k],C[k]))-band,mx=fmaxf(A[k],fmaxf(B[k],C[k]))+band;lo[k]=(int)ceilf((mn-o[k])/h);hi[k]=(int)floorf((mx-o[k])/h);if(lo[k]<0)lo[k]=0;if(hi[k]>=N[k])hi[k]=N[k]-1;}
  for(int z=lo[2];z<=hi[2];z++)for(int y=lo[1];y<=hi[1];y++)for(int x=lo[0];x<=hi[0];x++){V p={o[0]+x*h,o[1]+y*h,o[2]+z*h};F u,vv,w;V r=closest(p,a,b,c,&u,&vv,&w);V d=vs(p,r);F l=vl(d);long i=((long)z*N[1]+y)*N[0]+x;
   if(l<ab[i]&&l<=band){ab[i]=l;V nn=va(vm(n[t[q*3]],u),va(vm(n[t[q*3+1]],vv),vm(n[t[q*3+2]],w)));out[i]=vd(d,nn)<0?-l:l;}}}
 if(closed){int*S=malloc(M*4);char*vis=calloc(M,1);long s=0;S[s++]=0;vis[0]=1;while(s){int i=S[--s];int x=i%N[0],y=(i/N[0])%N[1],z=i/(N[0]*N[1]);
   for(int d=0;d<6;d++){int X=x+(d==0)-(d==1),Y=y+(d==2)-(d==3),Z=z+(d==4)-(d==5);if(X<0||Y<0||Z<0||X>=N[0]||Y>=N[1]||Z>=N[2])continue;long j=((long)Z*N[1]+Y)*N[0]+X;if(vis[j]||out[j]<0)continue;vis[j]=1;S[s++]=j;}}
  for(long i=0;i<M;i++)if(!vis[i]&&ab[i]>band)out[i]=-band;free(S);free(vis);}
 free(ab);}
static F smp(const F*d,const F*o,F h,const int*N,V p,V*g){F X=(p.x-o[0])/h,Y=(p.y-o[1])/h,Z=(p.z-o[2])/h;int x=floorf(X),y=floorf(Y),z=floorf(Z);if(x<0||y<0||z<0||x>=N[0]-1||y>=N[1]-1||z>=N[2]-1){if(g)*g=(V){0,0,0};return 1e3;}
 F a=X-x,b=Y-y,c=Z-z;const F*q=d+((long)z*N[1]+y)*N[0]+x;int s=N[0],t=N[0]*N[1];
#define Q(i,j,k) q[(i)+(j)*s+(k)*t]
 F c00=Q(0,0,0)*(1-a)+Q(1,0,0)*a,c10=Q(0,1,0)*(1-a)+Q(1,1,0)*a,c01=Q(0,0,1)*(1-a)+Q(1,0,1)*a,c11=Q(0,1,1)*(1-a)+Q(1,1,1)*a;F c0=c00*(1-b)+c10*b,c1=c01*(1-b)+c11*b;
 if(g){g->x=((Q(1,0,0)-Q(0,0,0))*(1-b)*(1-c)+(Q(1,1,0)-Q(0,1,0))*b*(1-c)+(Q(1,0,1)-Q(0,0,1))*(1-b)*c+(Q(1,1,1)-Q(0,1,1))*b*c);g->y=(c10-c00)*(1-c)+(c11-c01)*c;g->z=c1-c0;F l=vl(*g);*g=l>1e-9?vm(*g,1/l):(V){0,0,0};}
 return c0*(1-c)+c1*c;}
void sample(const F*d,const F*o,F h,const int*N,const V*p,int n,F*out,V*g){for(int i=0;i<n;i++)out[i]=smp(d,o,h,N,p[i],g?g+i:0);}
// ผ้า : PBD
void cloth(V*x,int n,const F*im,const int*E,const F*L,const F*K,int ne,const F*d,const F*o,F h,const int*N,F thick,F fric,F grav,int steps,int sub,F damp,F maxv){
 V*v=calloc(n,sizeof(V)),*p=malloc(n*sizeof(V));F dt=1.f/60/sub;
 for(int s=0;s<steps*sub;s++){
  for(int i=0;i<n;i++){p[i]=x[i];if(im[i]<=0)continue;v[i].y-=grav*dt;v[i]=vm(v[i],1-damp*dt);F l=vl(v[i]);if(l>maxv)v[i]=vm(v[i],maxv/l);x[i]=va(x[i],vm(v[i],dt));}
  for(int e=0;e<ne;e++){int a=E[e*2],b=E[e*2+1];F wa=im[a],wb=im[b],w=wa+wb;if(w<=0)continue;V q=vs(x[a],x[b]);F l=vl(q);if(l<1e-7f)continue;F c=(l-L[e])/l*K[e]/w;x[a]=vs(x[a],vm(q,c*wa));x[b]=va(x[b],vm(q,c*wb));}
  for(int i=0;i<n;i++){if(im[i]<=0)continue;V g;F D=smp(d,o,h,N,x[i],&g);if(D<thick){F r=thick-D;x[i]=va(x[i],vm(g,r));V m=vs(x[i],p[i]);V t=vs(m,vm(g,vd(m,g)));F l=vl(t),k=l>1e-9f?fminf(1,fric*r/l):0;if(l<fric*.02f*h)k=1;x[i]=vs(x[i],vm(t,k));}}
  for(int i=0;i<n;i++)v[i]=im[i]>0?vm(vs(x[i],p[i]),1/dt):(V){0,0,0};}
 free(v);free(p);}
// เงาในซอก (AO) ด้วยการยิงรังสีผ่าน BVH
typedef struct{V lo,hi;int l,r,s,n;}Nd;static Nd*nd;static int nn_;static int*ti;static V*cen;static const V*gv;static const int*gt;
static int build(int s,int n){int id=nn_++;Nd*q=nd+id;V lo={1e9,1e9,1e9},hi={-1e9,-1e9,-1e9},cl=lo,ch=hi;for(int i=s;i<s+n;i++){for(int k=0;k<3;k++){V p=gv[gt[ti[i]*3+k]];lo.x=fminf(lo.x,p.x);lo.y=fminf(lo.y,p.y);lo.z=fminf(lo.z,p.z);hi.x=fmaxf(hi.x,p.x);hi.y=fmaxf(hi.y,p.y);hi.z=fmaxf(hi.z,p.z);}V c=cen[ti[i]];cl.x=fminf(cl.x,c.x);cl.y=fminf(cl.y,c.y);cl.z=fminf(cl.z,c.z);ch.x=fmaxf(ch.x,c.x);ch.y=fmaxf(ch.y,c.y);ch.z=fmaxf(ch.z,c.z);}
 q->lo=lo;q->hi=hi;q->s=s;q->n=n;q->l=-1;if(n<=4)return id;F e[3]={ch.x-cl.x,ch.y-cl.y,ch.z-cl.z};int a=e[0]>e[1]?(e[0]>e[2]?0:2):(e[1]>e[2]?1:2);F m=(&cl.x)[a]+e[a]*.5f;int i=s,j=s+n-1;while(i<=j){if((&cen[ti[i]].x)[a]<m)i++;else{int t=ti[i];ti[i]=ti[j];ti[j]=t;j--;}}int k=i-s;if(k==0||k==n)k=n/2;int l=build(s,k),r=build(s+k,n-k);nd[id].l=l;nd[id].r=r;return id;}
static int hit(V o,V d,F mx,F*T){V iv={1/d.x,1/d.y,1/d.z};int st[64],sp=0,h=0;st[sp++]=0;F best=mx;while(sp){Nd*q=nd+st[--sp];F t0=0,t1=best;F a=(q->lo.x-o.x)*iv.x,b=(q->hi.x-o.x)*iv.x;t0=fmaxf(t0,fminf(a,b));t1=fminf(t1,fmaxf(a,b));a=(q->lo.y-o.y)*iv.y;b=(q->hi.y-o.y)*iv.y;t0=fmaxf(t0,fminf(a,b));t1=fminf(t1,fmaxf(a,b));a=(q->lo.z-o.z)*iv.z;b=(q->hi.z-o.z)*iv.z;t0=fmaxf(t0,fminf(a,b));t1=fminf(t1,fmaxf(a,b));if(t0>t1)continue;
  if(q->l<0){for(int i=q->s;i<q->s+q->n;i++){const int*t=gt+ti[i]*3;V A=gv[t[0]],e1=vs(gv[t[1]],A),e2=vs(gv[t[2]],A),p=vc(d,e2);F D=vd(e1,p);if(fabsf(D)<1e-12f)continue;F I=1/D;V s=vs(o,A);F u=vd(s,p)*I;if(u<0||u>1)continue;V r=vc(s,e1);F v=vd(d,r)*I;if(v<0||u+v>1)continue;F t_=vd(e2,r)*I;if(t_>1e-4f&&t_<best){best=t_;h=1;}}}else{st[sp++]=q->l;st[sp++]=q->r;}}*T=best;return h;}
void ao(const V*v,const int*t,int nt,const V*p,const V*n,int np,int rays,F mx,F bias,F*out){gv=v;gt=t;nd=malloc(sizeof(Nd)*(2*nt+2));nn_=0;ti=malloc(4*nt);cen=malloc(sizeof(V)*nt);for(int i=0;i<nt;i++){ti[i]=i;cen[i]=vm(va(v[t[i*3]],va(v[t[i*3+1]],v[t[i*3+2]])),1/3.f);}build(0,nt);
 for(int i=0;i<np;i++){V N=n[i];V a=fabsf(N.x)>.7f?(V){0,1,0}:(V){1,0,0};V b=vc(N,a);b=vm(b,1/vl(b));V c=vc(N,b);F s=0;V o=va(p[i],vm(N,bias));F rot=(i*0.754877f-floorf(i*0.754877f));
  for(int k=0;k<rays;k++){F u=(k+.5f)/rays,ph=6.2831853f*(k*0.61803399f+rot),r=sqrtf(u),z=sqrtf(1-u);V d=va(vm(N,z),va(vm(b,r*cosf(ph)),vm(c,r*sinf(ph))));F T;if(hit(o,d,mx,&T)){F q=T/mx;s+=1-q*q;}}out[i]=1-s/rays;}
 free(nd);free(ti);free(cen);}
