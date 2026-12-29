import {pose} from '../weather-v2/poses.js';
import {paint as previous} from './s4.js';
import {begin,group,path,box,line,solid,oval,catFace,arm,loadFur} from '../sculpt-v2/cat-rig.js';
export const frames=74;
let c,tex,ready;
const {sin,cos,PI}=Math,ink='#130e10',white='#fffcf2';
const L=(d,w=4,h=ink)=>line(d,w,h);
const P=(d,h,w=4)=>path(d,h,w,ink);
const field=h=>box(-120,-120,1000,1640,h);
const inRange=(f,a,b)=>a<=f&&f<b;
function paper(tile,h=1280,alpha=1){
 group(()=>{c.globalAlpha=alpha;c.drawImage(tex,(tile-1)%2*627+5,Math.floor((tile-1)/2)*627+5,616,616,0,0,720,h)})
}
const cream='#fff0c8',jam='#ed5550';
const at=(f,keys)=>keys.findLast(k=>f>=k[0]).slice(1);
function cake(x,y,s=1){
 group(()=>{
  P('M-178 110Q-180 85 -12 84Q174 84 179 110C173 169 -170 166 -178 110Z','#9ba6bd',4.4);
  oval(0,110,178,31,'#f8f2e7',4);
  P('M-142 1H140L141 108C104 133 -78 139 -143 106Z','#904b33',4);
  P('M-142 52Q-33 86 141 53V77Q-3 110 -142 77Z',cream,3.7);
  P('M-144 2Q-134 -32 7 -32Q132 -34 145 -3L145 31Q144 52 128 41Q116 26 104 42Q101 69 84 60C68 56 93 27 56 39Q27 48 7 39Q-12 39 -16 53C-16 82 -43 80 -42 56Q-43 35 -72 40Q-111 46 -111 24Q-129 25 -128 40Q-130 55 -146 43Z',cream,4.2);
  L('M-142 -2C-136 24 83 36 144 0',3);
  for(const [u,v] of [[-98,-1],[-69,9],[-46,-9],[21,11],[43,-8],[102,2],[5,-15]])L('M'+u+' '+v+'l7 -4',4,u<0?jam:'#81523b');
  // The same cherry reappears later in the child's wish.
  group(()=>{
    P('M-1 -39C-8 -49 -33 -43 -27 -22C-20 1 11 4 22 -17Q33 -44 3 -39Z','#eb4846',4);
    L('M0 -34Q6 -69 27 -75',4);
    L('M-16 -32l-4 7',4,white)
  },85,-7);
  for(const [u,v] of [[-100,-11],[-69,-18],[113,-4]]){
   group(()=>P('M-16 -2Q-21 -10 -10 -15Q-11 -22 5 -30Q3 -20 11 -18Q24 -7 14 -2Q3 3 -16 -2Z','#fffbea',3.1),u,v,.85)
  }
 },x,y,s)
}
function candle(x,y,r=0,s=1){
 group(()=>{
  P('M-14 -5L-17 -126Q-2 -131 15 -126L16 -4Q3 3 -14 -5Z','#fff9da',3.8);
  P('M-14 -14L-14 -31L14 -51L14 -34Z M-15 -57V-74L13 -93L14 -76Z M-15 -98V-114L1 -126H13L14 -118Z','#ef594e',0);
  L('M-16 -124Q4 -119 14 -125M0 -123Q1 -137 -4 -145',3.3)
 },x,y,s,r)
}
function light(f,x,y){
 if(f<27)return;
 if(f>=43){
  smoke(f-43,x,y,1.05);oval(x,y+1,3.1,3.1,'#da6943');
  return
 }
 const shapes=['M0 0C-51 -12 -3 -59 -7 -92C22 -62 44 -12 0 0Z','M0 0C-50 -13 1 -58 5 -88C7 -51 53 -15 0 0Z','M0 0C-39 -13 -14 -50 -3 -84C-3 -55 48 -13 0 0Z'];
 const d= f===40?'M0 0C-28 -18 15 -72 46 -75Q33 -52 25 -25Q10 1 0 0Z':f===41?'M0 0C-4 -41 63 -21 111 -50Q81 -15 29 -6Q9 4 0 0Z':f===42?'M0 0Q2 -21 62 -15Q35 -1 0 0Z':shapes[[0,2,1,1,0,2][f%6]];
 group(()=>{
   P(d,'#ffce17',3.8);
   if(f<40)P('M1 -4Q-16 -8 3 -42Q18 -8 1 -4Z','#fb7740',0);
   if(f===28||f===29)for(let k=-2;k<=2;k++)group(()=>L('M0 -55L0 -72',3.7,cream),0,-44,1,k*.73)
 },x,y,f===27?.49:f===28?1.19:1)
}
// Match the slim silhouette from the model sheet. Keep the hem behind the table.
const cut=(d,fn)=>group(()=>{c.clip(new Path2D(d));fn()});
function partyHat(){
 const cone='M-63 2L0 -158L63 2Q2 22 -63 2Z';
 const lime='#a8fa22',black='#0c1915';
 P(cone,'#31c950',4.4);
 cut(cone,()=>{
  path('M-65 0L0 -158L-24 0Z M62 0L24 0L0 -158Z',lime,0);
  path('M-55 -4L-2 -158L-76 -12Z M65 2L5 -144L49 4Z','#0a7d40',0);
  L('M-42 -114L48 -113M-42 -98H46M-51 -80H45M-15 -144V-76M13 -144V-76',2.6,'#139345');
  for(const [x,y,s] of [[-13,-104,3],[8,-120,3],[12,-94,4],[-45,-23,5],[45,-20,4],[-40,-40,3],[40,-41,3]])oval(x,y,s,s,'#ecff89');
  L('M-66 -3Q1 14 67 -4',10,black);
 });
 // Hand-lettered so the design remains readable in the wide shot.
 group(()=>{
  const letter='M-31 -77H-18Q-9 -77 -11 -65L-14 -63Q-8 -61 -11 -52Q-12 -48 -20 -48H-31Z M-24 -71V-66H-20Q-17 -69 -20 -71Z M-24 -60V-54H-20Q-16 -57 -20 -60Z M-8 -77H8V-70H-1V-66H6V-60H-1V-55H8V-48H-8Z M11 -77H18L25 -63V-77H32V-48H25L18 -61V-48H11Z';
  L(letter,7,black);path(letter,white,0);
  const number='M-32 -36L-19 -46H-9V-7H-22V-31L-30 -26Z';
  L(number,7,black);path(number,lime,0);
  oval(15,-27,20,20,'#a4b8ac',4.4);
  oval(15,-27,16,16,black);
  path('M5 -37Q15 -43 25 -37L19 -27L25 -17Q15 -11 5 -17L11 -27Z',lime,0)
 },0,2,1,-.064);
 oval(0,-157,11,11,'#aff829',3.3);
}

