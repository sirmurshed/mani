// Model-sheet cat performing the 24-frame hammer beat. Layout is redrawn for the cat.
import {begin,group,path,box,line,arm,solid,catFace,oval,loadFur} from './cat-rig.js';
import track from './sculpt.json';
export const fps=track.fps,frames=track.poses.length;
export const ready=loadFur(new URL('../leaf-cat/reference.jpg',import.meta.url).href);
const stone='#f9f7f0',shade='#e3dfd9',ink='#171515',cream='#f4e1c6';
let c;
function block(done){
 path('M95 716L184 632L143 426L353 296L526 365L527 557L603 708L549 930L305 1003L160 954Z',stone,4);
 path('M96 713L292 740L601 705 M293 738L331 985 M161 767L154 814L206 889L199 941 M540 764L517 876L473 914 M368 819L389 875L359 893',null,3);
 if(done)return;
 path('M148 425L355 296L525 365L526 556L603 707L292 743L95 716L182 589Z',stone,4);
 path('M182 589L255 612M159 661L261 613M188 505L310 380M343 364L292 735 M412 385L457 485M335 607L503 553M373 665L476 588',null,3)
}
function pedestal(){
 path('M95 716L340 649L603 705L549 930L305 1003L160 954Z',stone,4);
 path('M95 716L292 752L603 705L340 649Z',shade,3.5);
 path('M292 752L331 985 M161 767L154 814L206 889L199 941 M540 764L517 876L473 914 M368 819L389 875L359 893',null,3);
 // A marble portrait of the sculptor, with an asymmetric collar and chisel facets.
 path('M255 694L262 603L239 554L258 369L302 477L329 476L378 354L407 549L368 584L391 691L312 717Z',stone,4.4);
 path('M258 370L288 511L277 556L269 589L255 694L300 680L292 591L267 553L280 504Z',shade,2);
 path('M357 597L389 690L364 697L340 620Z',shade,2.5);
 path('M287 518L335 520Q315 551 287 518 M344 520L391 515Q378 548 344 520Z',shade,3.5);
 oval(313,528,5,7,ink);oval(367,525,5,7,ink);
 path('M329 539L348 537L340 557Z',ink,1);
 path('M287 555L201 549M289 559L214 575M385 552L450 540M382 556L456 563M310 600L342 614L359 589',null,3)
}
function cloud(x,y,s,a){
 group(()=>path('M-157 -11C-177 -74 -142 -102 -98 -91C-74 -151 -39 -146 -9 -120C24 -173 90 -129 91 -96C148 -118 188 -67 152 -22C215 14 184 66 149 71C147 129 84 129 64 108C36 157 -26 149 -47 119C-97 159 -158 120 -145 77C-208 74 -217 16 -157 -11Z','#faf9f4',Math.min(11,3.6/s)),x,y,s,a)
}
function dust(f){
 if(f===121)cloud(313,407,.34,-.3);
 if(f>=122&&f<128){
   const k=f-122;
   cloud([334,365,368,379,368,379][k],[503,472,472,458,472,458][k],[1.06,1.28,1.33,1.32,1.33,1.32][k],k%2?-.18:.09);
   if(k>=2){cloud(100+14*(k%2),389,.19,-.72);cloud(245,253+k%2*66,.23,-.22);cloud(555-k%2*46,286-k%2*40,.22,.53)}
 }
 if(f===128){cloud(220,431,.42,-.78);cloud(490,525,.34,.22)}
 if(f===129){cloud(154,407,.24,-.6);cloud(578,580,.21,.49)}
 if(f===130){cloud(95,354,.096,0);cloud(646,584,.097,0)}
}
function mallet([x,y],angle){
 group(()=>{
  path('M0 -6L86 -6Q96 -3 88 6L0 6Z','#b88c55',3.4);
  path('M-16 -25L17 -24L17 21Q0 31 -16 21Z','#9f9ea4',3.5);
  oval(1,21,16,5,'#c8c8ca',3);
 },x,y,1,angle);
 return [x+55*Math.cos(angle),y+55*Math.sin(angle)]
}
function limb(a,b,d){arm([a,b,d],8.5);oval(...d,6.2,6.2,'#190f0a')}
function body(x,y,hx,hy,w){
 let dx=hx-x,dy=hy-y;
 const t=Math.atan2(-dx,dy),len=Math.hypot(dx,dy);
 group(()=>solid('M-20 -8L-24 17L-'+w+' '+len+'L'+w+' '+len+'L22 15L20 -6Z'),x,y,1,t)
}
function face(x,y,rot,emotion,lip,s=.89){
 group(()=>{c.scale(-1,1);catFace(emotion,lip,0,0,rot<-.3?.5:0)},x,y,s,rot)
}
function cat(p){
 const abs=vec=>vec.map((v,i)=>track.origin[i]+v*track.unit);
 if(!p.face)return;
 const [x,y]=abs(p.face),f=p.f;
 if(f===113){
   body(x,y,735,583,44);limb([x+22,y+58],[646,588],[682,640]);
   face(x,y,-.52,'smile',2);return;
 }
 if(f<128){
   const hit=p.pose==='hit';
   // Frames 125 and 127 hide the mallet completely. Use contact behind the dust.
   const tool=p.tool?abs(p.tool):abs(track.poses[9].tool);
   const hip=[496,321];
   line('M510 327C619 387 647 271 601 257',6.6);
   limb([483,310],[457,359],[477,405]);limb([512,321],[479,374],[488,403]);
   body(x,y,...hip,37);
   const hand=mallet(tool,hit?-.28:.31);
   limb([x+39,y+30],hit?[461,322]:[487,190],hand);
   const q=hit||f>121?[309,367]:[315,270];
   group(()=>{path('M-4 -21L4 -22L2 27L0 32L-3 24Z','#97959a',2);line('M-10 -22L10 -22',3,ink)},...q,hit?0:.7);
   limb([x+17,y+35],hit?[362,334]:[359,340],q);
   face(x,y,hit?-.92:-.68,hit?'blink':f===120?'up':'glance',hit?0:f===116||f===119?2:0);
 }else{
   const jump=f<130,land=f===130,Y=jump?365:land?615:601;
   const h=abs(p.tool),grip=mallet(h,jump?1.80:1.96);
   line('M'+(x-24)+' '+(Y-6)+'q-69 74 -74 -26',6);
   for(let sign of [-1,1]){
     const a=[x+sign*15,Y-4],b=jump?[x+sign*44,385]:[x+sign*(land?32:14),land?644:651],d=jump?[x+sign*56,432]:[x+sign*14,694];
     arm([a,b,d],8);line('M'+d[0]+' '+d[1]+'l'+sign*13+' -5',7);
   }
   body(x,y,x,Y,39);
   limb([x+16,y+40],[x+52,y+48],grip);
   const q=[x-78,y+(jump?9:-32)];
   group(()=>{line('M0 -23L0 28',5,'#696868');line('M-9 -23L9 -23',4,ink)},...q,-.76);
   limb([x-18,y+41],[x-52,y+(jump?55:10)],q);
   face(x,y,jump?-.2:-.055,jump?'panic':land?'blink':'smile',land?0:2,.77)
 }
}
export function pose(ctx,index){
 c=ctx;begin(c);const p=track.poses[index];
 box(0,0,720,1280,cream);box(0,852,720,440,'#f6ecdd');line('M0 852L720 852',3,ink);
 if(p.f<128)block(false);else pedestal();
 cat(p);dust(p.f);
}
