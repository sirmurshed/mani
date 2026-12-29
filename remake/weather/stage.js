import {begin,group,path,box,line,solid,oval,catFace,arm,loadFur} from '../sculpt-v2/cat-rig.js';
import {extractPaths} from '../src/draw-cel.js';
import track from '../../motion/7463956/tracks.json';
const ready=loadFur(new URL('../leaf-cat/reference.jpg',import.meta.url).href);
const ink='#160f0c',green='#68a775',purple='#929cf3',red='#fa624b',white='#fffaf1';
const cells=new Map();
let c;
async function get(f){
 if(cells.has(f))return cells.get(f);
 const a=await fetch('/svg/'+String(f).padStart(3,'0')+'.svg');
 if(!a.ok)throw Error('Missing cel '+f);
 cells.set(f,extractPaths(await a.text()).map(([h,d,w])=>['#'+h,new Path2D(d),w]))
}
function cel(f){for(const [color,p,w] of cells.get(f))path(p,color,w,color)}
function clip(d,fn){group(()=>{c.clip(new Path2D(d));fn()})}
function patch(f,d){clip(d,()=>cel(f))}
function dot(h,s=1){oval(...h,7*s,8*s,ink)}
function sprig(x,y,k=1){
 group(()=>{
   path('M-2 17L-3 3Q-24 0 -18 -12Q-15 -18 -4 -6Q-10 -25 1 -24Q10 -23 5 -6Q19 -18 19 -8Q19 2 3 5L4 18Z','#8fd84b',2.4);
   line('M-2 12L1 0',1.8,ink)
 },x,y,k)
}
function outfit(style){
 if(style==='rain'){
   path('M-30 30Q-41 28 -43 64L-52 291Q-8 301 53 292L36 57Q35 34 25 25Z',purple,3.8);
   line('M2 57L3 289',2.5,ink);
   for(let y=81;y<283;y+=51)oval(12,y,3.4,3.4,white,1.8);
   path('M-38 39Q-10 56 39 29L27 57L4 50L-20 65Z','#7781da',3)
 }else if(style==='summer'){
   path('M-40 226L45 227L54 315L9 315L0 286L-4 317L-55 317Z',red,3.5);
   path('M-26 39L-40 56L-48 233L48 230L35 48L26 35L7 64Z','#fffcf6',3.4);
   path('M-28 35L-6 55L8 65L-12 81L-30 59Z M25 33L8 65L23 80L36 50Z',white,3);
   line('M8 67L5 229',2,ink);
   sprig(-18,137,.8);sprig(24,184,.88)
 }else if(style==='coat'){
   path('M-39 40Q-63 63 -48 102Q-67 130 -49 158Q-71 189 -52 210Q-75 237 -57 264Q-76 292 -56 312Q-5 331 56 311Q75 288 57 262Q76 238 54 209Q71 180 52 159Q66 120 48 102Q57 69 36 36Z',green,3.6);
   line('M0 49L2 314M-46 156Q-6 169 50 157M-55 259Q-8 274 54 258',2.25,'#355539');
   path('M-46 29Q-39 70 0 64Q43 68 45 29L35 23L-41 22Z','#4e875c',3)
 }
}
function hood(style){
 if(style==='coat'){
   path('M-42 -12Q-53 -38 -27 -45Q-23 -66 1 -53Q15 -68 29 -49Q53 -55 55 -27Q82 -14 65 6Q74 37 45 40Q38 58 13 48Q-12 63 -28 44Q-60 46 -49 17Q-63 -3 -42 -12Z',green,3.8)
 }else if(style==='rain')path('M-40 24C-60 -42 12 -62 52 -31Q72 -11 60 17L31 48L-25 46Z',purple,3.5)
}
function shades(){
 path('M-27 -12L12 -11L10 13L-23 13Z M18 -12L55 -14L55 10L21 13Z','#292133',2.8,'#ffe9b2');
 line('M-30 -8H-26M11 -4H19M55 -10L57 -10',3.4,'#ffe9b2');
 line('M-17 5L-9 -6M-10 4L-4 -4M31 4L40 -8M38 5L45 -5',2.7,'#afe0ff')
}
function foot(x,y,j,s,style){
 group(()=>{
  c.scale(j,1);
  if(style==='rain'){
    path('M-13 -50L14 -51L13 -20Q37 -12 32 2Q17 10 -11 4Z','#87ef72',3.7);
    line('M-13 -45L15 -45M-10 1H29',3,ink)
  }else solid('M-5 -12L5 -12L23 3L-5 4Z')
 },x,y,s)
}
function sleeve(d,w,style){
 if(style==='coat'){
   line(d,w*5.25,ink);line(d,w*4.4,green)
 }else if(style==='rain'){
   line(d,w*2.7,ink);line(d,w*1.94,purple)
 }else line(d,w)
}
// One model-space transform for the head, clothing, tail and all joint sockets.
// Pose targets can be attached to a moving prop in the scene.
function actor(x,y,s,style,opt={}){
 const {tilt=0,head=0,eyes='flat',lip=0,wind=0,glasses=style==='summer',legs=true,tail=true,turn=0}=opt;
 const at=(u,v)=>[x+s*(u*Math.cos(tilt)-v*Math.sin(tilt)),y+s*(u*Math.sin(tilt)+v*Math.cos(tilt))];
 const w=Math.max(2.6,7.8*s);
 function leg(j,k,h,dir=j){
   arm([at(j*15,300),k,h],Math.max(3,10*s));foot(...h,dir,s,style)
 }
 if(legs)for(const j of [-1,1])leg(j,at(j*16,357),at(j*18,410));
 group(()=>{
   if(tail)line('M-32 299C-52 '+(400+wind*22)+' -151 '+(388+wind*20)+' -108 '+(268+wind*39),8.6);
   solid('M-28 5L-31 30L-52 313L50 311L30 30L26 5Z');
   outfit(style);
   group(()=>{
    hood(style);catFace(eyes,lip,turn,0,wind);
    if(glasses)shades()
   },0,0,1,head)
 },x,y,s,tilt);
 function reach(j,b,h,m=style,paw=true){
   const start=at(j*29,75),d='M'+start.join(' ')+'L'+b.join(' ')+'L'+h.join(' ');
   if(m==='summer'){
     line(d,w);
     const [a,z]=start,xx=a+(b[0]-a)*.47,yy=z+(b[1]-z)*.47;
     const len=Math.max(28,Math.hypot(xx-a,yy-z)/s);
     group(()=>{path('M-4 -15L'+len+' -19L'+len+' 18L-4 16Z',white,3.8)},a,z,s,Math.atan2(yy-z,xx-a))
   }else sleeve(d,w,m);
   if(paw)dot(h,Math.max(.38,s))
 }
 const local=(j,b,h,m,p)=>reach(j,at(...b),at(...h),m,p);
 return {at,reach,local,leg}
}
function idle(a,f,wave=0){
 for(const j of [-1,1])a.local(j,[j*(51+wave),148],[j*62,239])
}
function intro(f){
 if(f<7)return;
 box(0,0,319,1280,'#61999e');box(298,619,422,310,'#61999e');
 box(292,908,43,372,'#61999e');
 const a=actor(116,568,3.52,'plain',{eyes:f===12?'blink':'flat',turn:1,lip:[7,8,9,12,13].includes(f)?2:0});
 a.reach(-1,[-31,741],[-135,678]);a.reach(1,[423,802],[684,f<10?680:663]);
 patch(f,'M163 174H566V274H163Z M298 359H605V610H298Z M301 927H490V1020H301Z')
}
function carton(f){
 const col=f<34?'#bf7d48':f<98?'#a85b1e':'#836752';
 path('M310 765L417 755L558 644L599 573L602 679L645 715L644 1050L500 1162L416 1093L310 1110Z',col,5);
 line('M417 1093V755L501 824L645 715M501 824L500 1162M558 644L605 683',4.2,ink)
}
function scarf(x,y,s,r,col){
 group(()=>path('M-48 -54Q-28 -49 -4 -66L9 -39L52 -31Q23 -2 31 16L4 30L-8 65Q-21 21 -54 27Q-20 1 -48 -54Z',col,3.8),x,y,s,r)
}
function closedUmbrella(h,angle){
 group(()=>{
   line('M-12 -7Q-8 -25 2 -12L2 49',5,ink);
   path('M-18 25L-7 36L2 27L13 36L23 25L0 233Z','#ed9450',3.4);
   line('M-9 38L0 208L10 38M-15 58H17',2.6,ink)
 },...h,1,angle)
}
function wardrobe(f,start,old,style){
 const i=f-start,first=start===16,last=start===164;
 if(i===0&&!last||f===181)return;
 const tone=first?'#61999e':last?'#8593d5':'#f79474';
 box(0,0,720,1280,tone);
 patch(f===32||f===33?16:f===180?181:f,'M331 275H559V439H331Z');
 const pick=first?23:last?173:86,leaving=first?32:last?180:95;
 if(f<pick){
   const n=f-(first?18:last?165:80),enter=n<0;
   const a=actor(enter?118:367,enter?644:621,.96,old,{tilt:enter?.69:.58,legs:false,head:-.28,glasses:false,eyes:n===3?'blink':'flat',lip:n%3===0?1:0});
   for(const j of [-1,1])a.leg(j,a.at(22*j,342),a.at(j*54+35,420));
   a.reach(1,enter?[234,694]:[442,707],enter?[295,778]:[510,820]);
   if(n<0)a.local(-1,[-105,135],[-147,106]);
   else{
     const k=n%2,idx=Math.floor(n/2)%3;
     a.reach(-1,k?[314,510]:[249,536],k?[392,434]:[166,511]);
     const col=(first?['#de6064','#eaa176','#96ff78']:last?['#bdeef4','#ee67fb','#7bad3e']:['#f5d274','#75b557','#cf4cab'])[idx];
     if(idx===1)line(k?'M63 335q21 -41 -75 -86':'M162 239q64 -12 30 55t18 70q32 7 11 56',22,col);
     else scarf(k?9:127,k?352:412,1.26,k?-.7:.47,col)
   }
 }else if(f<leaving){
   const k=f-pick,don=k<(first?2:3),t=f===26?-.13:f===176?.05:0;
   const a=actor(first?194:199,first?539:520,1.02,don?old:style,{tilt:t,head:f===27?.24:0,eyes:don?'blink':'flat',lip:[26,27,29,31,89,93,176,178].includes(f)?2:0,wind:don?-1:0,glasses:!don&&style==='summer'});
   if(don){
    a.local(-1,[-91,4],[-67,-80]);a.local(1,[88,0],[64,-82]);
    group(()=>{
      outfit(style);
      for(const j of [-1,1]){
        if(style==='summer')group(()=>{c.scale(j,1);path('M28 52Q64 53 73 -4L111 11Q92 90 40 104Z',white,3.8)},0,0);
        else sleeve('M'+(29*j)+' 82L'+(72*j)+' 17L'+(92*j)+' -34',10,style)
      }
      if(style!=='summer')hood(style)
    },191,k===0?303:k===1?392:474,1.1,k===0?-.08:.04)
   }else if(first){
    if(f<28){a.local(-1,[-46,168],[-48,256]);a.local(1,[122,115],[46,147])}
    else{
     const h=f===28?[141,490]:[125,663];
     closedUmbrella(h,f===28?1.87:.18);a.reach(-1,[129,594],h);a.local(1,[49,163],[62,245])
    }
   }else idle(a,f)
 }else if(f===leaving){
   const a=actor(421,579,1,style,{tilt:-.58,legs:false,lip:1,wind:1});
   a.local(1,[84,112],[126,208]);a.local(-1,[-102,80],[-148,168]);
   a.leg(1,[652,803],[704,928]);a.leg(-1,[497,913],[562,976]);
   if(first)closedUmbrella(a.at(-148,168),.81)
 }else if(f===leaving+1)line('M656 759L749 707',7);
 if(f===17)patch(16,'M282 536H667V1200H282Z');
 else{
  carton(f);
  if(f<29)group(()=>{
   const word=f<21?'امروز':'روز منه';
   c.font='36px Tahoma';c.direction='rtl';c.textAlign='center';c.textBaseline='middle';
   const w=c.measureText(word).width+18;box(360-w/2,939,w,56,'rgba(0,0,0,.53)');
   c.fillStyle='white';c.shadowColor='black';c.shadowOffsetY=3;c.fillText(word,360,965)
  });
  if(f>=30)patch(f,'M260 1010H457V1096H260Z')
 }
}

