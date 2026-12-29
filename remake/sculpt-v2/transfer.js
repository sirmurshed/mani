// The cat has its own proportions. Only beat times and small action offsets come from the human track.
import {begin,group,path,box,line,solid,oval,catFace,loadFur} from './cat-rig.js';
import track from './sculpt.json';
export const fps=track.fps,frames=track.poses.length;
export const ready=loadFur(new URL('../leaf-cat/reference.jpg',import.meta.url).href);
const S=1.10,black='#170e0a',stone='#faf8f2',edge='#221b1a',shade='#dedbd6';
let c;
const add=([x,y],[a,b])=>[x+a,y+b];
const polar=(l,t)=>[l*Math.cos(t),l*Math.sin(t)];
function poly(pts,w){line('M'+pts.map(x=>x.join(' ')).join('L'),w)}
function dais(){
 box(0,0,720,1280,'#f4e1c6');box(0,995,720,310,'#f6ecdd');
 line('M0 995H720',3,edge);
 path('M40 851L335 774L678 845L617 1082L281 1140L94 1085Z',stone,4,edge);
 path('M40 851L335 774L678 845L279 907Z',shade,4,edge);
 path('M279 907L301 1001L272 1089L281 1140 M102 919L153 953L136 986L176 1055 M539 986L571 951L562 913 M327 1066L397 988L381 965 M614 1001L593 1075',null,3,edge)
}
function rock(){
 path('M89 830L63 649L111 586L107 471L169 424L236 452L296 597L362 641L352 736L390 826L236 864Z',stone,4,edge);
 path('M89 830L63 649L149 695L114 761L152 845Z',shade,3,edge);
 path('M107 471L198 526L236 452 M111 586L156 541 M198 526L151 662 M233 576L296 597 M175 693L362 641 M308 704L334 668 M151 787L213 704L236 864 M285 819L310 768L301 737',null,3,edge)
}
function portrait(){
 // Carved bust, with the same ear spacing and half-closed lids as the model.
 path('M122 836L141 692L144 605L173 440L212 570L250 570L282 440L315 630L264 680L300 829L222 852Z',stone,4,edge);
 path('M122 836L142 692L144 605L173 440L168 616L187 684L163 823Z',shade,3,edge);
 path('M248 706L265 681L300 829L269 838Z',shade,3,edge);
 path('M160 624L216 622Q192 660 160 624Z M227 622L292 618Q260 655 227 622Z',shade,3,edge);
 oval(189,630,5.3,7,edge);oval(261,626,5.3,7,edge);
 path('M218 645L239 642L230 666Z',edge,0);
 path('M152 660L58 652M152 666L62 671M152 669L74 691 M278 658L364 653M278 662L370 671M278 666L358 687 M168 740L191 798L187 820 M226 581L250 570',null,2.6,edge)
}
function puff(x,y,s,a=0){
 group(()=>path('M-155 -24C-183 -72 -141 -112 -96 -96C-73 -153 -10 -147 9 -114C59 -157 109 -123 108 -87C147 -93 183 -47 151 -13C204 34 153 81 125 73C120 142 68 135 44 114C-1 159 -49 138 -62 110C-122 139 -159 100 -145 65C-207 60 -201 3 -155 -24Z','#fbfaf6',3.6/s,edge),x,y,s,a)
}
function dust(f){
 if(f===121)puff(300,600,.25);
 if(f>121&&f<=127){
   let k=f-122;
   puff([249,224,225,227,222,225][k],[606,611,593,603,587,598][k],[.77,1.02,1.12,1.09,1.12,1.07][k],k%2?.14:-.12);
   if(k>0)puff(107+k*5,492-k*12,.22,-.34);
   if(k>1)puff(309+k*11,470-k*7,.16,.36); if(f===125||f===127)puff(294,463,.33,.25);
   if(k>=3)puff(65,659-k*14,.22);
 }
 if(f===128||f===129){
   const t=f-128;puff(85-27*t,535-50*t,.30-.13*t,-.91);puff(353+45*t,739-60*t,.28-.1*t,.65);
 }
 if(f===130)puff(45,423,.086,-.4)
}
function hammer(h,angle){
 group(()=>{
  path('M0 -7L94 -7Q104 -6 101 5L98 8H0Z','#b17b4e',3.2);
  path('M-21 -29Q-3 -36 21 -30V30Q2 37 -21 30Z','#999aa2',3.8);
  oval(0,29,21,6,'#cdccd0',3.2)
 },h[0],h[1],1,angle)
 return add(h,polar(78,angle))
}
function chisel(h,angle){
 group(()=>{
  path('M-5 -43L5 -43L5 39L0 56L-5 39Z','#868890',2.7);
  path('M-10 -45L10 -45L10 -39L-10 -39Z','#cccdd0',2.9)
 },...h,1,angle);
}
function paw(a,b,h){
 poly([a,b,h],7.7);
 oval(...h,8.7,9,black)
}
function cat(p){
 if(p.pose==='empty')return;
 const f=p.f,hit=p.pose==='hit',lift=p.pose==='raise',jump=p.pose==='jump',land=p.pose==='land',work=hit||lift;
 const enter=p.pose==='enter';
 const [dx,dy]=p.face.map(t=>t*track.unit);
 // Pivot the entire continuous silhouette at the hem. A single transform also positions
 // the shoulders, hip sockets and tail root, including the two airborne frames.
 const tilt=enter?-.41:hit?-.213:lift?-.122+(dx*.001):jump?.06:land?-.07:0;
 const hip=enter?[785,771]:work?[533+dx*.28,731+dy*.92]:jump?[502,529]:land?[522,771]:[522,738];
 const joint=(u,v)=>add(hip,[S*(u*Math.cos(tilt)-(v-312)*Math.sin(tilt)),S*(u*Math.sin(tilt)+(v-312)*Math.cos(tilt))]);
 const tail=joint(31,300);
 group(()=>{
   const sweep=enter?0:jump?-67:land?14:hit?8:lift?-21+dy*.34:0;
   line('M0 0C8 95 116 88 92 '+(-29+sweep),8.5)
 },...tail);
 // With the hem locked to the body, the knees absorb the downward stroke.
 for(const side of [-1,1]){
   const root=joint(side*13,304),x=hip[0],y=hip[1];
   const knee=jump?[x+side*50,y+36]:enter?[x+side*25,y+42]:
    work?[x+side*19-(hit?34:14+dy*.65),y+49]:[x+side*(land?46:15),y+(land?32:54)];
   const ankle=jump?[x+side*70,y+84]:[enter?x+side*25:(work?532:522)+side*(work?28:16),844];
   poly([root,knee,ankle],10);
   const [ax,ay]=ankle;
   group(()=>{c.scale(side,1);solid('M-5 -12L5 -12L21 4L-5 4Z')},ax,ay)
 }
 group(()=>{
   c.scale(-1,1);
   solid('M-28 5L-31 30L-52 313L50 311L30 30L26 5Z');
   const eyes=hit?'flat':land?'blink':jump?'up':f===119?'blink':f===131?'blink':'flat';
   catFace(eyes,0,work?1:0,0,jump?.68:hit?.72:0)
 },...joint(0,0),S,tilt);
 const near=joint(-26,66),far=joint(26,66);
 if(enter){
   chisel([512,648],.74);paw(near,[573,574],[512,648]);return
 }
 if(work){
   // The first impact establishes the tool-to-chisel contact point. Two later
   // contact frames are hidden in the original, so repeat that pose behind the cloud.
   const ch=[294,542];chisel(ch,-.04);
   paw(near,hit?[376,633]:[386,604],ch);
   if(lift){
     const [tx,ty]=p.tool.map((n,i)=>(n-track.poses[2].tool[i])*track.unit);
     const grip=hammer([553+tx+(f===120?22:0),225+ty-(f===120?18:0)],f===120?1.08:.77);
     paw(far,[656,378+ty*.6],grip)
   }else{
     const grip=hammer([296,464],.13);
     paw(far,[423,521],grip);
     if(f===121)line('M248 482L229 471M264 458L244 440M264 519L250 534',4,edge)
   }
 }else{
   const [x,y]=joint(0,0);
   const grip=hammer([x+81,y-99],1.2);
   paw(far,[x+154,y+45],grip);
   const ch=[x-147,y-28];
   chisel(ch,-1.04);paw(near,[x-127,y+51],ch)
 }
}
export function pose(ctx,index){
 c=ctx;begin(c);const p=track.poses[index];
 dais();if(p.f<128)rock();else portrait();
 cat(p);dust(p.f)
}


