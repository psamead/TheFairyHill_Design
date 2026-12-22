#include <cstdio>
#include <vector>
#include <algorithm>
#include <cmath>
#include <string>
using namespace std;
using byte1=unsigned char;
using Frame=vector<byte1>;
const int W=1280,H=720,N=W*H;
float sat(float a){return max(0.f,min(1.f,a));}
float ease(float t){float v=sat(t);return v*v*(3-2*v);}
float mix(float a,float b,float t){return a+(b-a)*t;}
byte1 clamp8(float a){return (byte1)max(0.f,min(255.f,a+.5f));}
float sq(float a){return a*a;}
float spot(float dx,float dy,float a,float b){float t=max(0.f,1-sq(dx/a)-sq(dy/b));return t*t*t;}
Frame get(string name,int ix=0,bool mask=false){
 FILE* f=fopen((name+(mask?".mask":".raw")).c_str(),"rb");if(!f)exit(2);
 Frame a(N*(mask?1:3));fseek(f,ix*a.size(),SEEK_SET);if(fread(a.data(),1,a.size(),f)!=a.size())exit(3);fclose(f);return a;
}
FILE* stream;
void emit(const Frame& a,float t=1){
 if(t<1){Frame b=a;for(auto& v:b)v=clamp8(v*t);fwrite(b.data(),1,b.size(),stream);}
 else fwrite(a.data(),1,a.size(),stream);
}
Frame blend(Frame a,const Frame& b,float t){for(int j=0;j<3*N;j++)a[j]=clamp8(mix(a[j],b[j],t));return a;}
void printText(Frame& a,const Frame& m,float t,float key=0){
 float pal[]={246,233,203};
 for(int y=220;y<490;y++)for(int x=180;x<1100;x++){
 int j=y*W+x;float alpha=t*m[j]/255.f;float drop=0.67f*t*m[j-2*W-2]/255.f;
 if(alpha+drop==0)continue;
 for(int k=0;k<3;k++){auto& v=a[3*j+k];v=clamp8(mix(v*(1-drop),pal[k]+(x<530?key*(k==2?-95:k==0?9:-30):0),alpha));}
 }}