const sat=t=>Math.max(0,Math.min(1,t));
const ease=t=>sat(t)**2*(3-2*sat(t));
const ice='#e2f8ff',mist='#a5d5ed';
function ribbon(f,x,y,len,phase,amp,alpha,breadth){
 if(len<=0||alpha<=0)return;
 const edge=[];
 for(let i=0;i<=52;i++){
  const t=i/52,h=t*len,z=h*.016-f*.41+phase;
  const u=x+amp*(1-Math.exp(-h/100))*(sin(z)+.34*sin(z*1.77+1.2));
  const w=(.6+breadth*Math.pow(Math.sin(t*PI),.64)*(.55+.35*cos(z*1.22))) * (1-.7*t**8);
  edge.push([u-w,y-h,u+w])
 }
 group(()=>{
  c.globalAlpha*=alpha;
  const d='M'+edge.map(p=>p[0]+' '+p[1]).join('L')+'L'+edge.reverse().map(p=>p[2]+' '+p[1]).join('L')+'Z';
  path(d,ice,0);
  c.globalAlpha*=.52;L(d,2.1,mist);
 })
}


const brick='#e44940',yellow='#ffcf32',ocean='#b5d9da',card='#bb7c4e';
function sun(x,y,s=1){
 group(()=>{
  L('M-47 2L-181 3M-33 38L-157 118M4 50L-8 212M35 33L146 143M43 12L175 61M-27 -39L-83 -118',3.8);
  P('M-46 -5C-45 -72 40 -67 44 -7C54 70 -48 78 -46 -5Z','#ffcf02',4)
 },x,y,s)
}
// Eye-centred version of the child from S04. Keep the ears, hat and gaze in
// the same local coordinates on deck, at the trunk, and in the factory.
function head(x,y,r,sz,eyes,lip=0,hat=true){
 group(()=>{
   catFace(eyes,lip,hat?1.3:3,0,0);
   if(hat)group(partyHat,37/3.45,-91/3.45,1.84/3.45,-.022)
 },x-11*sz,y,sz,r)
}
function coatless(x,y,r,s,bx,by,curve=0){
 const pt=(u,v)=>[x+s*(u*cos(r)-v*sin(r)-11),y+s*(u*sin(r)+v*cos(r))].join(' ');
 const left=pt(-29,17),right=pt(26,21),w=s*49;
 const l=curve?'Q'+(bx-w+curve*.17)+' '+(y+21)+' ':'L';
 const h=curve?'Q'+(bx+w+curve*.2)+' '+(y+101)+' ':'L';
 solid('M'+left+l+(bx-w)+' '+by+'L'+(bx+w)+' '+(by-1)+h+right+'Z')
}
function feet(bx,by,ground,spacing=14,s=1){
 for(const d of [-1,1]){
   const x=bx+d*(spacing+13*s);
   line('M'+(bx+d*14*s)+' '+(by-9)+'L'+x+' '+(ground-4),10.4*s);
   group(()=>{c.scale(d,1);solid('M-5 -11L21 1L-6 0Z')},x,ground,s)
 }
}
function tail(x,y,k,sw=0){
 group(()=>line('M0 0C-11 95 -109 85 '+(-73+sw*.45)+' '+(-28+sw*.66),7.2),x,y,k,.08)
}
function steam(f){
 field('#b9dcf6');
 if(f<=3){
  // Match the smoking fork, then pull out to a long shot.
  const [x,y,s]=at(f,[[1,514,264,4.8],[2,456,318,3.8],[3,347,365,2.37]]);
  group(()=>{
   P('M-31 226L-29 0L31 1L36 227Z',brick,2);
   P('M-32 19L-33 -1L33 -2L33 19Z',ink,1);
   P('M-31 64L33 66L34 86L-31 85Z',white,1);
   P('M-162 298L-163 146L141 150L145 297Z',cream,2);
   P('M-486 203Q-90 261 437 207L315 437L-388 412Z','#ac523f',3);
   L('M-427 234Q-60 293 425 228',8,white);
   for(const u of [-131,-85,-39,7,53,99])oval(u,179,10,12,ink)
  },x,y,s);
  if(f===3){
   P('M-30 1102Q63 1056 138 1100T321 1102T505 1108T750 1091V1320H-30Z',ocean,4);
   L('M-30 1114Q63 1068 138 1112T321 1114T505 1120T750 1103',13,white)
  }
  ribbon(f+10,x,y,260,1,29,.99,17);
  if(f>=2)oval(x-55,y-118,33,26,'#fffaf1');
  return
 }
 sun(559,135,.76);
 for(const [u,v] of [[630,346],[709,312],[587,318],[655,270]]){
  group(()=>path(f%4<2?'M-20 -7L-2 2L15 -11L-1 12Z':'M-17 6L0 -2L20 5L0 10Z',ink,0),u-18*(f-4),v,.8)
 }
 P('M-70 389Q310 393 780 387V1430H-70Z',ocean,3.3);
 const t=f-4;
 const xx=124+t*30,yy=713+[0,-9,-18,-18,-5,9,13,9,0,-10,-15,-8,0,12,9,6][t];
 group(()=>{
  for(let j=0;j<6;j++){
   const k=(t*.31+j)%6;
   group(()=>path('M-24 8C-56 0 -33 -34 -15 -25Q6 -53 23 -19C51 -13 38 18 15 11Q-12 34 -24 8Z',white,0),-72-k*46,-220-k*27+sin(k)*17,.26+k*.18)
  }
  P('M-85 -118L-85 -210L-37 -208L-35 -119Z',brick,4);
  L('M-86 -205L-36 -203',12);L('M-83 -173L-39 -171',13,white);
  P('M-150 -30L-151 -127L29 -122L30 -34Z',cream,4);
  for(const x of [-119,-79,-39,1])oval(x,-91,9,11,ink);
  // The mast bends into the wind while the passenger braces for each wave.
  const b=at(f,[[4,-.12],[6,-.27],[8,.12],[10,.04],[11,-.13],[13,-.25],[15,.05]])[0];
  const mx=105+b*46;
  coatless(mx,-176,b,.99,88,-32);
  line('M'+(mx-28)+' -110L28 -69M'+(mx+8)+' -120L151 -67',7.4);
  head(mx,-176,b,.99,t===4||t===8?'blink':'flat');
  P('M-224 -65Q12 -42 232 -88L172 26L-156 28Z','#ac523f',5);
  L('M-200 -41Q-5 -17 213 -66',7,white);
  for(const x of [-121,-50,30,109])oval(x,-6-x*.088,10,10,'#f8dfa3',3)
 },xx,yy,.95,.062*sin(f*.75));
 const phase=(f*23)%162;
 group(()=>{
  let wave='M-260 0';
  for(let i=0;i<8;i++)wave+='q40 -26 81 0t81 0';
  P(wave+'v795H-260Z',ocean,3.4);
  L('M-260 8'+wave.slice(7),10,white);
 },-phase,724);
 for(let j=0;j<5;j++){
  const x=(j*199+755-23*f)%829;
  L('M'+x+' '+(822+(j%3)*110)+'q29 -15 59 1',3,white)
 }
 for(let j=0;j<3;j++){
  const w=(f+2*j)%6;
  L('M'+(xx+195+w*7)+' '+(712-w*10+j*5)+'l'+(6+w*2)+' -12',5,white)
 }
}
function valise(x,y,s,r,brown){
 group(()=>{
  L('M-36 -86L-35 -119L33 -122L38 -83',10);
  P('M-148 -92L140 -92L149 89L-150 82Z',brown,6);
  L('M-86 -89L-88 81M85 -89L90 85',12,'#4c3023');
  for(const u of [-88,88])group(()=>P('M-12 -12L12 -14L13 11H-11Z',yellow,3),u,20);
  group(()=>P('M-30 -17L33 -20L32 21L-33 18Z',cream,3),26,-22,1,.38)
 },x,y,s,r)
}
function harbour(){
 field('#f39379');group(()=>{
 // The destination is the small framed view, as in the weather reference.
 field('#f39379');
 P('M330 278L564 280L563 436L329 431Z','#afdbef',3.4);
 cut('M332 280L563 281L561 434L331 430Z',()=>{
  path('M320 405H560V455H320Z','#64a9af',0);
  path('M310 400L310 347H344V367H360V325H377V400ZM479 403V345H491V314H497V299H502V314H508V345H520V370H554V337H573V407Z','#738291',0);
  P('M397 400L403 362L391 341L389 320L395 319L401 337L410 347L426 347L438 360L444 353L449 364L433 378L438 401Z','#579478',2.2);
  oval(418,337,10,13,'#679e80',2);
  L('M407 335L400 329M411 329L407 318M417 329L417 315M423 329L428 317M427 333L436 324',2.6);
  P('M389 321Q379 313 392 302Q403 316 394 321Z',yellow,2);
  P('M388 404L388 394H446L449 405Z',card,2)
 });
 },115,-93)
}

