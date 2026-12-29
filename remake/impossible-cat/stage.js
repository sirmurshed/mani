import {begin,group,path,box,line,solid,oval,catFace,arm} from '../sculpt-v2/cat-rig.js';
import {pose as sculpt,ready} from '../sculpt-v2/transfer.js';
import {extractPaths} from '../src/draw-cel.js';
const black='#170e0a',stone='#faf8f2',edge='#221b1a',shade='#dedbd6',pad='#bb7464';
let c,logo;
const add=([x,y],[a,b])=>[x+a,y+b];
const polar=(l,t)=>[l*Math.cos(t),l*Math.sin(t)];
const cache=new Map();
async function load(f){
 if(!cache.has(f))cache.set(f,fetch('/svg/'+String(f).padStart(3,'0')+'.svg').then(async res=>{
   if(!res.ok)throw Error('Missing cel '+f);
   return extractPaths(await res.text()).map(([col,d,w])=>[col,new Path2D(d),w]);
 }).then(data=>cache.set(f,data)));
 return cache.get(f);
}
function cel(f,remap={},ctx=c){
 for(const [hex,p,w] of cache.get(f)){
   ctx.fillStyle=ctx.strokeStyle=remap[hex]||'#'+hex;ctx.fill(p,'evenodd');
   if(w){ctx.lineWidth=w;ctx.stroke(p)}
 }
}
function clip(d,fn){group(()=>{c.clip(new Path2D(d));fn()})}
function logoLayer(){
 if(logo)return logo;
 logo=document.createElement('canvas');logo.width=200;logo.height=82;
 const g=logo.getContext('2d');g.translate(-254,-1010);g.lineJoin='round';cel(136,{},g);
 const im=g.getImageData(0,0,200,82),d=im.data;
 const flood=[0];
 while(flood.length){
  const i=flood.pop();
  if(d[i]!==233||d[i+1]!==234||d[i+2]!==241||!d[i+3])continue;
  d[i+3]=0;flood.push(i-4,i+4,i-800,i+800)
 }
 g.putImageData(im,0,0);return logo
}
const words=[[0,''],[3,'من می‌تونم'],[8,'با دستام'],[15,'هرکاری بکنم'],[29,''],[31,'می‌تونم یه طنابو'],[42,'از تو سوراخ سوزن'],[54,'رد کنم'],[61,''],[64,'یه گوجه رو'],[70,'دقیقا به بخش های'],[81,'مساوی خرد کنم'],[95,'پارک دوبل بی نقص'],[113,'ساختن دوباره'],[121,'مجسمه داوود'],[136,'جنگا با چشم بسته'],[155,'و حتی جدا کردن'],[171,'هسته های مولکول'],[190,''],[192,'البته'],[203,''],[206,'تا وقتی که'],[217,''],[220,'کسی به کاری'],[230,'که می کنم'],[238,'نگاه نکنه'],[257,'']];
function textLayer(f){
 group(()=>{
   c.direction='rtl';c.textAlign='center';c.textBaseline='middle';
   if(f<32){
     box(145,190,432,76,'#050408');c.font='45px Tahoma';c.fillStyle='white';
     c.fillText('امیدوارم درکش نکنی:',361,225,414)
   }
   if(f>=30){c.globalAlpha=f<34?[.12,.28,.52,.8][f-30]:1;c.drawImage(logoLayer(),254,1010);c.globalAlpha=1}
   const str=words.filter(v=>v[0]<=f).at(-1)[1];if(!str)return;
   c.font='39px Tahoma';const w=c.measureText(str).width+21;
   box(360-w/2,945,w,60,'rgba(0,0,0,.58)');c.fillStyle='#fff';
   c.shadowColor='black';c.shadowOffsetY=3;c.shadowBlur=2;c.fillText(str,360,972)
 })
}
// Rest lengths stay in model-sheet units. The eyes, hips and shoulders share a transform.
// Hands can target a moving prop in scene coordinates or follow local animation.
function body(x,y,s=1,t=0,opt={}){
 const {flip=false,eyes='flat',lip=0,look=0,wind=0,knee=0,feet=16,tail=0,air=false}=opt;
 const world=(u,v)=>add([x,y],polar(s*Math.hypot(u,v),t+Math.atan2(v,flip?-u:u)));
 group(()=>{
   if(flip)c.scale(-1,1);
   line('M-31 300C-39 '+(402+tail*.3)+' -143 '+(388+tail*.6)+' -107 '+(271+tail),8);
   for(const j of [-1,1]){
     const a=air?j*61:feet*j,b=air?386+j*11:410-knee;
     arm([[13*j,305],[j*(15+knee*.56)+(air?-36:0),354-knee*.52],[a,b]],10);
     group(()=>{c.scale(j,1);solid('M-5 -11L5 -11L21 4L-5 4Z')},a,b)
   }
   solid('M-28 5L-31 30L-52 313L50 311L30 30L26 5Z');
   catFace(eyes,lip,look,0,wind);
   if(opt.head)opt.head();
 },x,y,s,t);
 function reach(j,elbow,hand,r=7.6){
   arm([world(j*26,66),elbow,hand],7.6*s);
   if(r)oval(...hand,r*s,r*1.08*s,black)
 }
 const local=(j,b,h,r)=>reach(j,world(...b),world(...h),r);
 return {world,reach,local}
}
function paw(x,y,s,angle=0,fold=false){
 group(()=>{
   if(fold){
    solid('M-58 54Q-91 22 -74 -32Q-64 -69 -31 -63Q-7 -85 18 -65Q54 -72 70 -42Q90 0 59 54Q4 84 -58 54Z');
    line('M-28 -58L-32 -21M17 -58L20 -22M-63 0Q-8 22 32 6',2.5,'#654438')
   }else{
    solid('M-55 58Q-102 19 -79 -40C-68 -68 -47 -63 -39 -46C-34 -102 14 -106 20 -56C43 -93 78 -58 65 -23Q104 -20 76 29Q63 56 41 66Q-11 84 -55 58Z');
    path('M-44 28C-38 9 -27 -12 -7 -12C16 -14 21 1 40 25C53 54 21 45 1 43C-16 42 -46 58 -44 28Z',pad,0);
    for(const [u,v,a] of [[-55,-23,-.36],[-11,-49,0],[37,-34,.35],[65,2,.65]])group(()=>oval(0,0,12,18,pad),u,v,1,a)
   }
 },x,y,s,angle)
}
function sparkle(x,y,s){
 group(()=>path('M0 -19Q3 -4 20 0Q3 2 0 20Q-3 4 -20 0Q-6 -3 0 -19Z','#b3f5ff',2.6),x,y,s,.6)
}
function room(f){
 if(f<8){
   box(0,0,720,1280,'#f000dd');
   if(!f)return;
   const y=[0,974,510,550,564,564,561,564][f],x=f<4?325:357;
   line('M386 1340Q400 870 '+x+' '+y,153);
   paw(x,y,2.18,f<4?-.3:.12,f===1||f===3);
   if(f!==3){sparkle(117,394,[0,.5,.65,0,1.1,1.3,.9,.4][f]);sparkle(605,475,f<5?.8:1.1)}
   return
 }
 group(()=>{
   if(f===8){c.translate(-1218,-1020);c.scale(3.24,3.24)}
   if(f===9){c.translate(-218,-196);c.scale(1.44,1.44)}
   cel(10);box(225,399,255,232,'#caf7cb');box(225,630,255,295,'#e3f7e1');
   line('M223 628Q355 630 482 631',3.4,edge);
   box(142,185,438,85,'#caf7cb');box(170,933,380,85,'#e3f7e1');
   if(f<10){
     const tint=f===8?'#f000dd':'#e5b7d7';
     box(0,0,720,630,tint);
     line('M468 322Q493 307 504 346L575 579',14,edge);
     line('M468 322Q493 307 504 346L575 579',7,'#a59fa0');
     path('M518 570L610 568L617 579L612 640L511 638Z','#82afd0',4);
     path('M519 572L524 587L614 584M524 587L520 638M535 608L605 606V627H535Z',null,3);
     line('M540 620H595',4,'#f7ddb5');
     line('M0 629Q292 628 514 630M616 631L720 633',3,edge)
   }
   if(f>=32){
     const a=body(f===32?596:1005,545,1,1.04,{eyes:'smile',lip:2,air:true,wind:1,tail:-62});
     for(const j of [-1,1])a.local(j,[j*35,-36],[j*24,-171]);return
   }
   const crouch=f>=30?42:f>=12&&f<=14?52:f>=15&&f<19?27:0;
   const a=body(347,438+crouch,1,0,{eyes:f===11||f===14?'blink':f>=12&&f<15?'squint':f===15?'up':'flat',
     lip:[1,2,1,0,0,0,0,2,1,2,0,1,0,1,0,4,4,0,0,0,0,0,1,2][f-8],
     feet:f>=12?38:17,knee:crouch,tail:f<12?0:f<19?32:f<24?-36:-18});
   if(f<12){a.local(-1,[-48,154],[-65,246]);a.local(1,[88,162],[130,62]);paw(...a.world(130,62),.21,.57);return}
   for(const j of [-1,1]){
     if(f<24){
       const wide=f>=15&&f<19,close=f>=19;
       const bx=j*(wide?131:close?76:114),by=wide?146:close?160:106;
       const hx=j*(wide?231:close?53:71),hy=wide?(f===15?274:255):close?227:156;
       a.local(j,[bx,by],[hx,hy]);paw(...a.world(hx,hy),wide?1.13:close?.63:.43,j*(wide?.64:.1),!wide)
     }else group(()=>{
       c.scale(j,1);
       solid('M20 59Q83 -26 145 58Q153 30 183 24Q158 -15 197 -44L214 -32Q246 4 241 83Q234 143 142 114Q68 147 21 95Z');
       line('M118 84Q145 43 186 64M54 109Q86 124 108 111',2.4,'#664b3b');
       paw(193,-34,.48,-.65,true)
     },347,438+crouch,1,f===24?j*.15:0)
   }
 })
}

