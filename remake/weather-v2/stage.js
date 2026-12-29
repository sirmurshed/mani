import {begin,group,path,box,line,solid,oval,catFace,loadFur} from '../sculpt-v2/cat-rig.js';
import {extractPaths} from '../src/draw-cel.js';
import {pose} from './poses.js';
import track from '../../motion/7463956/tracks.json';
const ready=loadFur(new URL('../leaf-cat/reference.jpg',import.meta.url).href);
const ink='#170f0b',cream='#fff9ed';
const cells=new Map();
let c;
async function get(f){
 if(cells.has(f))return;
 const a=await fetch('/svg/'+String(f).padStart(3,'0')+'.svg');
 if(!a.ok)throw Error('Missing cel '+f);
 cells.set(f,extractPaths(await a.text()).map(([h,d,w])=>['#'+h,new Path2D(d),w]))
}
const skin=new Set('f09c72 eb9f7c eb9d7c f5c5b2 f3c4b2 efcfc2 fac6bd f5c4b1 f2cdc1 f89d79 eaa871 f79f7c f79e7b f69d7b f7a284 f5a184 f6a184 f3a286 f4a386 f0a187'.split(' ').map(s=>'#'+s));
function cel(f){
 for(const [color,p,w] of cells.get(f)){
   const cat=skin.has(color)&&f!==20&&f!==21||f>=17&&f<=25&&(color==='#f2cb4e'||color==='#f6be40')||f>=173&&f<=175&&color==='#f6da5a';
   const fill=cat?ink:color;
   path(p,fill,w,fill)
 }
}
function clip(d,fn){group(()=>{c.clip(new Path2D(d));fn()})}
function patch(f,d){clip(d,()=>cel(f))}
function tail(x,y,s=1,angle=0,flip=1,sweep=0){
 group(()=>{c.scale(flip,1);line('M0 0C-17 105 -111 87 '+(-92+sweep)+' '+(-30+sweep*.45),8.8)},x,y,s,angle)
}
function shades(){
 path('M-28 -13L9 -11L7 12L-24 13Z M16 -12L52 -14L51 11L19 12Z','#1d1b26',2.2,'#e7d4a9');
 line('M-32 -9H-27M8 -5H17M51 -10L56 -11',3.3,'#e7d4a9');
 line('M-19 4L-11 -6M-12 4L-7 -3M28 4L37 -7M35 4L41 -4',2.2,'#b4d2ec')
}
function expression(f){
 if([12,36,60,74,119,145,160,242,243,252,260,280].includes(f))return 'blink';
 if([26,27,39,40,253,254,255,256,257].includes(f))return 'smile';
 if(f>=54&&f<=59)return 'up';
 if(f>=211&&f<242)return track[f].front===368?'flat':'glance';
 return 'flat'
}
function mouth(f){
 if([7,8,9,12,13,17,21,26,27,28,31,37,38,39,40,89,93,100,101,253,254,255,256,257,258,295,296,297,298,299,300,301,302,303,304].includes(f))return 2;
 if([32,60,62,64,126,128,130,134,136,139,252].includes(f))return 3;
 if(f>=54&&f<=59||f>=115&&f<=124||f>=305||[19,66,67,70,72,73,81,83,143,144,148,151,154,156,158,159,165,166,169,170].includes(f))return 1;
 return 0
}
function face(f,x,y,s,r,glasses=false,reverse=false,elongate=1){
 group(()=>{
   if(reverse)c.scale(-1,1);
   c.scale(1,elongate);
   catFace(expression(f),mouth(f),f<100?3:0,0,f>292?.65:0);
   if(glasses)shades()
 },x-11*s*Math.cos(r)*(reverse?-1:1),y-11*s*Math.sin(r)*(reverse?-1:1),s,r)
}
function ground(f){
 if(f<34)return '#61999e';
 if(f<78)return '#e3d9ae';
 if(f<98)return '#f79474';
 if(f<164)return '#c5cef8';
 if(f<182)return '#8593d5';
 if(f<302)return '#f7db9b';
 return f===302?'#c8bd9c':f===303||f>=307?'#879bb4':'#9cb4d3'
}
// Cut out the source hat along its actual axis. Continuity of the prop, horizon and snow is preserved by matching background cels.
function hat(f,x,y,u,v){
 if(f===314)return;
 const d=Math.hypot(u-x,v-y),a=(u-x)/d,b=(v-y)/d;
 const w=f>=278&&f<283?21:f>=199&&f<278?34:f<34||f>=79&&f<98?45:39;
 const end=f>=176&&f<278?.67:.93;
 const m=u-(u-x)*end,n=v-(v-y)*end;
 const points=[[u+a*6+b*7,v+b*6-a*7],[u+a*6-b*7,v+b*6+a*7],[m-b*w,n+a*w],[m+b*w,n-a*w]];
 let shape='M'+points.map(p=>p.join(' ')).join('L')+'Z';
 if(f===87||f===88)return;
 if(f===36)shape='M387 599L367 610L276 671L321 715Z';
 if(f===54||f>=55&&f<=59)shape='M206 572L346 615L302 673Z';
 if(f===75)shape='M69 621L204 672L137 722Z';
 if(f>=164&&f<=172){
    const l=f===164?144:f===167||f===168||f===171||f===172?308:324;
    box(l-8,v-10,74,164,ground(f));
    if(f!==164)patch(f,'M330 277H555V438H330Z');
    return
 }
 if(f===20||f===21)oval(x,y+21,28,53,ink);
 if(f===32||f===95||f===180){
  patch(f===32?16:f===95?78:181,shape);return
 }
 if(f===54||f>=55&&f<=59||f===75){patch(77,shape);return}
 if(f>=99&&f<=161){patch(98,shape);return}
 if(f===260){patch(264,shape);return}
 path(shape,ground(f),0)
}
function opening(f){
 box(0,0,295,1280,ground(f));box(275,1030,89,250,ground(f));
 // The original arm pivots at the lower right shoulder. Keep its curved stroke and fingertip.
 patch(f,'M253 882L695 652L711 714L259 918Z');
 solid('M35 693L221 621L268 925L316 1280H-28L24 804Z');
 face(f,157,658,3.54,-.055,false,false,1.22);
 patch(f,'M164 174H566V274H164Z M296 925H490V1020H296Z')
}
function tryOn(f){
 if(f===23||f===24){
   solid('M148 387L169 454L179 397L175 428L173 438L162 432Z M165 723L198 711L224 698L232 753L161 760Z');
   tail(164,743,.87,.1)
 }else if(f===25){
   box(171,365,69,55,ground(f));path('M165 464Q176 392 199 394Q224 392 242 462L229 468Q221 412 201 416Q181 414 178 463Z','#8c94f5',4);oval(205,495,22,72,ink);face(f,205,521,.65,.01,false,false,1.36);tail(158,802,.84)
 }else if(f===86){tail(172,818,.84)}
 else if(f===87||f===88){
   box(133,332,87,92,ground(f));solid('M129 344L179 406L209 349L219 487L250 519L246 572L194 529L158 493Z');
   tail(145,728,.75,.19)
 }else if(f<175){
   solid('M177 336L198 369L211 335L212 440L197 448L184 439Z');
   tail(159,865,.82,.16)
 }else{
   box(151,221,70,111,ground(f));solid('M154 247L185 306L202 248L221 472L181 476Z');
   face(f,206,462,.68,.01);tail(164,852,.83,.14)
 }
}
function closet(f,x,y){
 if(f<=22){
   if(f!==17)tail(f===20||f===21?180:187,880,.85,.67);
 }else if(f<=31){
    tail(f<28?135:163,f<28?837:849,.77,.13,1,f>=29?1:0)
 }else if(f===32)tail(441,731,.77,.38);
 else if(f>=80&&f<=85)tail(f===82||f===83?166:179,906,.82,.54);
 else if(f>=89&&f<95)tail(x-39,830,.87,.05,1,f===89?8:0);
 else if(f>=165&&f<173)tail(127,825,.82,.58);
 else if(f>=176&&f<180)tail(x-48,843,.8,.12);
}
function motion(f,x,y){
 if(f<34||f>=79&&f<96||f>=164&&f<=180)closet(f,x,y);
 else if(f<=75){
   const start=f===36,run=f===75;
   tail(start?194:run?282:f>=73?361:f<54?363:355,start||run?854:849,.76,start?.53:run?-.46:0,run?-1:1,f>=54&&f<=59?-12:0)
 }else if(f<164){
   const h=track[f].shorts;
   if(h)tail(f===99?74:f===161?343:h[2]+3,h[3]+h[5]*.65,.85,f===99?.45:f===161?-.41:0,f===161?-1:1,f===116||f===144?-20:0)
 }else if(f<261){
   const p=track[f].coat;
   if(f===260)line('M231 798C283 825 339 774 280 738',7);
   else tail(f>=211&&f<242?333:f>=253&&f<=257?334:f===258||f===259?346:337,f>=211&&f<242?827:833,.78,.08,1,f===252?14:0);
   if(f>=211&&f<242&&track[f].front<=470){
      const [u,v]=track[f].tip;
      line('M461 '+v+'L'+(u-12)+' '+v,13)
   }
 }else if(f===278||f===279)tail(463,509,.76,-2.4);
 else if(f===280)tail(334,695,.72,-2.4);
 else if(f>=283&&f<314){
   const bend=x===318;
   if(bend)line(f>=293?'M370 796C446 866 475 748 430 724':'M370 796C438 850 483 755 448 705',8);
   else line(f>=293?'M375 758C479 839 502 766 483 704':'M375 758C471 843 511 777 475 696',8)
 }
}
function character(f){
 const [,x,y,r,u,v]=pose(f);
 const winter=f>=176&&f<=260,walk=f>=283,fly=f>=278&&f<=280;
 const shirt=f>=89&&f<173||f>=278;
 const glasses=shirt&&(f<164||f>=278);
 const reverse=f===75||f===161||f===260||walk&&f<305;
 const s=fly?.52:f<34?1.06:f<78?.89:f<98?1.02:f<164?.87:f<182?1.01:winter?.86:1.04;
 hat(f,x,y,u,v);
 motion(f,x,y);
 // Follow the length and lean of the neck below the moving face.
 if(!fly){
   group(()=>{
    const len=f<23||f>=79&&f<86?79:winter?(f<182?76:57):f<78?59:f<98?75:f<164?61:f<176?77:walk?74:61;
    const w=f<34||f>=79&&f<98?24:winter?16:f<79?15:19;
    solid('M-'+w+' -18L'+w+' -18L'+(w-3)+' '+(len-11)+'Q0 '+(len+9)+' -'+(w-3)+' '+(len-11)+'Z');
   },x,y,1,r)
 }
 if(f>=164&&f<173)line('M'+x+' '+y+'l-23 67',34);
 if(f===295||f===296)oval(333,603,22,56,ink);
 const shift=fly?0:walk?8:winter?9:f<34?5:f<79?11:8;
 face(f,x-shift*Math.sin(r),y+shift*Math.cos(r),s,r,glasses,reverse,winter?1.23:1.24);
 if(f>=283&&f<295){
   const bend=x===318;
   group(()=>{path('M-42 -15L-24 -20L-9 -16L13 -26L36 -16L33 -1L39 6L20 21L-1 26L-8 22L-21 27L-34 20L-42 23L-41 8L-48 5Z','#b7b6be',4);
     path('M-21 -10Q0 1 17 -13Q5 23 -21 -10Z','#774439',3)
   },bend?333:325,bend?678:641,bend?.89:.96,bend?.21:-.49)
 }
 if(f===95||f===180)patch(f,'M459 770L561 683L600 589L609 696L643 720L625 855H459Z');
 if(f===314)patch(f,'M0 0H720V1280H0Z M312 440L332 665L345 800L377 898L441 911L455 652L421 690L397 739L384 662L427 440Z')
}
function puppet(f){
 const t=f===266;
 const x=t?121:track[f].coat[0],y=t?705:630;
 group(()=>{
   path('M-31 13L-30 -79L-8 -47L7 -47L28 -79L32 10L16 39L-15 39Z','#e7e4dc',3);
   for(const j of [-1,1]){
    oval(13*j,-16,7,9,'#8184a6',2);
    line('M'+(j*13-3)+' -19l6 6m-6 0l6 -6',2,ink);
    line('M'+(j*26)+' 7l'+(j*28)+' -6M'+(j*26)+' 10l'+(j*29)+' 2',1.8,ink)
   }
   line('M-12 12L11 14M-7 8L-6 17M0 9V18M7 9L8 18',2,ink)
 },x,y,1,t?.64:0)
}
export async function paint(ctx,f){
 await Promise.all([ready,...[...new Set([f,16,77,78,98,181,264])].map(get)]);
 c=ctx;begin(c);c.save();
 try{
  cel(f);
  if(f>=7&&f<=15)opening(f);
  else if(f>=23&&f<=25||f>=86&&f<=88||f>=173&&f<=175)tryOn(f);
  else if(f>=17&&f<=32||f>=36&&f<=40||f>=54&&f<=75||f>=79&&f<=95||f>=99&&f<=102||f>=115&&f<=161||f>=164&&f<=180||f>=199&&f<=260||f>=278&&f<=280||f>=283&&f<=314)character(f);
  else if(f>=266&&f<=274)puppet(f);
  else if(f===261)path('M0 622L41 624L0 696Z','#473a30',0);
  else if(f>=41&&f<=53||f>=103&&f<=114||f>=182&&f<=198)wide(f)
 }finally{c.restore()}
}
function wide(f){
 const hot=f>=182,snow=f>=103&&!hot;
 const x=snow?208:hot?f===182?151:200:188;
 const y=snow?783:hot?f===182?791:775:783;
 if(!snow&& !hot)box(172,720,28,43,'#e3d9ae');
 if(hot&&f!==182)box(186,720,33,33,'#f8dc9c');
 if(f===182)path('M127 746L134 744L168 785L138 781Z','#f8dc9c',0);
 oval(x,y+5,9,16,ink);
 face(f,x,y,.295,f===182?-.38:0,snow,false,1.39);
 tail(x-9,830,.195,0)

}