function smallCake(x,y,s,lit=false,f=0){
 group(()=>{
  P('M-137 49Q-123 40 -85 40H124Q159 50 130 60Q11 88 -125 64Z','#e6eaed',4.6);
  P('M-115 -35L113 -40L114 50Q-8 70 -115 47Z','#9c5039',5);
  P('M-115 6Q-21 19 113 6L114 25Q12 36 -114 23Z',cream,3);
  P('M-116 -38Q-66 -74 112 -41L114 -8Q104 -2 83 -6Q74 17 61 -9Q34 -4 0 -4Q-13 28 -24 -5Q-73 -4 -95 -12L-117 -10Z','#fff1cc',4);
  L('M-116 -37Q-2 -14 111 -40',3);
  oval(71,-57,15,15,'#e64a45',3.5);L('M71 -64Q73 -82 85 -87',3);
  candle(0,-39,0,.64);
  if(lit)group(()=>light(30+(f%8),0,0),-3,-132,.68)
 },x,y,s)
}
function unpack(f){
 harbour();
 const ref=Math.min(31,f-1);
 const [key,px,py,r]=pose(ref);
 const bent=ref<=22;
 const deep=ref===23||ref===24;
 const [x,y,a]=deep?[396,718,.61]:ref===25?[294,558,.2]:[px,py,r];
 const hx=ref===17?192:bent?219:deep?236:ref===25?221:203;
 const hip=bent?850:deep?856:839;
 const leg=ref>=26?945:950;
 const s=1.17;
 feet(hx,hip,leg,10,1.04);
 tail(hx-39,hip-4,1.06,bent?20:2);
 coatless(x,y,a,s,hx,hip,(bent&&ref!==17)||deep?x-hx:0);
 const lid=at(f,[[18,.04],[19,.54],[20,1.08],[21,.93],[22,1]])[0];
 group(()=>{
  c.rotate(lid*4.23);
  P('M-223 -15L-5 -27L6 45L-215 60Z','#834731',6);
  L('M-170 -15L-164 -60L-104 -60L-103 -18',10)
 },602,699,1);
 P('M331 716L452 630L607 680L487 808Z','#4e2c22',6);
 P('M331 716L452 630L453 708L387 759Z','#824522',4);
 if(f<24){P('M396 714Q407 681 448 707Q499 678 524 722L469 779Z','#9496db',4)}
 if(f<26){
   line('M'+(x-50)+' '+(y+36)+'Q423 673 466 762',8);
   if(f>=19) {
    const [u,v,ang]=at(f,[[19,162,410,-.47],[20,88,360,-.1],[21,-14,332,.26],[22,171,450,.18],[23,33,396,.35],[24,-123,297,.7]]);
    if(f<24)group(()=>{
     const col=f>=22?'#9bff72':'#ef6074';
     P('M-87 -34L-37 -65Q5 -13 25 -65L83 -44L75 0L46 -5L53 65L-49 62L-48 -2L-79 10Z',col,5)
    },u,v,.93,ang);
    const high=f===21||f===22;
    line(high?'M313 676Q566 620 439 444':f===19||f===20||f===23?'M322 693Q307 510 216 474':'M286 745Q374 747 416 776',8)
   }
 }
 const eyes=ref===25||ref===27?'blink':'flat';
 head(x,y,a,s,eyes);
 if(f>=25){
  const [cx,cy,size]=at(f,[[25,493,749,.72],[26,436,659,.75],[27,414,571,.78],[28,404,528,.78],[29,381,531,.78],[30,397,552,.79],[31,391,544,.79],[32,395,544,.79],[36,395,541,.79]]);
  const palm=cy+size*64;
  const shoulder=x+(hx-x)*.42-12;
  line('M'+(shoulder+12)+' '+(y+91)+'Q'+(x+65)+' '+(y+166)+' '+(cx+50)+' '+palm,9);
  line('M'+(shoulder-17)+' '+(y+103)+'Q'+(x+12)+' '+(y+177)+' '+(cx-48)+' '+palm,9);
  smallCake(cx,cy,size);
  oval(cx-50,palm,11,6,ink);oval(cx+48,palm,12,6,ink);
 }
 P('M331 712L484 754L485 997L333 933Z','#ad612f',6);
 P('M484 754L609 677L613 902L485 997Z','#90482b',6);
 L('M374 726L375 948M444 745L446 980',9,'#4b2a1d');
 L('M391 759L392 793L424 805L425 767',7);
 for(const u of [375,445])group(()=>P('M-11 -14L11 -8V18L-10 12Z',yellow,3),u,756+(u-375)*.32);
}
function passage(f){
 if(f<18)steam(f);else unpack(f);
 if(f>=14&&f<=18)valise(-423+280*(f-14),691,2.03,.09,card);
 if(f>=17&&f<=21)valise(-336+245*(f-17),953+70*Math.max(f-19,0),1.49,-.08,'#975534')
}