// Keep the rope, individual loops, needle and silhouette of the pinch at their source positions.
function thread(f){
 cel(f,{f8a282:'#22150f',e8ab97:'#22150f',f9e593:'#170e0a'});
 if(f<36)return;
 const [u,v,t]=f===36?[536,791,.13]:f<44?[541,863,0]:f<56?[503,869,-.08]:[492,877,-.15];
 const skin=cache.get(f).find(a=>a[0]==='f8a282')[1];
 group(()=>{
   c.clip(skin,'evenodd');
   group(()=>{
    path('M-52 14Q-34 -39 -7 -39Q16 -43 50 3C74 49 24 26 2 27C-32 29 -66 47 -52 14Z',pad,0);
   },u,v,1,t);
   // Centers measured independently of the palm as the wrist turns and resets.
   const dx=f<42?0:f===42?12:f===43?19:f<54?(f%2?-5:0):f<56?4:0;
   const tips=f===36?[[483,612,-.06],[542,612,-.48],[632,584,.22],[668,608,.25]]:
    f<44?[[477,692,-.1],[547,699,-.65],[587,640,-.32],[627,640,-.22]]:
    f<56?[[420,702,-.27],[482,702,-.62],[510,640,-.45],[550,640,-.23]]:
    [[406,717,-.36],[465,717,-.7],[490,653,-.43],[532,653,-.25]];
   for(const [x,y,r] of tips)group(()=>oval(0,0,9,15,pad),x+dx,y,1,r)
 });
}
function tomato(f){
 box(0,0,720,1280,'#d6f6d0');
 const [x,y]=[[171,1240],[171,1240],[212,604],[214,668],[213,669],[213,669],[213,669],[222,833],[216,851],[263,319],[372,428]][f-64];
 const toss=f>72;
 if(f>=66){
   body(665,f===66?1210:f===74?956:535,3.65,0,{flip:true,look:1,eyes:toss?'up':f===71?'blink':'flat',lip:f===67?1:f>=71?2:0});
   const tip=toss?(f===73?[169,549]:[221,1113]):[105,y+154];
   line('M590 '+(f===66?1450:f===74?1230:843)+' Q360 '+(f===66?1630:f===74?1570:1297)+' '+tip.join(' '),68);
   paw(...tip,1.43,toss?.26:1.32);
   if(!toss){
    line('M'+tip.join(' ')+' Q-12 '+(y+66)+' '+(x-172)+' '+(y-58),102)
   }
 }else{
   line('M-60 1340L86 1125',87);paw(106,1129,1.31,2.02)
 }
 group(()=>{
   c.scale(toss?1:1.08,toss?1:.9);
   path('M-3 -174C72 -181 104 -94 104 -1C104 102 63 176 -1 179C-81 180 -108 77 -105 -21C-102 -106 -70 -169 -3 -174Z','#f7604c',4.1);
   path('M-73 -141Q-41 -190 24 -173Q56 -169 65 -138L23 -157Q17 -87 0 -155Q-48 -110 -34 -154Z','#82a24d',3.5);
   oval(4,-171,10,4,'#a5bf63',2)
 },x,y,1,toss?0:f===66?1.31:f<71?1.57:1.83);
 if(toss){
   if(f===74)line('M218 407L221 639M484 397L487 548M265 677L268 767M422 677L424 724',3,edge)
 }else group(()=>{
   solid('M-120 -16Q-145 27 -186 27Q-231 -32 -204 -124Q-175 -161 -112 -146Q-31 -119 32 -160Q109 -193 82 -130Q56 -79 -73 -91Q-110 -65 -120 -16Z');
 },x,y,1,f===66?-.26:f>=71?.21:0)
}
function board(f){
 cel(f);
 box(0,492,306,251,'#d0f7d3');
 clip('M0 355H306V743H0Z',()=>body(137,f===92?658:674,1.91,-.04,{eyes:f===92?'blink':f<92?'up':'flat',look:1}));
 line('M0 743Q191 745 314 744',3.4,edge);
 if(f===92){
   path('M269 616Q233 616 229 654Q224 687 266 709L283 622Q280 615 269 616Z','#f6533e',4);
   path('M271 618Q254 661 262 705L271 710L284 621Z','#f6ad7e',3.5)
 }
}
function blindfold(){
 path('M-28 -15Q5 -20 54 -14L56 6Q23 2 -29 10Z','#b953a5',2.8);
 path('M-29 -9Q-57 -44 -98 -22Q-74 -3 -29 -9Q-59 -11 -80 22Q-46 21 -29 -9Z','#b953a5',2.5);
 oval(-30,-8,7,8,'#9d397f',2)
}
function block(x,y,t){
 group(()=>{
   path('M-9 -35L7 -35V34L-9 34Z','#caa56d',3);
   path('M7 -35L13 -39V29L7 34Z','#ab8650',2);
   path('M-9 -35L-2 -40L13 -39L7 -35Z','#e4c084',2.6)
 },x,y,1,t)
}
function jenga(f){
 box(0,0,720,1280,'#daedf7');box(0,794,720,500,'#e9eaf1');line('M0 794H720',3,edge);
 const base=f<146?136:f<148?146:148;
 clip('M300 0H720V940H300Z',()=>cel(base));
 if(f<139)return;
 const fly=f>=153,grab=f===144||f===145;
 const x=f===139?13:fly?(f===153?563:991):grab?221:174;
 const y=f===139?589:fly?650:grab?584:577;
 const a=body(x,y,.93,f===139?-.28:fly?1.05:grab?.29:.095,{
  head:blindfold,knee:38,feet:35,tail:grab?-53:f>=146?-20:7,air:fly,
  lip:[139,140,142,145,147,151,152,153].includes(f)?2:0
 });
 if(fly){
   const h=a.world(-72,158);block(...h,-.13);a.local(1,[51,133],[-72,152]);a.local(-1,[-66,136],[-72,162]);return
 }
 const hand=f===139?[104,710]:grab?[367,741]:f<146?[268,742]:[266,792];
 if(f>=146)block(...hand,-.16);
 for(const j of [-1,1]){
   a.reach(j,[x+(grab?62:40)+j*16,grab?774-j*8:803-j*10],add(hand,[j*5,-j*9]),9)
 }
}
function goggles(){
 path('M-34 -17Q10 -24 60 -17L55 6Q43 19 26 6Q15 -7 7 7Q-23 22 -30 7Z','rgba(184,238,255,.23)',3.1);
 line('M-22 -9L-15 -15M33 -7L42 -15',2.5,'#ffffff')
}
function lab(f){
 cel(155);box(165,932,388,169,'#e5e5f3');
 if(f<158)return;
 const enter=f===158;
 const a=body(enter?226:352,enter?647:515,1.21,enter?1.04:0,{head:goggles,eyes:f===165?'blink':'flat',lip:[2,2,0,2,1,2,0,1,0,2][f-158]});
 for(const j of [-1,1]){
   const h=a.world(86*j,45);
   if(enter&&j===1)continue;
   group(()=>{
     c.scale(j,1);
     path('M-7 26L-13 7L-20 -3L-12 -10L-5 -6L3 -15L17 -7L13 4L6 6L6 26Z','#fffcf7',2.8);
     line('M0 2L29 -46M0 2L37 -36',2.65,edge)
   },...h,1.29,j*.23+(f===164?-.11:0));
   a.local(j,[j*56,119],[j*86,66],0)
 }
 // Original foreground silhouettes hide the lower torso and the tips of the elbows.
 clip('M92 890L173 744V717Q177 710 202 716L205 744H300V715Q301 697 326 693L333 640Q347 627 358 641L355 680L359 644Q365 631 382 641L375 686L376 700L371 717L395 708L421 720L418 744H566L639 890V1100H92Z',()=>cel(155));
 box(165,932,388,169,'#e5e5f3')
}
function stove(f){
 cel(f);
 box(0,531,358,181,'#aeafb2');
 box(0,710,209,158,'#aeafb2');box(0,865,210,242,'#dadee2');
 line('M0 865H52',3.6,edge);
 path('M50 829L162 727H210V829Z','#cfcfcc',0);line('M50 829L162 727H216M50 829H216',3.6,edge);
 box(51,831,162,24,'#b7b8bd');box(54,858,157,168,'#90908d');
 line('M50 829L53 1026L211 1028M51 856L213 856',4,edge);
 // Replace the small area behind the typeset caption with the uncovered panel.
 clip('M204 927H554V1015H204Z',()=>cel(191));
 box(180,1019,55,10,'#90908d');box(180,1029,55,70,'#dadee2');line('M176 1027L236 1028',4,edge);
 if(f>=197)clip('M209 761H285V819H209Z',()=>cel(f));
 const broken=f>=197,turn=f>=190;
 const a=body(turn?118:122,turn?639:644,1.08,turn?0:.04,{
   look:1,eyes:f===189?'blink':turn?(f<193?'panic':'glance'):'flat',
   lip:f===190||f===191||f===199?1:f>=198?3:0,tail:turn?-55:2
 });
 const left=broken?[203,583]:[232,588],right=broken?[327,662]:[292,609];
 a.reach(-1,[185,654],left);a.reach(1,broken?[279,702]:[321,669],right);
   paw(...left,.139,1.03);paw(...right,.135,-.72);
 if(!broken){
   group(()=>{
     oval(0,0,31,13,'#fffef9',3.5);line('M-4 -13L3 -5L-5 4L2 13',3,edge)
   },262,594,1,.31)
 }else{
   path('M201 579Q214 560 232 576L225 589L220 584L214 595L206 588Z M300 654L310 646L315 649L321 640Q334 650 323 666Z','#fdfdfa',3.5);
   if(f===197)clip('M231 609H271V674H231Z',()=>cel(197));
 }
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


function collapse(f){
 box(0,0,720,1280,'#f4e1c6');box(0,854,720,430,'#f6ecdd');line('M0 854H720',3.5,edge);
 // Clean copy of the pedestal. The witness is composited in front of the stone.
 path('M89 711L353 636L609 702L552 933L326 1010L179 966Z',stone,4,edge);
 path('M89 711L353 636L609 702L281 752Z',shade,4,edge);
 line('M281 752L326 1010M172 765L155 801L225 908L221 941M334 818L355 877L328 901L344 923M369 969L374 940L508 885',4,edge);
 const head='M62 400H390V678L274 670L250 692L221 671L185 692L150 669H62Z';
 const trunk='M62 860H390V678L274 670L250 692L221 671L185 692L150 669H62Z';
 group(()=>{
   if(f<219)portrait();
   else {
     clip(trunk,portrait);line('M143 669L185 692L221 671L250 692L267 672',4,edge)
   }
   if(f>=209&&f<219)line('M172 442L184 530L165 552L195 612L178 622L185 692L221 671L250 692L267 672',3.4,edge)
 },195,48,.785);
 if(f>=219&&f<=221){
   const [x,y,t]=[[383,516,.21],[607,589,1.34],[761,816,2.52]][f-219];
   group(()=>{c.translate(-220,-580);clip(head,portrait);
     line('M143 669L185 692L221 671L250 692L267 672',4,edge)},x,y,.785,t)
 }
 const hit=f===209,anticipate=f===208||f===210;
 const a=body(hit?196:147,hit?460:432,.825,hit?.06:-.23,{
  eyes:hit?'blink':f>=219?'panic':f>=209?'up':'glance',lip:f>=211&&f<=216?3:f===209?1:0,
  knee:66,feet:39,tail:hit?15:-41,wind:hit?1:0
 });
 const point=hit||f===210?[303,371]:[206,348];
 chisel(point,hit||f===210?-.38:-.94);
 const grip=hit?hammer([273,306],2.31):hammer(anticipate?[58,444]:[38,413],1.26);
 a.reach(-1,hit?[152,404]:[100,554],grip,10);
 a.reach(1,hit?[280,465]:[264,392],point,10);
 if(hit)line('M313 314L339 297M336 331L353 329M254 342L233 327',3,edge);
 clip('M467 658L492 649Q568 551 598 609Q616 668 540 705L548 754L560 765L578 818L550 838L554 1128H454L455 1066L469 1060L467 900L477 714L470 693L470 674L459 678Z',()=>cel(205));
}
function driver(f){
 if(f<249||f>270)return cel(f);
 if(f<252){
   cel(248);
   const h=f===251?[325,447]:[333,433];
   line('M381 397Q346 394 '+h.join(' '),10);
   paw(...h,.109,3.7);
   if(f===251)group(()=>catFace('panic',1,0),327,426,.35,-1.72);
   return
 }
 cel(f);
 path('M196 410L307 410L314 420L336 451L340 557H196Z','#b6b6b6',0);
 const slide=f===252,despair=f>=257;
 const a=body(slide?274:258,slide?430:444,.232,slide?-.43:-.568,{
   eyes:despair?'squint':'panic',lip:despair?3:1,air:slide,feet:42,tail:despair?11:-39
 });
 for(const j of [-1,1]){
   if(despair){
    a.local(j,[j*82,84],[j*18,3],16);
    group(()=>oval(0,0,1.6,2.4,pad),...a.world(j*18,3),1,-.57)
   }
   else if(slide)a.local(j,[85,127+j*35],[174,94+j*34],13);
   else a.local(j,[j*120,84+j*41],[j*207,98+j*73],12)
 }
}
export async function paint(ctx,f){
 await Promise.all([ready,...new Set([10,136,146,148,155,191,205,248,f].map(load))]);
 c=ctx;begin(c);c.save();
 try{
   if(f<34)room(f);
   else if(f<64)return thread(f);
   else if(f<75)tomato(f);
   else if(f<89)return cel(f);
   else if(f<98)return board(f);
   else if(f<112)return cel(f);
   else if(f<136)sculpt(c,f-112);
   else if(f<155)jenga(f);
   else if(f<168)lab(f);
   else if(f<187)return cel(f);
   else if(f<203)stove(f);
   else if(f<224)collapse(f);
   else return driver(f);
   textLayer(f)
 }finally{c.restore()}
}
