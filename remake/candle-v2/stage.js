import {begin,group,path,box,line,solid,oval,catFace,arm,loadFur} from '../sculpt-v2/cat-rig.js';
import {walkingCat} from './walk.js';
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
   P(shape,'#ffb318',face?1.48:2.6);
   if(!face&&!low&&!hard)P('M1 -4Q-16 -9 -2 -38Q17 -8 1 -4Z','#fff395',0);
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
 P('M-35 26Q-11 20 34 25L37 158L-34 160Z','#ed5144',3.3);
 P('M-36 25Q-28 15 -2 20Q25 14 35 25L36 68C32 84 19 74 21 64Q23 43 12 49Q0 57 -13 42C-16 87 -37 76 -36 66Z','#ff7160',3.1);
 L('M-28 26Q-10 34 28 24',1.65);
 L('M1 25Q5 11 -1 -4',4.5);
 if(lowFlame(f))group(()=>{c.scale(f<41?.79:.61,1);flame(f,face)});
 else flame(f,face)
}
function lowFlame(f){return inRange(f,32,37)||inRange(f,61,70)}
function room(f,pan){
 field('#6da2a0');
 P('M-70 643Q250 646 839 638L825 1470H-60Z','#d4ad99',4);
 group(()=>{
   P('M-98 -67L95 -63L100 69L-101 65Z','#4c6789',4);
   P('M44 -42C-3 13 55 27 65 14Q26 48 7 11Q-8 -27 44 -42Z','#f4e3a9',2.6);
   for(const [x,y] of [[-72,11],[-46,-33],[76,-16],[-13,39],[-34,-3]])oval(x,y,2,2,white);
 },-169+.77*pan,297);
 group(()=>{
   P('M-130 195L-108 195L-114 354L-128 350Z M69 181L85 179L89 296L74 302Z M-55 240L-32 240L-32 386L-51 387Z M121 193L139 192L140 343L124 344Z','#894634');
   P('M-150 170L29 149L149 186L-31 228Z','#c47c4c',4.2);
   P('M-150 170L-31 228L149 186L149 211L-30 255L-150 194Z','#a85a37',4);
   L('M-31 228L-30 255',3);
   P('M-75 151Q-10 137 77 151Q64 197 -20 188Q-62 184 -75 151Z','#efefe4',3.6);
   L('M-74 151Q0 171 76 151',2.3);
   candle(f,f>=97);
 },531+pan,467)
}
function wide(f){
 const walk=f<19;
 const x=walk?[-112,-82,-53,-20,17,51,86,120,157,189,218,238,245,245,245,245,245,245,245][f]:245;
 const pan=walk?(19-f)*49:0;
 const crash=f>=97;
 group(()=>{
   room(f,pan);
   if(walk){
     group(()=>walkingCat(f%4,null,0),x-350,62)
   }else if(!crash){
     group(()=>walkingCat(f-19+14,[477,520],-.01),-105,62)
   }else{
    if(f<104){
      const k=f-97;
      const [u,v,a]=[[231,505,-.09],[211,549,-.29],[120,575,-.64],[-10,603,-1.03],[-144,651,-1.36],[-322,642,-1.67],[-464,721,-1.8]][k];
      group(()=>{
       for(let j of [-1,1]){
        const left=j<0;
        const tip=k<=1?[left?218-u:273-u,811-v]:[j*62,310+j*(k%2?54:15)];
        const h=k<=1?[tip[0]*.7+(left?-23:19),249]:[j*52,263];
        if(k<=1){
         const joint=[j*12,212],sole=[tip[0]*cos(a)+tip[1]*sin(a),-tip[0]*sin(a)+tip[1]*cos(a)];
         arm([joint,[(joint[0]+sole[0])/2+j*9,(joint[1]+sole[1])/2],sole],8);
         line('M'+sole.join(' ')+'l'+(j*13)+' 3',5)
       }else arm([[j*11,210],h,tip],8);
        arm([[j*21,60],[61*j,127],[k===0?j*58:76+j*98,(k===0?183:114)+j*59]],6.4)
       }
       line('M-29 209Q-142 251 -129 162',7);
       solid('M-24 0L-39 235L40 234L24 0Z');
       catFace('panic',3,0,.81,-1.7)
      },u,v,.99,a)
    }
    if(f<104)air(f,490,438,f===97?.8:f===98?1.22:2.2,true);
    if(f>=99&&f<=105)for(let i=0;i<4;i++)L('M'+(-31+i*20)+' '+(399+103*i+(f%2)*16)+'l'+(152+47*sin(f+i))+' -6',3.3,white);
    if(f===105||f===106)L('M4 603L50 562M3 638L71 616M5 676L49 694',5);
   }
 },f===105?9:f===106?-4:0,f===105?-12:f===106?5:0)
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
function neck(x,y,base,w,bend=0){
 solid('M'+(x-w*.72)+' '+y+'Q'+(x-w+bend)+' '+(y+202)+' '+(base-w*1.35)+' 1360L'+(base+w*1.37)+' 1360Q'+(x+w+bend)+' '+(y+227)+' '+(x+w*.7)+' '+y+'Z')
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
 group(()=>candle(f),wx,wy,big?3.04:2.52);
 if(big){
   P('M-140 1229L471 1099L896 1201V1428H-150Z',dark?'#302a3c':'#ae6244',6);
   P('M230 1113Q480 1047 720 1113Q648 1241 436 1202Q291 1201 230 1113Z',dark?'#a6a4ae':'#eee9db',6);
   L('M234 1112Q470 1194 720 1113',4)
 }else{
   P('M-120 1129L533 1023L877 1115V1451H-80Z','#ae6244',6);
   P('M342 1046Q535 996 721 1047Q677 1147 487 1120Q387 1117 342 1046Z','#eee9db',6);
   L('M345 1045Q545 1106 721 1047',4)
 }
 neck(x,y,-44,s*39,blow?-51:-15);
 if(!big&&f<30)arm([[x+25,y+140],[x+180,y+264],[x+219,y+118]],17);
 const eyes=blow||f===30||f===70?'blink':f===37||f===38?'panic':'glance';
 face(x,y,s,a,eyes,blow?0:f<30?1:f>=37?3:0,f<30?(f<27?.2:.7):0,blow);
 if(blow)air(f,x+54*s,y+28*s,(wx-x-55*s)/209);
 if(f===37||f===38)L('M373 403L403 363M387 436L434 419',4.4)
}
function front(f){
 const happy=f>=74,breathe=f>=53&&!happy,low=inRange(f,51,53);
 if(happy)field('#475169');else paper(3);
 const t=f-41,k=f%3;
 const x=happy?323:low?356:breathe?335:328;
 const y=happy?(f<78?546:519):low?(f===51?667:718):breathe?(f===53?497:f<56?463:430):[539,527,527,527,546,553,555,555,555,555][t];
 const s=happy?3.6:breathe?3.04:2.91;
 const b=breathe?(f===53?.18:f<56?.56:1):0;
 for(let j of [-1,1]){
  const shoulder=[x+j*75,y+164];
  let elbow=[x+j*181,y+249],hand=[x+j*271,y+192];
  if(t<4){elbow=[x+150*j,y+322];hand=[x+187*j,y+498]}
  else if(breathe){elbow=[x+j*274,y+305];hand=[x+j*(241-k*6),y+23+k*15]}
  else if(low){elbow=[x+175*j,y+274];hand=[x+j*174,y+67]}
  else if(happy){elbow=[x+250*j,y+334];hand=[x+j*163,y+401]}
  arm([shoulder,elbow,hand],18);
  if(!happy&&t>=4){
   const [u,v]=hand;
   const dr=breathe||low?-1:-.32;
   line('M'+u+' '+v+'l'+(j*24)+' '+(dr*31)+'m'+(-24*j)+' '+(-dr*31)+'l'+(j*34)+' '+(dr*6),9)
  }
 }
 if(!b)neck(x,y,x,s*40);
 else solid('M'+(x-80)+' '+y+'Q'+(x-124-171*b)+' '+(y+226)+' '+(x-153)+' 1320L'+(x+155)+' 1320Q'+(x+113+176*b)+' '+(y+228)+' '+(x+80)+' '+y+'Z');
 const e=happy?f<78?'flat':'smile':breathe?'blink':low?'squint':t===3?'blink':t<5?'glance':'flat';
 const lip=happy?f>=78?4:1:breathe?1:low?0:[1,3,2,0,2,1,2,3,3,0][t];
 face(x,y,s,happy?-.068:low?.12:breathe?-.06:t<4?.01:-.094,e,lip,b,false,low?.4:0);
 if(breathe){
   oval(x+63,y+84,18+k,21+k,white);oval(x+63,y+84,10,14,ink);
   for(let j of [-1,1])L('M'+(x+j*(205+12*k))+' '+(y-5)+'l'+j*46+' -17M'+(x+j*(230+17*k))+' '+(y+111)+'l'+j*39+' 8',4.2,white)
 }
 if(happy&&f>=78&&f<=80)L('M561 355L599 324M582 403L635 389',5,white)
}
function antagonist(f){
 field('#de5447');
 const big=f>=93;
 const y=f===84?781:big?794:752;
 const x=big?385:358;
 group(()=>{
  if(f>84)for(let j of [-1,1]){
   const u=big?j*57:j*53;
   L('M'+j*24+' -31Q'+u+' -26 '+u+' -10L'+(j*32)+' -15',1.85)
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
 neck(x,y,304,168,0);
 face(x,y,s,r,f>=139?'flat':f<118||fall?'panic':f===125?'blink':f<125?'glance':'flat',f<118?3:[2,1,0,2,4,2,3,0,2,2,1,0,0,0][f-118]||0,0,false,.46);
 group(()=>{
   L('M-25 -56L-52 -61L-45 -69L-78 -81M41 -51L64 -68L70 -62L86 -69',2);
   if(f<132)L('M-2 37L1 48M5 39L4 44M9 39L10 47',1.3,white)
 },x,y,s,r);
 if(f<130)smoke(f-113,x-75,y-283,1);
 if(betweenBlows(f))air(f,729,517,2.13,true);
 if(f===137||f===138)L('M203 1277L153 1199M269 1259L245 1156M334 1278L377 1203',6)
}
export async function paint(ctx,f,subtitles=true){
 if(!ready){
  tex=new Image();tex.src='/art/paper.png';
  ready=Promise.all([tex.decode(),loadFur(new URL('../leaf-cat/reference.jpg',import.meta.url).href)])
 }
 await ready;c=ctx;begin(c);c.save();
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