function press(f){
 field('#649e9d');
 box(-300,924,1500,720,'#f8df9c');L('M-90 923L882 926',5);
 const [q,drop,shift]=at(f,[
  [39,213,0,0],[41,214,0,0],[42,211,70,0],[43,211,92,0],[44,213,38,0],[45,214,0,29],[46,214,0,78],[47,214,0,124],
  [48,222,95,124],[49,223,78,124],[50,231,0,167],[51,232,0,248],[52,234,93,248],[53,237,0,318],[54,237,0,372],[55,234,93,372],[56,237,0,420],[57,237,0,496]]);
 const [,u,v,r]=pose(q);
 const x=u-195+drop*.136,y=v-54+drop*.326;
 const impact=drop>75;
 if(impact){
   line('M141 809L107 849L93 811M171 809L207 919',11);
   group(()=>solid('M-6 6L-8 -22L7 1Z'),93,811);
   solid('M200 911L230 923L201 924Z')
 }else feet(157,811,922,23,1.05);
 tail(120,805,1.05,-drop*.58);
 coatless(x,y,r,1.17,157,811,impact?-89:0);
 head(x,y,r,1.17,drop>75?'blink':'flat');
 // The knob, wrist and knob-side end of the lever share one pivot.
 const endX=298-drop*.165,endY=547+drop*1.62;
 L('M346 746L'+endX+' '+endY,12);
 line('M'+(x-46)+' '+(y+116)+'Q239 '+(y+190)+' '+endX+' '+endY,8);
 line('M'+(x-34)+' '+(y+83)+'L'+endX+' '+endY,8);
 oval(endX,endY,25,24,brick,5);
 P('M319 684L398 685L399 922L319 922Z','#7c7787',5);
 oval(345,737,14,14,'#3f3544',4);
 group(()=>{
 P('M420 -22L556 -22L557 397L421 399Z','#888698',5);
 P('M442 323H533L531 '+(447+drop)+'H443Z','#cecbbe',5);
 group(()=>{
  P('M407 397L551 394L551 479L405 482Z','#777687',6);
  P('M448 480H520L519 519H448Z','#a7a5b0',5);
  for(let j=0;j<3;j++)group(()=>L('M0 450L25 418',10,yellow),429+38*j,0)
 },0,drop);
 },-56,-29);
 const belt='M366 735Q364 679 414 677L763 672L762 805L408 809Q366 806 366 735Z';
 P(belt,'#535260',5);
 for(let j=0;j<4;j++){
  const X=429+110*j;
  oval(X,743,42,45,'#aaa5a0',5);
  group(()=>L('M0 -22L0 23M-22 0L22 0',5),X,743,1,shift*.02)
 }
 for(let j=-1;j<=4;j++){
  const X=428+Math.round(shift*89/124)-j*89;
  if(X>750||X<425)continue;
  if(j===-1)continue;
  if(j>0&&f<[0,48,52,55,59][j])continue;
  const s=X===428&&drop>65?.6:X===428&&drop>21?.89:1;
  group(()=>{c.scale(1,s);candle(0,0,0,1.03)},X,676)
 }
 if(drop>=90)group(()=>{
  L('M421 590L394 572M421 608L392 622M525 589L546 566M524 605L542 614',4.5,white)
 },-56,-29)
}
function feast(f,i){
 const t=f+i*3;
 const jump=at(t%16,[[0,0],[2,30],[3,-45],[4,-76],[6,-58],[7,11],[8,0]])[0];
 const x=211+(jump<0?12:0),y=555+jump,a=jump<0?.12:-.057;
 const g=Math.min(jump,0);
 feet(202,y+248,902+g,18,1.05);
 tail(166,y+243,1.02,jump*.22);
 coatless(x,y,a,1.17,202,y+248);
 const raised=jump<0||t%16>10;
 const ax=raised?58:90,ay=raised?y-113:y+92;
 const bx=raised?354:328,by=raised?y-103:y+87;
 line('M183 '+(y+85)+'Q74 '+(y+(raised?70:207))+' '+ax+' '+ay,10);
 line('M229 '+(y+85)+'Q325 '+(y+(raised?71:188))+' '+bx+' '+by,10);
 head(x,y,a,1.17,i===0?'flat':raised?'smile':'glance',i!==0&&raised?2:0,i===0);
 if(i!==0) group(()=>{
  P('M-42 0L-16 -149L43 2Z',[brick,'#8997ee',yellow,'#9adb9b'][i%4],4.6);
  oval(-16,-149,10,10,cream,3)
 },x,y-31,1,a);
 else {fork(ax,ay,-.26,.98);oval(ax,ay,12,12,ink)}
 L('M389 704L372 893M596 706L616 889',14,'#281915');
 P('M349 681L631 684L628 727L349 724Z','#996140',5);
 smallCake(486,632,.83,true,t)
}
function more(f){
 const [s]=at(f,[[58,1.04],[60,1.09],[61,1.03],[62,.79],[63,.56],[64,.48],[65,.48],[66,.329],[67,.295],[68,.315]]);
 field('#fbdf9a');
 const seats=[[0,0],[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1],[0,-2],[-1,-2],[1,-2],[0,2],[-1,2],[1,2]];
 for(let i=0;i<seats.length;i++){
  const [u,v]=seats[i];
  if(f<58+Math.ceil(i/1.68))continue;
  group(()=>{c.translate(-340,-619);feast(f-58,i)},360+u*683*s,628+v*626*s,s)
 }
}
function scene(f){
 if(f<39)passage(f);else if(f<58)press(f);else more(f)
}

