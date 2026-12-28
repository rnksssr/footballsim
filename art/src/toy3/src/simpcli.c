#include "simp.c"
#include <stdio.h>
int main(){int h[3];if(fread(h,4,3,stdin)!=3)return 1;int n=h[0],nt=h[1];float*p=malloc(n*12);int*t=malloc(nt*12);char*l=malloc(n);if(fread(p,12,n,stdin)!=(size_t)n||fread(t,12,nt,stdin)!=(size_t)nt||fread(l,1,n,stdin)!=(size_t)n)return 2;int m=simp(p,1,n,t,nt,l,h[2]);fwrite(&m,4,1,stdout);fwrite(t,12,m,stdout);return 0;}
