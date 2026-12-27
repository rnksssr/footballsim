// ลดจำนวนสามเหลี่ยมแบบยุบจุดเข้าหาจุดเดิม (เก็บ UV น้ำหนักกระดูก และทุกท่าไว้ครบ)
// gcc -O3 -march=native -ffast-math -shared -fPIC simp.c -o libsimp.so -lm
#include <math.h>
#include <stdlib.h>
#include <string.h>
typedef double D;
typedef struct{float c;int u,v,su,sv;}H;static H*hp;static int hn,hm;
static void push(H x){if(hn==hm){hm=hm?hm*2:1<<16;hp=realloc(hp,hm*sizeof(H));}int i=hn++;while(i){int p=(i-1)/2;if(hp[p].c<=x.c)break;hp[i]=hp[p];i=p;}hp[i]=x;}
static H pop(){H r=hp[0],x=hp[--hn];int i=0;for(;;){int c=i*2+1;if(c>=hn)break;if(c+1<hn&&hp[c+1].c<hp[c].c)c++;if(hp[c].c>=x.c)break;hp[i]=hp[c];i=c;}hp[i]=x;return r;}
static int K,N;static const float*P;static D*Q;static int*st;static int**ad;static int*an,*am;static int*T;static char*dead;
static void nrm(const float*a,const float*b,const float*c,D*n){D x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],u=c[0]-a[0],v=c[1]-a[1],w=c[2]-a[2];n[0]=y*w-z*v;n[1]=z*u-x*w;n[2]=x*v-y*u;}
static void plane(D*q,D a,D b,D c,D d,D w){q[0]+=w*a*a;q[1]+=w*a*b;q[2]+=w*a*c;q[3]+=w*a*d;q[4]+=w*b*b;q[5]+=w*b*c;q[6]+=w*b*d;q[7]+=w*c*c;q[8]+=w*c*d;q[9]+=w*d*d;}
static D ev(const D*q,const float*p){D x=p[0],y=p[1],z=p[2];return q[0]*x*x+2*q[1]*x*y+2*q[2]*x*z+2*q[3]*x+q[4]*y*y+2*q[5]*y*z+2*q[6]*y+q[7]*z*z+2*q[8]*z+q[9];}
static D cost(int u,int v){D s=0;for(int k=0;k<K;k++){D e=ev(Q+(k*N+u)*10,P+(k*N+v)*3);D l=0;const float*a=P+(k*N+u)*3,*b=P+(k*N+v)*3;for(int j=0;j<3;j++)l+=(a[j]-b[j])*(a[j]-b[j]);s+=(e>0?e:0)*(k?.35:1)+l*l*2e-3;}return s;}
static void add(int v,int t){if(an[v]==am[v]){am[v]=am[v]?am[v]*2:8;ad[v]=realloc(ad[v],am[v]*4);}ad[v][an[v]++]=t;}
int simp(const float*p,int k,int n,int*t,int nt,const char*lock,int target){P=p;K=k;N=n;T=t;Q=calloc((size_t)k*n*10,sizeof(D));st=calloc(n,4);ad=calloc(n,sizeof(int*));an=calloc(n,4);am=calloc(n,4);dead=calloc(nt,1);hn=0;int left=nt;
 for(int i=0;i<nt;i++)for(int j=0;j<3;j++)add(t[i*3+j],i);
 for(int q=0;q<k;q++)for(int i=0;i<nt;i++){const float*a=p+(q*n+t[i*3])*3,*b=p+(q*n+t[i*3+1])*3,*c=p+(q*n+t[i*3+2])*3;D m[3];nrm(a,b,c,m);D l=sqrt(m[0]*m[0]+m[1]*m[1]+m[2]*m[2]);if(l<1e-12)continue;m[0]/=l;m[1]/=l;m[2]/=l;D d=-(m[0]*a[0]+m[1]*a[1]+m[2]*a[2]);for(int j=0;j<3;j++)plane(Q+(size_t)(q*n+t[i*3+j])*10,m[0],m[1],m[2],d,l*.5);}
 for(int i=0;i<nt;i++)for(int j=0;j<3;j++){int a=t[i*3+j],b=t[i*3+(j+1)%3];if(!lock[a])push((H){cost(a,b),a,b,0,0});if(!lock[b])push((H){cost(b,a),b,a,0,0});}
 while(left>target&&hn){H h=pop();int u=h.u,v=h.v;if(st[u]!=h.su||st[v]!=h.sv||st[u]<0||st[v]<0)continue;
  // ห้ามพลิกด้าน และต้องไม่ทำผิวฉีก
  int bad=0,sh=0;for(int i=0;i<an[u]&&!bad;i++){int f=ad[u][i];if(dead[f])continue;int*q=t+f*3;if(q[0]==v||q[1]==v||q[2]==v){sh++;continue;}for(int s=0;s<k&&!bad;s++){const float*x[3],*y[3];for(int j=0;j<3;j++){x[j]=p+(s*n+q[j])*3;y[j]=q[j]==u?p+(s*n+v)*3:x[j];}D a[3],b[3];nrm(x[0],x[1],x[2],a);nrm(y[0],y[1],y[2],b);D la=sqrt(a[0]*a[0]+a[1]*a[1]+a[2]*a[2]),lb=sqrt(b[0]*b[0]+b[1]*b[1]+b[2]*b[2]);if(a[0]*b[0]+a[1]*b[1]+a[2]*b[2]<(s?.25:.45)*la*lb||lb<la*.02)bad=1;}}
  if(bad||sh!=2)continue;
  int cm=0;for(int i=0;i<an[u];i++){int f=ad[u][i];if(dead[f])continue;for(int j=0;j<3;j++){int w=t[f*3+j];if(w==u||w==v)continue;int c=0;for(int a=0;a<an[v];a++){int g=ad[v][a];if(!dead[g]&&(t[g*3]==w||t[g*3+1]==w||t[g*3+2]==w)){c=1;break;}}cm+=c;}}
  if(cm>4)continue;
  for(int i=0;i<an[u];i++){int f=ad[u][i];if(dead[f])continue;int*q=t+f*3;if(q[0]==v||q[1]==v||q[2]==v){dead[f]=1;left--;continue;}for(int j=0;j<3;j++)if(q[j]==u)q[j]=v;add(v,f);}
  for(int q=0;q<k;q++)for(int j=0;j<10;j++)Q[(size_t)(q*n+v)*10+j]+=Q[(size_t)(q*n+u)*10+j];st[u]=-1;st[v]++;
  int w=0;for(int i=0;i<an[v];i++)if(!dead[ad[v][i]])ad[v][w++]=ad[v][i];an[v]=w;
  for(int i=0;i<an[v];i++){int*q=t+ad[v][i]*3;for(int j=0;j<3;j++){int a=q[j];if(a==v)continue;if(!lock[a])push((H){cost(a,v),a,v,st[a],st[v]});if(!lock[v])push((H){cost(v,a),v,a,st[v],st[a]});}}}
 int w=0;for(int i=0;i<nt;i++)if(!dead[i]){t[w*3]=t[i*3];t[w*3+1]=t[i*3+1];t[w*3+2]=t[i*3+2];w++;}
 for(int i=0;i<n;i++)free(ad[i]);free(ad);free(an);free(am);free(st);free(Q);free(dead);return w;}