function caption(f){
 const t=at(f,[[0,''],[1,'آلمانیا'],[7,'مهاجرت کردن.'],[18,''],[21,'رسمشونم رفت'],[28,'آمریکا.'],[35,''],[39,'شمع‌ها'],[44,'تولید انبوه شدن.'],[55,''],[58,'جشن‌ها بیشتر شدن.'],[71,'']])[0];
 if(!t)return;
 group(()=>{
   
   c.direction='rtl';c.textAlign='center';c.textBaseline='middle';c.font='39px Tahoma,Arial,sans-serif';
   const w=Math.ceil(c.measureText(t).width)+29;
   box(360-w/2,945,w,55,'rgba(14,11,10,.56)');
   c.fillStyle='#fffcf8';c.shadowColor='#080708';c.shadowOffsetY=3;c.shadowBlur=2;c.fillText(t,360,970)
 })
}
export async function paint(ctx,f,subtitles=true){
 if(f===0)return previous(ctx,68,false);
 if(!ready){
  tex=new Image();tex.src='/art/paper.png';
  ready=Promise.all([tex.decode(),loadFur(new URL('../leaf-cat/reference.jpg',import.meta.url).href)])
 }
 await ready;c=ctx;begin(c);c.save();
 try{
  scene(f);
  group(()=>{c.globalCompositeOperation='multiply';paper(4,1280,.25)});
  if(subtitles)caption(f)
 }finally{c.restore()}
}

function fork(x,y,a,s=1){
 group(()=>{
   P('M-5 30L-4 -44Q-22 -47 -20 -70L-19 -103L-14 -104L-12 -70L-5 -70L-3 -104H1L3 -70L10 -69L13 -104H18L19 -68Q19 -50 5 -44L6 30Q-1 35 -5 30Z','#d4e4e6',3.3);
   L('M-2 -41L-2 -14',1.8,white)
 },x,y,s,a)
}