function umbrella(cx,cy,s,t){
 const local=(u,v)=>[cx+s*(u*Math.cos(t)-v*Math.sin(t)),cy+s*(u*Math.sin(t)+v*Math.cos(t))];
 group(()=>{
  line('M0 22L0 235Q-1 265 -18 261Q-32 260 -34 240',5.2,ink);
  path('M-144 52C-137 -4 -68 -57 -2 -58C67 -61 133 -12 144 52Q121 32 96 53Q77 32 49 53Q28 31 0 53Q-24 32 -48 53Q-75 31 -96 52Q-124 30 -144 52Z','#f44240',4.2);
  line('M-103 18Q-78 -17 -45 -25',3.3,'#ff7463')
 },cx,cy,s,t);
 return local(0,231)
}
function steam(f,x,y,s){
 for(let j=0;j<4;j++)group(()=>{
   const k=(f+j)%3;
   line(['M0 1C-16 -23 20 -36 2 -49S-13 -76 0 -99','M0 1Q-15 -13 0 -37T-3 -74Q-12 -90 6 -105','M0 0L12 -28L-5 -43L7 -64L-7 -91'][k],4.3,'rgba(255,255,255,.92)')
 },x+s*(j-1.5)*59,y+s*(j===0||j===3?55:0),s,(j-1.5)*.24)
}
function far(f){
 const snow=f>=103&&f<=114,hot=f>=182;
 if(snow){
  box(175,748,64,99,'#c5cef8')
 }else if(hot){
  box(129,676,122,169,'#f8dc9c');
  path('M89 781H162V851H89Z','#473a30',3.4);line('M128 781V850',3,ink);
  box(160,840,90,8,'#f8dc9c')
 }else{
   box(165,650,119,199,'#e2d8a9');
   path('M129 600H345V688Q266 703 129 635Z','#f9edbc',0)
 }
 if(hot&&f<184){
  const a=actor(f===182?138:166,769,.215,'coat',{tilt:-.36});idle(a,f)
 }else{
   const a=actor(snow?202:192,hot?759:snow?765:754,hot?.218:snow?.20:.23,snow?'summer':hot?'coat':'rain',{eyes:hot?'blink':'flat'});
   if(hot)steam(f,191,728,.23);
   if(snow||hot)idle(a,f);else{
    a.local(-1,[-59,157],[-54,233]);
    const h=umbrella(215,696,.331,-.01);
    a.reach(1,[217,804],h)
   }
 }
 line('M161 851L269 850',4,ink)
}
function sunny(f){
 if(f===76){cel(77);line('M-12 786L66 812',6,ink);return}if(f<=35||f===77)return;
 cel(77);
 // The camera tilts up and back down while the character checks the sky.
 const drift=f===36?89:f<54?0:f<60?61:f<73?0:64;
 clip('M150 0H720V601H150Z',()=>{
   box(150,0,570,604,'#e3d9ae');
   path('M143 0H720V'+(drift+188)+'Q382 '+(drift+80)+' 143 '+(drift+146)+'Z','#f9edbd',0)
 });
 patch(f,'M1 939H719V1279H1Z');
 const enter=f===36,exit=f===75,look=f>=54&&f<=59,ret=f===73||f===74;
 let x=enter?281:exit?181:look?324:ret?395:368;
 let y=enter||exit?596:look?562:561;
 const t=enter?.267:exit?-.298:look?-.128:ret?.14:0;
 const a=actor(x,y,.854,'rain',{legs:!(exit||enter),tilt:t,head:look?-.57:enter?.33:exit?-.27:0,
  eyes:look?'up':f===60||f===74?'blink':f===39||f===40?'smile':'flat',turn:look?1:0,
  lip:[37,38,39,40].includes(f)?2:[60,62,64].includes(f)?3:look||[66,67,70,72,73].includes(f)?1:0,wind:exit?-.85:0});
 if(enter||exit){
   a.leg(-1,[x-83,872],[x-116,913],-1);a.leg(1,[x+69,862],[x+100,912],1)
 }
 if(exit){a.reach(-1,[92,807],[8,756]);a.reach(1,[300,788],[328,859]);return}
 const [cx,cy]=track[f].canopy;
 const angle=enter?.27:look?.587:ret?.04:f<54?.015:.411;
 const h=umbrella(cx+Math.sin(angle)*13,cy-(enter?52:0),ret?.93:1,angle);
 a.reach(1,[x+62,enter?826:look?759:ret?756:742],h, 'rain');
 if(f===66||f===67)a.local(-1,[-87,181],[-137,218]);else a.local(-1,[-58,143],[-61,245])
}
function snowRoom(f){
 if(f===98||f===163)return;
 const phase=(f-(f<103?98:115))%3;
 // Three source snow drawings cycle. The second and third have a clean right side.
 if(phase===0)patch(98,'M0 0H720V934H0Z');
 else{
  patch(phase===1?99:162,'M0 0H720V934H0Z');
  patch(98,'M0 418H261V934H0Z')
 }
 if(f===162)return;
 const entry=f===99,exit=f===161,swing=entry||exit;
 const x=entry?115:exit?329:track[f].shorts[0]-7;
 const shrug=f>=116&&f<120||f>=126&&f<133||f>=144&&f<150;
 const down=f<116,look=f>=150&&f<161;
 const talk=[115,116,117,118,119,120,121,122,123,124,143,144,148,151,154,156,158,159].includes(f)?1:[126,128,130,134,136,139].includes(f)?3:f===100||f===101?2:0;
 const a=actor(x,swing?605:573,.826,'summer',{legs:!swing,tilt:entry?-.42:exit?.36:look?-.046:0,
   head:look?-.59:f===116?-.17:0,wind:swing?-.75:look?-.9:.26,lip:talk});
 if(swing){
  a.leg(-1,[x-58,856],[x-133,912]);a.leg(1,[x+65,855],[x+123,911]);
  a.reach(1,[x+64,758],[x+127,805]);a.reach(-1,[x-68,729],[x-153,776]);return
 }
 if(down){idle(a,f);return}
 for(const j of [-1,1]){
   const h=a.at(j*(shrug?125:178),shrug?(f>=144?57:f===116?20:-24):117+j*4);
   a.reach(j,a.at(j*104,shrug?98:97),h);
   group(()=>{line('M-8 -13L0 3L8 -14M0 0V-18',3.3,ink)},...h,.88,shrug?j*.24:j*1.76)
 }
}
function decoy(f){
 const [x]=track[f].coat;
 const t=f===266?.29:0;
 group(()=>{
   for(const j of [-1,1]){
    group(()=>{
     line('M0 0L206 0',18,ink);line('M0 0L204 0',10,'#946d50');
     sleeve('M23 0Q91 0 166 0',10,'coat');
     line('M82 -19L80 20M132 -17L134 18',2.4,'#356345')
    },0,0,j===1?1:-1)
   }
   path('M-42 -23Q-79 -50 -55 -71Q-70 -95 -46 -109Q-44 -148 -17 -140Q4 -162 21 -138Q51 -145 53 -118Q77 -99 61 -78Q81 -41 43 -28Q83 24 54 62Q78 90 60 113Q82 131 55 155L-54 155Q-77 133 -54 105Q-79 88 -55 54Q-78 3 -42 -23Z',green,4);
   path('M-36 -53L-32 -121L-8 -97L16 -97L35 -124L40 -54Q0 -13 -36 -53Z','#e7e3de',3.4);
   for(const j of [-1,1]){
    oval(14*j,-75,7,9,'#8282ae',2.7);line('M'+(j*14-3)+' -78l6 6m-6 0l6 -6',2,ink);
    line('M'+(j*31)+' -57l'+(j*32)+' -4M'+(j*31)+' -53l'+(j*31)+' 3',1.8,ink)
   }
   line('M-12 -54L11 -52M-7 -58L-6 -49M0 -59V-48M7 -57L8 -48',2.3,ink);
   path('M-73 151H72L67 179H-65Z','#896048',4);
   for(const j of [-1,1])oval(j*45,182,14,14,'#413937',3)
 },x,714,1,t)
}
function hot(f){
 if(f>=262&&f<266)return;
 const p=track[f];
 patch(264,'M0 0H720V935H0Z');
 if(p.front<720){
   // The cold side is a moving piece of the original street, including the floor.
   const cut=p.front;
   clip('M'+cut+' 0H720V1280H'+cut+'Z',()=>{
     cel(f);
     clip('M253 472H660V900H253Z',()=>cel([98,99,162][(f-211)%3]))
   })
 }
 if(f>=266)return decoy(f);
 const exit=f===260||f===261,pull=f>=211&&f<242,raised=f>=253&&!exit,idea=f===252;
 const bare=p.front<=470;
 const x=exit?(f===260?151:-53):bare?350:pull?385:373;
 const y=exit?623:idea?611:590;
 const a=actor(x,y,.79,'coat',{eyes:exit?'blink':idea?'squint':raised?'smile':bare?'panic':pull?'glance':'flat',
   tilt:exit?.31:bare?-.087:pull?.06:0,head:exit?.25:bare?-.15:.025,legs:!exit&&!idea,
   lip:raised?2:bare?1:0,wind:bare?-.6:.05});
 if(exit){
   a.leg(-1,[x-68,846],[x-85,921]);a.leg(1,[x+78,853],[x+134,917]);
   a.reach(1,[x+68,774],[x+134,752]);a.local(-1,[-89,72],[-151,110]);return
 }
 if(idea)for(const j of [-1,1])a.leg(j,[x+42*j,889],[x+28*j,913]);
 steam(f,x,503,.97);
 if(pull){
   const [u,v]=p.tip;
   const h=[u-8,v];
   if(bare){
    a.reach(1,[435,688],h,'plain');
    sleeve('M377 650L432 691L453 692',9,'coat');
    a.reach(-1,[382,771],[449,703]);
   }else{
    a.reach(1,[479,728],h);a.reach(-1,[402,773],[523,723])
   }
   line('M'+(u-11)+' '+v+'l14 0m-17 1l8 -11m-9 10l10 8',4.3)
 }else if(raised){
   a.local(-1,[-66,140],[-61,215]);a.reach(1,[464,605],[479,461]);line('M479 464L479 437M478 447L488 451',4.4)
 }else idle(a,f)
}