void blur(Frame& a,int r){
 Frame b(3*N);
 for(int iter=0;iter<3;iter++){
 for(int ax=0;ax<2;ax++){
 int w=ax?H:W,h=ax?W:H,step=ax?W*3:3,dy=ax?3:3*W;
 for(int y=0;y<h;y++)for(int k=0;k<3;k++){
 int j=y*dy+k,sm=0;
 for(int i=-r;i<=r;i++)sm+=a[j+max(0,i)*step];
 for(int x=0;x<w;x++){b[j+x*step]=sm/(2*r+1);sm+=a[j+min(w-1,x+r+1)*step]-a[j+max(0,x-r)*step];}
 }a.swap(b);
 }}
}
struct Pt{float x,y;};
Pt lerp(const vector<Pt>&p,float pos){
 int f=min((int)pos,(int)p.size()-2);float t=sat(pos-f);
 return {mix(p[f].x,p[f+1].x,t),mix(p[f].y,p[f+1].y,t)};
}
Frame light(Frame a,int scene,int i,float strength=1){
 static const vector<Pt> track[]={
 {{640,465},{640,465},{640,464},{640,460},{640,451},{640,446},{640,450},{680,449},{780,450},{879,450},{905,450},{905,450},{905,450}},
 {{871,418},{768,378},{719,460},{719,465},{719,465},{719,465},{719,465},{700,459},{640,402},{640,399},{640,466},{640,465},{640,465},{640,465}},
 {{640,465},{640,465},{640,465},{640,465},{640,461},{640,373},{640,413},{640,465},{640,465},{640,465},{640,465}},
 {{450,465},{450,465},{450,465},{450,465},{450,465},{450,465},{450,465},{339,465},{248,465}}};
 static const vector<Pt> fixed[]={
 {{640,460},{590,460},{492,460},{391,460},{292,449},{194,442},{97,445},{25,445},{25,445},{25,445},{25,445},{25,445},{25,445}},
 {{740,400},{740,452},{740,468},{740,468},{740,468},{740,468},{740,468},{740,468},{765,478},{865,547},{965,575},{980,575},{980,575},{980,575}},
 {{565,468},{565,468},{607,468},{712,468},{817,468},{920,489},{1010,564},{1057,578},{1057,578},{1057,578},{1057,578}},
 {{365,465},{365,465}}};
 Pt q=lerp(track[scene],i/8.f),p=lerp(fixed[scene],i/8.f);
 // Refine the head position using warm hair inside the expected trajectory only.
 float sx=0,sy=0,sw=0;
 for(int y=q.y-71;y<q.y+19;y++)for(int x=q.x-43;x<q.x+43;x++){
  int j=(y*W+x)*3;int r=a[j],g=a[j+1],b=a[j+2];
  if(r>75&&g>51&&r>b+21&&r>g+7&&r<204&&g<166&&b>36){
    float f=spot(x-q.x,y-q.y+30,70,70);sx+=x*f;sy+=y*f;sw+=f;
  }
 }
 if(sw>95){q.x=mix(q.x,sx/sw,.6f);q.y=mix(q.y,sy/sw+30,.6f);}
 for(int y=120;y<630;y++)for(int x=0;x<W;x++){
  int j=3*(y*W+x);float r=a[j],g=a[j+1],b=a[j+2];
  float fl=spot(x-q.x,y-q.y,140,201);
  float s=spot(x-p.x,y-p.y,332,301);
  if(scene==0)s+=spot(x-p.x-486,y-p.y,306,284)*.59f+spot(x-p.x-879,y-p.y,320,293);
  if(scene==1||scene==2)s+=spot(x-p.x+400,y-p.y+105,300,280)+spot(x-p.x-400,y-p.y-105,300,280);
  if(scene==3)s*=.23f;
  s=min(s,1.f)*strength;fl*=strength;
  if(fl+s<.001f)continue;
  float mask=ease((r-b+12)/35.f)*ease((r-34)/38.f);
  float amber=sat((r-b-48)/84.f)*sat((r-94)/95.f);
  float lift=(.24f+.58f*mask)*fl*(1-.79f*amber);
  float blue=(s*.91f+fl*.15f)*(1-mask*.69f)*(1-.86f*amber);
  if(y>573)blue*=sat((619-y)/46.f);
  auto boost=[](float u,float l){return clamp8(u+l*u*(1-u/255.f));};
  a[j]=boost(r,1.29f*lift+.068f*blue);
  a[j+1]=boost(g,1.14f*lift+.46f*blue);
  a[j+2]=boost(b,1.09f*lift+.73f*blue);
 }
 return a;
}
int main(){
 stream=fopen("sequence.rgb","wb");if(!stream)return 1;
 Frame op=get("op"),m1=get("chapter",0,true),m2=get("title",0,true);
 for(int i=0;i<90;i++){
  Frame a=op;float t=ease((i-9)/21.f);
  for(auto& v:a)v=clamp8(v*(1-.355f*t));
  printText(a,m1,t);printText(a,m2,ease((i-16)/21.f));
  emit(a,ease((90-i)/10.f));
 }
 Frame wa=get("wall");
 for(int i=0;i<40;i++)emit(light(wa,0,0,ease((i-6)/27.f)),ease(i/7.f));
 int lens[]={86,102,76,62};
 const char *names[]={"wall","jump","leap","gate"};
 Frame last;
 for(int scene=0;scene<4;scene++){
 for(int i=0;i<lens[scene];i++){
  Frame a=light(get(names[scene],i),scene,i);
  float t=1;
  if(scene>0&&scene!=2)t=ease(i/6.f);
  if(scene==0||scene==2)t*=ease((lens[scene]-i)/7.f);
  emit(a,t);last.swap(a);
 }}
 // Assemble an empty doorway from two locked-camera takes, then defocus.
 Frame clean=get("gate",48),right=get("gate",61),m3=get("beyond",0,true),m4=get("hint",0,true);
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){
  int j=3*(y*W+x);float t=ease((x-342)/46.f);
  for(int k=0;k<3;k++){
    float c=mix(clean[j+k],right[j+k],t);
    float fade=1-.41f*ease((abs(y-360)-208)/142.f);
    clean[j+k]=clamp8(c*fade);
  }
 }
 Frame bg=clean;blur(bg,13);
 for(auto&v:bg)v=clamp8(v*.66f);
 for(int i=0;i<96;i++){
  Frame a= i<21?blend(blend(last,clean,ease(i/9.f)),bg,ease(i/21.f)):bg;
  printText(a,m3,ease((i-9)/14.f));
  printText(a,m4,ease((i-17)/14.f),ease((i-68)/4.f));
  emit(a,ease((96-i)/16.f));
 }
 Frame menu=get("menu");for(int i=0;i<51;i++)emit(menu,ease(i/16.f));
 fclose(stream);return 0;
}
