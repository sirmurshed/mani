import {begin,group,path,box,line,solid,oval,catFace,arm,loadFur} from '../sculpt-v2/cat-rig.js';
import {bind,parseCel,walking,stop,clean,leaf,park} from './art.js';
import {extractPaths} from '../src/draw-cel.js';
let art;
async function getDrawings(){
 art=Object.fromEntries(await Promise.all([82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,130,132,146].map(async n=>{
   const resp=await fetch('/svg/'+String(n).padStart(3,'0')+'.svg');
   if(!resp.ok)throw Error('Missing cel '+n);
   return [n,parseCel(extractPaths(await resp.text()))]
 })))
}
function cut(d,fn){group(()=>{c.clip(new Path2D(d));fn()})}
export const frames=146;
let c,tex,ready;
const {sin,cos,PI}=Math,ink='#130e10',white='#fffcf2';
const L=(d,w=4,h=ink)=>line(d,w,h);
const P=(d,h,w=4)=>path(d,h,w,ink);
const field=h=>box(-120,-120,1000,1640,h);
const inRange=(f,a,b)=>a<=f&&f<b;
function paper(tile,h=1280,alpha=1){
 group(()=>{c.globalAlpha=alpha;c.drawImage(tex,(tile-1)%2*627+5,Math.floor((tile-1)/2)*627+5,616,616,0,0,720,h)})
}
function speech(f){
 const t=f>=15&&f<30?'یه فوت کوچولو…':inRange(f,41,53)?'خاموش نشد؟':inRange(f,74,84)?'آخیش!':inRange(f,87,97)?'حالا نوبت منه!':inRange(f,118,132)?'باشه، روشن بمون!':'';
 if(t)group(()=>{
  c.direction='rtl';c.textAlign='center';c.textBaseline='middle';c.font='41px Tahoma,Arial,sans-serif';
  let w=Math.ceil(c.measureText(t).width)+27;box(360-w/2,935,w,66,'rgba(0,0,0,.54)');
  c.fillStyle=white;c.shadowColor='#080708';c.shadowOffsetY=3;c.shadowBlur=2;c.fillText(t,360,966)
 })
}
function air(f,x,y,s,rev=false){
 group(()=>{
   if(rev)c.scale(-1,1);
   const k=f%3;
   const d=[
    'M8 -2Q76 -15 159 -4Q197 2 216 -13 M33 14Q96 9 166 32 M57 -24Q91 -34 184 -25',
    'M1 0Q62 5 113 -3T238 0M18 10Q91 5 172 26T227 14 M92 -19Q182 -11 197 -30',
    'M6 -3Q72 -9 114 -5T222 -9 M42 13Q140 9 193 35 M73 -25Q160 -19 187 -44'
   ][k];
   L(d,4.7/s,white);
   if(rev)L(k===0?'M35 32Q159 59 201 107M108 -45L239 -94':'M58 31Q185 65 247 68M58 -45Q143 -58 210 -103',4/s,white)
 },x,y,s)
}
function smoke(t,x,y,size){
 if(t<0||t>15)return;
 group(()=>{
   c.globalAlpha=Math.min(1,(16-t)/6);
   const h=t%4;
   L(['M0 0Q-26 -21 2 -49T-3 -104Q-27 -121 11 -148','M0 0Q-11 -24 11 -52T-7 -110Q-23 -125 23 -154','M0 0Q22 -23 -5 -56T11 -111Q35 -133 0 -151','M0 0Q29 -29 -14 -55T7 -115Q29 -135 -9 -159'][h],4,white)
 },x,y-t*4,size*(.43+.06*t))
}
// Drawn at wick origin. Each lean uses a different contour, including a one-frame snap back.
function flame(f,face=false){
 const low=inRange(f,32,37),hard=inRange(f,61,70);
 if(inRange(f,70,84)){smoke(f-70,0,0,1.3);return}
 let shapes=[
 'M1 0C-50 -9 -9 -45 -2 -92C-2 -64 53 -12 1 0Z',
 'M1 0C-48 -12 -3 -46 -10 -87C12 -61 46 -20 1 0Z',
 'M1 0C-48 -21 -3 -54 6 -96C-2 -67 51 -18 1 0Z',
 'M0 0C-44 -9 -18 -47 -3 -81C-10 -52 55 -20 0 0Z'];
 let shape=shapes[[0,1,1,0,3,2,2,1][f%8]];
 if(low)shape=['M0 0C-29 -14 12 -51 34 -76C29 -24 39 -5 0 0Z','M0 0C-14 -34 53 -24 84 -53C74 -21 24 11 0 0Z','M0 0C-6 -30 35 -17 86 -35C63 -13 21 9 0 0Z','M0 0C1 -31 36 -20 73 -48C62 -26 22 17 0 0Z','M0 0C-16 -23 21 -34 41 -65C27 -31 40 -10 0 0Z'][f-32];
 if(f===37)shape='M0 0C-46 -15 -10 -47 -32 -99C-11 -76 45 -16 0 0Z';
 if(hard)shape=['M0 0C-21 -23 17 -54 36 -69C24 -39 41 2 0 0Z','M0 0Q11 -34 97 -34Q32 17 0 0Z','M0 0Q23 -24 121 -26Q21 11 0 0Z','M0 0Q35 -26 104 -17Q22 12 0 0Z','M0 0Q0 -32 122 -16Q17 12 0 0Z','M0 0Q14 -22 88 -14Q25 12 0 0Z','M0 0Q12 -12 68 -19Q23 10 0 0Z','M0 0Q20 -17 44 -12Q28 4 0 0Z','M0 0Q0 -8 18 -8Q9 2 0 0Z'][f-61];
 const gust=betweenBlows(f);
 if(face)shape=gust?'M1 0C-75 -6 -37 -66 -9 -70Q9 -82 -7 -115C37 -80 62 -2 1 0Z':'M0 0C-44 -2 -44 -43 -23 -66Q-2 -86 -7 -113C4 -89 32 -77 37 -42Q46 -3 0 0Z';
 group(()=>{
   if(face)c.transform(1,0,gust?.26:f>=93&&f<97?-.15:.025*sin(f*1.6),f===85?1.14:1,0,0);
   P(shape,face?'#ffdf08':'#ffc72d',face?(f>=97?3:1.04):f<25?3.5:1.76);
   if(!face&&!low&&!hard)P('M1 -4Q-16 -9 -2 -38Q17 -8 1 -4Z','#fc7838',0);
   if(face){
    const talk=f>=87&&f<93;
    for(const j of [-1,1]){
     group(()=>{
       if(gust||f===94)L('M-6 0Q-2 -3 5 -1',1.9);
       else{L('M-2 -5L-3 4',2.4);L('M-7 '+(-12-j*3)+'l13 '+(-j*6),1.6)}
     },j*12-1,-48)
    }
    const lips=['M-13 -32Q-5 -34 7 -31Q-2 -24 -13 -32Z','M-16 -33Q0 -34 6 -32Q-1 -14 -16 -33Z','M-12 -31Q-8 -44 -1 -31Q-5 -23 -12 -31Z'];
    if(gust||inRange(f,94,97))oval(-11,-31,gust?4:8,gust?5:10,ink);
    else if(talk)P(lips[(f-87)%3],'#612c21',1.7);
    else L(f>=104?'M-14 -31Q-6 -24 8 -34':'M-14 -31Q-7 -35 5 -32',1.6)
   }
 },0,0,f===84?.43:1)
}
function betweenBlows(f){return inRange(f,97,104)||inRange(f,132,136)}
function candle(f,face=false){
 const close=f>=84&&f<=96;
 const w=close?1.18:f>=25&&f<84?2.16:3.85;

 P('M-32 31Q-24 13 29 24Q35 72 31 146Q-4 152 -30 147L-32 31Z','#fff3bd',w);
 P('M-33 33Q-41 22 -21 19C-2 17 20 24 31 18Q38 24 33 46L34 73C31 94 19 89 20 71L19 52Q2 60 -2 48Q-12 37 -13 56C-11 71 -24 74 -24 58Q-25 46 -32 45Z','#fffbdb',w);
 L('M-32 28Q-20 38 16 31Q25 30 32 25',.62*w);
 L('M4 28Q7 13 -2 -1',1.32*w);
 if(lowFlame(f))group(()=>{c.scale(f<41?.79:.61,1);flame(f,face)});
 else flame(f,face)
}
function lowFlame(f){return inRange(f,32,37)||inRange(f,61,70)}
function windowScene(x,y,f){
 group(()=>{
   const edge='M-14 -7L254 0L260 175L-6 170Z';
   cut(edge,()=>{
     group(()=>park(235),-16,-29,.402);
     group(()=>leaf(0,0,.29,-.5+f*.08,2,2),207-(f*4)%190,45+f%19*3)
   });
   L(edge,4.2)
 },x,y,.94)
}
function room(f,pan){
 field('#61999e');
 windowScene(248+pan*.69,193,f);
 group(()=>{
   P('M-159 161L-5 89L156 151L49 254L-160 218Z','#cc8b54',5.5);
   P('M-159 161L-23 237L156 151L158 311L-20 394L-160 325Z','#be7d48',5.4);
   L('M-23 237Q-26 301 -20 394',5.6);
   P('M-144 201L-40 259L-40 307L-144 250Z','#c08250',4.4);
   oval(-92,252,9,10,'#4d3832',2);
   group(()=>holder(),0,0);
   candle(f,f>=97);
 },531+pan,467);
 leaf(111+pan,865,1.05,.42,1,1);
 leaf(368+pan,884,.77,-.2,2,2);
 leaf(314+pan*1.12,1086,1.16,.27,0,3)
}
function stride(n,f,fall=false){
 if(n===86||n===90)n=82;
 const low=n%2,wait=n===0;
 const x=wait?361:368,y=wait?436:low?448:435;
 if(wait)stop(f-19+5);
 else{
   const mask=n===84?'M231 370H478V584L436 598L449 628L481 655V766H229Z':
   n%2?'M262 370H409V585L420 605L415 650L446 678V764H228V678L297 677L272 625Z':
   'M215 370H459V756H215Z';
   cut(mask,()=>walking(n));
   if(n===82||n===88)P('M384 582L417 606L417 621L385 613Z','#61999e',0);
   if(n===84)P('M427 585L451 603L437 620L417 602','#464f49',3);
   if(n%2){
     solid('M341 635L361 634L362 654Q353 663 343 653Z M395 607L411 616L406 637L390 628Z')
   }else if(n===84||n===88){
     solid('M267 599L261 612L259 620Q262 627 278 623L286 608Z M448 603L437 620Q452 642 462 625L462 618Z');
   }else{
     solid('M257 622L246 639L262 650L274 635Z M456 582L444 601L461 614L468 606L469 594Z');
   }
 }
 group(()=>{
    solid('M-22 -15Q3 -29 25 -17L36 24L10 47L-27 21Z');
    catFace(fall?'panic':f===22?'blink':f===20?'up':'flat',fall?3:wait&&f%3!==0?1:0,3,fall?.55:0,fall?-2:.06)
 },x,y,.93,wait?-.11:fall?-.27:.02)
}
function wide(f){
 const walk=f<19;
 const x=walk?[-112,-82,-53,-20,17,51,86,120,157,189,218,238,245,245,245,245,245,245,245][f]:245;
 const pan=walk?(19-f)*42:0;
 const crash=f>=97;
 group(()=>{
   room(f,pan);
   if(walk||!crash){
     group(()=>{
      line('M327 615C318 704 238 675 261 '+(602+8*sin(f*.7)),7);
      stride(walk?82+f%10:0,f);
     },x-350,62)
   }else{
    if(f<104){
      const k=f-97;
      const [u,v,a]=[[231,505,-.09],[211,549,-.29],[120,575,-.64],[-10,603,-1.03],[-144,651,-1.36],[-322,642,-1.67],[-464,721,-1.8]][k];
      group(()=>{
        line('M312 601C266 639 224 646 214 553',7);
        stride([90,83,86,84,88,83,85][k],f,true)
      },u-350*cos(a)+441*sin(a),v-350*sin(a)-441*cos(a),1,a)
    }
    if(f<104)air(f,490,438,f===97?.8:f===98?1.22:2.2,true);
    if(f>=99&&f<=105)for(let i=0;i<4;i++)L('M'+(-31+i*20)+' '+(399+103*i+(f%2)*16)+'l'+(152+47*sin(f+i))+' -6',3.3,white);
    if(f===105||f===106)L('M4 603L50 562M3 638L71 616M5 676L49 694',5);
   }
 },f===105?9:f===106?-4:0,f===105?-12:f===106?5:0)
}
function holder(){
 P('M42 133Q52 95 78 100C112 104 94 147 50 151L47 142C80 143 87 111 74 111Q62 111 56 136Z','#e7b052',3);
 P('M-75 145C-81 134 -57 131 -20 130L42 131Q75 132 72 140C58 192 -54 188 -75 145Z','#dfa052',3.8);
 L('M-74 142Q-44 157 6 152Q56 150 71 139',3)
}
function face(x,y,s,r,eyes,lip,cheeks=0,puff=false,ears=0){
 group(()=>{
   if(cheeks>0){
     oval(-17,15,14+cheeks*21,14+18*cheeks,ink);
     oval(41,15,15+cheeks*20,13+22*cheeks,ink)
   }
   catFace(eyes,lip,eyes==='glance'?3:1.6,ears,puff?1.4:0);
   if(puff){
     solid('M15 22Q39 20 57 16L56 35Q44 32 17 33Z');
     oval(53,26,4.4,6,white);oval(54,26,2,4,ink)
   }
 },x,y,s,r)
}
function hoodie(x,y,s,r,lean=0){
 group(()=>{
   P('M-40 12Q-77 56 -82 171L-119 431L99 434Q78 244 68 142Q62 75 38 25Z','#45514b',1.8);
   L('M-46 83Q-66 128 -68 214M35 69L59 209',1.65);
 },x-12,y,s,lean);
 group(()=>{
   P('M-48 21C-83 -17 -56 -64 0 -57Q56 -55 54 -4Q54 27 24 61Q8 38 -32 34Z','#45514b',2);
   P('M-33 2Q-34 -42 12 -51C58 -36 49 14 24 58Q-33 32 -33 2Z',ink,2);
   solid('M-29 -6L40 -6L23 52L-31 16Z')
 },x,y,s,r)
}
// Over the table. The wick and the muzzle share the same eye line on the contact drawing.
function profile(f){
 const big=f>=61,dark=f>=70;
 if(!dark)paper(2);else field('#45546a');
 const blow=inRange(f,31,37)||inRange(f,61,70);
 const [x,y,a,s]=big?
 (f<63?[166,489,.04,3.55]:f<68?[186,487,.048,3.54]:f<70?[199,504,.04,3.53]:f<72?[172,521,.08,3.53]:[147,494,-.014,3.45]):
 (f<27?[131,539,.04,2.52]:f<30?[144,511,-.092,2.65]:f===30?[144,519,0,2.63]:f<33?[248,541,.048,2.52]:f<=36?[260,547,.06,2.52]:f<39?[186,508,-.096,2.56]:[190,531,0,2.54]);
 const wx=big?479:521,wy=big?643:665;
 P(big?'M-10 1183L515 1045L755 1119V1393H-10Z':'M-6 1140L498 990L750 1056V1390H-6Z',dark?'#4c3b39':'#bf7d48',5);
 group(()=>{holder();candle(f)},wx,wy,big?3.04:2.52);
 hoodie(x,y,s,a,blow?.37:.2);
 if(!big&&f<30){
   L('M'+(x+112)+' '+(y+228)+'l71 66l37 -141',65);
   L('M'+(x+112)+' '+(y+228)+'l71 66l37 -141',54,'#45514b');
   oval(x+221,y+124,24,35,ink);
   L('M'+(x+222)+' '+(y+114)+'l-25 -14',14);
 }
 const eyes=blow||f===30||f===70?'blink':f===37||f===38?'panic':'glance';
 face(x,y,s,a,eyes,blow?0:f<30?1:f>=37?3:0,f<30?(f<27?.2:.7):0,blow);
 if(blow)air(f,x+54*s,y+28*s,(wx-x-55*s)/209);
 if(f===37||f===38)L('M373 403L403 363M387 436L434 419',4.4)
}
function front(f){
 const happy=f>=74,charge=f>=53&&!happy;
 const n=happy?(f<78?92:f%2?95:96):f<51?92:f===51?93:f===52?94:95+f-53;
 const d=n===93?102:n===94?150:n>94&&n%2===0?n%4===0?27:24:0;
 if(happy)field('#475169');else paper(3);
 // Do not re-use the old title or the ray that grazes the top of the original hood.
 cut('M0 416H208V505H246V410H720V1280H0Z',()=>clean(n));
 const h=593+d;
 group(()=>{
   solid('M319 538Q344 496 390 494Q465 510 465 605L424 709L398 728Q311 644 319 538Z');
   if(charge)oval(385,630,92+6*(f-53),66,ink)
 },0,d);
 const e=happy?f<78?'flat':'smile':charge?'blink':f===44?'squint':f<45?'glance':'flat';
 const lip=happy?f>=78?4:1:charge?1:[1,3,2,0,2,1,2,3,3,0,1,0][f-41];
 face(357,h,2.38,f===52?.11:happy?-.04:-.058,e,lip,charge?(f-51)*.089:0,false,f===52?.3:0);
 if(charge){
  oval(408,h+63,19,21,white);oval(408,h+63,12,16,ink);
  for(const j of [-1,1])L('M'+(385+j*(176+8*(f%3)))+' '+(h-34)+'l'+j*46+' -17M'+(385+j*179)+' '+(h+61)+'l'+j*39+' 8',4.2,white)
 }
 if(happy&&f>=78&&f<=80)L('M561 355L599 324M582 403L635 389',5,white)
}
function antagonist(f){
 field('#629c9e');
 const big=f>=93;
 const y=f===84?781:big?794:752;
 const x=big?385:358;
 group(()=>{
  if(f>84)for(let j of [-1,1]){
    group(()=>{
     c.scale(j,1);
     if(f<88||big)L('M29 -35Q49 -29 51 -13L35 -17',1.45);
     else if(j===1)L('M30 -32Q54 -14 59 -38L61 -41M59 -38L57 -43',1.55);
     else L('M30 -26L49 -15L58 -57M58 -56L54 -64M58 -56L61 -60',1.5)
    })
  }
  candle(f,true)
 },x,y,big?5.39:4.08);
 if(f===85||f===86)L('M95 374L159 428M75 484L142 499M539 383L615 318M580 460L650 435',6,white)
}
function aftermath(f){
 paper(3);
 const fall=f>=132;
 const y=f<115?[1570,1220,964,667][f-111]:f<118?[496,526,524][f-115]:f<125?528:f<132?552:f<136?[525,695,932,1250][f-132]:f<139?1880:[1650,1408,1284,1171,1128,1154,1154][f-139];
 const x=f<125?296:f>=139?288:fall?260-(f-132)*24:315;
 const r=f<125?.14:f<132?-.025:f>=139?.034:-.29;
 const s=4.25;
 hoodie(x,y,s,r,.04);
 face(x,y,s,r,f>=139?'flat':f<118||fall?'panic':f===125?'blink':f<125?'glance':'flat',f<118?3:[2,1,0,2,4,2,3,0,2,2,1,0,0,0][f-118]||0,0,false,.46);
 group(()=>{
   L('M-25 -56L-52 -61L-45 -69L-78 -81M41 -51L64 -68L70 -62L86 -69',2);
   if(f<132)L('M-2 37L1 48M5 39L4 44M9 39L10 47',1.3,white)
 },x,y,s,r);
 if(f>=117&&f<132){
   leaf(x+181,y-244,1.15,.42+.09*sin(f*.8),1,0)
 }
 if(f<130)smoke(f-113,x-75,y-283,1);
 if(betweenBlows(f))air(f,729,517,2.13,true);
 if(f===137||f===138)L('M203 1277L153 1199M269 1259L245 1156M334 1278L377 1203',6)
}
export async function paint(ctx,f,subtitles=true){
 if(!ready){
  tex=new Image();tex.src='/art/paper.png';
  ready=Promise.all([getDrawings(),tex.decode(),loadFur(new URL('../leaf-cat/reference.jpg',import.meta.url).href)])
 }
 await ready;c=ctx;begin(c);bind(c,art,tex);c.save();
 try{
  if(f<25||inRange(f,97,111))wide(f);
  else if(f<41||inRange(f,61,74))profile(f);
  else if(f<61||inRange(f,74,84))front(f);
  else if(f<97)antagonist(f);
  else aftermath(f);
  group(()=>{c.globalCompositeOperation='multiply';paper(4,1280,.16)});
  if(subtitles)speech(f)
 }finally{c.restore()}
}