function beard(x,y,s,r=0){
 group(()=>{
   path('M-34 -12L-14 -22L11 -18L31 -20L35 -7L43 1L28 9L25 20L14 17L0 29L-8 19L-22 26L-25 16L-40 12L-35 3L-43 -4Z','#aeacb6',3);
   path('M-15 -8Q0 -3 13 -10Q0 14 -15 -8Z','#70382f',2.4)
 },x,y,s,r)
}
function jump(f){
 const fall=f===280;
 if(!fall){
   box(114,396,374,343,'#f7db9b');box(404,463,224,127,'#f7db9b');
   path('M449 482L499 467L633 452V597L500 589L449 575Z','#736054',4);
   path('M495 467L554 470V590L495 589Z','#403632',4)
 }else box(63,510,364,461,'#f7db9b');
 const a=actor(fall?203:272,fall?835:570,.795,'summer',{tilt:fall?-2.56:-1.78,wind:1});
 a.local(1,[74,29],[142,-68]);a.local(-1,[-71,0],[-134,-75]);
 beard(...a.at(13,44),.7,fall?-2.56:-1.78)
}
function walk(f){
 const storm=f>=301,look=f>=305,flash=f>=304&&f<=306;
 const sky=f===302?'#c8bd9c':flash?'#9cb4d3':f>=303?'#879bb4':'#f7db9b';
 if(f===314){
  box(0,0,720,908,sky)
 }else{
  box(138,look?436:373,458,look?475:538,sky);
  box(114,723,480,191,sky);
  if(f===313)patch(f,'M70 178H712V469L493 469L436 419L355 497L296 527L181 442H71Z')
 }
 line('M113 917L594 917',7.4,ink);
 const stride=f===285||f===286||f===289||f===290||f===293||f===294||f===297||f===298;
 const right=f===283||f===284||f===291||f===292||f>=299;
 const x=stride?320:look?356:331,y=stride?531:look?539:f>=299&&f<301?497:513;
 const a=actor(x,y,.955,'summer',{legs:false,tilt:look?.132:stride?-.026:0,head:look?.578:stride?-.14:0,wind:stride?.65:-.28,lip:f<295?0:f>=303?1:2});
 for(const j of [-1,1]){
   const k=right?j:-j;
   const h=stride?(j===1?[423,875]:[346,915]):[334+117*j,914];
   const knee=stride?(j===1?[343,854]:[299,870]):[334+63*j,look?867:846];
   const socket=a.at(j*15,301);
   line('M'+socket.join(' ')+'L'+knee.join(' '),42,ink);
   line('M'+socket.join(' ')+'L'+knee.join(' '),34,red);
   line('M'+knee.join(' ')+'L'+h.join(' '),9);foot(...h,j,.9);
   if(stride)a.local(j,[j*56,150],[j*64,209]);
   else a.local(j,[j*69,121+k*15],[j*117,187+k*11])
 }
 if(f<295)beard(...a.at(13,46),.93,stride?-.11:0);
 if(f>=295&&f<301){
   const [u,v]=track[f].beard;
   group(()=>{path('M-49 5L-28 -7L-9 -4L13 -12L45 -8L48 7L6 10L-27 17Z','#b5b3b3',3);path('M-67 -40L-48 -59L-37 -29Z',white,3)},u,v,1,.04)
 }
 if(f===295||f===296)line('M121 514Q206 541 268 524T486 520M175 568Q335 601 471 563',3,'#fdf1d0');
 if(f===314){
   // The two columns of water occlude the cat from the sides while the sky is still visible in the middle.
   patch(314,'M0 0H720V1280H0Z M317 462L327 543L334 624L345 820L383 904L441 913L442 841L465 598L431 684L409 722L399 738L389 728L385 690L388 627L422 457Z');
   line('M318 462L329 584L345 819L382 905M388 631L421 455M389 728L399 738L409 722L431 684L465 598',3.3,white);

 }
}
export async function paint(ctx,f){
 await Promise.all([ready,...[...new Set([f,16,77,98,99,162,181,264])].map(get)]);
 c=ctx;begin(c);c.save();
 try{
  cel(f);
  if(f<16)intro(f);
  else if(f<34)wardrobe(f,16,'plain','rain');
  else if(f<41||f>=54&&f<78)sunny(f);
  else if(f<54||f>=103&&f<115||f>=182&&f<199)far(f);
  else if(f<98)wardrobe(f,78,'rain','summer');
  else if(f<164)snowRoom(f);
  else if(f<182)wardrobe(f,164,'summer','coat');
  else if(f<275)hot(f);
  else if(f>=278&&f<=280)jump(f);
  else if(f>=283&&f<=314)walk(f);
 }finally{c.restore()}
}
